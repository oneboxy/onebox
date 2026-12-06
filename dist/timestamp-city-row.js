(function () {
  'use strict';
  const placeCityRow = () => {
    const content = document.querySelector('.dev-workbench.dev-timestamp .dev-timestamp-content');
    const page = document.querySelector('.dev-tools-page.dev-is-fullscreen');
    const onePage = Boolean(content);
    page?.classList.toggle('dev-timestamp-one-page', onePage);
    if (!content) return;
    const liveOutput = content.querySelector('[data-dev-live-output]');
    const refreshedCityRow = liveOutput?.querySelector('.dev-timestamp-world-result');
    if (refreshedCityRow) {
      content.querySelectorAll(':scope > .dev-timestamp-world-result').forEach((row) => {
        if (row !== refreshedCityRow) row.remove();
      });
      content.appendChild(refreshedCityRow);
      return;
    }
    const cityRow = content.querySelector('.dev-timestamp-world-result');
    if (cityRow && cityRow.parentElement !== content) content.appendChild(cityRow);
  };
  const observer = new MutationObserver(() => requestAnimationFrame(placeCityRow));
  observer.observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeCityRow, { once: true });
  else placeCityRow();
})();
