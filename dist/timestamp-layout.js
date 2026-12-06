/* Timestamp page refinements: country/city controls and persistent city hiding. */
(() => {
  const HIDDEN_KEY = 'onebox.timestamp-hidden-cities.v1';
  const readHidden = () => {
    try { const value = JSON.parse(localStorage.getItem(HIDDEN_KEY) || '[]'); return new Set(Array.isArray(value) ? value.map(String) : []); }
    catch { return new Set(); }
  };
  const writeHidden = (values) => {
    try { localStorage.setItem(HIDDEN_KEY, JSON.stringify([...values])); } catch {}
  };
  const addStyle = () => {
    if (document.getElementById('timestamp-layout-refinements-v4')) return;
    const style = document.createElement('style');
    style.id = 'timestamp-layout-refinements';
    style.textContent = `
      .dev-timestamp-mode { border: 0 !important; border-radius: 0 !important; background: transparent !important; }
      .dev-timestamp-mode-bar { padding-inline: 12px; }
      .dev-timestamp-mode button.active::after { bottom: -5px !important; }
      .dev-timestamp-country-header-row, .dev-timestamp-city-row { column-gap: 10px !important; }
      .dev-timestamp-country-header-row { padding: 0 !important; border-bottom: 0 !important; background: transparent !important; }
      .dev-timestamp-country-header-cell {
        box-sizing: border-box; min-width: 0; border: 1px solid var(--line, #dce2ee) !important;
        border-bottom: 0 !important; border-radius: 10px 10px 0 0 !important; background: var(--panel, #fff) !important;
        padding: 0 10px !important; gap: 4px; transition: box-shadow .18s ease, transform .18s ease;
      }
      .dev-timestamp-country-header-cell.is-empty-country { border-bottom: 1px solid var(--line, #dce2ee) !important; border-radius: 10px !important; }
      .dev-timestamp-country-header-cell.is-dragging,
      .dev-timestamp-country-header-cell.is-long-press { opacity: 1 !important; }
      .dev-timestamp-country-header-cell.is-country-dragging {
        z-index: 3; background: color-mix(in srgb, var(--accent) 6%, var(--panel, #fff)) !important;
        box-shadow: 0 8px 22px #17255425; transform: translateY(-2px);
      }
      .dev-timestamp-city-cell.is-country-dragging {
        z-index: 2; opacity: 1 !important; transform: translateY(-2px);
        background: color-mix(in srgb, var(--accent) 4%, var(--panel, #fff));
        box-shadow: inset 2px 0 var(--accent), inset -2px 0 var(--accent);
      }
      .dev-timestamp-city-row.is-first-city-row .dev-timestamp-city-cell.is-country-dragging { box-shadow: inset 2px 0 var(--accent), inset -2px 0 var(--accent); }
      .dev-timestamp-city-cell.is-country-last-city.is-country-dragging { box-shadow: inset 2px 0 var(--accent), inset -2px 0 var(--accent), inset 0 -2px var(--accent); }
      .dev-timestamp-country-name { flex: 0 0 auto; }
      .dev-timestamp-country-add { flex: 0 0 auto; margin-left: auto; }
      .dev-timestamp-country-grip { flex: 0 0 auto; }
      .dev-timestamp-country-header-cell .dev-timestamp-expand-cities { flex: 0 0 23px; margin-left: 0 !important; }
      .dev-timestamp-expand-cities { opacity: .82; cursor: pointer; }
      .dev-timestamp-expand-cities:hover { opacity: 1; color: var(--accent); }
      .dev-timestamp-city-cell.is-country-cities-collapsed { visibility: hidden !important; pointer-events: none !important; }
      .dev-timestamp-city-row { border: 0 !important; border-bottom: 0 !important; min-height: 0 !important; }
      .dev-timestamp-city-cell { box-sizing: border-box; min-width: 0; padding: 3px 10px 5px !important; border-left: 1px solid var(--line, #dce2ee); border-right: 1px solid var(--line, #dce2ee); border-bottom: 1px solid var(--line, #dce2ee); background: var(--panel, #fff); }
      .dev-timestamp-city-row.is-first-city-row .dev-timestamp-city-cell:not(.is-empty) { border-top: 1px solid var(--line, #dce2ee) !important; }
      .dev-timestamp-city-cell.is-country-last-city { border-radius: 0 0 10px 10px; }
      .dev-timestamp-city-cell.is-empty { border: 0 !important; background: transparent !important; }
      .dev-timestamp-city-card { position: relative; min-height: 56px !important; padding: 7px 0 !important; }
      .dev-timestamp-city-card-head { min-width: 0; display: flex !important; align-items: baseline !important; gap: 5px; white-space: nowrap; }
      .dev-timestamp-city-heading { display: flex; align-items: baseline; flex-wrap: nowrap; gap: 5px; min-width: 0; white-space: nowrap; }
      .dev-timestamp-city-name { flex: 0 0 auto; font-size: 13px !important; white-space: nowrap; }
      .dev-timestamp-city-zone.is-inline { display: inline !important; flex: 0 0 auto; min-width: 0; overflow: visible; white-space: nowrap; color: var(--muted, #697386); font-size: 8px !important; line-height: 1.25; }
      .dev-timestamp-city-zone.is-inline code { display: inline; font-size: inherit !important; }
      .dev-timestamp-city-footer { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; }
      .dev-timestamp-city-actions { display: flex; align-items: center; justify-content: flex-end; gap: 2px; min-width: 0; }
      .dev-timestamp-city-time { display: block; margin-top: 0; font-size: 11px !important; white-space: nowrap; }
      .dev-timestamp-city-actions .dev-timestamp-city-copy,
      .dev-timestamp-city-actions .dev-timestamp-city-delete { position: static !important; inset: auto !important; flex: 0 0 18px; width: 18px !important; height: 18px !important; min-width: 18px; min-height: 18px !important; padding: 2px !important; opacity: .78; }
      .dev-timestamp-city-actions .dev-timestamp-city-delete { color: var(--muted, #697386) !important; }
      .dev-timestamp-city-delete:hover, .dev-timestamp-city-delete:focus-visible { color: #dc2626 !important; opacity: 1; }
      .dev-timestamp-city-delete svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
      .dev-timestamp-city-cell.is-deleted { visibility: hidden !important; pointer-events: none !important; }
      .dev-timestamp-city-card.is-dragging { z-index: 3; box-shadow: 0 8px 24px #17255428; }
      .dev-timestamp-city-form-row.dev-timestamp-country-row.is-modal {
        position: fixed !important; inset: 0 !important; z-index: 9999 !important; display: grid !important;
        place-items: center; box-sizing: border-box; padding: calc(var(--app-header-height, 56px) + 12px) 16px 20px !important;
        margin: 0 !important; background: rgb(17 19 26 / .28) !important; backdrop-filter: blur(2px);
      }
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-form {
        box-sizing: border-box; display: grid !important; grid-template-columns: minmax(0, 1fr) auto auto; gap: 6px;
        width: min(100%, 320px); padding: 4px; border: 1px solid var(--line);
        border-radius: 10px; background: color-mix(in srgb, var(--soft) 10%, var(--panel));
        color: var(--ink); box-shadow: var(--shadow);
      }
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-form > strong {
        grid-column: 1 / -1; margin: 0; padding: 8px 9px; border-bottom: 1px solid var(--line);
        color: var(--ink); font-size: 12px; font-weight: 700;
      }
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-country-select,
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-form input {
        box-sizing: border-box; width: 100%; min-width: 0; min-height: 36px; padding: 6px 9px;
        border: 1px solid var(--line); border-radius: 8px; background: var(--panel);
        color: var(--ink); font: inherit; font-size: 12px;
      }
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-country-select { grid-column: 1 / -1; }
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-form > button:first-of-type { grid-column: 2; }
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-form > button:last-of-type { grid-column: 3; }
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-form > button { width: auto; min-width: 64px; padding-inline: 10px; justify-self: end; }
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-country-select:focus,
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-form input:focus {
        outline: none !important; box-shadow: none !important; border-color: var(--line) !important;
      }
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-form > button:focus-visible {
        outline: none !important; box-shadow: none !important;
      }
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-search-wrap { position: relative; grid-column: 1 / -1; min-width: 0; }
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-search-wrap > input { width: 100%; }
      .dev-timestamp-city-search-results {
        position: relative; z-index: 1; max-height: min(180px, 30vh); overflow: auto; margin-top: 4px;
        padding: 4px; border: 1px solid var(--line); border-radius: 9px;
        background: var(--panel); box-shadow: var(--shadow);
      }
      .dev-timestamp-city-search-results[hidden] { display: none !important; }
      .dev-timestamp-city-search-option {
        display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%;
        min-height: 34px; padding: 6px 8px; border: 0 !important; border-radius: 6px !important;
        background: transparent !important; color: var(--ink); text-align: left; cursor: pointer;
      }
      .dev-timestamp-city-search-option:hover,
      .dev-timestamp-city-search-option:focus-visible { background: var(--soft) !important; outline: none; }
      .dev-timestamp-city-search-option code { color: var(--muted); font-size: 10px; }
      .dev-timestamp-city-search-empty { padding: 10px 8px; color: var(--muted); font-size: 11px; }
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-form button {
        min-height: 30px; padding: 5px 8px; border: 1px solid var(--line); border-radius: 8px;
        background: var(--panel); color: var(--ink); font-size: 10px; cursor: pointer;
      }
      .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-form button:hover {
        background: var(--soft); border-color: color-mix(in srgb, var(--primary) 22%, var(--line));
      }
      @media (max-width: 480px) {
        .dev-timestamp-city-form-row.is-modal { padding: calc(var(--app-header-height, 56px) + 8px) 12px 12px !important; }
        .dev-timestamp-city-form-row.is-modal .dev-timestamp-city-form { width: 100%; }
      }
      @media (max-width: 760px) {
        body:has(#workspace[data-tool="development"]) #toolNav {
          display: flex; justify-content: flex-start; overflow-x: auto; overflow-y: hidden;
          overscroll-behavior-x: contain; scrollbar-width: none; touch-action: pan-x;
        }
        body:has(#workspace[data-tool="development"]) #toolNav::-webkit-scrollbar { display: none; }
        body:has(#workspace[data-tool="development"]) #toolNav .tab { flex: 0 0 auto; min-width: max-content; }
        #workspace[data-tool="development"] .dev-mode-tabs {
          gap: 2px; margin-bottom: 8px; padding: 0; border: 0; border-bottom: 1px solid var(--line);
          border-radius: 0; background: transparent; overscroll-behavior-x: contain;
        }
        #workspace[data-tool="development"] .dev-mode-tab {
          flex: 1 0 auto; min-height: 38px; padding: 7px 6px; border-radius: 0;
          font-size: 14px; white-space: nowrap;
        }
        #workspace[data-tool="development"] .dev-workbench.dev-timestamp { gap: 6px; }
        .dev-timestamp-mode-bar {
          position: relative; height: 39px; min-height: 39px; box-sizing: border-box;
          align-items: stretch; padding: 0 !important; border-bottom: 0 !important; overflow: visible;
        }
        .dev-timestamp-mode-bar::after {
          content: ""; position: absolute; z-index: 0; right: 0; bottom: 0; left: 0;
          height: 2px; background: var(--line); pointer-events: none;
        }
        .dev-timestamp-mode {
          position: absolute; inset: 0; align-self: stretch; width: auto; max-width: none; height: auto;
          align-items: stretch; margin: 0; padding: 0; overflow: visible;
        }
        .dev-timestamp-mode button {
          align-self: stretch; height: 100%; min-height: 0; box-sizing: border-box; margin: 0;
          padding: 6px 8px 7px; position: relative;
        }
        .dev-timestamp-mode button.active { z-index: 1; }
        .dev-timestamp-mode button.active::after { bottom: 0 !important; height: 2px; transform: translateY(-4px) !important; }
        .dev-timestamp-content { gap: 7px; }
        .dev-timestamp-card, .dev-timestamp-output-card { padding: 7px 9px; gap: 5px; }
        .dev-timestamp .dev-pane-head { margin: 0; }
        .dev-timestamp .dev-pane-head h3 { font-size: 12px; }
        .dev-timestamp .dev-pane-actions { gap: 4px; }
        .dev-timestamp .dev-action { min-height: 32px; padding: 5px 8px; font-size: 11px; }
        .dev-timestamp-input-row { grid-template-columns: minmax(0, 1fr) 82px; gap: 6px; }
        .dev-timestamp-input-row .dev-action { width: auto; min-height: 32px; justify-self: end; padding-inline: 10px; }
        .dev-timestamp-input-row .dev-plain-input { min-height: 40px; font-size: 14px; }
        .dev-timestamp-output-card > .dev-pane-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; }
        .dev-timestamp-output-card .dev-pane-actions { margin-left: auto; }
        .dev-timestamp-standard-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
        .dev-timestamp-summary-card {
          display: grid; grid-template-columns: minmax(0, 1fr) 20px; grid-template-rows: auto auto;
          align-content: center; min-height: 58px; gap: 3px 4px; padding: 7px 7px 7px 8px;
        }
        .dev-timestamp-summary-card > span, .dev-timestamp-summary-card > code { grid-column: 1; min-width: 0; }
        .dev-timestamp-summary-card > span { font-size: 10px; }
        .dev-timestamp-summary-card > code {
          overflow: visible; font-size: 10px; line-height: 1.3; text-overflow: clip;
          white-space: normal; overflow-wrap: anywhere; word-break: break-word;
        }
        .dev-timestamp-summary-card .dev-timestamp-row-copy {
          position: static; grid-column: 2; grid-row: 1 / span 2; align-self: center;
          width: 20px; min-width: 20px; height: 20px; min-height: 20px; opacity: .7;
        }
        .dev-timestamp-country-list { display: block; max-width: 100%; overflow: visible !important; }
        .dev-timestamp-country-matrix {
          display: flex !important; flex-direction: column; gap: 0;
          width: 100% !important; min-width: 0 !important; overflow: visible !important;
        }
        .dev-timestamp-country-header-row, .dev-timestamp-city-row { display: contents !important; }
        .dev-timestamp-country-header-cell, .dev-timestamp-city-cell {
          order: var(--dev-mobile-order, 0); width: 100%; min-width: 0; flex: 0 0 100%;
          margin: 0; box-sizing: border-box;
        }
        .dev-timestamp-country-header-cell {
          height: 42px; min-height: 42px; margin-top: 8px; padding-inline: 9px;
          border: 1px solid var(--line) !important; border-bottom: 0 !important;
          border-radius: 10px 10px 0 0 !important; background: var(--panel) !important;
        }
        .dev-timestamp-country-header-cell.is-cities-collapsed {
          border-bottom: 1px solid var(--line) !important; border-radius: 10px !important;
        }
        .dev-timestamp-country-header-cell .dev-timestamp-country-flag { width: 26px; height: 18px; }
        .dev-timestamp-country-header-cell .dev-timestamp-country-name { font-size: 13px; }
        .dev-timestamp-country-header-cell .dev-timestamp-country-actions { gap: 2px; }
        .dev-timestamp-country-header-cell .dev-timestamp-icon-button,
        .dev-timestamp-country-header-cell .dev-timestamp-country-add {
          width: 26px; min-width: 26px; height: 26px; min-height: 26px; padding: 0;
        }
        .dev-timestamp-city-cell {
          min-height: 0; padding: 2px 10px 4px !important; border-left: 1px solid var(--line);
          border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); background: var(--panel);
        }
        .dev-timestamp-city-cell.is-empty,
        .dev-timestamp-city-cell.is-deleted,
        .dev-timestamp-city-cell.is-country-cities-collapsed { display: none !important; }
        .dev-timestamp-city-cell.is-country-last-city { border-radius: 0 0 10px 10px; }
        .dev-timestamp-city-card {
          display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto;
          align-items: center; min-height: 0; padding: 7px 0 !important; gap: 2px;
        }
        .dev-timestamp-city-card-head { grid-column: 1; grid-row: 1; align-items: center !important; justify-content: space-between; gap: 6px; }
        .dev-timestamp-city-heading { min-width: 0; gap: 5px; overflow: visible; }
        .dev-timestamp-city-name { font-size: 14px !important; }
        .dev-timestamp-city-zone.is-inline {
          flex: 0 1 auto; min-width: 0; overflow: visible; white-space: nowrap;
          font-size: 10px !important; line-height: 1.3;
        }
        .dev-timestamp-city-time {
          grid-column: 1; grid-row: 2; min-width: 0; margin-top: 2px;
          overflow-wrap: anywhere; font-size: 12px !important; white-space: normal;
        }
        .dev-timestamp-city-actions { gap: 3px; }
        .dev-timestamp-city-actions .dev-timestamp-city-copy,
        .dev-timestamp-city-actions .dev-timestamp-city-delete {
          flex-basis: 22px; width: 22px !important; min-width: 22px; height: 22px !important; min-height: 22px !important;
        }
      }

      /* Desktop timestamp page: remove viewport-sized spacing and keep city actions inline. */
      @media (min-width: 761px) {
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-tools-body,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-current-tool,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-workbench.dev-timestamp {
          display: block !important; flex: none !important; height: auto !important;
          min-height: 0 !important; max-height: none !important; overflow: visible !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-content {
          display: grid !important; grid-template-columns: minmax(0, 1fr) !important;
          grid-template-rows: max-content max-content !important; grid-auto-rows: max-content !important;
          align-content: start !important; align-items: start !important; flex: none !important;
          height: auto !important; min-height: 0 !important; max-height: none !important; overflow: visible !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-output-card,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-output-card > .dev-live-output,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-overview-results,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-result-block {
          display: block !important; flex: none !important; height: auto !important; min-height: 0 !important;
          max-height: none !important; overflow: visible !important; align-content: start !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-world-result,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-world-result .dev-timestamp-results,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-section,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-country-list {
          display: block !important; flex: none !important; width: min(100%, 1200px) !important;
          height: auto !important; min-height: 0 !important; max-height: none !important;
          margin: 0 auto !important; overflow: visible !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-world-result {
          grid-column: 1 / -1 !important; padding: 0 !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-bidirectional .dev-timestamp-standard-grid {
          display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          grid-auto-rows: max-content !important; align-content: start !important; height: auto !important;
          min-height: 0 !important; max-height: none !important; overflow: visible !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-section > h4 {
          display: flex !important; align-items: center !important; justify-content: space-between !important;
          gap: 12px !important; width: 100% !important; box-sizing: border-box !important;
          padding: 0 10px 7px 4px !important; margin: 0 0 10px !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-add-city-button {
          display: inline-grid !important; flex: 0 0 36px !important; width: 36px !important;
          min-width: 36px !important; height: 36px !important; min-height: 36px !important; margin: 0 !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-country-matrix {
          display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          grid-auto-rows: max-content !important; align-items: start !important; align-content: start !important;
          column-gap: 12px !important; row-gap: 8px !important; width: 100% !important; max-width: 100% !important; height: auto !important;
          min-height: 0 !important; max-height: none !important; margin: 0 !important;
          padding: 0 10px 0 4px !important; box-sizing: border-box !important; overflow: visible !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-country-card {
          display: block !important; flex: none !important; width: auto !important; min-width: 0 !important;
          max-width: none !important; height: auto !important; min-height: 0 !important;
          max-height: none !important; overflow: visible !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-country-header-cell,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-country-cities,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-cell {
          display: block !important; width: 100% !important; height: auto !important; min-width: 0 !important;
          min-height: 0 !important; max-height: none !important; overflow: visible !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-card {
          display: grid !important; grid-template-columns: minmax(0, 1fr) max-content 42px !important;
          grid-template-rows: auto !important; align-items: center !important; gap: 10px !important;
          min-width: 0 !important; width: 100% !important; height: auto !important; min-height: 60px !important;
          padding: 8px 6px !important; box-sizing: border-box !important; overflow: visible !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-heading {
          display: flex !important; grid-column: 1 !important; grid-row: 1 !important;
          flex-direction: column !important; align-items: flex-start !important; gap: 3px !important;
          min-width: 0 !important; overflow: visible !important; white-space: normal !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-name,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-zone,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-zone.is-inline {
          display: block !important; max-width: 100% !important; overflow: visible !important;
          text-overflow: clip !important; white-space: normal !important; overflow-wrap: anywhere !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-zone,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-zone code {
          font-size: 10px !important; line-height: 1.35 !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-time {
          display: block !important; grid-column: 2 !important; grid-row: 1 !important; justify-self: end !important;
          max-width: none !important; overflow: visible !important; text-overflow: clip !important;
          white-space: nowrap !important; font-size: 13px !important; line-height: 1.35 !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-actions {
          display: flex !important; grid-column: 3 !important; grid-row: 1 !important; align-items: center !important;
          justify-content: flex-end !important; gap: 4px !important; width: 42px !important;
          min-width: 42px !important; height: auto !important;
        }
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-actions .dev-timestamp-city-copy,
        #workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen.dev-timestamp-one-page .dev-timestamp-city-actions .dev-timestamp-city-delete {
          position: static !important; flex: 0 0 18px !important; width: 18px !important; min-width: 18px !important;
          height: 18px !important; min-height: 18px !important; padding: 1px !important;
          border: 0 !important; border-radius: 0 !important; background: transparent !important; box-shadow: none !important;
        }
      }
    `;
    document.head.append(style);
  };
  const modalLayoutProperties = ['position', 'inset', 'width', 'height', 'display', 'align-items', 'justify-content', 'box-sizing', 'padding', 'margin', 'z-index', 'background', 'backdrop-filter'];
  const centerModal = (modal) => {
    modal.style.setProperty('position', 'fixed', 'important');
    modal.style.setProperty('inset', '0', 'important');
    modal.style.setProperty('width', '100vw', 'important');
    modal.style.setProperty('height', '100vh', 'important');
    modal.style.setProperty('height', '100dvh', 'important');
    modal.style.setProperty('display', 'flex', 'important');
    modal.style.setProperty('align-items', 'center', 'important');
    modal.style.setProperty('justify-content', 'center', 'important');
    modal.style.setProperty('box-sizing', 'border-box', 'important');
    modal.style.setProperty('padding', 'calc(var(--app-header-height, 56px) + 12px) 16px 20px', 'important');
    modal.style.setProperty('margin', '0', 'important');
    modal.style.setProperty('z-index', '9999', 'important');
    modal.style.setProperty('background', 'rgb(17 19 26 / .28)', 'important');
    modal.style.setProperty('backdrop-filter', 'blur(2px)', 'important');
    const panel = modal.querySelector('.dev-timestamp-city-form');
    if (!panel) return;
    panel.style.setProperty('flex', '0 1 320px', 'important');
    panel.style.setProperty('width', 'min(100%, 320px)', 'important');
    panel.style.setProperty('max-height', 'calc(100dvh - 80px)', 'important');
    panel.style.setProperty('overflow-y', 'auto', 'important');
  };
  const clearModalPosition = (modal) => {
    modalLayoutProperties.forEach((property) => modal.style.removeProperty(property));
    const panel = modal.querySelector('.dev-timestamp-city-form');
    ['flex', 'width', 'max-height', 'overflow-y'].forEach((property) => panel?.style.removeProperty(property));
  };
  const EXTRA_CITY_OPTIONS = [
    ['美国', [['西雅图', 'Seattle', 'America/Los_Angeles'], ['旧金山', 'San Francisco', 'America/Los_Angeles'], ['拉斯维加斯', 'Las Vegas', 'America/Los_Angeles'], ['凤凰城', 'Phoenix', 'America/Phoenix'], ['休斯敦', 'Houston', 'America/Chicago'], ['迈阿密', 'Miami', 'America/New_York'], ['波士顿', 'Boston', 'America/New_York'], ['芝加哥', 'Chicago', 'America/Chicago']]],
    ['日本', [['京都', 'Kyoto', 'Asia/Tokyo'], ['札幌', 'Sapporo', 'Asia/Tokyo'], ['福冈', 'Fukuoka', 'Asia/Tokyo']]],
    ['英国', [['曼彻斯特', 'Manchester', 'Europe/London'], ['爱丁堡', 'Edinburgh', 'Europe/London'], ['伯明翰', 'Birmingham', 'Europe/London']]],
    ['德国', [['慕尼黑', 'Munich', 'Europe/Berlin'], ['法兰克福', 'Frankfurt', 'Europe/Berlin'], ['汉堡', 'Hamburg', 'Europe/Berlin']]],
    ['加拿大', [['多伦多', 'Toronto', 'America/Toronto'], ['蒙特利尔', 'Montreal', 'America/Toronto'], ['卡尔加里', 'Calgary', 'America/Edmonton'], ['温哥华', 'Vancouver', 'America/Vancouver'], ['渥太华', 'Ottawa', 'America/Toronto']],],
    ['中国', [['成都', 'Chengdu', 'Asia/Shanghai'], ['深圳', 'Shenzhen', 'Asia/Shanghai'], ['重庆', 'Chongqing', 'Asia/Shanghai'], ['乌鲁木齐', 'Urumqi', 'Asia/Urumqi']]],
    ['越南', [['河内', 'Hanoi', 'Asia/Ho_Chi_Minh'], ['岘港', 'Da Nang', 'Asia/Ho_Chi_Minh']]],
  ];
  const COUNTRY_NAME_ALIASES = {
    '美国': ['美国', 'United States', 'USA'], '日本': ['日本', 'Japan'], '英国': ['英国', 'United Kingdom', 'UK'],
    '德国': ['德国', 'Germany'], '加拿大': ['加拿大', 'Canada'], '中国': ['中国', 'China'], '越南': ['越南', 'Vietnam'],
  };
  const CITY_SEARCH_ALIASES = {
    '纽约': ['New York', 'NYC'], '洛杉矶': ['Los Angeles', 'LA'], '芝加哥': ['Chicago'], '丹佛': ['Denver'],
    '安克雷奇': ['Anchorage'], '檀香山': ['Honolulu'], '东京': ['Tokyo', '東京'], '大阪': ['Osaka', 'Ōsaka', '大坂'],
    '伦敦': ['London'], '曼彻斯特': ['Manchester'], '柏林': ['Berlin'], '纽伦堡': ['Nuremberg'],
    '温哥华': ['Vancouver'], '卡尔加里': ['Calgary'], '多伦多': ['Toronto'], '北京': ['Beijing'],
    '上海': ['Shanghai'], '广州': ['Guangzhou'], '河内': ['Hanoi'], '胡志明市': ['Ho Chi Minh City', 'Saigon'],
  };
  const normalizeSearch = (value) => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().replace(/[\s_./-]+/g, '');
  const fuzzyScore = (query, candidate) => {
    if (!query) return 1;
    const q = normalizeSearch(query);
    const text = normalizeSearch(candidate);
    const direct = text.indexOf(q);
    if (direct >= 0) return 1000 - direct;
    let at = 0;
    for (const char of q) {
      at = text.indexOf(char, at);
      if (at < 0) return 0;
      at += 1;
    }
    return 100 - text.length;
  };
  const cityOptionsFor = (matrix, countryKey, countryName) => {
    const options = [];
    const seen = new Set();
    const existing = new Set();
    const add = (name, timeZone, aliases = [], isExisting = false, restoreCityId = '') => {
      if (!name || !timeZone || seen.has(name.toLocaleLowerCase())) return;
      seen.add(name.toLocaleLowerCase());
      const extraAliases = CITY_SEARCH_ALIASES[name] || [];
      options.push({
        name, timeZone, existing: isExisting, restoreCityId,
        aliases: [name, ...extraAliases, ...aliases],
        timeZoneAliases: [timeZone, timeZone.split('/').pop().replace(/_/g, ' ')],
      });
    };
    matrix.querySelectorAll('.dev-timestamp-city-cell[data-dev-country-key="' + CSS.escape(countryKey) + '"] .dev-timestamp-city-card[data-dev-city-id]').forEach((card) => {
      const name = card.querySelector('.dev-timestamp-city-name')?.textContent?.trim();
      const zoneText = card.querySelector('.dev-timestamp-city-zone')?.textContent || '';
      const timeZone = zoneText.match(/(?:Africa|America|Antarctica|Asia|Atlantic|Australia|Europe|Indian|Pacific)\/[A-Za-z0-9_+.-]+(?:\/[A-Za-z0-9_+.-]+)*/)?.[0];
      const cityId = card.dataset.devCityId || '';
      const isDeleted = Boolean(cityId) && readHidden().has(cityId);
      if (name && !isDeleted) existing.add(name.toLocaleLowerCase());
      add(name, timeZone, [], !isDeleted, isDeleted ? cityId : '');
    });
    const countryAliases = COUNTRY_NAME_ALIASES[countryName] || Object.entries(COUNTRY_NAME_ALIASES).find(([, names]) => names.includes(countryName))?.[1] || [countryName];
    const extras = EXTRA_CITY_OPTIONS.find(([country]) => countryAliases.some((name) => country.includes(name) || name.includes(country)))?.[1] || [];
    extras.forEach(([name, alias, timeZone]) => add(name, timeZone, [alias], existing.has(name.toLocaleLowerCase())));
    return options;
  };
  const installCitySearch = (form, matrix) => {
    const nameInput = form.querySelector('.dev-timestamp-city-name-input');
    const zoneInput = form.querySelector('.dev-timestamp-city-zone-input');
    const countrySelect = form.querySelector('.dev-timestamp-city-country-select');
    const addButton = form.querySelector('[data-dev-action="timestamp-city-add"]');
    if (addButton && !addButton.dataset.defaultLabel) addButton.dataset.defaultLabel = addButton.textContent.trim();
    if (!nameInput || !zoneInput || !countrySelect || nameInput.dataset.fuzzyReady) return;
    nameInput.dataset.fuzzyReady = '1';
    nameInput.placeholder = document.documentElement.lang === 'en' ? 'Search for a city' : '模糊搜索城市名称或时区';
    nameInput.setAttribute('autocomplete', 'off');
    zoneInput.type = 'hidden';
    zoneInput.setAttribute('aria-hidden', 'true');
    const wrap = document.createElement('div');
    wrap.className = 'dev-timestamp-city-search-wrap';
    nameInput.parentNode.insertBefore(wrap, nameInput);
    wrap.append(nameInput);
    const results = document.createElement('div');
    results.className = 'dev-timestamp-city-search-results';
    results.setAttribute('role', 'listbox');
    results.hidden = true;
    wrap.append(results);
    const closeResults = () => { results.hidden = true; results.replaceChildren(); };
    const search = () => {
      const countryKey = countrySelect.value;
      const header = matrix.querySelector('.dev-timestamp-country-header-cell[data-dev-country-key="' + CSS.escape(countryKey) + '"]');
      const countryName = header?.querySelector('.dev-timestamp-country-name')?.textContent?.trim() || '';
      const options = cityOptionsFor(matrix, countryKey, countryName);
      const query = nameInput.value.trim();
      if (!query) {
        closeResults();
        return;
      }
      const matches = options.map((option) => {
        const aliases = query.includes('/') ? [...option.aliases, ...option.timeZoneAliases] : option.aliases;
        return { option, score: Math.max(0, ...aliases.map((alias) => fuzzyScore(query, alias))) };
      }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 8);
      results.replaceChildren();
      if (!matches.length) {
        if (query) {
          const empty = document.createElement('div');
          empty.className = 'dev-timestamp-city-search-empty';
          empty.textContent = document.documentElement.lang === 'en' ? 'No matching cities' : '没有匹配的城市';
          results.append(empty);
        }
      } else {
        matches.forEach(({ option }) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'dev-timestamp-city-search-option';
          button.setAttribute('role', 'option');
          const city = document.createElement('span');
          city.textContent = option.name;
          const zone = document.createElement('code');
          zone.textContent = option.timeZone;
          button.append(city, zone);
          if (option.existing || option.restoreCityId) {
            const status = document.createElement('small');
            status.textContent = option.restoreCityId
              ? (document.documentElement.lang === 'en' ? 'Deleted · restore' : '已删除 · 可恢复')
              : (document.documentElement.lang === 'en' ? 'Added' : '已添加');
            button.append(status);
            if (option.existing) button.disabled = true;
          }
          if (!option.existing) {
            button.addEventListener('pointerdown', (event) => event.preventDefault());
            button.addEventListener('click', () => {
              nameInput.value = option.name;
              zoneInput.value = option.timeZone;
              nameInput.dataset.restoreCityId = option.restoreCityId || '';
              if (addButton) {
                addButton.textContent = option.restoreCityId
                  ? (document.documentElement.lang === 'en' ? 'Restore city' : '恢复城市')
                  : addButton.dataset.defaultLabel;
                addButton.disabled = false;
              }
              closeResults();
            });
          }
          results.append(button);
        });
      }
      results.hidden = false;
    };
    nameInput.addEventListener('input', () => {
      zoneInput.value = '';
      nameInput.dataset.restoreCityId = '';
      if (addButton) {
        addButton.textContent = addButton.dataset.defaultLabel;
        addButton.disabled = true;
      }
      search();
    });
    nameInput.addEventListener('focus', search);
    countrySelect.addEventListener('change', () => {
      nameInput.value = '';
      zoneInput.value = '';
      nameInput.dataset.restoreCityId = '';
      if (addButton) {
        addButton.textContent = addButton.dataset.defaultLabel;
        addButton.disabled = true;
      }
      closeResults();
    });
    form.addEventListener('submit', (event) => event.preventDefault());
    if (addButton) addButton.disabled = true;
  };
  const enhance = () => {
    addStyle();
    document.querySelectorAll('.dev-timestamp-country-list').forEach((list) => {
      const matrix = list.querySelector('.dev-timestamp-country-matrix');
      if (!matrix) return;
      const addForm = list.querySelector('.dev-timestamp-city-form-row');
      if (addForm) {
        const form = addForm.querySelector('.dev-timestamp-city-form');
        const title = addForm.querySelector('strong');
        addForm.classList.add('dev-timestamp-country-row');
        addForm.setAttribute('role', 'dialog');
        addForm.setAttribute('aria-modal', 'true');
        addForm.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Add a city' : '添加城市');
        if (form && title && title.parentElement !== form) form.prepend(title);
        if (form && !form.querySelector('.dev-timestamp-city-country-select')) {
          const select = document.createElement('select');
          select.className = 'dev-timestamp-city-country-select';
          select.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Country' : '选择国家');
          const currentKey = form.dataset.devCountryKey || form.querySelector('[data-dev-country-key]')?.dataset.devCountryKey || '';
          for (const header of matrix.querySelectorAll('.dev-timestamp-country-header-cell[data-dev-country-key]')) {
            const option = document.createElement('option');
            option.value = header.dataset.devCountryKey;
            option.textContent = header.querySelector('.dev-timestamp-country-name')?.textContent?.trim() || option.value;
            select.append(option);
          }
          select.value = currentKey;
          title.textContent = document.documentElement.lang === 'en' ? 'Add city' : '添加城市';
          form.insertBefore(select, form.querySelector('.dev-timestamp-city-name-input'));
        }
        const select = form?.querySelector('.dev-timestamp-city-country-select');
        const syncCountry = () => {
          const key = select?.value || '';
          if (form) form.dataset.devCountryKey = key;
          form?.querySelectorAll('[data-dev-action="timestamp-city-add"], [data-dev-action="timestamp-city-add-cancel"]').forEach((button) => {
            button.dataset.devCountryKey = key;
          });
        };
        if (select && !select.dataset.bound) {
          select.dataset.bound = 'true';
          select.addEventListener('change', syncCountry);
        }
        syncCountry();
        if (form) installCitySearch(form, matrix);
        if (!addForm.classList.contains('is-modal')) {
          addForm.classList.add('is-modal');
          centerModal(addForm);
          document.body.append(addForm);
          requestAnimationFrame(() => addForm.querySelector('.dev-timestamp-city-name-input')?.focus());
        }
      }
      matrix.querySelector('.dev-timestamp-city-row')?.classList.add('is-first-city-row');
      const headers = [...matrix.querySelectorAll('.dev-timestamp-country-header-cell[data-dev-country-key]')];
      const cityRows = [...matrix.querySelectorAll('.dev-timestamp-city-row')];
      headers.forEach((header, countryIndex) => {
        const baseOrder = countryIndex * (cityRows.length + 1);
        if (header.closest('.dev-timestamp-country-card')) header.style.removeProperty('--dev-mobile-order');
        else header.style.setProperty('--dev-mobile-order', String(baseOrder));
        cityRows.forEach((row, rowIndex) => {
          const cell = row.querySelector('.dev-timestamp-city-cell[data-dev-country-key="' + CSS.escape(header.dataset.devCountryKey) + '"]');
          if (cell) cell.style.setProperty('--dev-mobile-order', String(baseOrder + rowIndex + 1));
        });
      });
      for (const header of headers) {
        const key = header.dataset.devCountryKey;
        const cityCells = [...matrix.querySelectorAll('.dev-timestamp-city-cell[data-dev-country-key="' + CSS.escape(key) + '"]')];
        const collapsed = header.dataset.devCitiesCollapsed === 'true';
        header.classList.toggle('is-cities-collapsed', collapsed);
        const flagButton = header.querySelector('.dev-timestamp-country-flag-button');
        flagButton?.setAttribute('aria-expanded', String(!collapsed));
        cityCells.forEach((cell) => {
          const card = cell.querySelector('.dev-timestamp-city-card[data-dev-city-id]');
          const hidden = card && readHidden().has(card.dataset.devCityId);
          const folded = Boolean(card && !hidden && collapsed);
          cell.classList.toggle('is-country-cities-collapsed', folded);
          cell.toggleAttribute('aria-hidden', Boolean(hidden || folded));
        });
        cityCells.forEach((cell) => cell.classList.remove('is-country-last-city'));
        const cityCellsWithCards = cityCells.filter((cell) => {
          const card = cell.querySelector('.dev-timestamp-city-card[data-dev-city-id]');
          return card && !readHidden().has(card.dataset.devCityId);
        });
        header.classList.toggle('is-empty-country', cityCellsWithCards.length === 0);
        cityCellsWithCards[cityCellsWithCards.length - 1]?.classList.add('is-country-last-city');
        cityCells.forEach((cell) => {
          const add = cell.querySelector('.dev-timestamp-city-add-inline');
          if (add) add.remove();
          const card = cell.querySelector('.dev-timestamp-city-card[data-dev-city-id]');
          if (!card) return;
          const hidden = readHidden().has(card.dataset.devCityId);
          const folded = !hidden && header.dataset.devCitiesCollapsed === 'true';
          cell.classList.toggle('is-deleted', hidden);
          cell.classList.toggle('is-country-cities-collapsed', folded);
          cell.toggleAttribute('aria-hidden', Boolean(hidden || folded));
          const cityName = card.querySelector('.dev-timestamp-city-name');
          const zone = card.querySelector('.dev-timestamp-city-zone');
          const head = card.querySelector('.dev-timestamp-city-card-head');
          if (zone && head && !zone.dataset.inlineReady) {
            zone.dataset.inlineReady = '1';
            zone.classList.add('is-inline');
            const value = [...zone.querySelectorAll('code')].map((item) => item.textContent.trim()).filter(Boolean).join(' · ');
            zone.replaceChildren(document.createTextNode(value));
            if (cityName && cityName.nextElementSibling !== zone) cityName.insertAdjacentElement('afterend', zone);
          }
          let actions = card.querySelector('.dev-timestamp-city-actions');
          if (head && !actions) {
            actions = document.createElement('span');
            actions.className = 'dev-timestamp-city-actions';
            head.append(actions);
          }
          let heading = card.querySelector('.dev-timestamp-city-heading');
          if (head && !heading) {
            heading = document.createElement('div');
            heading.className = 'dev-timestamp-city-heading';
            head.insertBefore(heading, cityName || head.firstChild);
          }
          if (heading && cityName && cityName.parentElement !== heading) heading.append(cityName);
          if (heading && zone && zone.parentElement !== heading) heading.append(zone);
          let footer = card.querySelector('.dev-timestamp-city-footer');
          if (!footer) {
            footer = document.createElement('div');
            footer.className = 'dev-timestamp-city-footer';
            card.append(footer);
          }
          const cityTime = card.querySelector('.dev-timestamp-city-time');
          if (cityTime && cityTime.parentElement !== footer) footer.append(cityTime);
          if (actions && actions.parentElement !== footer) footer.append(actions);
          const copyButton = card.querySelector('.dev-timestamp-city-copy');
          if (copyButton && actions && copyButton.parentElement !== actions) actions.append(copyButton);
          if (!card.querySelector('.dev-timestamp-city-delete')) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'dev-timestamp-icon-button dev-timestamp-city-delete';
            button.dataset.devCityNoDrag = 'true';
            button.dataset.cityId = card.dataset.devCityId;
            button.setAttribute('aria-label', (document.documentElement.lang === 'en' ? 'Delete ' : '删除城市 ') + (cityName?.textContent || ''));
            button.title = document.documentElement.lang === 'en' ? 'Delete city' : '删除城市';
            button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m4 4v5m4-5v5"/></svg>';
            actions?.append(button);
          }
        });
      }
    });
  };
  document.addEventListener('click', (event) => {
    const modal = event.target.closest?.('.dev-timestamp-city-form-row.is-modal');
    if (!modal) return;
    if (event.target === modal) {
      event.preventDefault();
      event.stopImmediatePropagation();
      modal.querySelector('[data-dev-action="timestamp-city-add-cancel"]')?.click();
      return;
    }
    const action = event.target.closest?.('[data-dev-action="timestamp-city-add"], [data-dev-action="timestamp-city-add-cancel"]');
    if (!action) return;
    const list = document.querySelector('.dev-timestamp-country-list');
    if (!list) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const nameInput = modal.querySelector('.dev-timestamp-city-name-input');
    const restoreCityId = action.dataset.devAction === 'timestamp-city-add' ? nameInput?.dataset.restoreCityId : '';
    modal.classList.remove('is-modal');
    clearModalPosition(modal);
    list.append(modal);
    if (restoreCityId) {
      const hidden = readHidden();
      hidden.delete(restoreCityId);
      writeHidden(hidden);
      const card = [...list.querySelectorAll('.dev-timestamp-city-card[data-dev-city-id]')].find((item) => item.dataset.devCityId === restoreCityId);
      const cell = card?.closest('.dev-timestamp-city-cell');
      cell?.classList.remove('is-deleted');
      cell?.removeAttribute('aria-hidden');
      if (nameInput) nameInput.dataset.restoreCityId = '';
      modal.querySelector('[data-dev-action="timestamp-city-add-cancel"]')?.click();
      requestAnimationFrame(enhance);
      return;
    }
    action.click();
    if (action.dataset.devAction === 'timestamp-city-add') {
      setTimeout(() => {
        if (!modal.isConnected || !modal.closest('.dev-timestamp-country-list')) return;
        modal.classList.add('is-modal');
        centerModal(modal);
        document.body.append(modal);
        modal.querySelector('.dev-timestamp-city-name-input')?.focus();
      }, 0);
    }
  }, true);
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    document.querySelector('.dev-timestamp-city-form-row.is-modal [data-dev-action="timestamp-city-add-cancel"]')?.click();
  });
  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('.dev-timestamp-city-delete[data-city-id]');
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const hidden = readHidden();
    hidden.add(button.dataset.cityId);
    writeHidden(hidden);
    const cell = button.closest('.dev-timestamp-city-cell');
    if (cell) {
      cell.classList.add('is-deleted');
      cell.setAttribute('aria-hidden', 'true');
    }
  }, true);
  const syncCountryDragGroup = (header) => {
    const matrix = header?.closest('.dev-timestamp-country-matrix');
    const key = header?.dataset?.devCountryKey;
    if (!matrix || !key) return;
    const active = header.classList.contains('is-dragging') || header.classList.contains('is-long-press');
    header.classList.toggle('is-country-dragging', active);
    matrix.querySelectorAll('.dev-timestamp-city-cell[data-dev-country-key="' + CSS.escape(key) + '"]').forEach((cell) => {
      cell.classList.toggle('is-country-dragging', active);
    });
  };
  const dragStateObserver = new MutationObserver((records) => {
    records.forEach((record) => {
      if (record.target.matches?.('.dev-timestamp-country-header-cell[data-dev-country-key]')) syncCountryDragGroup(record.target);
    });
  });
  dragStateObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'], subtree: true });
  document.querySelectorAll('.dev-timestamp-country-header-cell[data-dev-country-key]').forEach(syncCountryDragGroup);
  const observer = new MutationObserver(() => {
    if (document.querySelector('.dev-timestamp-country-list')) requestAnimationFrame(enhance);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enhance, { once: true });
  else enhance();
})();
