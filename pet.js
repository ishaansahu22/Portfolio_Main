(() => {
  const arena = document.getElementById('pet-arena');
  const pet = document.getElementById('ascii-pet');
  const target = document.getElementById('pet-target');
  const dialogue = document.getElementById('pet-dialogue');
  const choices = document.getElementById('pet-choices');
  const scenes = {
    start: ['Hi, stranger. What brings you to IS City?', [['Just exploring', 'explore'], ['I am hiring', 'hire']]],
    explore: ['Nice. This city runs on coffee and code. Want the project tour?', [['Show me', 'projects'], ['Are you hiring?', 'hire']]],
    hire: ['Looking for talent? Ishaan builds software and AI applications. Interested?', [['View projects', 'projects'], ['Get in touch', 'contact']]],
    projects: ['RAG assistants, health models, and web apps live here. Take a look!', [['View projects', '#projects'], ['Ask about hiring', 'hire']]],
    contact: ['The contact desk is open. Send Ishaan a message!', [['Contact Ishaan', '#contact'], ['Start over', 'start']]]
  };
  function speak(key) {
    if (key.startsWith('#')) { document.querySelector('.nav-links a[href="' + key + '"]')?.click(); return; }
    if (!dialogue || !choices || !scenes[key]) return;
    const [message, options] = scenes[key];
    dialogue.textContent = 'Pet: ' + message;
    choices.replaceChildren();
    options.forEach(([label, next]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', () => speak(next));
      choices.appendChild(button);
    });
  }
  speak('start');
  if (!arena || !pet || !target || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let x = .5, y = .5, tx = .5, ty = .5, frame = 0, last = 0, raf = 0, active = false;
  function draw(time) {
    const dt = Math.min(32, time - (last || time));
    last = time;
    const dx = tx - x, dy = ty - y;
    const distance = Math.hypot(dx, dy);
    if (distance > .005) {
      const step = Math.min(1, dt * .006);
      x += dx * step;
      y += dy * step;
    }
    const mouth = Math.floor(time / 160) % 2;
    pet.textContent = mouth ? '\u15e7' : '\u25cf';
    pet.style.left = (x * 100) + '%';
    pet.style.top = (y * 100) + '%';
    pet.style.transform = 'translate(-50%,-50%) scaleX(' + (dx < 0 ? -1 : 1) + ')';
    if (active) raf = requestAnimationFrame(draw);
    else raf = 0;
  }
  function follow(event) {
    const rect = arena.getBoundingClientRect();
    tx = Math.max(.09, Math.min(.91, (event.clientX - rect.left) / rect.width));
    ty = Math.max(.15, Math.min(.85, (event.clientY - rect.top) / rect.height));
    target.style.left = (tx * 100) + '%';
    target.style.top = (ty * 100) + '%';
    target.style.opacity = '1';
    active = true;
    if (!raf) { last = 0; raf = requestAnimationFrame(draw); }
  }
  function stop() {
    active = false;
    target.style.opacity = '0';
  }
  arena.addEventListener('pointermove', follow, { passive: true });
  arena.addEventListener('pointerdown', follow, { passive: true });
  arena.addEventListener('pointerleave', stop);
  arena.addEventListener('pointerup', event => { if (event.pointerType !== 'mouse') stop(); });
  arena.addEventListener('pointercancel', stop);
})();
