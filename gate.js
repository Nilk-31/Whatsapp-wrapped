/* Le contenu est chiffré (AES-GCM, clé dérivée du code avec PBKDF2). */
(() => {
  const lock = document.querySelector('.lock'), pins = lock.querySelector('.pins'), msg = lock.querySelector('.status');
  const bytes = b => Uint8Array.from(atob(b), c => c.charCodeAt(0));
  let code = '', busy = false;
  const paint = () => [...pins.children].forEach((p, i) => p.classList.toggle('on', i < code.length));

  async function unlock() {
    busy = true; msg.textContent = 'Ouverture…';
    await new Promise(done => setTimeout(done, 60)); // laisse le 6e point s’afficher
    try {
      const { salt, iv, data, iterations } = window.PAYLOAD;
      const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(salt), iterations }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      const clear = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(iv) }, key, bytes(data));
      const script = document.createElement('script');
      script.textContent = new TextDecoder().decode(clear);
      document.body.append(script);
      document.querySelector('.experience').inert = false;
      lock.classList.add('open'); document.removeEventListener('keydown', typed);
      setTimeout(() => lock.remove(), 700);
    } catch (error) {
      msg.textContent = error.name === 'OperationError' ? 'Ce n’est pas le bon code.' : 'Ouvre ce lien directement dans Safari.';
      pins.classList.remove('wrong'); void pins.offsetWidth; pins.classList.add('wrong');
      code = ''; paint(); busy = false;
    }
  }
  function press(key) {
    if (busy) return;
    if (key === '⌫') code = code.slice(0, -1);
    else if (code.length < 6) { code += key; msg.textContent = ''; }
    paint();
    if (code.length === 6) unlock();
  }
  function typed(e) {
    if (/^\d$/.test(e.key)) press(e.key);
    if (e.key === 'Backspace') press('⌫');
  }
  const hit = b => { b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 140); press(b.dataset.k); };
  lock.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b && e.button === 0) { e.preventDefault(); hit(b); } });
  lock.addEventListener('click', e => { const b = e.target.closest('button'); if (b && e.detail === 0) hit(b); }); // clavier, VoiceOver
  // pas de zoom ni de défilement sur l’écran du code
  ['touchmove', 'dblclick', 'gesturestart'].forEach(type => lock.addEventListener(type, e => e.preventDefault(), { passive: false }));
  document.addEventListener('keydown', typed);
})();
