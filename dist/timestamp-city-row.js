(function () {
  'use strict';
  let selectedCountryKey = '';

  const syncMobileCountryPicker = (list, matrix) => {
    const cards = [...matrix.querySelectorAll(':scope > .dev-timestamp-country-card[data-dev-country-card]')];
    if (!cards.length) return;
    let picker = list.querySelector(':scope > .dev-timestamp-country-switcher');
    if (!picker) {
      picker = document.createElement('div');
      picker.className = 'dev-timestamp-country-switcher';
      picker.setAttribute('role', 'tablist');
      picker.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Choose a country' : '选择国家');
      list.insertBefore(picker, matrix);
    }

    const isMobile = window.matchMedia ? window.matchMedia('(max-width: 760px)').matches : window.innerWidth <= 760;
    picker.hidden = !isMobile;
    if (!isMobile) {
      cards.forEach((card) => card.classList.remove('is-mobile-country-hidden'));
      return;
    }

    const signature = cards.map((card) => {
      const header = card.querySelector('.dev-timestamp-country-header-cell');
      return [card.dataset.devCountryCard, header?.querySelector('.dev-timestamp-country-name')?.textContent?.trim() || '', header?.querySelector('.dev-timestamp-country-flag')?.textContent?.trim() || ''].join('|');
    }).join('||');
    if (picker.dataset.signature !== signature) {
      picker.replaceChildren();
      for (const card of cards) {
        const header = card.querySelector('.dev-timestamp-country-header-cell');
        const key = card.dataset.devCountryCard;
        const name = header?.querySelector('.dev-timestamp-country-name')?.textContent?.trim() || key;
        const flag = header?.querySelector('.dev-timestamp-country-flag')?.textContent?.trim() || '';
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'dev-timestamp-country-select';
        button.dataset.countrySelect = key;
        button.setAttribute('role', 'tab');
        button.setAttribute('aria-selected', 'false');
        button.tabIndex = -1;
        button.setAttribute('aria-label', name);
        const flagNode = document.createElement('span');
        flagNode.className = 'dev-timestamp-country-select-flag';
        flagNode.setAttribute('aria-hidden', 'true');
        flagNode.textContent = flag;
        const nameNode = document.createElement('span');
        nameNode.className = 'dev-timestamp-country-select-name';
        nameNode.textContent = name;
        button.append(flagNode, nameNode);
        picker.append(button);
      }
      picker.dataset.signature = signature;
    }

    if (!cards.some((card) => card.dataset.devCountryCard === selectedCountryKey)) {
      selectedCountryKey = cards[0].dataset.devCountryCard;
    }
    picker.querySelectorAll('.dev-timestamp-country-select').forEach((button) => {
      const active = button.dataset.countrySelect === selectedCountryKey;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    cards.forEach((card) => {
      const active = card.dataset.devCountryCard === selectedCountryKey;
      card.classList.toggle('is-mobile-country-hidden', !active);
    });
  };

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
    } else {
      const cityRow = content.querySelector('.dev-timestamp-world-result');
      if (cityRow && cityRow.parentElement !== content) content.appendChild(cityRow);
    }

    const list = content.querySelector('.dev-timestamp-country-list');
    const matrix = list?.querySelector('.dev-timestamp-country-matrix');
    if (list && matrix) syncMobileCountryPicker(list, matrix);
  };

  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('.dev-timestamp-country-select[data-country-select]');
    if (!button) return;
    event.preventDefault();
    selectedCountryKey = button.dataset.countrySelect || '';
    const list = button.closest('.dev-timestamp-country-list');
    const matrix = list?.querySelector('.dev-timestamp-country-matrix');
    if (list && matrix) syncMobileCountryPicker(list, matrix);
  });

  const observer = new MutationObserver(() => requestAnimationFrame(placeCityRow));
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('resize', placeCityRow, { passive: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeCityRow, { once: true });
  else placeCityRow();
})();
