(function () {
  'use strict';
  let selectedCountryKey = '';
  let mobileCountryPickerInitialized = false;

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
        button.title = name;
        const sourceFlag = header?.querySelector('.dev-timestamp-country-flag');
        const flagNode = sourceFlag ? sourceFlag.cloneNode(true) : document.createElement('span');
        flagNode.classList.add('dev-timestamp-country-select-flag');
        flagNode.setAttribute('aria-hidden', 'true');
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
    if (list && matrix) {
      syncMobileCountryPicker(list, matrix);
      bindCountrySwipe(matrix);
      if (!mobileCountryPickerInitialized && selectedCountryKey) {
        expandCountry(matrix, selectedCountryKey);
        mobileCountryPickerInitialized = true;
      }
    }
  };

  const findCountryCard = (matrix, key) =>
    [...matrix.querySelectorAll(':scope > .dev-timestamp-country-card[data-dev-country-card]')]
      .find((card) => card.dataset.devCountryCard === key);

  const expandCountry = (matrix, key) => {
    const card = findCountryCard(matrix, key);
    const header = card?.querySelector('.dev-timestamp-country-header-cell');
    if (header?.dataset.devCitiesCollapsed === 'true') {
      header.querySelector('.dev-timestamp-country-flag-button')?.click();
    }
  };

  const scrollCountryTabIntoView = (button) => {
    const picker = button.closest('.dev-timestamp-country-switcher');
    if (!picker) return;
    const pickerRect = picker.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const buttonLeft = buttonRect.left - pickerRect.left + picker.scrollLeft;
    const left = buttonLeft - (picker.clientWidth - buttonRect.width) / 2;
    picker.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  };

  const selectCountry = (button) => {
    const nextKey = button.dataset.countrySelect || '';
    const changed = nextKey !== selectedCountryKey;
    selectedCountryKey = nextKey;
    const list = button.closest('.dev-timestamp-country-list');
    const matrix = list?.querySelector('.dev-timestamp-country-matrix');
    if (list && matrix) {
      syncMobileCountryPicker(list, matrix);
      if (changed) expandCountry(matrix, nextKey);
      requestAnimationFrame(() => scrollCountryTabIntoView(button));
    }
  };

  const bindCountrySwipe = (matrix) => {
    if (matrix.dataset.countrySwipeBound === 'true') return;
    matrix.dataset.countrySwipeBound = 'true';
    let start = null;
    let horizontalDrag = false;
    const settle = () => {
      matrix.style.transition = 'transform 180ms cubic-bezier(.22,.61,.36,1)';
      matrix.style.transform = 'translate3d(0,0,0)';
      window.setTimeout(() => {
        matrix.style.removeProperty('transition');
        matrix.style.removeProperty('transform');
      }, 210);
    };
    matrix.addEventListener('touchstart', (event) => {
      if (event.touches.length !== 1) { start = null; return; }
      const touch = event.touches[0];
      start = { x: touch.clientX, y: touch.clientY };
      horizontalDrag = false;
      matrix.style.removeProperty('transition');
    }, { passive: true });
    matrix.addEventListener('touchmove', (event) => {
      if (!start || event.touches.length !== 1) return;
      const touch = event.touches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (!horizontalDrag && Math.abs(dx) > 7 && Math.abs(dx) > Math.abs(dy) * 1.15) horizontalDrag = true;
      if (!horizontalDrag) return;
      matrix.style.transform = 'translate3d(' + dx + 'px,0,0)';
    }, { passive: true });
    matrix.addEventListener('touchend', (event) => {
      if (!start || event.changedTouches.length !== 1) { start = null; settle(); return; }
      const touch = event.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      start = null;
      const isHorizontalSwipe = horizontalDrag && Math.abs(dx) >= 46 && Math.abs(dx) > Math.abs(dy) * 1.25;
      horizontalDrag = false;
      if (!isHorizontalSwipe) { settle(); return; }
      const list = matrix.closest('.dev-timestamp-country-list');
      const buttons = [...(list?.querySelectorAll('.dev-timestamp-country-select[data-country-select]') || [])];
      const index = buttons.findIndex((button) => button.dataset.countrySelect === selectedCountryKey);
      const next = buttons[index + (dx < 0 ? 1 : -1)];
      if (!next) { settle(); return; }
      matrix.style.transition = 'none';
      matrix.style.transform = 'translate3d(' + (dx < 0 ? matrix.clientWidth : -matrix.clientWidth) + 'px,0,0)';
      next.click();
      requestAnimationFrame(() => {
        matrix.style.transition = 'transform 240ms cubic-bezier(.22,.61,.36,1)';
        matrix.style.transform = 'translate3d(0,0,0)';
      });
      window.setTimeout(() => {
        matrix.style.removeProperty('transition');
        matrix.style.removeProperty('transform');
      }, 270);
    }, { passive: true });
    matrix.addEventListener('touchcancel', () => { start = null; horizontalDrag = false; settle(); }, { passive: true });
  };

  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('.dev-timestamp-country-select[data-country-select]');
    if (!button) return;
    event.preventDefault();
    selectCountry(button);
  });

  document.addEventListener('dblclick', (event) => {
    const button = event.target.closest?.('.dev-timestamp-country-select[data-country-select]');
    if (!button || button.dataset.countrySelect !== selectedCountryKey) return;
    event.preventDefault();
    event.stopPropagation();
    const list = button.closest('.dev-timestamp-country-list');
    const matrix = list?.querySelector('.dev-timestamp-country-matrix');
    const card = matrix && findCountryCard(matrix, selectedCountryKey);
    card?.querySelector('.dev-timestamp-country-flag-button')?.click();
  });

  const observer = new MutationObserver(() => requestAnimationFrame(placeCityRow));
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('resize', placeCityRow, { passive: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeCityRow, { once: true });
  else placeCityRow();
})();
