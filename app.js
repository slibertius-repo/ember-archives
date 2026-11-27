(() => {
  'use strict';
  const V = window.EMBER_VERSIONS || [];
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const BASE = window.EMBER_DOWNLOAD_BASE || 'downloads/';
  const dlUrl = (v) => (/^https?:/.test(BASE) ? `${BASE}v${v.version}/${v.file}` : BASE + v.file);
  const mb = (b) => (b / 1048576).toFixed(1) + ' MB';

  const total = V.reduce((n, v) => n + v.bytes, 0);
  $('#chips').innerHTML = [`${V.length} versions`, `${V[V.length - 1].version} → ${V[0].version}`, `${mb(total)} in total`, 'Windows 64-bit']
    .map((t) => `<li>${esc(t)}</li>`).join('');

  const card = (v, i) => `
    <li class="card" data-text="${esc((v.version + ' ' + v.summary + ' ' + v.notes.join(' ') + ' ' + v.origin).toLowerCase())}">
      <div class="top">
        <div>
          <h3><span class="ver">${esc(v.version)}</span>${i === 0 ? '<span class="tag new">Newest in archive</span>' : ''}<span class="tag ${v.origin}">${v.origin === 'original' ? 'Original file' : 'Rebuilt'}</span></h3>
          <p class="sum">${esc(v.summary)}</p>
        </div>
        <a class="dl" href="${esc(dlUrl(v))}" download>Download .exe<small>${mb(v.bytes)}</small></a>
      </div>
      <details>
        <summary>What’s in ${esc(v.version)}</summary>
        <ul class="notes">${v.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
      </details>
      <div class="hash">
        <span class="k">SHA-256</span><code>${esc(v.sha256)}</code>
        <button type="button" class="copy" data-hash="${esc(v.sha256)}">Copy</button>
      </div>
      <p class="meta">${esc(v.file)} · ${esc(v.date)}</p>
    </li>`;
  $('#list').innerHTML = V.map(card).join('');

  $('#list').addEventListener('click', async (e) => {
    const b = e.target.closest('.copy'); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.hash); b.textContent = 'Copied ✓'; }
    catch { const r = document.createRange(); r.selectNodeContents(b.previousElementSibling); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected'; }
    setTimeout(() => { b.textContent = 'Copy'; }, 1600);
  });

  $('#q').addEventListener('input', (e) => {
    const t = e.target.value.trim().toLowerCase(); let shown = 0;
    document.querySelectorAll('.card').forEach((c) => { const m = !t || c.dataset.text.includes(t); c.hidden = !m; if (m) shown++; });
    $('#empty').hidden = shown > 0;
  });
})();
