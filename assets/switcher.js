/**
 * Shared Site Footer + Floating Style Switcher Bar
 * Injected into all 12 style pages in /styles/*.html.
 * Supports both local file:// preview and https://www1.digitalpradesh.com/<design-name>.
 */
(function () {
  if (!window.PORTFOLIO_DATA) return;
  const data = window.PORTFOLIO_DATA;
  const styles = data.styles;
  const isLocal = data.isLocalFile;
  const pathParts = window.location.pathname.split('/').filter(Boolean);
  const lastSeg = (pathParts.pop() || '').replace(/\.html$/i, '');

  function styleHref(id) {
    return isLocal ? `${id}.html` : `/${id}`;
  }
  const hubHref = isLocal ? '../index.html' : '/';

  // 1. Inject universal semantic Footer across all 12 style pages
  const footer = document.createElement('footer');
  footer.id = 'isrg-global-footer';
  footer.setAttribute('aria-label', 'Portfolio Footer');
  footer.innerHTML = `
    <style>
      #isrg-global-footer {
        margin-top: 56px;
        padding: 40px 24px 96px;
        background: rgba(9, 13, 22, 0.94);
        color: #e2e8f0;
        border-top: 1px solid rgba(255, 255, 255, 0.14);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 13px;
        line-height: 1.6;
        position: relative;
        z-index: 10;
      }
      #isrg-global-footer .igf-inner {
        max-width: 1140px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: 1.3fr 1fr 1.4fr;
        gap: 28px;
      }
      #isrg-global-footer h4 {
        color: #ffffff;
        font-size: 13px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        margin-bottom: 10px;
      }
      #isrg-global-footer p {
        color: #94a3b8;
        font-size: 13px;
      }
      #isrg-global-footer a {
        color: #cbd5e1;
        text-decoration: none;
        transition: color 0.18s ease;
      }
      #isrg-global-footer a:hover {
        color: #38bdf8;
      }
      #isrg-global-footer .igf-links {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      #isrg-global-footer .igf-styles {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px 14px;
      }
      #isrg-global-footer .igf-bottom {
        max-width: 1140px;
        margin: 28px auto 0;
        padding-top: 18px;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 10px;
        color: #64748b;
        font-size: 12px;
      }
      @media (max-width: 780px) {
        #isrg-global-footer .igf-inner { grid-template-columns: 1fr; }
      }
    </style>
    <div class="igf-inner">
      <div>
        <h4>Isrg Rajan</h4>
        <p>Software Engineer, Entrepreneur &amp; Digital Publisher based in New Delhi, India. Founder &amp; Editor of Digital Pradesh and President of Sarthaq Future Federation.</p>
        <p style="margin-top:8px;"><a href="${hubHref}">&larr; Back to 12-Style Gallery Hub</a></p>
      </div>
      <div>
        <h4>Social &amp; Ventures</h4>
        <div class="igf-links">
          <a href="https://x.com/isrgrajan" target="_blank" rel="noopener">X (Twitter): @isrgrajan</a>
          <a href="https://github.com/RatioJuris" target="_blank" rel="noopener">GitHub: @RatioJuris</a>
          <a href="https://profiles.wordpress.org/isrgrajan" target="_blank" rel="noopener">WordPress.org: @isrgrajan</a>
          <a href="https://isrgrajan.com" target="_blank" rel="noopener">Digital Pradesh (isrgrajan.com)</a>
          <a href="https://sarthaq.org" target="_blank" rel="noopener">Sarthaq Future Federation</a>
        </div>
      </div>
      <div>
        <h4>Explore All 12 Design Styles</h4>
        <div class="igf-styles">
          ${styles.map((s) => `<a href="${styleHref(s.id)}">${s.name}</a>`).join('')}
        </div>
      </div>
    </div>
    <div class="igf-bottom">
      <span>&copy; 2026 Isrg Rajan. All rights reserved.</span>
      <span>Hosted at www1.digitalpradesh.com</span>
    </div>
  `;
  document.body.appendChild(footer);

  // 2. Inject floating Style Switcher Bar
  const bar = document.createElement('div');
  bar.id = 'client-style-switcher';
  bar.setAttribute('aria-label', 'Design Style Switcher');

  const styleOptions = styles
    .map((s) => {
      const selected = s.id === lastSeg ? 'selected' : '';
      return `<option value="${styleHref(s.id)}" ${selected}>${s.name}</option>`;
    })
    .join('');

  const currentIdx = styles.findIndex((s) => s.id === lastSeg);
  const prevStyle = currentIdx > 0 ? styles[currentIdx - 1] : styles[styles.length - 1];
  const nextStyle = currentIdx >= 0 && currentIdx < styles.length - 1 ? styles[currentIdx + 1] : styles[0];

  bar.innerHTML = `
    <style>
      #client-style-switcher {
        position: fixed;
        bottom: 16px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 99999;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        background: rgba(15, 23, 42, 0.9);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        color: #f8fafc;
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 9999px;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 13px;
        line-height: 1;
        max-width: calc(100vw - 24px);
      }
      #client-style-switcher a,
      #client-style-switcher select {
        color: #f8fafc;
        text-decoration: none;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 9999px;
        padding: 6px 12px;
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        transition: background 0.18s ease;
        white-space: nowrap;
      }
      #client-style-switcher a:hover,
      #client-style-switcher select:hover {
        background: rgba(255, 255, 255, 0.18);
      }
      #client-style-switcher select {
        appearance: none;
        -webkit-appearance: none;
        padding-right: 26px;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23f8fafc' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 9px center;
      }
      #client-style-switcher select option { background: #0f172a; color: #f8fafc; }
      #client-style-switcher .css-badge { font-size: 11px; color: #94a3b8; padding: 0 4px; display: none; }
      @media (min-width: 640px) { #client-style-switcher .css-badge { display: inline-block; } }
    </style>
    <a href="${hubHref}" title="Back to Client Showcase Hub">Gallery Hub</a>
    <span class="css-badge">|</span>
    <a href="${styleHref(prevStyle.id)}" title="Previous: ${prevStyle.name}">&larr;</a>
    <select aria-label="Choose UI Style" onchange="if(this.value) window.location.href=this.value">
      ${styleOptions}
    </select>
    <a href="${styleHref(nextStyle.id)}" title="Next: ${nextStyle.name}">&rarr;</a>
  `;

  document.body.appendChild(bar);
})();
