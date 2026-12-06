/* Tombol unduh CV (PDF): pertama mencoba mengambil file dari assets/,
   bila gagal (404 di hosting atau diblokir file://) memakai data PDF
   yang tertanam di cv-data.js, lalu memicu unduhan langsung. */
(function () {
  var CV_PATH = 'assets/CV-Ahmad-Ziyan-Habibulloh.pdf';

  function toast(msg) {
    var box = document.getElementById('toast-container');
    if (!box) { console.info(msg); return; }
    var item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = msg;
    box.appendChild(item);
    requestAnimationFrame(function () { item.classList.add('show'); });
    setTimeout(function () {
      item.classList.remove('show');
      setTimeout(function () { item.remove(); }, 350);
    }, 2600);
  }

  function b64ToBlob(b64) {
    var bin = atob(b64);
    var len = bin.length;
    var bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: 'application/pdf' });
  }

  function saveBlob(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  async function downloadCv(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    var name = window.CV_PDF_NAME || 'CV-Ahmad-Ziyan-Habibulloh.pdf';
    var blob = null;
    try {
      var res = await fetch(CV_PATH, { cache: 'no-store' });
      if (res.ok) blob = await res.blob();
    } catch (e) { blob = null; }
    if (!blob && window.CV_PDF_B64) blob = b64ToBlob(window.CV_PDF_B64);
    if (!blob) { toast('CV (PDF) belum tersedia. Hubungi pemilik situs.'); return; }
    saveBlob(blob, name);
    toast('CV (PDF) sedang diunduh…');
  }

  function bind() {
    var buttons = document.querySelectorAll('[data-cv-download]');
    Array.prototype.forEach.call(buttons, function (el) {
      el.addEventListener('click', downloadCv);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
