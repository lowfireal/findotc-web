// Плашка cookie: реклама Google загружается только после согласия.
(() => {
  const PUB = 'ca-pub-2867147929914791', KEY = 'ads-consent';
  const T = {
    ru: ['Здесь есть реклама Google. С вашего согласия Google использует cookie. Без согласия реклама не загружается.', 'Принять', 'Отклонить', 'Подробнее', 'Настройки cookie', '/privacy/'],
    bg: ['Тук има реклами на Google. С ваше съгласие Google използва бисквитки. Без съгласие рекламите не се зареждат.', 'Приемам', 'Отказвам', 'Повече', 'Настройки за бисквитки', '/bg/privacy/'],
    en: ['This page has Google ads. With your consent Google uses cookies. Without it no ads are loaded.', 'Accept', 'Decline', 'More', 'Cookie settings', '/en/privacy/'],
  };
  const t = () => T[document.documentElement.lang.slice(0, 2)] || T.en;
  const get = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const set = (v) => { try { localStorage.setItem(KEY, v); } catch {} };
  let loaded = false, box = null, again = null;
  function load() {
    if (loaded) return;
    loaded = true;
    const s = document.createElement('script');
    s.async = true; s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + PUB;
    document.head.appendChild(s);
  }
  function choose(v) {
    set(v); box.remove(); box = null;
    if (v === 'yes') load(); else if (loaded) location.reload();
  }
  function el(tag, css, text) { const e = document.createElement(tag); e.style.cssText = css; if (text) e.textContent = text; return e; }
  function show() {
    box?.remove();
    const [msg, yes, no, more, , href] = t();
    box = el('div', 'position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483646;max-width:520px;margin:0 auto;box-sizing:border-box;padding:14px 16px;border-radius:12px;background:#fff;color:#141414;border:2px solid #141414;box-shadow:0 8px 30px rgba(0,0,0,.25);font:15px/1.45 system-ui,sans-serif;text-align:left');
    box.className = 'consent'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Cookie');
    const p = el('p', 'margin:0 0 10px;color:#141414', msg + ' ');
    const a = el('a', 'color:inherit;text-decoration:underline', more);
    a.href = 'https://davlado.findotc.space' + href; a.target = '_blank'; a.rel = 'noopener';
    p.appendChild(a);
    const row = el('div', 'display:flex;gap:8px');
    for (const [label, v] of [[no, 'no'], [yes, 'yes']]) {
      const b = el('button', 'flex:1;min-height:44px;margin:0;border-radius:8px;border:2px solid #141414;background:#fff;color:#141414;font:600 15px system-ui,sans-serif;cursor:pointer', label);
      b.type = 'button'; b.onclick = () => choose(v); row.appendChild(b);
    }
    box.append(p, row);
    document.body.appendChild(box);
  }
  function start() {
    const style = document.createElement('style');
    style.textContent = '@media print{.consent{display:none!important}}:fullscreen .consent,body.presenting .consent{display:none!important}';
    document.head.appendChild(style);
    again = el('button', 'background:none;border:0;padding:8px;margin:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer', t()[4]);
    again.type = 'button'; again.className = 'consent-again'; again.onclick = show;
    (document.querySelector('footer') || document.body).appendChild(again);
    new MutationObserver(() => { again.textContent = t()[4]; if (box) show(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    if (get() === 'yes') load(); else if (get() !== 'no') show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
