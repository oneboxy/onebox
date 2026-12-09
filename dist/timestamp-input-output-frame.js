(function () {
  'use strict';
  const scope = '#workspace[data-tool="dev"] .dev-workbench.dev-timestamp';
  const styleId = 'timestamp-input-output-frame-style-v20';
  document.querySelectorAll('style[id^="timestamp-input-output-frame-style"]').forEach((existing) => existing.remove());
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent =
      scope + ' .dev-timestamp-content{display:grid;grid-template-columns:minmax(0,1fr)!important;grid-auto-rows:max-content!important;gap:12px!important}' +
      scope + ' .dev-timestamp-input-output-frame{display:block!important;width:100%!important;max-width:1200px!important;min-width:0!important;margin:0 auto!important;box-sizing:border-box!important;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important}' +
      scope + ' .dev-timestamp-title-row{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important}' +
      scope + ' .dev-timestamp-title-row>.dev-timestamp-bidirectional-title{font-weight:700!important;display:flex!important;grid-template-columns:none!important;justify-content:flex-start!important;align-items:center!important;gap:7px!important;flex:0 1 auto!important;width:max-content!important;max-width:calc(100% - 30px)!important;box-sizing:border-box!important;margin:0!important}' +
      scope + ' .dev-timestamp-now-control{display:flex!important;flex:0 0 auto!important;align-items:center!important;gap:4px!important;margin-left:auto!important;white-space:nowrap!important;color:var(--muted)!important;font-size:13px!important;line-height:1.2!important}' +
      scope + ' .dev-timestamp-now-icon{appearance:none!important;display:grid!important;place-items:center!important;flex:0 0 22px!important;width:22px!important;min-width:22px!important;height:22px!important;min-height:22px!important;margin:0!important;padding:2px!important;border:0!important;border-radius:0!important;outline:0!important;background:transparent!important;color:var(--muted)!important;box-shadow:none!important;cursor:pointer!important}' +
      scope + ' .dev-timestamp-now-icon:hover{background:transparent!important;color:var(--muted)!important;box-shadow:none!important}' +
      scope + ' .dev-timestamp-now-icon.is-selected{border-radius:50%!important;background:var(--panel)!important;color:var(--ink)!important;box-shadow:none!important}' +
      scope + ' .dev-timestamp-now-icon svg{display:block!important;width:18px!important;height:18px!important;fill:none!important;stroke:currentColor!important;stroke-width:1.7!important;stroke-linecap:round!important;stroke-linejoin:round!important}' +
      scope + ' .dev-timestamp-title-row>.dev-timestamp-bidirectional-title>.is-datetime-title, .dev-timestamp-title-row>.dev-timestamp-bidirectional-title>.is-timestamp-title{font-weight:700!important}' +
      scope + ' .dev-timestamp-bidirectional-title>.is-datetime-title{order:1!important}' +
      scope + ' .dev-timestamp-bidirectional-title>.dev-timestamp-bidirectional-swap{order:2!important}' +
      scope + ' .dev-timestamp-bidirectional-title>.is-timestamp-title{order:3!important}' +
      scope + ' .dev-timestamp-bidirectional-fields{display:grid!important;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr)!important;grid-template-rows:auto!important;grid-auto-flow:row!important;align-items:start!important;gap:6px!important;width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important}' +
      scope + ' .dev-timestamp-bidirectional-fields.is-reversed{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime{grid-column:1!important;grid-row:1!important;min-width:0!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp{grid-column:2!important;grid-row:1!important;min-width:0!important}' +
      scope + ' .dev-timestamp-bidirectional-fields.is-reversed>.dev-timestamp-bidirectional-field.is-datetime{grid-column:2!important;grid-row:1!important}' +
      scope + ' .dev-timestamp-bidirectional-fields.is-reversed>.dev-timestamp-bidirectional-field.is-timestamp{grid-column:1!important;grid-row:1!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-summary-card .dev-timestamp-row-copy{visibility:hidden!important;opacity:0!important;pointer-events:none!important;transition:opacity 120ms ease}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-summary-card.is-copy-selected .dev-timestamp-row-copy{visibility:visible!important;opacity:1!important;pointer-events:auto!important}' +
      '@media(min-width:761px){' +
      scope + ' .dev-timestamp-bidirectional{display:grid!important;grid-template-columns:minmax(0,380px) minmax(0,1fr)!important;grid-template-rows:max-content auto!important;align-items:start!important;column-gap:56px!important;row-gap:10px!important;width:100%!important;max-width:none!important;margin:0!important;box-sizing:border-box!important}' +
      scope + ' .dev-timestamp-title-row{grid-column:1!important;grid-row:1!important;justify-content:flex-start!important}' +
      scope + ' .dev-timestamp-now-control{margin-left:12px!important}' +
      scope + ' .dev-timestamp-bidirectional-fields{grid-column:1!important;grid-row:2!important;max-width:360px!important;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr)!important;grid-template-rows:auto!important;row-gap:0!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime{grid-column:1!important;grid-row:1!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp{grid-column:2!important;grid-row:1!important}' +
      scope + ' .dev-timestamp-bidirectional-fields.is-reversed>.dev-timestamp-bidirectional-field.is-datetime{grid-column:2!important;grid-row:1!important}' +
      scope + ' .dev-timestamp-bidirectional-fields.is-reversed>.dev-timestamp-bidirectional-field.is-timestamp{grid-column:1!important;grid-row:1!important}' +
      scope + ' .dev-timestamp-inline-output{grid-column:2!important;grid-row:2!important;min-width:0!important;width:100%!important;align-self:start!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-standard-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-standard-grid>.dev-timestamp-summary-card:last-child{grid-column:1 / -1!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-date-time-control{position:relative!important;display:block!important;width:100%!important;height:44px!important;min-height:44px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-trigger{width:100%!important;height:44px!important;min-height:44px!important;display:flex!important;align-items:center!important;font-size:14px!important;padding-left:34px!important;border-radius:10px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-trigger svg{position:absolute!important;left:6px!important;right:auto!important;top:50%!important;transform:translateY(-50%)!important;width:16px!important;height:16px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-unit-trigger svg{width:18px!important;height:18px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-value{font-size:14px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-clear{position:absolute!important;top:50%!important;right:4px!important;transform:translateY(-50%)!important;display:grid!important;place-items:center!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-shell>.dev-plain-input{height:44px!important;min-height:44px!important;font-size:14px!important;padding-left:34px!important;border-radius:10px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-unit-trigger svg{width:18px!important;height:18px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-field-icon.is-clear{position:absolute!important;top:50%!important;right:4px!important;transform:translateY(-50%)!important;display:grid!important;place-items:center!important}' +
      '}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-shell{position:relative!important;width:100%!important;height:44px!important;min-height:44px!important;border-radius:10px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-unit-picker{position:absolute!important;top:50%!important;left:6px!important;right:auto!important;width:20px!important;transform:translateY(-50%)!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-unit-trigger{position:relative!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-unit-trigger svg{position:absolute!important;left:0!important;top:50%!important;transform:translateY(-50%)!important;width:18px!important;height:18px!important;stroke-width:1.7!important;stroke-linecap:round!important;stroke-linejoin:round!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-shell>.dev-plain-input{padding-left:30px!important;padding-right:24px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-clear{width:16px!important;min-width:16px!important;height:16px!important;min-height:16px!important;padding:1px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-clear svg{width:11px!important;height:11px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-field-icon.is-clear{width:16px!important;min-width:16px!important;height:16px!important;min-height:16px!important;padding:1px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-field-icon.is-clear svg{width:11px!important;height:11px!important}' +
      '@media(max-width:760px){' +
      scope + ' .dev-timestamp-card[data-unified-layout="true"]{padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}' +
      scope + ' .dev-timestamp-bidirectional{display:grid!important;gap:8px!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}' +
      scope + ' .dev-timestamp-title-row>.dev-timestamp-bidirectional-title{font-size:14px!important;line-height:1.3!important}' +
      scope + ' .dev-timestamp-now-control{font-size:14px!important;line-height:1.3!important}' +
      scope + ' .dev-timestamp-bidirectional-title .dev-timestamp-bidirectional-swap{display:grid!important;flex:0 0 24px!important;place-items:center!important;width:24px!important;min-width:24px!important;height:24px!important;min-height:24px!important;padding:0!important;border:0!important;background:transparent!important;color:var(--muted)!important;font-size:17px!important}' +
      scope + ' .dev-timestamp-bidirectional-fields{display:grid!important;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr)!important;grid-template-rows:auto!important;grid-auto-flow:row!important;justify-content:stretch!important;align-items:start!important;gap:6px!important;width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important}' +
      scope + ' .dev-timestamp-bidirectional-field{display:flex!important;grid-column:auto!important;grid-row:auto!important;width:100%!important;min-width:0!important;max-width:none!important;box-sizing:border-box!important;flex-direction:column!important;gap:0!important}' +
      scope + ' .dev-timestamp-bidirectional-fields{border-top:1px solid var(--line)!important;padding-top:8px!important}' +
      scope + ' .dev-timestamp-bidirectional-label{display:none!important}' +
      scope + ' .dev-timestamp-bidirectional-field>.dev-timestamp-input-row{display:block!important;width:100%!important;min-width:0!important;margin:0!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-trigger,' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-shell{box-sizing:border-box!important;width:100%!important;min-width:0!important;height:36px!important;min-height:36px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-trigger{appearance:none!important;justify-content:flex-start!important;padding:4px 22px 4px 30px!important;font-size:11px!important;background:var(--bg)!important;background-color:var(--bg)!important;background-image:none!important;border-color:color-mix(in srgb,var(--bg) 68%,var(--ink) 32%)!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-value{font-size:11px!important;font-family:inherit!important;font-weight:inherit!important;line-height:inherit!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-trigger svg{right:auto!important;left:6px!important;width:16px!important;height:16px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-clear{top:50%!important;right:1px!important;transform:translateY(-50%)!important;width:16px!important;min-width:16px!important;height:16px!important;min-height:16px!important;padding:1px!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-clear svg{width:11px!important;height:11px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-clear:hover{background:transparent!important;color:var(--muted)!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-shell>.dev-plain-input{appearance:none!important;box-sizing:border-box!important;width:100%!important;min-width:0!important;padding:4px 22px 4px 33px!important;font-size:11px!important;font-variant-numeric:tabular-nums;background:var(--bg)!important;background-color:var(--bg)!important;background-image:none!important;border-color:color-mix(in srgb,var(--bg) 68%,var(--ink) 32%)!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-unit-picker{top:50%!important;left:6px!important;right:auto!important;width:24px!important;transform:translateY(-50%)!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-unit-trigger{display:flex!important;justify-content:center!important;white-space:nowrap!important;width:24px!important;min-width:24px!important;min-height:26px!important;height:26px!important;padding:2px!important;border:0!important;background:transparent!important;font-size:0!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-unit-trigger svg{width:18px!important;height:18px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-field-icon.is-clear{top:50%!important;right:1px!important;transform:translateY(-50%)!important;display:grid!important;place-items:center!important;width:16px!important;min-width:16px!important;height:16px!important;min-height:16px!important;padding:1px!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-field-icon.is-clear svg{width:11px!important;height:11px!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-field-icon.is-clear:hover{background:transparent!important;color:var(--muted)!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-result-block{max-height:none!important;min-height:0!important;margin:2px 0 0!important;padding:0!important;overflow:visible!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-standard-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;max-height:none!important;gap:8px!important;overflow:visible!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-summary-card{position:relative!important;display:grid!important;grid-template-columns:max-content minmax(0,1fr) 20px!important;align-items:center!important;gap:8px!important;box-sizing:border-box!important;min-height:30px!important;padding:3px 2px!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-summary-card>span{white-space:nowrap!important;font-size:10px!important;color:var(--muted)!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-summary-card>code{min-width:0!important;max-width:100%!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;text-align:left!important;font-size:11px!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-summary-card .dev-timestamp-row-copy{justify-self:end!important;width:20px!important;min-width:20px!important;height:20px!important;min-height:20px!important;padding:3px!important;border:0!important;background:transparent!important;color:var(--muted)!important}' +
      scope + ' .dev-timestamp-bidirectional-fields{display:flex!important;align-items:stretch!important;gap:6px!important;width:100%!important;max-width:100%!important;min-width:0!important}' +
      scope + ' .dev-timestamp-bidirectional-fields>.dev-timestamp-bidirectional-field.is-datetime{display:flex!important;flex:0 0 calc(55% - 3.3px)!important;width:calc(55% - 3.3px)!important;max-width:calc(55% - 3.3px)!important;min-width:0!important}' +
      scope + ' .dev-timestamp-bidirectional-fields>.dev-timestamp-bidirectional-field.is-timestamp{display:flex!important;flex:0 0 calc(45% - 2.7px)!important;width:calc(45% - 2.7px)!important;max-width:calc(45% - 2.7px)!important;min-width:0!important}' +
      scope + ' .dev-timestamp-bidirectional-fields.is-reversed>.dev-timestamp-bidirectional-field.is-datetime{order:2!important}' +
      scope + ' .dev-timestamp-bidirectional-fields.is-reversed>.dev-timestamp-bidirectional-field.is-timestamp{order:1!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-date-time-control{position:relative!important;box-sizing:border-box!important;height:36px!important;min-height:36px!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;overflow:visible!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-trigger{height:36px!important;min-height:36px!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-shell{position:relative!important;box-sizing:border-box!important;height:36px!important;min-height:36px!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;overflow:visible!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-shell>.dev-plain-input{height:36px!important;min-height:36px!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;outline:0!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-date-time-control::after, ' + scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-shell::after{content:""!important;display:block!important;position:absolute!important;left:0!important;bottom:0!important;width:100%!important;height:1px!important;border:0!important;border-radius:0!important;background:var(--line)!important;box-shadow:none!important;pointer-events:none!important;z-index:20!important}' +
      '@media(min-width:761px){' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-date-time-control{position:relative!important;height:36px!important;min-height:36px!important;border:0!important;border-radius:0!important;border-top-left-radius:0!important;border-top-right-radius:0!important;border-bottom-left-radius:0!important;border-bottom-right-radius:0!important;background:transparent!important;box-shadow:none!important;overflow:visible!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-trigger{height:36px!important;min-height:36px!important;border:0!important;border-radius:0!important;border-top-left-radius:0!important;border-top-right-radius:0!important;border-bottom-left-radius:0!important;border-bottom-right-radius:0!important;background:transparent!important;box-shadow:none!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-date-time-control:focus-within .dev-timestamp-datetime-trigger{border-bottom-color:var(--primary)!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-shell{position:relative!important;height:36px!important;min-height:36px!important;border:0!important;border-radius:0!important;border-top-left-radius:0!important;border-top-right-radius:0!important;border-bottom-left-radius:0!important;border-bottom-right-radius:0!important;background:transparent!important;box-shadow:none!important;overflow:visible!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-shell:focus-within{border-bottom-color:var(--primary)!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-shell>.dev-plain-input{height:36px!important;min-height:36px!important;border:0!important;border-radius:0!important;border-top-left-radius:0!important;border-top-right-radius:0!important;border-bottom-left-radius:0!important;border-bottom-right-radius:0!important;background:transparent!important;box-shadow:none!important;outline:0!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-date-time-control::after,' +
      scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-shell::after{content:""!important;display:block!important;position:absolute!important;left:0!important;bottom:0!important;width:100%!important;height:1px!important;border:0!important;border-radius:0!important;background:var(--line)!important;box-shadow:none!important;pointer-events:none!important;z-index:20!important}' +
      '}' +
      '@media(min-width:761px){' +
      scope + ' .dev-timestamp-bidirectional{--dev-timestamp-input-width:220px;--dev-timestamp-input-indent:20px;grid-template-columns:minmax(0,280px) minmax(0,1fr)!important;column-gap:16px!important;width:100%!important;max-width:none!important;margin:0!important}' +
      scope + ' .dev-timestamp-title-row{grid-column:1!important;grid-row:1!important;width:calc(var(--dev-timestamp-input-width) + var(--dev-timestamp-input-indent))!important;max-width:calc(var(--dev-timestamp-input-width) + var(--dev-timestamp-input-indent))!important}' +
      scope + ' .dev-timestamp-now-control{margin-left:auto!important}' +
      scope + ' .dev-timestamp-bidirectional-fields{grid-column:1!important;grid-row:2!important;display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-auto-rows:max-content!important;gap:4px!important;width:var(--dev-timestamp-input-width)!important;max-width:var(--dev-timestamp-input-width)!important;margin:0 0 0 var(--dev-timestamp-input-indent)!important}' +
      scope + ' .dev-timestamp-bidirectional-fields>.dev-timestamp-bidirectional-field.is-datetime, ' + scope + ' .dev-timestamp-bidirectional-fields>.dev-timestamp-bidirectional-field.is-timestamp{grid-column:1!important;grid-row:auto!important;min-width:0!important;width:100%!important}' +
      scope + ' .dev-timestamp-bidirectional-fields.is-reversed>.dev-timestamp-bidirectional-field.is-datetime, ' + scope + ' .dev-timestamp-bidirectional-fields.is-reversed>.dev-timestamp-bidirectional-field.is-timestamp{grid-column:1!important;grid-row:auto!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-trigger, ' + scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-shell>.dev-plain-input{font-size:10px!important;font-weight:600!important;color:var(--ink)!important}' +
      scope + ' .dev-timestamp-bidirectional-field.is-datetime .dev-timestamp-datetime-value{font-size:10px!important;font-weight:600!important;color:var(--ink)!important}' +
      scope + ' .dev-timestamp-inline-output{position:static!important;top:auto!important;grid-column:2!important;grid-row:2!important;align-self:start!important;width:100%!important;min-width:0!important;margin:0!important;padding:0!important}' +
      scope + ' .dev-timestamp-inline-output .dev-timestamp-results, ' + scope + ' .dev-timestamp-inline-output .dev-timestamp-result-block{margin:0!important;padding:0!important}' +
      scope + ' .dev-timestamp-bidirectional>.dev-timestamp-result-block{width:100%!important;max-width:none!important;min-width:0!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-standard-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;grid-auto-flow:row!important;gap:10px!important;max-height:none!important;overflow:visible!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-standard-grid{grid-template-rows:repeat(2,minmax(36px,auto))!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-standard-grid>.dev-timestamp-summary-card[data-dev-timestamp-row="local"]{grid-column:1!important;grid-row:1!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-standard-grid>.dev-timestamp-summary-card[data-dev-timestamp-row="utc"]{grid-column:2!important;grid-row:1!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-standard-grid>.dev-timestamp-summary-card[data-dev-timestamp-row="iso"]{grid-column:3!important;grid-row:1!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-standard-grid>.dev-timestamp-summary-card[data-dev-timestamp-row="seconds"]{grid-column:1!important;grid-row:2!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-standard-grid>.dev-timestamp-summary-card[data-dev-timestamp-row="milliseconds"]:last-child{grid-column:2!important;grid-row:2!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-standard-grid>.dev-timestamp-summary-card:last-child{grid-column:auto!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-summary-card{position:relative!important;display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;gap:3px!important;min-width:0!important;max-width:100%!important;min-height:36px!important;padding:2px 22px 2px 2px!important;white-space:normal!important;overflow:visible!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-summary-card>span{display:block!important;white-space:nowrap!important;flex:none!important;font-size:10px!important}' +
      scope + ' .dev-timestamp-bidirectional .dev-timestamp-summary-card>code{display:block!important;width:auto!important;min-width:0!important;max-width:100%!important;overflow:visible!important;text-overflow:clip!important;white-space:nowrap!important;overflow-wrap:normal!important;font-size:11px!important;line-height:1.2!important}' +
      '}' +
      '}';
    document.head.appendChild(style);
  }
  let selectedTimestampResultKey = '';
  const timestampResultCardSelector = scope + ' .dev-timestamp-bidirectional .dev-timestamp-standard-grid > .dev-timestamp-summary-card[data-dev-timestamp-row]';
  function syncSelectedTimestampResult() {
    document.querySelectorAll(timestampResultCardSelector).forEach((card) => {
      const selected = Boolean(selectedTimestampResultKey) &&
        card.dataset.devTimestampRow === selectedTimestampResultKey &&
        Boolean(card.querySelector('.dev-timestamp-row-copy'));
      card.classList.toggle('is-copy-selected', selected);
    });
  }
  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : event.target?.parentElement;
    const card = target?.closest(timestampResultCardSelector);
    if (!card || !card.querySelector('.dev-timestamp-row-copy')) return;
    selectedTimestampResultKey = card.dataset.devTimestampRow || '';
    syncSelectedTimestampResult();
  }, true);
  function alignTimestampTitle() {
    const row = document.querySelector(scope + ' .dev-timestamp-title-row');
    row?.style.removeProperty('transform');
  }
  function applyResponsiveFieldLayout() {
    const fields = document.querySelector(scope + ' .dev-timestamp-bidirectional-fields');
    const dateField = fields?.querySelector('.dev-timestamp-bidirectional-field.is-datetime');
    const timestampField = fields?.querySelector('.dev-timestamp-bidirectional-field.is-timestamp');
    if (!fields || !dateField || !timestampField) return;
    const desktop = window.matchMedia('(min-width: 761px)').matches;
    const reversed = fields.classList.contains('is-reversed');
    fields.style.setProperty('flex-direction', desktop ? 'column' : 'row', 'important');
    fields.style.setProperty('gap', desktop ? '4px' : '6px', 'important');
    dateField.style.setProperty('flex', desktop ? '0 0 auto' : '0 0 calc(55% - 3.3px)', 'important');
    timestampField.style.setProperty('flex', desktop ? '0 0 auto' : '0 0 calc(45% - 2.7px)', 'important');
    dateField.style.setProperty('order', reversed ? '2' : '1', 'important');
    timestampField.style.setProperty('order', reversed ? '1' : '2', 'important');
    alignTimestampTitle();
    alignTimestampFields();
  }
  function alignTimestampFields() {
    const fields = document.querySelector(scope + ' .dev-timestamp-bidirectional-fields');
    fields?.style.removeProperty('transform');
  }
  function applyTimestampResultRows() {
    const grid = document.querySelector(scope + ' .dev-timestamp-bidirectional .dev-timestamp-standard-grid');
    if (!grid) { syncSelectedTimestampResult(); return; }
    const desktop = window.matchMedia('(min-width: 761px)').matches;
    const output = grid.closest('.dev-timestamp-inline-output');
    if (output) {
      if (desktop) output.style.setProperty('transform', 'translateY(8px)', 'important');
      else output.style.removeProperty('transform');
    }
    const positions = { local: [1, 1], utc: [2, 1], iso: [3, 1], seconds: [1, 2], milliseconds: [2, 2] };
    const cards = grid.querySelectorAll(':scope > [data-dev-timestamp-row]');
    if (!desktop) {
      ['grid-template-columns', 'grid-template-rows', 'grid-auto-flow', 'gap'].forEach((property) => grid.style.removeProperty(property));
      cards.forEach((card) => {
        card.style.removeProperty('grid-column');
        card.style.removeProperty('grid-row');
      });
      syncSelectedTimestampResult();
      return;
    }
    grid.style.setProperty('display', 'grid', 'important');
    grid.style.setProperty('grid-template-columns', 'repeat(3, minmax(0, 1fr))', 'important');
    grid.style.setProperty('grid-template-rows', 'repeat(2, minmax(36px, auto))', 'important');
    grid.style.setProperty('grid-auto-flow', 'row', 'important');
    grid.style.setProperty('gap', '10px', 'important');
    cards.forEach((card) => {
      const position = positions[card.dataset.devTimestampRow];
      if (!position) return;
      card.style.setProperty('grid-column', String(position[0]), 'important');
      card.style.setProperty('grid-row', String(position[1]), 'important');
    });
    syncSelectedTimestampResult();
  }
  window.addEventListener('resize', () => { applyResponsiveFieldLayout(); applyTimestampResultRows(); }, { passive: true });
  const localDateTime = (date) =>
    date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' +
    String(date.getDate()).padStart(2, '0') + 'T' +
    String(date.getHours()).padStart(2, '0') + ':' +
    String(date.getMinutes()).padStart(2, '0') + ':' +
    String(date.getSeconds()).padStart(2, '0');

  const updateCityClocks = (date) => {
    document.querySelectorAll('.dev-timestamp-city-card').forEach((card) => {
      const time = card.querySelector('.dev-timestamp-city-time');
      const zoneText = card.querySelector('.dev-timestamp-city-zone')?.textContent || '';
      const zone = zoneText.match(/(?:Africa|America|Antarctica|Asia|Atlantic|Australia|Europe|Indian|Pacific)\/[A-Za-z0-9_+.-]+(?:\/[A-Za-z0-9_+.-]+)*/)?.[0];
      if (!time || !zone) return;
      try {
        const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
          timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
          hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
        }).formatToParts(date).map((part) => [part.type, part.value]));
        time.textContent = parts.year + '/' + parts.month + '/' + parts.day + ' ' + parts.hour + ':' + parts.minute + ':' + parts.second;
      } catch {}
    });
  };
  window.setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    const workbench = document.querySelector(scope);
    if (!workbench) return;
    const timestamp = window.developerTimestampResult?.('timestamp');
    const date = window.developerTimestampResult?.('date');
    if (timestamp?.ok || date?.ok) return;
    updateCityClocks(new Date());
  }, 1000);
  function build() {
    const content = document.querySelector(scope + ' .dev-timestamp-content');
    if (!content) return;
    const input = content.querySelector('.dev-timestamp-card');
    const output = content.querySelector('.dev-timestamp-output-card');
    if (!input || !output || input.dataset.unifiedLayout === 'true') return;

    let frame = content.querySelector(':scope > .dev-timestamp-input-output-frame');
    if (!frame) {
      frame = document.createElement('div');
      frame.className = 'dev-timestamp-input-output-frame';
      content.insertBefore(frame, input);
    }
    if (input.parentElement !== frame) frame.appendChild(input);
    if (output.parentElement !== frame) frame.appendChild(output);

    const inputGrid = input.querySelector('.dev-timestamp-input-grid');
    const cards = Array.from(input.querySelectorAll('.dev-timestamp-input-card'));
    const timestampCard = cards.find((card) => /时间戳|timestamp/i.test(card.textContent || '')) || cards[0];
    const dateCard = cards.find((card) => card !== timestampCard) || cards[1];
    const timestampRow = timestampCard?.querySelector('.dev-timestamp-input-row:not(.dev-timestamp-date-row)');
    const dateRow = dateCard?.querySelector('.dev-timestamp-input-row.dev-timestamp-date-row');
    const timestampInput = timestampRow?.querySelector('.dev-plain-input');
    const dateInput = dateRow?.querySelector('input[data-dev-field="timestampDate"]');
    if (!timestampRow || !dateRow || !timestampInput || !dateInput) return;
    dateInput.setAttribute('aria-label', /^en(?:-|$)/i.test(document.documentElement.lang || '') ? 'Date and time' : '时间');
    timestampInput.setAttribute('aria-label', /^en(?:-|$)/i.test(document.documentElement.lang || '') ? 'Timestamp' : '时间戳');

    const resultBlocks = Array.from(output.querySelectorAll('.dev-timestamp-overview-results > .dev-timestamp-result-block'));
    const result = resultBlocks[0];
    const liveOutput = output.querySelector('.dev-live-output[data-dev-live-output]');
    if (!result || !liveOutput) return;
    const outputHead = output.querySelector('.dev-output-pane-head');
    const outputActions = outputHead?.querySelector('.dev-pane-actions');
    const historyAnchor = outputHead?.querySelector('.dev-history-anchor');
    const historyDialogs = Array.from(output.querySelectorAll('.dev-history-modal'));

    const inputHead = input.querySelector('.dev-timestamp-input-head');
    let nowButton = null;
    let nowLabelNode = null;
    if (inputHead) {
      const buttons = Array.from(inputHead.querySelectorAll('button'));
      nowButton = buttons.find((button) => /当前时间|现在|now|current/i.test((button.textContent || '').trim()));
      const clearButton = buttons.find((button) => /清空|clear/i.test((button.textContent || '').trim()));
      let shell = timestampRow.querySelector('.dev-timestamp-input-shell');
      if (!shell) {
        shell = document.createElement('div');
        shell.className = 'dev-timestamp-input-shell';
        timestampRow.insertBefore(shell, timestampInput);
        shell.appendChild(timestampInput);
      }
      if (clearButton) {
        clearButton.type = 'button';
        clearButton.classList.add('dev-timestamp-field-icon', 'is-clear');
        clearButton.dataset.timestampFieldAction = 'clear';
        clearButton.setAttribute('aria-label', '清空');
        clearButton.title = '清空';
        clearButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>';
        shell.appendChild(clearButton);
      }
      if (nowButton) {
        nowButton.type = 'button';
        nowButton.classList.remove('dev-timestamp-live-button');
        nowButton.classList.add('dev-timestamp-now-icon');
        nowButton.dataset.timestampFieldAction = 'now';
        const nowLabel = /^en(?:-|$)/i.test(document.documentElement.lang || '') ? 'Current time' : '当前时间';
        nowButton.setAttribute('aria-label', nowLabel);
        nowButton.title = nowLabel;
        nowButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/></svg>';
        nowLabelNode = document.createElement('span');
        nowLabelNode.className = 'dev-timestamp-now-label';
        nowLabelNode.textContent = nowLabel;
      }

      let timer = 0;
      let writingNow = false;
      const unitSelect = timestampRow.querySelector('select');
      const unitHint = () => ((unitSelect?.value || '') + ' ' + (unitSelect?.selectedOptions?.[0]?.textContent || '')).toLowerCase();
      const writeNow = () => {
        if (!timestampInput.isConnected) {
          if (timer) window.clearInterval(timer);
          timer = 0;
          return;
        }
        const now = Date.now();
        const milliseconds = /毫秒|milli|(^|[^a-z])ms([^a-z]|$)/.test(unitHint());
        writingNow = true;
        timestampInput.value = String(milliseconds ? now : Math.floor(now / 1000));
        dateInput.value = localDateTime(new Date(now));
        timestampInput.dispatchEvent(new Event('input', { bubbles: true }));
        timestampInput.dispatchEvent(new Event('change', { bubbles: true }));
        dateInput.dispatchEvent(new Event('input', { bubbles: true }));
        dateInput.dispatchEvent(new Event('change', { bubbles: true }));
        updateCityClocks(new Date(now));
        writingNow = false;
      };
      const selectNow = (selected) => {
        nowButton?.setAttribute('aria-pressed', String(selected));
        nowButton?.classList.toggle('is-selected', selected);
        if (selected) {
          if (!timer) {
            writeNow();
            timer = window.setInterval(writeNow, 1000);
          }
        } else if (timer) {
          window.clearInterval(timer);
          timer = 0;
        }
      };
      if (nowButton && nowButton.dataset.toggleReady !== 'true') {
        nowButton.dataset.toggleReady = 'true';
        nowButton.setAttribute('aria-pressed', 'false');
        nowButton.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopImmediatePropagation();
          selectNow(nowButton.getAttribute('aria-pressed') !== 'true');
        }, true);
        timestampInput.addEventListener('input', () => { if (!writingNow) selectNow(false); });
        timestampInput.addEventListener('change', () => { if (!writingNow) selectNow(false); });
        unitSelect?.addEventListener('change', () => {
          if (nowButton.getAttribute('aria-pressed') === 'true') writeNow();
        });
      }
      if (clearButton && clearButton.dataset.clearToggleReady !== 'true') {
        clearButton.dataset.clearToggleReady = 'true';
        clearButton.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopImmediatePropagation();
          timestampInput.value = '';
          timestampInput.dispatchEvent(new Event('input', { bubbles: true }));
          timestampInput.dispatchEvent(new Event('change', { bubbles: true }));
          selectNow(false);
        }, true);
      }
      inputHead.remove();
    }

    const module = document.createElement('section');
    module.className = 'dev-timestamp-bidirectional';
    const title = document.createElement('h3');
    title.className = 'dev-timestamp-bidirectional-title';
    title.style.setProperty('color', 'var(--ink)', 'important');
    const titleDate = document.createElement('span');
    titleDate.textContent = '日期';
    const titleTimestamp = document.createElement('span');
    titleTimestamp.textContent = '时间戳';
    titleTimestamp.className = 'is-timestamp-title';
    titleDate.style.setProperty('font-weight', '700', 'important');
    titleTimestamp.style.setProperty('font-weight', '700', 'important');
    titleDate.className = 'is-datetime-title';
    const swapButton = document.createElement('button');
    swapButton.style.setProperty('color', 'var(--ink)', 'important');
    swapButton.type = 'button';
    swapButton.className = 'dev-timestamp-bidirectional-swap';
    swapButton.setAttribute('aria-label', '交换时间和时间戳的位置');
    swapButton.title = '交换时间和时间戳的位置';
    swapButton.setAttribute('aria-pressed', 'false');
    swapButton.textContent = '⇄';
    title.append(titleDate, swapButton, titleTimestamp);
    const titleRow = document.createElement('div');
    titleRow.className = 'dev-timestamp-title-row';
    titleRow.appendChild(title);
    if (nowButton) {
      const nowControl = document.createElement('div');
      nowControl.className = 'dev-timestamp-now-control';
      if (nowLabelNode) nowControl.appendChild(nowLabelNode);
      nowControl.appendChild(nowButton);
      titleRow.appendChild(nowControl);
    }
    module.appendChild(titleRow);

    const fields = document.createElement('div');
    fields.className = 'dev-timestamp-bidirectional-fields';
    fields.style.setProperty('display', 'flex', 'important');
    fields.style.setProperty('width', '100%', 'important');
    fields.style.setProperty('max-width', '100%');
    fields.style.setProperty('min-width', '0', 'important');
    fields.style.setProperty('box-sizing', 'border-box', 'important');
    fields.style.setProperty('gap', '6px', 'important');
    const dateField = document.createElement('div');
    dateField.className = 'dev-timestamp-bidirectional-field is-datetime';
    const timestampField = document.createElement('div');
    timestampField.className = 'dev-timestamp-bidirectional-field is-timestamp';
    [dateField, timestampField].forEach((field) => {
      field.style.setProperty('width', '100%', 'important');
      field.style.setProperty('max-width', '100%', 'important');
      field.style.setProperty('min-width', '0', 'important');
      field.style.setProperty('box-sizing', 'border-box', 'important');
      const isDateField = field === dateField;
      const basis = isDateField ? 'calc(55% - 3.3px)' : 'calc(45% - 2.7px)';
      field.style.setProperty('flex', '0 0 ' + basis, 'important');
      field.style.setProperty('order', isDateField ? '1' : '2', 'important');
    });
    const dateLabel = document.createElement('span');
    dateLabel.className = 'dev-timestamp-bidirectional-label';
    dateLabel.textContent = '时间';
    const timestampLabel = document.createElement('span');
    timestampLabel.className = 'dev-timestamp-bidirectional-label';
    timestampLabel.textContent = '时间戳';
    dateField.append(dateLabel, dateRow);
    timestampField.append(timestampLabel, timestampRow);
    swapButton.addEventListener('click', () => {
      const reversed = fields.classList.toggle('is-reversed');
      applyResponsiveFieldLayout();
      swapButton.setAttribute('aria-pressed', String(reversed));
    });
    fields.append(dateField, timestampField);
    module.appendChild(fields);

    liveOutput.classList.add('dev-timestamp-inline-output');
    module.appendChild(liveOutput);

    const outputTools = document.createElement('div');
    outputTools.className = 'dev-timestamp-inline-actions';
    outputTools.setAttribute('role', 'group');
    outputTools.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Result actions' : '结果操作');
    if (historyAnchor?.childElementCount) outputTools.appendChild(historyAnchor);
    outputActions?.remove();
    if (outputTools.childElementCount) module.appendChild(outputTools);
    historyDialogs.forEach((dialog) => document.body.appendChild(dialog));

    let syncing = false;
    const unitSelect = timestampRow.querySelector('select');
    const isMilliseconds = (raw) => {
      const hint = ((unitSelect?.value || '') + ' ' + (unitSelect?.selectedOptions?.[0]?.textContent || '')).toLowerCase();
      if (/毫秒|milli|(^|[^a-z])ms([^a-z]|$)/.test(hint)) return true;
      if (/秒|second|(^|[^a-z])s([^a-z]|$)/.test(hint) && !/毫秒|milli|ms/.test(hint)) return false;
      return Math.abs(Number(raw)) >= 1e12;
    };
    const fromTimestamp = () => {
      if (syncing) return;
      const raw = String(timestampInput.value || '').trim().replaceAll(',', '');
      syncing = true;
      if (!raw || !Number.isFinite(Number(raw))) dateInput.value = '';
      else {
        const numeric = Number(raw);
        const date = new Date(isMilliseconds(raw) ? numeric : numeric * 1000);
        dateInput.value = Number.isNaN(date.getTime()) ? '' : localDateTime(date);
      }
      dateInput.dispatchEvent(new Event('input', { bubbles: true }));
      dateInput.dispatchEvent(new Event('change', { bubbles: true }));
      syncing = false;
    };
    const fromDate = () => {
      if (syncing) return;
      syncing = true;
      const date = dateInput.value ? new Date(dateInput.value) : null;
      if (!date || Number.isNaN(date.getTime())) timestampInput.value = '';
      else timestampInput.value = String(isMilliseconds('') ? date.getTime() : Math.floor(date.getTime() / 1000));
      timestampInput.dispatchEvent(new Event('input', { bubbles: true }));
      timestampInput.dispatchEvent(new Event('change', { bubbles: true }));
      syncing = false;
    };
    timestampInput.addEventListener('input', fromTimestamp);
    timestampInput.addEventListener('change', fromTimestamp);
    dateInput.addEventListener('input', fromDate);
    dateInput.addEventListener('change', fromDate);
    unitSelect?.addEventListener('change', fromTimestamp);
    if (timestampInput.value) fromTimestamp();
    else fromDate();

    input.dataset.unifiedLayout = 'true';
    inputGrid?.remove();
    input.replaceChildren(module);
    frame.replaceChildren(input);
    output.remove();
    applyResponsiveFieldLayout();
  }

  function relocateUnit() {
    const row = document.querySelector(scope + ' .dev-timestamp-bidirectional-field.is-timestamp .dev-timestamp-input-row');
    const shell = row?.querySelector('.dev-timestamp-input-shell');
    const unit = row?.querySelector('.dev-timestamp-unit-picker');
    if (shell && unit && !shell.contains(unit)) shell.appendChild(unit);
  }
  let scheduled = false;
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      build();
      relocateUnit();
      applyTimestampResultRows();
    });
  };
  const observer = new MutationObserver(schedule);
  observer.observe(document.documentElement, { childList:true, subtree:true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule, { once:true });
  else schedule();
})();
