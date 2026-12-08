(function () {
  'use strict';
  let selectedCountryKey = '';
  let selectedCityId = '';
  let mobileCountryPickerInitialized = false;

  const cityRowSelector = '.dev-timestamp-city-card[data-dev-city-id]';
  const syncSelectedCityActions = (root = document) => {
    root.querySelectorAll(cityRowSelector).forEach((card) => {
      card.classList.toggle('is-actions-selected', Boolean(selectedCityId) && card.dataset.devCityId === selectedCityId);
    });
  };
  const selectCityRow = (card) => {
    const nextId = card?.dataset?.devCityId || '';
    if (!nextId) return;
    selectedCityId = nextId;
    syncSelectedCityActions();
  };
  document.addEventListener('click', (event) => {
    const card = event.target.closest?.(cityRowSelector);
    if (card) selectCityRow(card);
  }, true);
  document.addEventListener('focusin', (event) => {
    const card = event.target.closest?.(cityRowSelector);
    if (card) selectCityRow(card);
  }, true);

  const applyDesktopTimestampLayout = (content, page) => {
    if (!window.matchMedia('(min-width: 761px)').matches) return;
    const set = (node, props) => {
      if (!node) return;
      Object.entries(props).forEach(([key, value]) => node.style.setProperty(key, value, 'important'));
    };
    const workbench = content.closest('.dev-workbench.dev-timestamp');
    const output = content.querySelector('.dev-timestamp-output-card');
    const live = output?.querySelector('.dev-live-output');
    const overview = live?.querySelector('.dev-timestamp-overview-results');
    const resultBlock = overview?.querySelector('.dev-timestamp-result-block');
    const world = content.querySelector('.dev-timestamp-world-result');
    const section = world?.querySelector('.dev-timestamp-city-section');
    const list = section?.querySelector('.dev-timestamp-country-list');
    const matrix = list?.querySelector('.dev-timestamp-country-matrix');

    set(page, { 'max-height': 'none', 'overflow-y': 'auto', 'overflow-x': 'hidden' });
    set(page?.querySelector('.dev-tools-body'), { display: 'block', flex: 'none', height: 'auto', 'min-height': '0', 'max-height': 'none', overflow: 'visible' });
    set(page?.querySelector('.dev-current-tool'), { display: 'block', flex: 'none', height: 'auto', 'min-height': '0', 'max-height': 'none', overflow: 'visible' });
    set(workbench, { display: 'block', flex: 'none', width: '100%', height: 'auto', 'min-height': '0', 'max-height': 'none', overflow: 'visible' });
    set(content, { display: 'grid', 'grid-template-columns': 'minmax(0, 1fr)', 'grid-template-rows': 'max-content max-content', 'grid-auto-rows': 'max-content', 'align-content': 'start', 'align-items': 'start', flex: 'none', width: '100%', height: 'auto', 'min-height': '0', 'max-height': 'none', overflow: 'visible' });
    set(output, { display: 'block', flex: 'none', height: 'auto', 'min-height': '0', 'max-height': 'none', margin: '0', padding: '0', overflow: 'visible' });
    set(live, { display: 'block', flex: 'none', height: 'auto', 'min-height': '0', 'max-height': 'none', overflow: 'visible' });
    set(overview, { display: 'block', height: 'auto', 'min-height': '0', 'max-height': 'none', margin: '0', padding: '0', overflow: 'visible' });
    set(resultBlock, { display: 'block', height: 'auto', 'min-height': '0', 'max-height': 'none', margin: '0', padding: '0', border: '0', background: 'transparent', overflow: 'visible' });
    set(world, { display: 'block', 'grid-column': '1 / -1', flex: 'none', width: 'min(100%, 1200px)', 'max-width': '1200px', height: 'auto', 'min-height': '0', 'max-height': 'none', margin: '10px auto 0', padding: '0', overflow: 'visible' });
    set(world?.querySelector('.dev-timestamp-results'), { display: 'block', height: 'auto', 'min-height': '0', 'max-height': 'none', overflow: 'visible' });
    set(section, { display: 'block', width: '100%', height: 'auto', 'min-height': '0', 'max-height': 'none', margin: '0', overflow: 'visible' });
    set(list, { display: 'block', width: '100%', 'max-width': '100%', height: 'auto', 'min-height': '0', 'max-height': 'none', overflow: 'visible' });
    const title = section?.querySelector(':scope > h4');
    set(title, { display: 'flex', 'align-items': 'center', 'justify-content': 'space-between', gap: '12px', width: '100%', 'box-sizing': 'border-box', padding: '0 10px 7px 4px', margin: '0 0 10px' });
    set(title?.querySelector('.dev-timestamp-add-city-button'), { display: 'inline-grid', 'place-items': 'center', flex: '0 0 36px', width: '36px', 'min-width': '36px', height: '36px', 'min-height': '36px', margin: '0' });
    set(matrix, { display: 'grid', 'grid-template-columns': 'repeat(3, minmax(0, 1fr))', 'grid-auto-rows': 'max-content', 'align-items': 'start', 'align-content': 'start', 'column-gap': '12px', 'row-gap': '4px', width: '100%', 'max-width': '100%', height: 'auto', 'min-height': '0', 'max-height': 'none', margin: '0', padding: '0 10px 0 4px', 'box-sizing': 'border-box', overflow: 'visible' });
    matrix?.querySelectorAll(':scope > .dev-timestamp-country-card').forEach((card) => {
      set(card, { display: 'block', flex: 'none', width: 'auto', 'min-width': '0', 'max-width': 'none', height: 'auto', 'min-height': '0', 'max-height': 'none', overflow: 'visible' });
      const header = card.querySelector('.dev-timestamp-country-header-cell');
      set(header, { display: 'flex', 'align-items': 'center', 'justify-content': 'flex-start', gap: '8px', width: '100%', height: 'auto', 'min-height': '40px', margin: '0', 'box-sizing': 'border-box' });
      set(header?.querySelector('.dev-timestamp-country-flag-button'), { display: 'inline-grid', 'place-items': 'center', 'align-self': 'center', flex: '0 0 30px', width: '30px', 'min-width': '30px', height: '30px', 'min-height': '30px', margin: '0' });
      set(header?.querySelector('.dev-timestamp-country-name'), { display: 'block', 'align-self': 'center', margin: '0', 'line-height': '1.2' });
      const cities = card.querySelector('.dev-timestamp-country-cities');
      set(cities, { display: 'block', width: '100%', height: 'auto', 'min-height': '0', 'max-height': 'none', overflow: 'visible' });
      card.querySelectorAll('.dev-timestamp-city-cell').forEach((cell) => {
        const hiddenCell = cell.classList.contains('is-empty') ||
          cell.classList.contains('is-deleted') ||
          cell.classList.contains('is-country-cities-collapsed');
        set(cell, { display: hiddenCell ? 'none' : 'block', width: '100%', height: 'auto', 'min-width': '0', 'min-height': '0', 'max-height': 'none', overflow: 'visible' });
        if (hiddenCell) return;
        const city = cell.querySelector('.dev-timestamp-city-card');
        set(city, { display: 'grid', 'grid-template-columns': 'minmax(0, 1fr) max-content 44px', 'grid-template-rows': 'auto', 'align-items': 'center', gap: '6px', width: '100%', 'min-width': '0', height: 'auto', 'min-height': '48px', padding: '4px 6px', 'box-sizing': 'border-box', overflow: 'visible' });
        set(city?.querySelector('.dev-timestamp-city-heading'), { display: 'flex', 'grid-column': '1', 'grid-row': '1', 'flex-direction': 'column', 'align-items': 'flex-start', gap: '3px', 'min-width': '0', overflow: 'visible', 'white-space': 'normal' });
        set(city?.querySelector('.dev-timestamp-city-name'), { display: 'block', 'max-width': '100%', overflow: 'visible', 'text-overflow': 'clip', 'white-space': 'normal', 'overflow-wrap': 'anywhere' });
        set(city?.querySelector('.dev-timestamp-city-zone'), { display: 'block', 'max-width': '100%', overflow: 'visible', 'text-overflow': 'clip', 'white-space': 'normal', 'overflow-wrap': 'anywhere', 'font-size': '10px', 'line-height': '1.35' });
        set(city?.querySelector('.dev-timestamp-city-time'), { display: 'block', 'grid-column': '2', 'grid-row': '1', 'justify-self': 'end', 'max-width': 'none', overflow: 'visible', 'text-overflow': 'clip', 'white-space': 'nowrap', 'font-size': '13px', 'line-height': '1.35' });
        const actions = city?.querySelector('.dev-timestamp-city-actions');
        set(actions, { display: 'flex', 'grid-column': '3', 'grid-row': '1', 'align-items': 'center', 'justify-content': 'flex-end', gap: '4px', width: '42px', 'min-width': '42px', height: 'auto' });
        actions?.querySelectorAll('.dev-timestamp-city-copy, .dev-timestamp-city-delete').forEach((button) => set(button, { position: 'static', inset: 'auto', flex: '0 0 18px', width: '18px', 'min-width': '18px', height: '18px', 'min-height': '18px', padding: '1px', border: '0', 'border-radius': '0', background: 'transparent', 'box-shadow': 'none' }));
      });
    });
  };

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
    applyDesktopTimestampLayout(content, page);
    syncSelectedCityActions(content);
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
