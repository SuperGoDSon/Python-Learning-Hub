const runtimeUrl = 'https://cdn.jsdelivr.net/pyodide/v0.29.5/full/';
let runtimePromise;
let currentId;
let inputLines = [];
let inputIndex = 0;
let outputCount = 0;
let loading = false;

function send(type, data = {}) {
  self.postMessage({ id: currentId, type, ...data });
}

function write(text, kind = 'pg-line') {
  if (loading) return;
  const limit = 120;
  if (outputCount < limit) {
    const value = String(text);
    send('output', { text: value.length > 4000 ? value.slice(0, 4000) + '…' : value, kind });
  } else if (outputCount === limit) {
    send('output', { text: 'Further program output was truncated.', kind: 'pg-err' });
  }
  outputCount++;
}

async function initialize() {
  loading = true;
  try {
    const { loadPyodide } = await import(runtimeUrl + 'pyodide.mjs');
    const py = await loadPyodide({
      indexURL: runtimeUrl,
      stdin: () => inputLines[inputIndex++] ?? null,
      stdout: (text) => write(text),
      stderr: (text) => write(text, 'pg-err'),
    });
    return { py, version: py.runPython('import sys; sys.version.split()[0]') };
  } finally {
    loading = false;
  }
}

self.onmessage = async ({ data: { id, code, input, cases } }) => {
  currentId = id;
  inputLines = input ? input.split(/\r?\n/) : [];
  inputIndex = 0;
  outputCount = 0;

  let runtime;
  try {
    runtimePromise ||= initialize();
    runtime = await runtimePromise;
  } catch {
    runtimePromise = null;
    send('load-error', { text: 'Could not load Python. Check your connection and run again to retry.' });
    return;
  }

  const { py, version } = runtime;
  send('ready', { version });

  const makeDict = py.globals.get('dict');
  const globals = makeDict([['__name__', '__main__']]);
  makeDict.destroy();
  try {
    const result = await py.runPythonAsync(code, { globals, filename: 'main.py' });
    try {
      if (result !== undefined && result !== null) write('=> ' + String(result), 'pg-res');
    } finally {
      if (result instanceof py.ffi.PyProxy) result.destroy();
    }

    let passed = 0;
    for (const [label, test] of cases) {
      let success;
      try {
        success = py.runPython('True if (' + test + ') else False', { globals, filename: 'challenge.py' });
      } catch (error) {
        send('output', { text: 'FAIL · ' + label + '\n' + String(error.message || error).slice(0, 4000), kind: 'pg-err' });
        continue;
      }
      if (success) passed++;
      send('output', { text: (success ? 'PASS · ' : 'FAIL · ') + label, kind: success ? 'pg-res' : 'pg-err' });
    }
    send('complete', { passed, total: cases.length });
  } catch (error) {
    send('error', { text: String(error.message || error).slice(0, 4000) });
  } finally {
    globals.destroy();
  }
};
