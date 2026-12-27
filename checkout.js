(function () {
  var BLUE = '#2563eb';
  var NAVY = '#0b2a5b';
  var BK = '/bkash.png?v=real1';
  var NG = '/nagad.png?v=real1';
  var BKI = '/bkash-icons.png?v=real1'; var NGI = '/nagad-icons.png?v=real1';
  var WL = '/wallet-icon.png?v=real1';
  var user = null;
  var method = 'bKash';
  var payType = 'instant';
  var invoice = '';
  var pack = null;
  var uid = '';   function syncUser(u) { user = u || null; if (!u) return null; try { localStorage.setItem('trust_user', JSON.stringify(u)); } catch (e) {} var n = document.querySelectorAll('.acc-name'), i; for (i = 0; i < n.length; i++) n[i].textContent = u.name || 'User'; var em = document.querySelectorAll('.acc-email'); for (i = 0; i < em.length; i++) em[i].textContent = u.email || ''; var b = document.querySelectorAll('.acc-balance'); for (i = 0; i < b.length; i++) b[i].textContent = '৳ ' + (u.balance != null ? u.balance : 0); if (u.avatar) { var a = document.querySelectorAll('.acc-avatar'); for (i = 0; i < a.length; i++) a[i].src = u.avatar; } var v = document.querySelectorAll('.acc-verified'); for (i = 0; i < v.length; i++) v[i].style.display = ''; return u; }   function fetchMe() { return fetch('/api/auth/me', { credentials: 'include', cache: 'no-store', headers: { 'Accept': 'application/json' } }).then(function (r) { return r.json(); }).then(function (j) { var u = j && (j.user || j.data || ((j.email || j.sub || j.id) ? j : null)); return syncUser(u); }).catch(function () { return null; }); }
  function esc(s) { return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;'); }
  function img(src, alt, style) { return '<img src="' + src + '" alt="' + alt + '" style="display:block;margin:0 auto;max-width:100%;object-fit:contain;background:#fff;' + style + '">'; }
  function logo() { return '<div style="text-align:center"><img src="/Main%20logo.jpg" alt="TRUST FFX" style="width:92px;height:92px;object-fit:cover;border-radius:50%;border:4px solid #fff"><div style="font-weight:900;color:' + NAVY + ';font-size:24px;margin-top:6px">TRUST FFX</div></div>'; }
  function closePage() { var d = document.getElementById('trustCheckoutPage'); if (d) d.remove(); document.body.style.overflow = ''; }
  function page(html) { closePage(); var d = document.createElement('div'); d.id = 'trustCheckoutPage'; d.setAttribute('style', 'position:fixed;inset:0;z-index:99999;overflow:auto;background:linear-gradient(180deg,#dbeafe,#f8fbff);font-family:Arial,sans-serif;padding:18px 14px 44px;box-sizing:border-box'); d.innerHTML = '<div style="max-width:520px;margin:0 auto">' + html + '</div>'; document.body.appendChild(d); document.body.style.overflow = 'hidden'; return d; }
  function head(label) { return '<div style="display:flex;align-items:center;gap:12px;margin-bottom:20px"><button id="tcBack" style="border:0;background:#fff;width:42px;height:42px;border-radius:50%;font-size:22px;color:' + NAVY + '">\u2190</button><div style="font-weight:800;color:' + NAVY + '">' + label + '</div></div>'; }
  function newInvoice() { var s = '', c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', i; for (i = 0; i < 6; i++) s += c.charAt(Math.floor(Math.random() * c.length)); return s; }
  function balance() { return user && user.balance != null ? parseFloat(user.balance) || 0 : 0; }
  function findPack() {
    if (pack) return pack;
    var el = null; document.querySelectorAll('.pk.on').forEach(function (x) { if (x.offsetParent !== null) el = x; }); if (!el) el = document.querySelector('.pk.on');
    if (el) { pack = { name: el.getAttribute('data-name') || el.innerText, price: parseFloat(el.getAttribute('data-price')) || 0 }; }
    return pack;
  }
  function findUid() {
    var ins = document.querySelectorAll('input'), i, v;
    for (i = 0; i < ins.length; i++) { v = (ins[i].value || '').trim(); if (/^[0-9]{5,}$/.test(v)) { uid = v; return v; } }
    return uid;
  }
  function loginPrompt() { location.hash = '#login'; return;
    var d = page(head('Back') + logo() + '<div style="background:#fff;border-radius:18px;padding:22px;margin-top:22px;text-align:center"><h2 style="color:' + NAVY + '">Login Required</h2><p style="color:#475569">Please login first to continue your purchase.</p><button id="tcLogin" style="background:' + BLUE + ';color:#fff;border:0;border-radius:12px;padding:14px;width:100%;font-weight:800">Login / Register</button></div>');
    d.querySelector('#tcBack').onclick = closePage;
    d.querySelector('#tcLogin').onclick = function () { closePage(); location.hash = '#login'; };
  }
  function openSelect() {
    var p = findPack(), u = findUid();
    var d = page(head('Checkout') + logo() + '<div style="display:flex;justify-content:space-between;align-items:center;margin:24px 2px 14px"><b style="color:' + NAVY + ';font-size:18px">Select Payment Method</b><span style="background:#eaf2ff;color:' + BLUE + ';font-weight:800;padding:7px 12px;border-radius:999px">BDT ' + p.price + '</span></div>' + '<div style="display:flex;gap:14px"><button data-method="bKash" style="flex:1;background:#fff;border:2px solid #dbeafe;border-radius:18px;padding:18px 10px;min-height:150px;display:flex;align-items:center;justify-content:center">' + img(BK, 'bKash', 'width:100%;height:112px;border-radius:12px') + '</button><button data-method="Nagad" style="flex:1;background:#fff;border:2px solid #dbeafe;border-radius:18px;padding:18px 10px;min-height:150px;display:flex;align-items:center;justify-content:center">' + img(NG, 'Nagad', 'width:100%;height:112px;border-radius:12px') + '</button></div>' + '<div style="background:#fff;border-radius:16px;padding:16px;margin-top:16px;color:#334155;line-height:1.7"><b style="color:' + NAVY + '">Order Summary</b><br>' + esc(p.name) + '<br>Player ID: <b>' + esc(u) + '</b><br>Total: <b style="color:' + BLUE + '">BDT ' + p.price + '</b></div>');
    d.querySelector('#tcBack').onclick = closePage;
    var btns = d.querySelectorAll('[data-method]'), i;
    for (i = 0; i < btns.length; i++) { btns[i].onclick = function () { method = this.getAttribute('data-method'); openMethod(); }; }
  }
  function nagadStrip() {
    var items = ['সেন্ড মানি', 'মোবাইল রিচার্জ', 'ক্যাশ আউট', 'পেমেন্ট', 'টিকেট', 'রেমিট্যান্স'];
    var icons = ['\u2197', '\u{1F4F1}', '\u{1F4B3}', '\u{1F4B0}', '\u{1F3F9}', '\u{1F4B8}'];
    var html = '<div style="background:#fff;padding:14px 8px 10px;display:grid;grid-template-columns:repeat(6,1fr);gap:4px;text-align:center">', i;
    for (i = 0; i < items.length; i++) { html += '<div><div style="width:42px;height:42px;margin:0 auto;border-radius:50%;background:' + (i === 0 ? '#e8f8ee' : '#fff3e8') + ';border:' + (i === 0 ? '2px solid #22c55e' : '1px solid #fed7aa') + ';display:flex;align-items:center;justify-content:center;font-size:19px">' + icons[i] + '</div><div style="font-size:10px;margin-top:5px;color:#334155">' + items[i] + '</div></div>'; }
    return html + '</div>';
  }
  function openMethod() {
    var p = findPack(), u = findUid();
    var isBk = method === 'bKash';
    var num = isBk ? '01328971290' : '01861649103';
    var ussd = isBk ? '*247#' : '*167#';
    var strip = isBk ? '<div style="background:#fff;padding:6px 0">' + img(BKI, 'bKash icons', 'width:100%;height:auto') + '</div>' : '<div style="background:#fff;padding:6px 0">' + img(NGI, 'Nagad icons', 'width:100%;height:auto') + '</div>';
    var d = page(head('পেমেন্ট') + '<div style="background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 12px 32px rgba(11,42,91,.14)"><div style="background:#fff;padding:18px 16px 10px;text-align:center">' + img(isBk ? BK : NG, method, 'width:auto;max-width:82%;height:96px') + '<div style="margin-top:8px;color:' + NAVY + ';font-weight:800">মোট টাকা: <span style="color:' + BLUE + ';font-size:20px">BDT ' + p.price + '</span></div></div>' + strip + '<div style="padding:20px 18px 22px"><div style="background:#eaf2ff;border-radius:14px;padding:15px;line-height:1.75;color:#1e3a5f"><b>সেন্ড মানি করুন</b><br>' + (isBk ? 'বিকাশ' : 'নগদ') + ' নম্বর: <b style="font-size:19px">' + num + '</b> <button id="tcCopy" style="border:0;background:' + BLUE + ';color:#fff;border-radius:8px;padding:6px 12px;font-weight:700">কপি</button><br>টাকার পরিমাণ: <b>BDT ' + p.price + '</b><br>ইনভয়েস আইডি: <b>' + invoice + '</b><br><span style="color:#64748b"> ' + ussd + ' ডায়াল করুন অথবা ' + method + ' অ্যাপ ব্যবহার করুন, সেন্ড মানি বেছে নিন, তারপর নিচে ট্রান্সজেকশন আইডি দিন।</span></div><label style="display:block;font-weight:800;color:' + NAVY + ';margin:18px 0 8px">ট্রান্সজেকশন আইডি (TrxID)</label><input id="tcTrx" placeholder="TrxID দিন" autocomplete="off" style="width:100%;box-sizing:border-box;border:2px solid #bfdbfe;border-radius:12px;padding:15px;font-size:17px;text-transform:uppercase"><div id="tcErr" style="color:#dc2626;font-weight:700;margin-top:8px;min-height:20px"></div><button id="tcVerify" style="width:100%;background:' + BLUE + ';color:#fff;border:0;border-radius:13px;padding:16px;font-size:17px;font-weight:900">পেমেন্ট যাচাই করুন</button><button id="tcChange" style="width:100%;background:#fff;color:' + BLUE + ';border:2px solid #bfdbfe;border-radius:13px;padding:13px;font-weight:800;margin-top:10px">পেমেন্ট মাধ্যম বদলান</button></div></div>');
    d.querySelector('#tcBack').onclick = openSelect;
    d.querySelector('#tcChange').onclick = openSelect;
    d.querySelector('#tcCopy').onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText(num); this.textContent = 'কপি হয়েছে'; };
    d.querySelector('#tcVerify').onclick = function () { submit(d, ''); };
  }
  function submit(d, forced) {
    var p = findPack(), u = findUid();
    var trx = forced || d.querySelector('#tcTrx').value.trim().toUpperCase();
    var err = d.querySelector('#tcErr');
    if (!forced && !/^[A-Z0-9]{6,20}$/.test(trx)) { err.textContent = 'সঠিক ট্রান্সজেকশন আইডি দিন।'; return; }
    var btn = d.querySelector('#tcVerify'); btn.disabled = true; btn.textContent = payType === 'wallet' ? 'Verifying...' : 'যাচাই হচ্ছে...';
    fetch('/api/orders', { credentials: 'include', method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pack: p.name, amount: p.price, game_uid: u, method: payType === 'wallet' ? 'Wallet' : method, trxid: trx, invoice: invoice }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) { if (!x.ok || x.j.error) throw new Error(x.j.error || (payType === 'wallet' ? 'Order failed' : 'পেমেন্ট হয়নি')); success(trx); })
      .catch(function (e) { btn.disabled = false; btn.textContent = payType === 'wallet' ? 'Verify Payment' : 'পেমেন্ট যাচাই করুন'; err.textContent = e.message || (payType === 'wallet' ? 'Something went wrong.' : 'পেমেন্ট হয়নি। আবার চেষ্টা করুন।'); });
  }
  function success(trx) {
    var p = findPack(), u = findUid();
    var d = page('<div style="text-align:center;margin-top:34px">' + logo() + '<div style="background:#fff;border-radius:20px;padding:28px 20px;margin-top:24px"><div style="font-size:58px">\u2705</div><h2 style="color:' + NAVY + '">Order Submitted!</h2><p style="color:#475569;line-height:1.7">' + esc(p.name) + '<br>Player ID: <b>' + esc(u) + '</b><br>টাকার পরিমাণ: <b>BDT ' + p.price + '</b><br>Invoice: <b>' + invoice + '</b>' + (trx ? '<br>TrxID: <b>' + esc(trx) + '</b>' : '') + '</p><button id="tcDone" style="width:100%;background:' + BLUE + ';color:#fff;border:0;border-radius:13px;padding:15px;font-weight:900">Done</button></div></div>');
    d.querySelector('#tcDone').onclick = closePage;
  }
  function walletPage() {
    var p = findPack(), u = findUid(), bal = balance();
    invoice = newInvoice();
    if (bal < p.price) {
      var d = page(head('Wallet Pay') + logo() + '<div style="background:#fff;border-radius:18px;padding:22px;margin-top:22px;text-align:center">' + img(WL, 'TRUST FFX Wallet', 'height:110px;width:auto') + '<h2 style="color:' + NAVY + '">Insufficient Wallet Balance</h2><p style="color:#475569;line-height:1.7">Your balance: <b>BDT ' + bal + '</b><br>Required: <b>BDT ' + p.price + '</b></p><button id="tcInstant" style="width:100%;background:' + BLUE + ';color:#fff;border:0;border-radius:12px;padding:15px;font-weight:900">Pay with bKash / Nagad</button></div>');
      d.querySelector('#tcBack').onclick = closePage;
      d.querySelector('#tcInstant').onclick = function () { payType = 'instant'; invoice = newInvoice(); openSelect(); };
      return;
    }
    var d2 = page(head('Wallet Pay') + logo() + '<div style="background:#fff;border-radius:18px;padding:22px;margin-top:22px;text-align:center">' + img(WL, 'TRUST FFX Wallet', 'height:110px;width:auto') + '<h2 style="color:' + NAVY + '">Confirm Wallet Payment</h2><p style="color:#475569;line-height:1.7">' + esc(p.name) + '<br>Player ID: <b>' + esc(u) + '</b><br>টাকার পরিমাণ: <b>BDT ' + p.price + '</b><br>Wallet Balance: <b>BDT ' + bal + '</b></p><div id="tcErr" style="color:#dc2626;font-weight:700;min-height:20px"></div><button id="tcVerify" style="width:100%;background:' + BLUE + ';color:#fff;border:0;border-radius:12px;padding:15px;font-weight:900">Confirm Payment</button></div>');
    d2.querySelector('#tcBack').onclick = closePage;
    d2.querySelector('#tcVerify').onclick = function () { submit(d2, 'WALLET-' + invoice); };
  }
  function openPayment() {
    var p = findPack(), u = findUid();
    var sel = null; document.querySelectorAll('.po.on[data-pay]').forEach(function (x) { if (x.offsetParent !== null) sel = x; });
    if (window.__trustPayType) payType = window.__trustPayType; else if (sel) payType = (sel.getAttribute('data-pay') || '').toLowerCase().indexOf('wallet') > -1 ? 'wallet' : 'instant';
    if (!user) {
      fetch('/api/auth/me', { credentials: 'include', cache: 'no-store', headers: { 'Accept': 'application/json' } }).then(function (r) { return r.json(); }).then(function (j) { syncUser(j && (j.user || j.data || null)); if (user) openPayment(); else (location.hash = '#login'); }).catch(function () { location.hash = '#login'; });
      return;
    }
    if (!p || !p.price) { alert('Please select a diamond pack first.'); return; }
    if (!u) { alert('Please enter your Player ID first.'); return; }
    invoice = newInvoice();
    if (payType === 'wallet') walletPage(); else openSelect();
  }
  function fix() {
    try {
      if (location.hash !== '#login') { /* Always show Buy Now; openPayment() re-checks /api/auth/me with credentials and sends logged-out users to #login */
        var ids = ['uidBuy', 'luBuy', 'evoBuy', 'memBuy', 'bBuy'], i, b;
        for (i = 0; i < ids.length; i++) { b = document.getElementById(ids[i]); if (b && /login/i.test(b.textContent)) b.textContent = 'Buy Now'; }
        var links = document.querySelectorAll('a'); for (i = 0; i < links.length; i++) { if (/^login$/i.test(links[i].textContent.trim()) && links[i].closest('main,section,div')) { links[i].textContent = 'Buy Now'; links[i].removeAttribute('href'); links[i].style.cursor = 'pointer'; } } var els = document.querySelectorAll('div,p,span');
        var els = document.querySelectorAll('div,p,span'); for (i = 0; i < els.length; i++) { if (els[i].children.length === 0 && /please login to purchase/i.test(els[i].textContent)) els[i].style.display = 'none'; }
      }
      if (document.body && !document.getElementById('tcSupport')) {
        var s = document.createElement('a');
        s.id = 'tcSupport'; s.href = 'https://wa.me/8801861649103'; s.target = '_blank'; s.rel = 'noopener';
        s.setAttribute('style', 'position:fixed;right:16px;bottom:86px;z-index:99998;background:' + BLUE + ';color:#fff;text-decoration:none;font-family:Arial,sans-serif;font-weight:800;font-size:14px;padding:12px 16px;border-radius:999px;box-shadow:0 10px 24px rgba(11,42,91,.28)');
        s.textContent = 'Support';
        document.body.appendChild(s);
      }
    } catch (e) {}
  }
  window.__trustCheckout = { openPayment: openPayment, fetchMe: fetchMe }; document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('button,a,.po,.pk,[data-pay],[data-price]') : null;
    if (!el || el.closest('#trustCheckoutPage')) return; var t = (el.innerText || '').toLowerCase(); if (t.indexOf('bkash') > -1 || t.indexOf('nagad') > -1 || t.indexOf('instant') > -1) window.__trustPayType = 'instant'; else if (t.indexOf('wallet') > -1) window.__trustPayType = 'wallet';
    if (el.classList && el.classList.contains('pk')) { pack = { name: el.getAttribute('data-name') || el.innerText, price: parseFloat(el.getAttribute('data-price')) || 0 }; return; }
    if (el.classList && el.classList.contains('po') && el.getAttribute('data-pay')) { payType = (el.getAttribute('data-pay') || '').toLowerCase().indexOf('wallet') > -1 ? 'wallet' : 'instant'; return; }
    var buyIds = ['uidBuy', 'luBuy', 'evoBuy', 'memBuy', 'bBuy', 'buyBtn'];
    if (buyIds.indexOf(el.id) > -1 || /buy now/i.test(el.innerText.trim())) { e.preventDefault(); e.stopPropagation(); openPayment(); }
  }, true);
  var st = document.createElement('style');
  st.textContent = '#uidBuy,#luBuy,#evoBuy,#memBuy,#bBuy{display:block;margin-left:auto;margin-right:auto;text-align:center}';
  document.head.appendChild(st);
  fetch('/api/auth/me', { credentials: 'include', cache: 'no-store', headers: { 'Accept': 'application/json' } }).then(function (r) { return r.json(); }).then(function (j) { syncUser(j && (j.user || j.data || null)); fix(); }).catch(function () { fix(); });
  setInterval(fix, 500); window.addEventListener('hashchange', function () { fetchMe().then(fix); }); window.addEventListener('focus', function () { fetchMe().then(fix); });
  document.addEventListener('DOMContentLoaded', fix);
  window.addEventListener('load', fix);
})();
