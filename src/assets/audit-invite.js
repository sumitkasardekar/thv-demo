/* Free website check invite, shown on sample websites only (not on www, not inside compare frames).
   A small corner card, never a blocking modal. It appears once per browser session after the visitor
   has looked around for a while, and stays away for 30 days once closed. The address field only
   opens the real form on www.theharsmitventures.com/free-audit (one form, no copy here, nothing sent from this page). */
(function () {
  'use strict';
  var KEY = 'thvAuditInvite', AUDIT = 'https://www.theharsmitventures.com/free-audit', WAIT_MS = 20000, DAYS = 30;
  try {
    if (window.self !== window.top || document.documentElement.classList.contains('framed')) return;
    if (sessionStorage.getItem(KEY) === 'seen') return;
    var until = +localStorage.getItem(KEY) || 0;
    if (until > Date.now()) return;
  } catch (e) { return; }

  var parts = location.pathname.split('/').filter(Boolean), slug = parts[0] || 'sample';
  var css = '' +
    '.thvai{position:fixed;left:18px;bottom:18px;z-index:40;width:340px;max-width:calc(100vw - 36px);box-sizing:border-box;' +
    'background:#fff;color:#14213d;border:1px solid rgba(20,33,61,.12);border-radius:16px;padding:16px 16px 14px;' +
    'box-shadow:0 18px 50px -12px rgba(0,0,0,.35);font:14px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;' +
    'transform:translateY(16px);opacity:0;transition:transform .3s ease,opacity .3s ease}' +
    '.thvai.on{transform:none;opacity:1}' +
    '.thvai *{box-sizing:border-box}' +
    '.thvai-h{display:flex;align-items:center;gap:10px;margin:0 34px 8px 0}' +
    '.thvai-h img{height:30px;width:auto;flex:none}' +
    '.thvai-t{font-weight:700;font-size:16px;line-height:1.3;margin:0}' +
    '.thvai-p{margin:0 0 10px;font-size:14px;color:#3d4a63}' +
    '.thvai-x{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:20px;line-height:1;cursor:pointer;border-radius:10px}' +
    '.thvai-x:hover,.thvai-x:focus-visible{background:rgba(20,33,61,.08)}' +
    '.thvai-f{display:flex;gap:8px;flex-wrap:wrap}' +
    '.thvai-f label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}' +
    '.thvai-f input{flex:1 1 170px;min-width:0;height:44px;padding:0 12px;border:1px solid rgba(20,33,61,.25);border-radius:10px;font:inherit;font-size:16px;color:inherit;background:transparent}' +
    '.thvai-f input::placeholder{color:#6b7280}' +
    '.thvai-f input:focus{outline:3px solid #1d4ed8;outline-offset:1px}' +
    '.thvai-x:focus-visible,.thvai-f button:focus-visible{outline:3px solid #1d4ed8;outline-offset:2px}' +
    '.thvai-f button{flex:1 0 auto;height:44px;padding:0 16px;border:0;border-radius:10px;background:#1d4ed8;color:#fff;font:inherit;font-weight:700;cursor:pointer}' +
    '.thvai-f button:hover{background:#1e40af}' +
    '.thvai-e{margin:6px 0 0;color:#b42318;font-size:13px}' +
    '.thvai-n{margin:8px 0 0;font-size:12px;color:#5b6780}' +
    '@media (prefers-color-scheme:dark){.thvai{background:#111a2e;color:#e8edf7;border-color:rgba(255,255,255,.14)}' +
    '.thvai-p{color:#c3cbdb}.thvai-n{color:#9aa6bd}.thvai-e{color:#fda29b}.thvai-f input{border-color:rgba(255,255,255,.28)}' +
    '.thvai-f input::placeholder{color:#9aa6bd}.thvai-f input:focus{outline-color:#8cb8ff}' +
    '.thvai-x:focus-visible,.thvai-f button:focus-visible{outline-color:#8cb8ff}' +
    '.thvai-x:hover,.thvai-x:focus-visible{background:rgba(255,255,255,.1)}.thvai-h img{background:#fff;border-radius:6px;padding:2px 4px}}' +
    '@media (max-width:600px){.thvai{left:12px;right:12px;bottom:74px;width:auto;max-width:none;padding:14px 14px 12px}}' +
    // one corner card at a time: the card sits above the chat button, and steps aside while the level tip or chat is open
    '@media (min-width:601px){.thvai.up{bottom:86px}}' +
    'body:has(.tnudge:not([hidden])) .thvai,body:has(.chatpanel:not([hidden])) .thvai{display:none}' +
    '@media (prefers-reduced-motion:reduce){.thvai{transition:none}}' +
    '@media print{.thvai{display:none}}';

  function close(remember) {
    var c = document.querySelector('.thvai');
    if (c) c.remove();
    try {
      sessionStorage.setItem(KEY, 'seen');
      if (remember) localStorage.setItem(KEY, String(Date.now() + DAYS * 864e5));
    } catch (e) {}
    document.removeEventListener('keydown', onKey);
  }
  function onKey(e) { if (e.key === 'Escape') close(true); }

  function clean(v) {
    v = (v || '').trim().replace(/\s+/g, '');
    if (!v) return '';
    if (!/^https?:\/\//i.test(v)) v = 'https://' + v;
    try {
      var u = new URL(v);
      if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(u.hostname)) return '';
      return u.hostname.replace(/^www\./i, '') + (u.pathname !== '/' ? u.pathname : '');
    } catch (e) { return ''; }
  }

  function show() {
    if (document.querySelector('.thvai') || document.hidden) return;
    try { if (sessionStorage.getItem(KEY) === 'seen') return; } catch (e) {}
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var c = document.createElement('aside');
    c.className = 'thvai';
    c.setAttribute('aria-labelledby', 'thvai-t');
    c.innerHTML =
      '<button type="button" class="thvai-x" aria-label="Close">&times;</button>' +
      '<div class="thvai-h"><img src="/assets/thv-logo.webp" alt="The Harsmit Ventures" width="57" height="30"></div>' +
      '<p class="thvai-t" id="thvai-t">Already have a website?</p>' +
      '<p class="thvai-p">Get a free check of your own website: speed, Google search, security and mobile. The report comes to your email.</p>' +
      '<form class="thvai-f" novalidate><label for="thvai-u">Your website address</label>' +
      '<input id="thvai-u" name="url" type="text" inputmode="url" autocomplete="url" autocapitalize="off" spellcheck="false" placeholder="yourbusiness.com">' +
      '<button type="submit">Check my website</button></form>' +
      '<p class="thvai-e" role="alert" hidden>Please enter a website address, like yourbusiness.com</p>' +
      '<p class="thvai-n">Free. Opens on theharsmitventures.com</p>';
    if (document.querySelector('.chatbub')) c.classList.add('up');
    // placed after the site header, so keyboard users reach it near the top of the page instead of after the footer
    var hdr = document.querySelector('header.top');
    if (hdr && hdr.parentNode === document.body) hdr.after(c); else document.body.appendChild(c);
    requestAnimationFrame(function () { requestAnimationFrame(function () { c.classList.add('on'); }); });
    try { sessionStorage.setItem(KEY, 'seen'); } catch (e) {}

    c.querySelector('.thvai-x').addEventListener('click', function () { close(true); });
    document.addEventListener('keydown', onKey);
    c.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = c.querySelector('input'), err = c.querySelector('.thvai-e'), url = clean(inp.value);
      if (!url) { err.hidden = false; inp.setAttribute('aria-invalid', 'true'); inp.focus(); return; }
      var q = '?url=' + encodeURIComponent(url) + '&utm_source=demo&utm_medium=popup&utm_campaign=' + encodeURIComponent(slug);
      window.open(AUDIT + q, '_blank', 'noopener');
      close(true);
    });
    if (window.va) window.va('event', { name: 'audit_invite_shown' });
  }

  // Show after the visitor has spent a while here or scrolled well down, whichever comes first.
  var timer = setTimeout(show, WAIT_MS);
  function onScroll() {
    var h = document.documentElement;
    if (h.scrollTop + innerHeight > h.scrollHeight * 0.6) { clearTimeout(timer); removeEventListener('scroll', onScroll); setTimeout(show, 1500); }
  }
  addEventListener('scroll', onScroll, { passive: true });
})();
