/* Field Lab: a tiny, deterministic visualisation. The separate playground runs Python. */
(() => {
  const badge = '<svg viewBox="0 0 44 44" width="38" height="38" aria-hidden="true"><rect x="1" y="1" width="42" height="42" rx="12" fill="#282c22"/><path d="M11 31h8v-9h8V12h7" fill="none" stroke="#f4cf7e" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="11" cy="31" r="2.3" fill="#f4cf7e"/><circle cx="34" cy="12" r="3" fill="#f4cf7e"/></svg>';
  const logo = document.querySelector('.brand .logo');
  if (logo) logo.innerHTML = badge;
  const lab = document.getElementById('fieldLab');
  if (!lab) return;
  lab.innerHTML = '<div class="fl-cap"><span><i></i> LOOP WORKBENCH</span><span>01 / 03</span></div><div class="fl-board"><svg viewBox="0 0 340 188" role="img" aria-labelledby="flBoardTitle"><title id="flBoardTitle">The rover follows three moves on a grid.</title><defs><pattern id="flGrid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#2f372c" stroke-width="1"/></pattern></defs><rect width="340" height="188" fill="url(#flGrid)"/><path d="M86 134h56V78h56" stroke="#807455" stroke-dasharray="4 6" fill="none" stroke-width="2"/><path id="flTrail" d="M86 134h56V78h56" fill="none" stroke="#f4cf7e" stroke-width="2.5" stroke-linecap="round"/><circle cx="86" cy="134" r="4" fill="#a9a18a"/><circle cx="198" cy="78" r="6" fill="none" stroke="#f4cf7e" stroke-width="1.5"/><g id="flRover"><rect x="-11" y="-9" width="22" height="18" rx="5" fill="#f4cf7e" stroke="#151912" stroke-width="2"/><path d="M-4 0h8M0-4v8" stroke="#30291a" stroke-width="1.8" stroke-linecap="round"/></g><text x="74" y="157" fill="#a9a18a" font-size="9">START</text><text x="190" y="58" fill="#d3be91" font-size="9">GOAL</text></svg></div><div class="fl-code"><pre><code><span>for</span> move <span>in</span> ["right", "up", "right"]:\n    <span>print</span>(move)</code></pre><div class="fl-steps" aria-hidden="true"><i>01</i><i>02</i><i>03</i></div></div><p id="flStatus" role="status">At the start. Step through the loop to move the rover.</p><div class="fl-controls"><button type="button" id="flNext">Next move <span aria-hidden="true">→</span></button><button type="button" id="flReset">Reset</button></div><p class="fl-note">Visual walkthrough of a fixed example. Run real Python in the playground.</p>';
  const steps = [['start',86,134],['right',142,134],['up',142,78],['right',198,78]];
  const trail = lab.querySelector('#flTrail');
  const rover = lab.querySelector('#flRover');
  const status = lab.querySelector('#flStatus');
  const next = lab.querySelector('#flNext');
  const reset = lab.querySelector('#flReset');
  const dots = [...lab.querySelectorAll('.fl-steps i')];
  let position = 0;
  const unit = trail.getTotalLength() / 3;
  trail.style.strokeDasharray = String(unit * 3 + 1);
  function showMove() {
    const [direction,x,y] = steps[position];
    rover.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    trail.style.strokeDashoffset = String(unit * (3 - position) + (position === 0 ? 1 : 0));
    dots.forEach((dot, i) => dot.dataset.done = String(i < position));
    status.textContent = position === 0 ? 'At the start. Step through the loop to move the rover.' :
      'Move ' + position + ' of 3: ' + direction + '. ' + (position === 3 ? 'The rover reached the goal.' : 'Python prints the direction.');
    next.textContent = position === 3 ? 'Replay' : 'Next move →';
    reset.disabled = position === 0;
  }
  showMove();
  next.addEventListener('click', () => { position = position === 3 ? 0 : position + 1; showMove(); });
  reset.addEventListener('click', () => { position = 0; showMove(); next.focus(); });
})();
