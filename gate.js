/* Le contenu est chiffré (AES-GCM, clé dérivée du code avec PBKDF2). */
(() => {
  const lock = document.querySelector('.lock'), pins = lock.querySelector('.pins'), msg = lock.querySelector('.status');
  const bytes = b => Uint8Array.from(atob(b), c => c.charCodeAt(0));
  let code = '', busy = false;
  const paint = () => [...pins.children].forEach((p, i) => p.classList.toggle('on', i < code.length));

  async function unlock() {
    busy = true; msg.textContent = 'Ouverture…';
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
    } catch {
      msg.textContent = 'Ce n’est pas le bon code.';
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
  lock.addEventListener('click', e => { const b = e.target.closest('button'); if (b) press(b.dataset.k); });
  document.addEventListener('keydown', typed);
})();
