(() => {
'use strict';
const CORE=window.OneBoxReaderEnhancementCore;
const STATS_KEY='onebox.reader-stats', OPDS_KEY='onebox.reader-opds', STATS_POSITION_KEY='onebox.reader-stats-position';
let importer=null, currentBook='', lastTick=0, lastActivity=0, lastPersist=0, stats=CORE.normalizeStats(read(STATS_KEY,{})), sources=read(OPDS_KEY,[]);
const DEVICE_KEY='onebox.reader-device-id';
function readerDeviceId(){let id=localStorage.getItem(DEVICE_KEY);if(!id){id=window.crypto?.randomUUID?.()||('device-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));localStorage.setItem(DEVICE_KEY,id)}return id}
const DEVICE_ID=readerDeviceId();
let activeUrl='', feedItems=[], nextUrl='', prevUrl='', feedTitle='', opdsBusy=false, statsExpanded=false;
let statsDrag=null, suppressStatsToggleClick=false, statsFloatingIdleTimer=0;
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key)||'')}catch{return fallback}}
function language(){return (localStorage.getItem('onebox.language')||document.documentElement.lang||'zh').startsWith('en')?'en':'zh'}
function tx(zh,en){return language()==='en'?en:zh}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function saveStats(force=false){if(!force&&Date.now()-lastPersist<55000)return;lastPersist=Date.now();stats.updatedAt=Date.now();localStorage.setItem(STATS_KEY,JSON.stringify(CORE.normalizeStats(stats)));window.dispatchEvent(new CustomEvent('onebox:reader-stats-updated'))}
function getBookName(id){try{return(JSON.parse(localStorage.getItem('onebox.library')||'[]').find(x=>x.id===id)||{}).name||tx('已删除的书籍','Removed book')}catch{return tx('书籍','Book')}}
function duration(sec){const s=Math.max(0,Math.floor(sec||0));if(s<60)return s+' '+tx('秒','sec');const m=Math.floor(s/60);if(m<60)return m+' '+tx('分钟','min');const h=Math.floor(m/60);return h+' '+tx('小时','hr')+' '+m%60+' '+tx('分钟','min')}
function compactDuration(sec){const s=Math.max(0,Math.floor(sec||0));if(s<60)return s+tx('秒','s');const m=Math.floor(s/60);if(m<60)return m+tx('分','m');const h=Math.floor(m/60),remaining=m%60;return h+tx('时','h')+(remaining?remaining+tx('分','m'):'')}
function statsHeatmapMarkup(aggregate=CORE.aggregateStats(stats)){const weeks=52,days=CORE.recentWeekDays(new Date(),weeks),squares=days.map(day=>{const value=aggregate.days[day]||0,level=value===0?0:value<300?1:value<1200?2:value<3600?3:4;return '<i data-level="'+level+'"></i>'}).join('');return '<div class="reader-stats-heatmap" style="--reader-weeks:'+weeks+'">'+squares+'</div>'}
function clampReaderStatsPosition(left,top){const size=46;return{left:Math.max(8,Math.min(Math.max(8,window.innerWidth-size-8),left)),top:Math.max(8,Math.min(Math.max(8,window.innerHeight-size-8),top))}}
function setReaderStatsPosition(card,left,top){const rect=card.getBoundingClientRect(),minLeft=card.dataset.edge?0:8,position={left:Math.max(minLeft,Math.min(Math.max(minLeft,window.innerWidth-rect.width-(card.dataset.edge?0:8)),left)),top:Math.max(8,Math.min(Math.max(8,window.innerHeight-rect.height-8),top))};card.classList.add('is-user-positioned');card.style.setProperty('left',position.left+'px','important');card.style.setProperty('top',position.top+'px','important');card.style.setProperty('right','auto','important');card.style.setProperty('bottom','auto','important');return position}
function saveReaderStatsPosition(left,top){const position=clampReaderStatsPosition(left,top),maxLeft=Math.max(8,window.innerWidth-54),maxTop=Math.max(8,window.innerHeight-54),card=document.querySelector('.reader-inline-stats.is-floating');try{localStorage.setItem(STATS_POSITION_KEY,JSON.stringify({x:maxLeft===8?0:(position.left-8)/(maxLeft-8),y:maxTop===8?0:(position.top-8)/(maxTop-8),edge:card?.dataset.edge||'',hidden:Boolean(card?.classList.contains('is-edge-hidden'))}))}catch{}}
function applySavedReaderStatsPosition(card){
  if(statsExpanded){card.classList.remove('is-user-positioned','is-edge-hidden','opens-down');card.dataset.edge='';card.dataset.panelAlign='';['left','top','right','bottom'].forEach(key=>card.style.removeProperty(key));return}
  let saved=null;try{saved=JSON.parse(localStorage.getItem(STATS_POSITION_KEY)||'null')}catch{}
  if(!saved||!Number.isFinite(Number(saved.x))||!Number.isFinite(Number(saved.y))){card.classList.remove('is-user-positioned','opens-down');card.dataset.panelAlign='right';['left','top','right','bottom'].forEach(key=>card.style.removeProperty(key));return}
  const maxLeft=Math.max(8,window.innerWidth-54),maxTop=Math.max(8,window.innerHeight-54),anchorLeft=8+Math.max(0,Math.min(1,Number(saved.x)))*(maxLeft-8),anchorTop=8+Math.max(0,Math.min(1,Number(saved.y)))*(maxTop-8);
  card.dataset.edge=saved.edge||'';
  setReaderStatsPosition(card,saved.edge==='left'?0:saved.edge==='right'?Math.max(0,window.innerWidth-46):anchorLeft,anchorTop);
  card.classList.toggle('is-edge-hidden',Boolean(saved.hidden&&saved.edge&&!statsExpanded));
  if(!statsExpanded){card.classList.remove('opens-down');card.dataset.panelAlign='left';return}
  const panel=card.querySelector('.reader-inline-stats-panel'),rect=panel?.getBoundingClientRect()||{width:0,height:0},buttonSize=46,gap=8,upSpace=anchorTop-8,downSpace=window.innerHeight-anchorTop-buttonSize-8,opensDown=upSpace<rect.height+gap&&downSpace>upSpace;
  card.classList.toggle('opens-down',opensDown);
  card.dataset.panelAlign=anchorLeft+rect.width<=window.innerWidth-8?'left':'right';
}
function hideReaderStatsFloat(card,edge){const rect=card.getBoundingClientRect();card.dataset.edge=edge;setReaderStatsPosition(card,edge==='left'?0:Math.max(0,window.innerWidth-rect.width),rect.top);card.classList.add('is-edge-hidden');saveReaderStatsPosition(rect.left,rect.top)}
function scheduleReaderStatsAutoHide(){window.clearTimeout(statsFloatingIdleTimer);const card=document.querySelector('.reader-inline-stats.is-floating');if(!card||statsExpanded||card.classList.contains('is-edge-hidden')||document.querySelector('#workspace')?.dataset.tool!=='reader')return;statsFloatingIdleTimer=window.setTimeout(()=>{const current=document.querySelector('.reader-inline-stats.is-floating');if(!current||statsExpanded)return;const rect=current.getBoundingClientRect();hideReaderStatsFloat(current,rect.left+rect.width/2<window.innerWidth/2?'left':'right')},7000)}
function dayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function start(bookId){stop();currentBook=String(bookId||'');lastTick=Date.now();lastActivity=lastTick}
function stop(){tick(true);currentBook='';lastTick=0}
function tick(force=false){if(!currentBook)return;const now=Date.now(),elapsed=Math.max(0,Math.min(30,Math.floor((now-lastTick)/1000)));lastTick=now;if(!document.hidden&&now-lastActivity<120000&&elapsed){stats=CORE.addSeconds(stats,dayKey(),currentBook,elapsed,DEVICE_ID);saveStats(force)}}
['pointerdown','touchstart','keydown','wheel'].forEach(type=>document.addEventListener(type,()=>{if(currentBook)lastActivity=Date.now()},{passive:true,capture:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden)tick(true);else if(currentBook){lastTick=Date.now();lastActivity=Date.now()}});
window.addEventListener('pagehide',()=>tick(true));
setInterval(()=>tick(false),15000);
function statsMarkup(){
  stats=CORE.normalizeStats(read(STATS_KEY,stats));const aggregate=CORE.aggregateStats(stats),today=dayKey(),activeDays=Object.values(aggregate.days).filter(value=>value>0).length;
  const shelfCount=(()=>{try{const books=JSON.parse(localStorage.getItem('onebox.library')||'[]');return Array.isArray(books)?books.length:0}catch{return 0}})();
  const isList=localStorage.getItem('onebox.reader-layout')==='list';
  const layoutIcon=isList?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6h14M5 12h14M5 18h14"/><path d="M5 6h.01M5 12h.01M5 18h.01"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg>';
  const expandIcon=statsExpanded?'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="m15 14-3 3-3-3"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="m9 16 3-3 3 3"/></svg>';
  const importIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1"/><path d="M2 13h10"/><path d="m9 16 3-3-3-3"/></svg>';
  const sourceIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5c3.5-1.5 6.2-.8 8 1.2 1.8-2 4.5-2.7 8-1.2v13c-3.5-1.5-6.2-.8-8 1.2-1.8-2-4.5-2.7-8-1.2zM12 7v13"/></svg>';
  const metric=(title,value)=>'<div><small>'+esc(title)+'</small><strong>'+esc(value)+'</strong></div>';
  const expanded='<div class="reader-inline-stats-expanded"><div class="reader-inline-stats-summary">'+metric(tx('书架','Books'),shelfCount+tx('本',''))+metric(tx('天数','Days'),activeDays+'')+metric(tx('时长','Time'),duration(aggregate.total))+metric(tx('今日','Today'),duration(aggregate.days[today]||0))+'</div><div class="reader-inline-stats-history">'+statsHeatmapMarkup(aggregate)+'</div></div>';
  const toggleLabel=tx('展开阅读概览','Open reading overview');
  const closeLabel=tx('关闭阅读概览','Close reading overview');
  const closeIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  const toggle=statsExpanded?'':'<button type="button" class="reader-inline-action reader-stats-expand-toggle reader-stats-float-toggle" data-reader-stats-toggle aria-expanded="false" aria-label="'+toggleLabel+'" title="'+toggleLabel+'">'+expandIcon+'</button>';
  const actions='<button type="button" class="reader-inline-action" data-open-reader-file aria-label="'+tx('导入书籍','Import book')+'" title="'+tx('导入书籍','Import book')+'">'+importIcon+'</button><button type="button" class="reader-inline-action" data-reader-opds aria-label="'+tx('书源','Sources')+'" title="'+tx('书源','Sources')+'">'+sourceIcon+'</button><button type="button" class="reader-inline-action reader-layout-toggle" data-reader-layout-toggle aria-label="'+tx('切换布局','Switch layout')+'" title="'+tx('切换布局','Switch layout')+'">'+layoutIcon+'</button><button type="button" class="reader-inline-action reader-stats-expand-toggle" data-reader-stats-toggle aria-expanded="true" aria-label="'+closeLabel+'" title="'+closeLabel+'">'+closeIcon+'</button>';
  requestAnimationFrame(syncReaderStatsFloat);
  return '<section class="reader-inline-stats'+(statsExpanded?' is-expanded':'')+'" aria-label="'+tx('阅读统计','Reading statistics')+'">'+toggle+'<div class="reader-inline-stats-panel" role="dialog" aria-modal="'+String(statsExpanded)+'" aria-label="'+tx('阅读概览','Reading overview')+'" '+(statsExpanded?'':'hidden')+'><header class="reader-inline-stats-panel-head"><strong>'+tx('阅读概览','Reading overview')+'</strong><div class="reader-inline-stats-actions">'+actions+'</div></header><div class="reader-inline-stats-panel-body">'+expanded+'</div></div></section>';
}
function syncReaderStatsFloat(){
  const workspace=document.querySelector('#workspace');
  const inlineCard=workspace?.dataset.tool==='reader'?workspace.querySelector('.reader-inline-stats'):null;
  const portalCard=document.querySelector('body > .reader-inline-stats');
  let card=inlineCard||portalCard;
  if(!workspace||workspace.dataset.tool!=='reader'){
    portalCard?.remove();document.querySelector('#reader-inline-stats-spacer')?.remove();statsExpanded=false;return;
  }
  document.querySelector('#reader-inline-stats-spacer')?.remove();
  if(inlineCard&&portalCard&&portalCard!==inlineCard)portalCard.remove();
  if(!card)return;
  if(inlineCard)document.body.append(card);
  card.classList.add('is-floating');
  applySavedReaderStatsPosition(card);
  scheduleReaderStatsAutoHide();
}
const readerStatsPortalObserver=new MutationObserver(()=>requestAnimationFrame(syncReaderStatsFloat));
readerStatsPortalObserver.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-tool']});
window.addEventListener('resize',()=>requestAnimationFrame(syncReaderStatsFloat),{passive:true});
['pointerdown','pointermove','keydown','wheel'].forEach(type=>document.addEventListener(type,scheduleReaderStatsAutoHide,{passive:true,capture:true}));
window.addEventListener('onebox:reader-stats-updated',()=>{const current=document.querySelector('.reader-inline-stats');if(current){current.outerHTML=statsMarkup();requestAnimationFrame(syncReaderStatsFloat)}});
document.addEventListener('pointerdown',event=>{
  const toggle=event.target.closest('.reader-stats-float-toggle');
  if(!toggle||event.button!==0||statsExpanded)return;
  const card=toggle.closest('.reader-inline-stats'),rect=toggle.getBoundingClientRect();
  if(!card)return;
  statsDrag={card,toggle,pointerId:event.pointerId,x:event.clientX,y:event.clientY,left:rect.left,top:rect.top,moved:false};
  try{toggle.setPointerCapture(event.pointerId)}catch{}
});
document.addEventListener('pointermove',event=>{
  const drag=statsDrag;
  if(!drag||drag.pointerId!==event.pointerId||!drag.card.isConnected)return;
  const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
  if(!drag.moved&&Math.hypot(dx,dy)<6)return;
  drag.moved=true;drag.card.classList.add('is-dragging');
  setReaderStatsPosition(drag.card,drag.left+dx,drag.top+dy);
  event.preventDefault();
});
function finishReaderStatsDrag(event){
  const drag=statsDrag;
  if(!drag||drag.pointerId!==event.pointerId)return;
  statsDrag=null;drag.card.classList.remove('is-dragging');
  if(!drag.moved)return;
  const rect=drag.toggle.getBoundingClientRect(),edge=rect.left+rect.width/2<window.innerWidth/2?'left':'right';
  if(rect.left<=24||rect.right>=window.innerWidth-24)hideReaderStatsFloat(drag.card,edge);else{drag.card.dataset.edge='';saveReaderStatsPosition(rect.left,rect.top)}
  suppressStatsToggleClick=true;setTimeout(()=>{suppressStatsToggleClick=false},500);
}
document.addEventListener('pointerup',finishReaderStatsDrag);
document.addEventListener('pointercancel',finishReaderStatsDrag);
document.addEventListener('click',event=>{
  if(suppressStatsToggleClick){event.preventDefault();event.stopImmediatePropagation();suppressStatsToggleClick=false;return}
  const toggle=event.target.closest('[data-reader-stats-toggle]');
  if(toggle){
    const floatingCard=toggle.closest('.reader-inline-stats.is-floating');
    if(floatingCard?.classList.contains('is-edge-hidden')){const edge=floatingCard.dataset.edge;floatingCard.classList.remove('is-edge-hidden');floatingCard.dataset.edge='';const rect=floatingCard.getBoundingClientRect();setReaderStatsPosition(floatingCard,edge==='left'?8:Math.max(8,window.innerWidth-rect.width-8),rect.top);saveReaderStatsPosition(rect.left,rect.top);scheduleReaderStatsAutoHide();event.preventDefault();return}
    window.clearTimeout(statsFloatingIdleTimer);
    statsExpanded=!statsExpanded;const current=document.querySelector('.reader-inline-stats');if(current){current.outerHTML=statsMarkup();requestAnimationFrame(syncReaderStatsFloat)}
    return;
  }
  if(statsExpanded&&event.target===document.querySelector('.reader-inline-stats.is-floating')){
    statsExpanded=false;const current=document.querySelector('.reader-inline-stats');if(current){current.outerHTML=statsMarkup();requestAnimationFrame(syncReaderStatsFloat)}
  }
});
document.addEventListener('keydown',event=>{
  if(event.key!=='Escape'||!statsExpanded)return;
  statsExpanded=false;const current=document.querySelector('.reader-inline-stats');if(current){current.outerHTML=statsMarkup();requestAnimationFrame(syncReaderStatsFloat)}
});

function modalShell(title,body,dialogClass=''){closeModal();const node=document.createElement('div');node.className='reader-extra-overlay';node.dataset.readerExtraOverlay='';node.innerHTML='<section class="reader-extra-dialog '+dialogClass+'" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><header><strong>'+esc(title)+'</strong><button type="button" data-extra-close aria-label="'+tx('关闭','Close')+'"><svg class="lucide lucide-x" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></header><div class="reader-extra-body">'+body+'</div></section>';document.body.append(node);return node}
function closeModal(){document.querySelector('[data-reader-extra-overlay]')?.remove()}
function renderStats(){
stats=CORE.normalizeStats(read(STATS_KEY,stats));const aggregate=CORE.aggregateStats(stats),today=dayKey(),days=CORE.recentWeekDays(new Date(),52),total=aggregate.total,activeDays=Object.values(aggregate.days).filter(x=>x>0).length;
const squares=days.map(d=>{const value=aggregate.days[d]||0;const level=value===0?0:value<300?1:value<1200?2:value<3600?3:4;return '<i title="'+d+' · '+duration(value)+'" data-level="'+level+'"></i>'}).join('');
const top=Object.entries(aggregate.books).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([id,seconds])=>'<li><span>'+esc(getBookName(id))+'</span><b>'+duration(seconds)+'</b></li>').join('');
const body='<div class="reader-stats-summary"><article><small>'+tx('累计阅读','Total reading')+'</small><strong>'+duration(total)+'</strong></article><article><small>'+tx('阅读天数','Reading days')+'</small><strong>'+activeDays+'</strong></article><article><small>'+tx('今天','Today')+'</small><strong>'+duration(aggregate.days[today]||0)+'</strong></article></div><div class="reader-stats-heatmap">'+squares+'</div><div class="reader-stats-legend"><span>'+tx('少','Less')+'</span><i data-level="0"></i><i data-level="1"></i><i data-level="2"></i><i data-level="3"></i><i data-level="4"></i><span>'+tx('多','More')+'</span></div><h3>'+tx('阅读最多','Top books')+'</h3><ol class="reader-stats-books">'+(top||'<li>'+tx('还没有阅读记录','No reading sessions yet')+'</li>')+'</ol>';
modalShell(tx('阅读统计','Reading statistics'),body);
}
function sourceList(){return Array.isArray(sources)?sources.filter(s=>s&&s.url):[]}
function renderOPDS(items=feedItems,title=feedTitle){
const list=sourceList();const opts=list.map((s,i)=>'<option value="'+i+'" '+(s.url===activeUrl?'selected':'')+'>'+esc(s.name||s.url)+'</option>').join('');
const entries=(items||[]).map((item,i)=>'<article class="reader-opds-entry"><div><strong>'+esc(item.title||tx('未命名','Untitled'))+'</strong>'+(item.author?'<small>'+esc(item.author)+'</small>':'')+(item.summary?'<p>'+esc(item.summary).slice(0,260)+'</p>':'')+'</div>'+(item.url?'<button type="button" data-opds-open="'+i+'">'+tx('打开','Open')+'</button>':'')+(item.acquisition?'<button type="button" data-opds-download="'+i+'" '+(opdsBusy?'disabled':'')+'>'+tx('加入书架','Add to shelf')+'</button>':'')+'</article>').join('');
const body='<div class="reader-opds-toolbar"><div class="reader-opds-source-row"><div class="reader-opds-input-wrap'+(activeUrl?' has-value':'')+'"><input type="url" id="readerOpdsUrl" placeholder="https://…/opds" value="'+esc(activeUrl)+'"><button class="reader-opds-input-action" type="button" data-opds-add aria-label="'+tx('添加','Add')+'" title="'+tx('添加','Add')+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div></div><div class="reader-opds-source-row"><select id="readerOpdsSource"><option value="">'+tx('已保存的书源','Saved sources')+'</option>'+opts+'</select></div><form class="reader-opds-search" data-opds-search><div class="reader-opds-input-wrap"><input type="search" id="readerOpdsQuery" placeholder="'+tx('搜索书源','Search catalog')+'"><button class="reader-opds-input-action" type="submit" aria-label="'+tx('搜索','Search')+'" title="'+tx('搜索','Search')+'"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg></button></div></form></div><div class="reader-opds-heading"><strong>'+esc(title||tx('书源目录','Catalog'))+'</strong>'+(!title&&!entries?'<small>（'+tx('添加或选择书源开始浏览','Add or choose a source to browse')+'）</small>':'')+'</div><div class="reader-opds-list">'+entries+'</div><div class="reader-opds-pagination">'+(prevUrl?'<button data-opds-page="prev">'+tx('上一页','Previous')+'</button>':'')+(nextUrl?'<button data-opds-page="next">'+tx('下一页','Next')+'</button>':'')+'</div>';
modalShell(tx('添加','Add'),body,'reader-opds-dialog');
}
function parseFeed(xml,base){
const doc=new DOMParser().parseFromString(xml,'application/xml');if(doc.querySelector('parsererror'))throw Error(tx('书源返回的 XML 无法解析','The catalog returned invalid XML'));
const children=(el,name)=>Array.from(el.children||[]).filter(x=>x.localName===name);
const first=(el,name)=>children(el,name)[0];
const links=(el)=>children(el,'link').map(l=>({href:CORE.safeTemplateUrl(l.getAttribute('href'),base),rel:l.getAttribute('rel')||'',type:l.getAttribute('type')||'',title:l.getAttribute('title')||''})).filter(x=>x.href);
const entries=children(doc.documentElement,'entry').map(entry=>{const ls=links(entry),title=first(entry,'title')?.textContent?.trim()||'',summary=first(entry,'summary')?.textContent?.trim()||first(entry,'content')?.textContent?.trim()||'',author=first(entry,'author')?.textContent?.trim()||'';const acquisition=ls.find(l=>/acquisition/i.test(l.rel))||ls.find(l=>/epub|pdf|mobi|azw3|fb2|plain/i.test(l.type));const nav=ls.find(l=>/application\/(?:atom\+xml|opds\+json)|opds-catalog/i.test(l.type))||ls.find(l=>/subsection|collection|related/i.test(l.rel));return{title,summary,author,url:nav?.href||'',acquisition:acquisition?.href||'',type:acquisition?.type||'',filename:''}});
const feedLinks=links(doc.documentElement);return{title:first(doc.documentElement,'title')?.textContent?.trim()||'',entries,next:feedLinks.find(l=>l.rel==='next')?.href||'',prev:feedLinks.find(l=>l.rel==='previous')?.href||'',search:feedLinks.find(l=>l.rel==='search')?.href||''};
}
async function loadFeed(url){const safe=CORE.safeHttpUrl(url);if(!safe)throw Error(tx('请输入有效的 HTTP(S) 书源地址','Enter a valid HTTP(S) catalog URL'));activeUrl=safe;opdsBusy=true;renderOPDS([],tx('正在加载…','Loading…'));try{const response=await fetch(safe,{headers:{Accept:'application/atom+xml, application/opds+json, application/json, text/xml, */*'}});if(!response.ok)throw Error('HTTP '+response.status);const type=response.headers.get('content-type')||'';if(/opds\\+json|application\/json/i.test(type)){const data=await response.json();const pubs=data.publications||[];feedItems=pubs.map(p=>{const links=p.links||[];const acq=links.find(l=>/acquisition/i.test(l.rel||''))||links.find(l=>/epub|pdf|mobi|azw3|fb2/i.test(l.type||''));const nav=links.find(l=>/opds|atom/i.test(l.type||''));return{title:p.metadata?.title||'',author:p.metadata?.author?.map?.(a=>a.name||a).join(', ')||'',summary:p.metadata?.description||'',url:nav?CORE.safeHttpUrl(nav.href,safe):'',acquisition:acq?CORE.safeHttpUrl(acq.href,safe):'',type:acq?.type||''}});nextUrl=(data.links||[]).find(l=>l.rel==='next')?CORE.safeHttpUrl((data.links||[]).find(l=>l.rel==='next').href,safe):'';prevUrl=(data.links||[]).find(l=>l.rel==='previous')?CORE.safeHttpUrl((data.links||[]).find(l=>l.rel==='previous').href,safe):'';feedTitle=data.metadata?.title||'OPDS';for(const p of data.navigation||data.catalogs||[])feedItems.push({title:p.title||p.metadata?.title||'',summary:p.summary||'',url:CORE.safeHttpUrl(p.href,safe),acquisition:'',type:p.type||''});}else{const parsed=parseFeed(await response.text(),safe);feedItems=parsed.entries;nextUrl=parsed.next;prevUrl=parsed.prev;feedTitle=parsed.title||'OPDS';if(parsed.search)window.dispatchEvent(new CustomEvent('onebox:opds-search-link',{detail:{href:parsed.search,base:safe}}));}opdsBusy=false;renderOPDS(feedItems,feedTitle)}catch(error){opdsBusy=false;feedItems=[];nextUrl='';renderOPDS([],tx('加载失败：','Could not load: ')+(error.message||tx('请检查书源地址或跨域设置','check URL or CORS settings')))}finally{opdsBusy=false}}
function saveSource(){const input=document.querySelector('#readerOpdsUrl'),url=CORE.safeHttpUrl(input?.value);if(!url){alert(tx('请输入有效的 HTTP(S) 地址','Enter a valid HTTP(S) URL'));return}if(!sourceList().some(s=>s.url===url))sources=[...sourceList(),{name:new URL(url).hostname,url}];localStorage.setItem(OPDS_KEY,JSON.stringify(sources));activeUrl=url;loadFeed(url)}
async function downloadEntry(index){const item=feedItems[Number(index)];if(!item?.acquisition||!importer)return;opdsBusy=true;renderOPDS(feedItems,feedTitle);try{const response=await fetch(item.acquisition,{headers:{Accept:'application/epub+zip, application/pdf, application/x-mobipocket-ebook, application/octet-stream, */*'}});if(!response.ok)throw Error('HTTP '+response.status);const blob=await response.blob();if(blob.size>256*1024*1024)throw Error(tx('文件超过 256 MB 限制','File exceeds the 256 MB limit'));const extFromType={'application/epub+zip':'epub','application/pdf':'pdf','application/x-mobipocket-ebook':'mobi','application/vnd.amazon.ebook':'azw3','application/fb2+zip':'fb2','text/plain':'txt'};let filename='';const disposition=response.headers.get('content-disposition')||'';filename=disposition.match(/filename\*=UTF-8''([^;]+)/i)?.[1]||disposition.match(/filename="?([^";]+)"?/i)?.[1]||'';try{filename=decodeURIComponent(filename)}catch{}const ext=(item.type.split(';')[0]&&Object.entries(extFromType).find(([mime])=>item.type.includes(mime))?.[1])||item.acquisition.split(/[?#]/)[0].split('.').pop()?.toLowerCase()||'epub';if(!/^(epub|pdf|mobi|azw3|fb2|txt|md|markdown)$/.test(ext))throw Error(tx('书源文件格式暂不支持','Unsupported file format'));if(!filename)filename=(item.title||'OPDS book').replace(/[\\/:*?"<>|]/g,'_')+'.'+ext;if(!filename.toLowerCase().endsWith('.'+ext))filename+='.'+ext;await importer([new File([blob],filename,{type:blob.type||item.type||'application/octet-stream',lastModified:Date.now()})]);closeModal()}catch(error){alert(tx('下载失败：','Download failed: ')+(error.message||tx('请确认站点允许跨域下载','check CORS permissions')))}finally{opdsBusy=false;if(document.querySelector('[data-reader-extra-overlay]'))renderOPDS(feedItems,feedTitle)}}
document.addEventListener('input',event=>{if(event.target.matches('#readerOpdsUrl, #readerOpdsQuery'))event.target.closest('.reader-opds-input-wrap')?.classList.toggle('has-value',Boolean(event.target.value.trim()))});
document.addEventListener('click',event=>{
if(event.target.closest('[data-extra-close]')||event.target.matches('[data-reader-extra-overlay]')){closeModal();return}
if(event.target.closest('[data-reader-stats]')){renderStats();return}
if(event.target.closest('[data-reader-opds]')){activeUrl='';feedItems=[];nextUrl='';renderOPDS();return}
if(event.target.closest('[data-opds-add]')){event.preventDefault();saveSource();return}

const open=event.target.closest('[data-opds-open]');if(open){const item=feedItems[Number(open.dataset.opdsOpen)];if(item?.url)loadFeed(item.url);return}
const dl=event.target.closest('[data-opds-download]');if(dl){void downloadEntry(dl.dataset.opdsDownload);return}
const page=event.target.closest('[data-opds-page]');if(page){const url=page.dataset.opdsPage==='next'?nextUrl:prevUrl;if(url)loadFeed(url);return}
});
document.addEventListener('change',event=>{if(event.target.id==='readerOpdsSource'){const src=sourceList()[Number(event.target.value)];if(src){const input=document.querySelector('#readerOpdsUrl');if(input)input.value=src.url;loadFeed(src.url)}}});
document.addEventListener('submit',async event=>{if(!event.target.matches('[data-opds-search]'))return;event.preventDefault();const query=document.querySelector('#readerOpdsQuery')?.value?.trim();if(!query)return;const url=activeUrl;if(!url)return;try{const response=await fetch(url,{headers:{Accept:'application/atom+xml, application/opds+json, application/json, text/xml'}});if(!response.ok)throw Error('HTTP '+response.status);const doc=new DOMParser().parseFromString(await response.text(),'application/xml');const link=Array.from(doc.getElementsByTagNameNS('*','link')).find(l=>l.getAttribute('rel')==='search');const href=link?.getAttribute('href');if(!href){alert(tx('此书源未提供搜索链接','This catalog has no search link'));return}let template=CORE.safeTemplateUrl(href,url);if(!template){alert(tx('搜索地址无效','Invalid search URL'));return}if(/opensearchdescription/i.test(link?.getAttribute('type')||'')){const description=await fetch(template,{headers:{Accept:'application/opensearchdescription+xml, application/xml, text/xml'}});if(!description.ok)throw Error('HTTP '+description.status);const searchDoc=new DOMParser().parseFromString(await description.text(),'application/xml');const searchEntry=Array.from(searchDoc.getElementsByTagName('Url')).find(item=>/atom|opds|json/i.test(item.getAttribute('type')||''));template=CORE.safeTemplateUrl(searchEntry?.getAttribute('template'),template);if(!template)throw Error(tx('书源搜索模板无效','Invalid OpenSearch template'))}const expanded=CORE.expandSearchTemplate(template,query);if(!expanded)throw Error(tx('搜索地址无效','Invalid search URL'));loadFeed(expanded)}catch(error){alert(tx('搜索失败：','Search failed: ')+error.message)}});
window.addEventListener('onebox:reader-session-start',event=>start(event.detail?.bookId));
window.addEventListener('onebox:reader-session-stop',stop);
window.OneBoxReaderExtras={statsMarkup,setImporter(value){importer=typeof value==='function'?value:null},start,stop,getStats:()=>CORE.normalizeStats(stats)};
})();
