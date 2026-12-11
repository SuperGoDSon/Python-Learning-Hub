(() => {
  'use strict';

  const get = (id) => document.getElementById(id);
  const editor = get('pgEditor');
  const output = get('pgOut');
  const status = get('pgStatus');
  const select = get('pgChallenge');
  const runButton = get('pgRun');
  const checkButton = get('pgCheck');
  const stopButton = get('pgStop');
  const resetButton = get('pgReset');
  const initialOutput = output.textContent;
  const workerUrl = new URL('python-worker.js', document.currentScript.src);
  const storageKey = 'plh-workspaces-v1';

  const workspaces = {
    sandbox: { starter: editor.defaultValue },
    even: {
      level: 'Beginner',
      prompt: 'Implement sum_even(numbers) to return the sum of only the even integers. An empty list should return 0.',
      hint: 'Use number % 2 == 0 to decide which values to add.',
      starter: 'def sum_even(numbers):\n    # Add only the even numbers.\n    return 0\n',
      cases: [
        ['Mixed numbers', 'sum_even([1, 2, 3, 4]) == 6'],
        ['Negative numbers and zero', 'sum_even([-6, -3, 0, 2]) == -4'],
        ['Empty list', 'sum_even([]) == 0'],
      ],
    },
    frequency: {
      level: 'Intermediate',
      prompt: 'Implement word_counts(text) to count whitespace-separated words, treating uppercase and lowercase as the same. Punctuation stays part of each word.',
      hint: 'Use text.lower().split() and counts.get(word, 0) to update a dictionary.',
      starter: 'def word_counts(text):\n    # Return a dictionary of word counts.\n    return {}\n',
      cases: [
        ['Repeated words in mixed case', 'word_counts("Red blue RED") == {"red": 2, "blue": 1}'],
        ['Whitespace and punctuation', 'word_counts(" hi!\\tHi!  hi ") == {"hi!": 2, "hi": 1}'],
        ['Empty string', 'word_counts("") == {}'],
      ],
    },
    dedupe: {
      level: 'Intermediate',
      prompt: 'Implement unique_in_order(items) to return a list that keeps the first occurrence of each string and preserves the original order.',
      hint: 'Keep a set of seen strings and a list of strings to return.',
      starter: 'def unique_in_order(items):\n    # Keep only the first occurrence of each string.\n    return []\n',
      cases: [
        ['Preserves first occurrence', 'unique_in_order(["b", "a", "b", "c", "a"]) == ["b", "a", "c"]'],
        ['Keeps distinct casing', 'unique_in_order(["A", "a", "A", ""]) == ["A", "a", ""]'],
        ['Empty list', 'unique_in_order([]) == []'],
      ],
    },
    intervals: {
      level: 'Advanced',
      prompt: 'Implement merge_intervals(intervals) to combine overlapping or touching intervals. Return a list of [start, end] lists ordered by start. Inputs may be unsorted.',
      hint: 'Sort by start, then compare each interval with the end of the last merged interval. When they overlap, keep the larger end.',
      starter: 'def merge_intervals(intervals):\n    # Return merged intervals in order.\n    return []\n',
      cases: [
        ['Unsorted and touching intervals', 'merge_intervals([[8, 10], [2, 6], [1, 3], [10, 12]]) == [[1, 6], [8, 12]]'],
        ['Nested intervals and single points', 'merge_intervals([[-5, 2], [0, 1], [4, 4]]) == [[-5, 2], [4, 4]]'],
        ['Empty list', 'merge_intervals([]) == []'],
      ],
    },
  };

  const challengeIds = Object.keys(workspaces).filter((id) => id !== 'sandbox');
  let saved;
  try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch {}
  const drafts = saved?.drafts && typeof saved.drafts === 'object' ? saved.drafts : {};
  const solved = new Set(challengeIds.filter((id) => Array.isArray(saved?.solved) && saved.solved.includes(id)));
  let workspace = 'sandbox';
  let worker = null;
  let activeRun = null;
  let timeout;
  let version = '';

  // Each workspace has its own key. Keep reading older combined saves as a fallback.
  const draftKey = id => storageKey + ':draft:' + id;
  const solvedKey = id => storageKey + ':solved:' + id;
  function readStored(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  for (const id of challengeIds) {
    if (readStored(solvedKey(id)) === '1') solved.add(id);
  }
  window.addEventListener('storage', event => {
    const id = challengeIds.find(id => event.key === solvedKey(id));
    if (id && event.newValue === '1') {
      solved.add(id);
      updateChallengeProgress();
    }
  });
  function saveDraft() {
    drafts[workspace] = editor.value;
    try { localStorage.setItem(draftKey(workspace), editor.value); } catch {}
  }

  function updateChallengeProgress() {
    get('hubChallenges').textContent = solved.size + ' of ' + challengeIds.length + ' challenges solved';
    for (const id of challengeIds) {
      const option = [...select.options].find((item) => item.value === id);
      option.dataset.label ||= option.textContent;
      option.textContent = option.dataset.label + (solved.has(id) ? ' (solved)' : '');
    }
  }

  function setStatus(text, variant = '') {
    status.className = 'pg-status' + (variant ? ' ' + variant : '');
    status.textContent = text;
  }

  function write(text, kind = 'pg-line') {
    const line = document.createElement('span');
    line.className = kind;
    line.textContent = text;
    output.append(line);
    output.scrollTop = output.scrollHeight;
  }

  function updateControls() {
    const busy = Boolean(activeRun);
    runButton.disabled = busy;
    checkButton.disabled = busy;
    resetButton.disabled = busy;
    editor.readOnly = busy;
    select.disabled = busy;
    const restoreFocus = !busy && document.activeElement === stopButton;
    stopButton.hidden = !busy;
    if (restoreFocus) runButton.focus();
  }

  function showWorkspace(id) {
    workspace = id;
    select.value = id;
    const task = workspaces[id];
    editor.value = readStored(draftKey(id)) ?? (typeof drafts[id] === 'string' ? drafts[id] : task.starter);
    get('pgTask').hidden = !task.cases;
    checkButton.hidden = !task.cases;
    get('pgLevel').textContent = task.level || '';
    get('pgPrompt').textContent = task.prompt || '';
    get('pgHintText').textContent = task.hint || '';
    get('pgHint').open = false;
    output.textContent = '';
    write(initialOutput);
    setStatus(version ? 'Python ' + version + ' ready' : 'Python loads on Run', version ? 'ready' : '');
  }

  function finishRun(text, variant = 'ready') {
    clearTimeout(timeout);
    activeRun = null;
    setStatus(text, variant);
    updateControls();
  }

  function stopRun(reason) {
    worker?.terminate();
    worker = null;
    version = '';
    write(reason, 'pg-err');
    finishRun('Run stopped', '');
  }

  function handleMessage({ data }) {
    if (!activeRun || data?.id !== activeRun.id) return;
    if (data.type === 'ready') {
      version = data.version;
      clearTimeout(timeout);
      setStatus(activeRun.check ? 'Checking solution…' : 'Running…');
      timeout = setTimeout(() => stopRun('Execution stopped after 15 seconds.'), 15000);
    } else if (data.type === 'output') {
      write(data.text, data.kind);
    } else if (data.type === 'load-error') {
      worker.terminate();
      worker = null;
      version = '';
      write(data.text, 'pg-err');
      finishRun('Runtime unavailable', 'error');
    } else if (data.type === 'error') {
      write(data.text, 'pg-err');
      finishRun('Error shown in output', 'error');
    } else if (data.type === 'complete') {
      if (activeRun.check && data.passed === data.total) {
        solved.add(activeRun.workspace);
        try { localStorage.setItem(solvedKey(activeRun.workspace), '1'); } catch {}
        updateChallengeProgress();
      }
      if (!output.childElementCount) write('Finished with no output.');
      finishRun(activeRun.check ? data.passed + ' of ' + data.total + ' tests passed' : 'Finished');
    }
  }

  let nextRunId = 0;
  function run(check = false) {
    if (activeRun) return;
    const task = workspaces[workspace];
    const id = ++nextRunId;
    activeRun = { id, check: check && Boolean(task.cases), workspace };
    output.textContent = '';
    setStatus(version ? (activeRun.check ? 'Checking solution…' : 'Running…') : 'Loading Python runtime…');
    updateControls();

    const workerFailed = () => {
      write('Could not start Python. Check your connection and run again to retry.', 'pg-err');
      worker?.terminate();
      worker = null;
      version = '';
      finishRun('Runtime unavailable', 'error');
    };

    try {
      if (!worker) {
        worker = new Worker(workerUrl, { type: 'module' });
        worker.onmessage = handleMessage;
        worker.onerror = (event) => {
          event.preventDefault();
          workerFailed();
        };
      }
      const input = get('pgStdin').value;
      worker.postMessage({ id, code: editor.value, input, cases: activeRun.check ? task.cases : [] });
      timeout = setTimeout(() => stopRun('Python took too long to load. Run again to retry.'), 90000);
    } catch {
      workerFailed();
    }
  }

  function openChallengeLink() {
    if (location.hash === '#challenges' && workspace === 'sandbox' && !activeRun) {
      showWorkspace(challengeIds.find((id) => !solved.has(id)) || challengeIds[0]);
    }
  }

  select.addEventListener('change', () => showWorkspace(select.value));
  editor.addEventListener('input', saveDraft);
  let allowTab = false;
  editor.addEventListener('blur', () => { allowTab = false; });
  editor.addEventListener('keydown', (event) => {
    if (event.isComposing) return;
    const leaveEditor = allowTab;
    allowTab = event.key === 'Escape';
    if (event.key === 'Tab' && !event.shiftKey && !leaveEditor && !editor.readOnly) {
      event.preventDefault();
      editor.setRangeText('    ', editor.selectionStart, editor.selectionEnd, 'end');
      saveDraft();
      return;
    }
    if (event.key !== 'Enter') return;
    if (event.ctrlKey || event.metaKey) {
      event.preventDefault();
      run();
    } else if (!editor.readOnly) {
      const start = editor.selectionStart;
      const currentLine = editor.value.slice(0, start).split('\n').at(-1);
      const indentation = currentLine.match(/^\s*/)[0];
      const extraIndent = currentLine.trimEnd().endsWith(':') ? '    ' : '';
      if (indentation || extraIndent) {
        event.preventDefault();
        editor.setRangeText('\n' + indentation + extraIndent, start, editor.selectionEnd, 'end');
        saveDraft();
      }
    }
  });
  runButton.addEventListener('click', () => run());
  checkButton.addEventListener('click', () => run(true));
  stopButton.addEventListener('click', () => stopRun('Execution stopped.'));
  get('pgClear').addEventListener('click', () => { output.textContent = ''; });
  resetButton.addEventListener('click', () => {
    editor.value = workspaces[workspace].starter;
    saveDraft();
    editor.focus();
  });
  get('hubChallenges').closest('a').addEventListener('click', openChallengeLink);
  window.addEventListener('hashchange', openChallengeLink);
  showWorkspace(workspace);
  updateChallengeProgress();
  openChallengeLink();
})();
