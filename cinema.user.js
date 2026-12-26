// ==UserScript==
// @name         Улучшение сайта для фильмов
// @namespace    local.cinema.layout
// @version      0.9.0
// @homepageURL  https://github.com/IlyaOstt/CinemaPlus
// @updateURL    https://raw.githubusercontent.com/IlyaOstt/CinemaPlus/main/cinema.user.js
// @downloadURL  https://raw.githubusercontent.com/IlyaOstt/CinemaPlus/main/cinema.user.js
// @description  КиноПереход с Кинопоиска, кинорежим и история просмотра на fixtyflux.cfd.
// @match        https://*/*
// @match        http://kinopoisk.ru/*
// @match        http://www.kinopoisk.ru/*
// @match        http://hd.kinopoisk.ru/*
// @grant        GM.openInTab
// @grant        GM_addStyle
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @run-at       document-idle
// ==/UserScript==

(() => {
  'use strict';
  if (window === window.top && ['kinopoisk.ru','www.kinopoisk.ru','hd.kinopoisk.ru'].includes(location.hostname)) {
    initKinoLink();
    return;
  }

  function initKinoLink() {
    const TARGET_HOST = 'kinokino.win';

    // Изображение из Tape Operator от Kirlovon
    const BANNER_IMAGE = 'data:image/webp;base64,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';

    const button = document.createElement('button');
    button.type = 'button';
    button.title = 'Открыть на ' + TARGET_HOST;
    button.setAttribute('aria-label', button.title);
    button.style.cssText = `
        all: unset; position: fixed; top: -48px; left: 8px;
        width: 32px; height: 128px; z-index: 2147483647;
        background: url("${BANNER_IMAGE}") no-repeat center / contain;
        cursor: pointer; opacity: 0;
        transition: opacity .15s ease, top .15s ease;
        filter: drop-shadow(0 2px 2px rgba(0,0,0,.5));
    `;
    button.onmouseenter = () => button.style.top = '-12px';
    button.onmouseleave = () => button.style.top = '-24px';

    function openPage(background) {
        const url = new URL(location.href);
        url.hostname = TARGET_HOST;
        GM.openInTab(url.href, { active: !background });
    }

    button.onclick = event => { if (event.button === 0) openPage(false); };
    button.onmousedown = event => {
        if (event.button === 1) {
            event.preventDefault();
            openPage(true);
        }
    };

    function updateButton() {
        if (!/^\/(film|series)\//.test(location.pathname)) {
            if (button.isConnected) button.remove();
        } else if (!button.isConnected) {
            document.body.appendChild(button);
            setTimeout(() => {
                button.style.top = '-24px';
                button.style.opacity = '1';
            }, 300);
        }
    }

    window.addEventListener('popstate', updateButton);
    new MutationObserver(updateButton).observe(document.body, { childList: true, subtree: true });
    updateButton();
  }

  const hostOrigin = 'https://fixtyflux.cfd';
  const hostPage = window.top === window && location.origin === hostOrigin;
  if (!hostPage && (window === window.top || window.parent !== window.top)) return;
  const connectMessage = 'wc-connect-player-v1';
  const historyStore = 'wc-local-watch-history-v1';
  const historyMessage = 'wc-current-playback-v1';
  const allplayOrigins = new Set(['https://theatre.stravers.live','https://theatre.standoffyc.com']);
  let isAllplay = allplayOrigins.has(location.origin);
  const embedOrigins = new Set(['https://api.datavex.ws', ...allplayOrigins]);
  function episodeNumbers() {
    // Read the selected headers, never arbitrary numeric text (e.g. "4K",
    // "1080p", or a dubbing studio with a number in its name).
    const selectors='.selects.ui .select__item .select__item-text, .top-left_2-x .head_1gl .headText_3i3';
    const headers=[...document.querySelectorAll(selectors)];
    const labels=headers.map(el=>el.textContent.trim()).filter(Boolean);
    const seasonWord=/(?:сезон(?:а|ов)?|season)/iu;
    const episodeWord=/(?:сери(?:я|и|ю|й)|эпизод(?:а|ов)?|episode)/iu;
    const adjacentNumber=(label,word)=>{
      const pattern=word.source;
      const match=label.match(new RegExp('(?:'+pattern+')\\s*[:№#.-]?\\s*(\\d{1,4})(?!\\d)','iu'))||
                  label.match(new RegExp('(?:^|\\s)(\\d{1,4})\\s*[-.:]?\\s*(?:'+pattern+')','iu'));
      const n=match?Number(match[1]):null;
      return n>0&&n<=10000?n:null;
    };
    let season=null,episode=null,hasSeason=false,hasEpisode=false;
    for(const label of labels){
      if(seasonWord.test(label)){hasSeason=true;season=season||adjacentNumber(label,seasonWord);}
      if(episodeWord.test(label)){hasEpisode=true;episode=episode||adjacentNumber(label,episodeWord);}
      const compact=label.match(/\bS(\d{1,3})\s*E(\d{1,4})\b/i);
      if(compact){hasSeason=true;hasEpisode=true;season=Number(compact[1])||season;episode=Number(compact[2])||episode;}
    }
    const nav=!!document.querySelector('.episode-next,.episode-prev')||
      [...document.querySelectorAll('.allplay__controls button[title],.allplay__controls button[aria-label]')]
      .some(el=>/(?:следующ|предыдущ|next|prev)/iu.test((el.title||'')+' '+(el.getAttribute('aria-label')||''))&&episodeWord.test((el.title||'')+' '+(el.getAttribute('aria-label')||'')));
    // Observed players expose season, episode, translation as three headers.
    // Accept a pure numeric pair only in that layout (or with episode nav).
    const pureNumber=t=>/^\d{1,3}$/.test(t||'')?Number(t)||null:null;
    const pair=(labels.length>=3||nav)&&pureNumber(labels[0])&&pureNumber(labels[1]);
    if(pair){season=season||pureNumber(labels[0]);episode=episode||pureNumber(labels[1]);}
    const mediaKind=hasSeason||hasEpisode||nav||pair?'series':labels.length?'movie':null;
    return {season,episode,mediaKind};
  }
  function startPlaybackReporter(session) {
    if (window.parent === window) return;
    let lastSent=0, last=''; let currentVideo=null, started=false;
    function report(force=false) {
      const video=[...document.querySelectorAll('video')]
        .filter(v=>v.getBoundingClientRect().width>100&&v.getBoundingClientRect().height>80)
        .sort((a,b)=>b.getBoundingClientRect().width*b.getBoundingClientRect().height -
                     a.getBoundingClientRect().width*a.getBoundingClientRect().height)[0];
      if(!video||!Number.isFinite(video.currentTime))return;
      if(currentVideo!==video){currentVideo=video;started=false;last='';}
      if(!video.paused && video.readyState>=2) started=true;
      if(!started)return;
      const meta=episodeNumbers(), seconds=Math.max(0,Math.floor(video.currentTime));
      const duration=Number.isFinite(video.duration)&&video.duration>0?Math.floor(video.duration):null;
      const ended=video.ended===true;
      const signature=[meta.season,meta.episode,meta.mediaKind,seconds,duration,ended].join(':');
      if(last===signature || (!force&&Date.now()-lastSent<5000))return;
      last=signature;lastSent=Date.now();
      window.parent.postMessage({type:historyMessage,session,...meta,seconds,duration,ended},hostOrigin);
    }
    for(const ev of ['playing','pause','seeked','ended']) {
      document.addEventListener(ev,()=>report(true),true);
    }
    for (const ev of ['loadstart','emptied','loadedmetadata']) {
      document.addEventListener(ev,e=>{if(e.target===currentVideo){started=false;last='';}},true);
    }
    setInterval(report,5000);
    report(true);
    window.addEventListener('pagehide',()=>report(true));
    return next=>{session=next;last='';report(true);};
  }

  function initLocalHistory() {
    if(!/^\/watch\/?$/.test(location.pathname))return;
    if(!/^\d{1,15}$/.test(new URL(location.href).searchParams.get('id')||''))return;
    const removedThisPage=new Set();
    const menuSelector='.kinobox__menuItem[data-iframe-url]';
    const historyHash='#cinemaplus-history';
    // Never persist an embed URL: it may contain short-lived access tokens.
    function playerHost(src){
      if(!src)return '';
      try{
        const url=new URL(src,document.baseURI);
        return url.protocol==='https:' ? url.hostname : '';
      }catch{return '';}
    }
    function menuItems(frame){
      return [...(frame.closest('.kinobox')||document).querySelectorAll(menuSelector)];
    }
    function currentPlayer(frame){
      if(!frame?.matches('iframe.kinobox__iframe'))return null;
      const domain=playerHost(frame.src);
      if(!domain)return null;
      const items=menuItems(frame).filter(el=>playerHost(el.dataset.iframeUrl)===domain);
      const item=items.find(el=>el.dataset.iframeUrl===frame.src) ||
        items.find(el=>el.classList.contains('kinobox__menuItem--active')) ||
        (items.length===1 ? items[0] : null);
      const number=item?.dataset.number;
      return {domain,number:/^\d{1,4}$/.test(number)?number:null};
    }
    function provider(domain){
      return allplayOrigins.has('https://'+domain)?'allplay':domain;
    }
    let restoring=null;
    function stopRestore(){
      if(restoring)clearTimeout(restoring.timer);
      restoring=null;
    }
    function beginRestore(){
      stopRestore();
      if(location.hash!==historyHash)return;
      const player=getEntries().find(x=>String(x.id)===id())?.player;
      if(!player?.domain)return;
      restoring={key:id(),player,clicked:false,timer:setTimeout(stopRestore,10000)};
      try{window.history.replaceState(window.history.state,'',location.pathname+location.search);}catch{}
      tryRestore();
    }
    function tryRestore(){
      const state=restoring;
      if(!state)return;
      if(state.key!==id())return stopRestore();
      const frame=historyPlayer();
      if(!frame?.matches('iframe.kinobox__iframe'))return;
      const {domain,number}=state.player;
      const items=menuItems(frame).filter(el=>provider(playerHost(el.dataset.iframeUrl))===provider(domain));
      const target=items.find(el=>el.dataset.number===number) || (items.length===1?items[0]:null);
      if(!target)return;
      const current=currentPlayer(frame);
      if(current && provider(current.domain)===provider(domain) &&
         (items.length===1 || current.number===target.dataset.number))return stopRestore();
      if(state.clicked)return;
      state.clicked=true;
      target.click();
    }
    document.addEventListener('click',e=>{
      if(restoring && e.isTrusted && e.target.closest?.(menuSelector))stopRestore();
    },true);
    window.addEventListener('hashchange',beginRestore);
    const host=document.createElement('aside');
    host.id='wc-local-history-host';
    const shadow=host.attachShadow({mode:'closed'});
    const style=document.createElement('style');
    style.textContent=`
      :host{display:block;color:#ececec;font:13px/1.35 system-ui,sans-serif}
      .panel{height:100%;box-sizing:border-box;display:flex;flex-direction:column;
        background:#151515;border:1px solid #2a2a2a;border-radius:13px;overflow:hidden}
      header{display:flex;align-items:center;justify-content:space-between;gap:4px;padding:12px 10px 10px;border-bottom:1px solid #292929}
      h2{font-size:14px;letter-spacing:.01em;margin:0;font-weight:650;}
      button{color:#ddd;background:#292929;border:0;border-radius:8px;cursor:pointer;font:inherit;}
      button:hover,button:focus-visible{background:#414141;color:white}
      .collapse{padding:3px 7px;font-size:16px;line-height:1}
      .track{margin:8px 7px 3px;padding:8px 3px;background:#285e49;color:white;font-weight:600;overflow-wrap:anywhere}
      .track:hover{background:#33775d}
      .status{font-size:11px;text-align:center;color:#bbb;padding:0 6px}
      .tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;padding:7px;border-bottom:1px solid #292929}
      .tabs button{min-width:0;padding:7px 3px;font-size:11px;overflow-wrap:anywhere;line-height:1.2;background:#202020}
      .tabs button:last-child{grid-column:1/-1}
      .tabs button[aria-pressed="true"]{background:#444;color:#fff;box-shadow:inset 0 0 0 1px #626262}
      .entry-tools{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0 8px;padding:0 2px}
      .entry-tools button{padding:4px 6px;font-size:10px;background:#252525;color:#ccc}
      .entry-tools button:hover,.entry-tools button:focus-visible{background:#414141;color:white}
      .rows{overflow:auto;flex:1;padding:7px;scrollbar-width:thin;scrollbar-color:#555 transparent}
      .empty{color:#aaa;font-size:12px;padding:8px 4px;line-height:1.55}
      .entry{position:relative;margin-bottom:5px}
      a{display:block;text-decoration:none;color:#eee;border-radius:9px;padding:10px 29px 10px 8px;border:1px solid transparent;background:#1e1e1e;}
      .remove-entry{position:absolute;top:5px;right:5px;width:22px;height:22px;padding:0;
        font:17px/1 system-ui,sans-serif;background:transparent;color:#aaa;border-radius:6px;}
      .remove-entry:hover,.remove-entry:focus-visible{background:#363636;color:#fff;}
      a:hover,a:focus-visible{background:#292929;border-color:#494949}
      a.current{border-color:#686868;}
      .name{display:block;font-weight:600;overflow-wrap:anywhere;line-height:1.3}
      .details{display:block;font-size:11px;color:#b9b9b9;margin-top:5px;line-height:1.45}
      .rail{height:3px;border-radius:20px;background:#434343;overflow:hidden;margin-top:7px}
      .fill{height:100%;background:#c9c9c9;border-radius:20px}
      footer{border-top:1px solid #292929;padding:8px}
      .clear{width:100%;padding:7px 4px;font-size:11px;color:#aaa;}
      .panel[hidden],.open[hidden]{display:none}
      .open{width:100%;padding:10px 4px;font-size:12px}
      @media(max-width:850px){header{padding:8px 4px}h2{font-size:11px}.rows{padding:4px}a{padding:6px 24px 6px 4px}.name{font-size:11px}.details{font-size:10px}.clear{font-size:10px}}
    `;
    shadow.append(style);
    const panel=document.createElement('section'); panel.className='panel';
    const header=document.createElement('header'), title=document.createElement('h2');title.textContent='История';
    const close=document.createElement('button');close.type='button';close.className='collapse';close.textContent='×';close.title='Свернуть историю';close.setAttribute('aria-label','Свернуть историю');
    header.append(title,close);
    const tabs=document.createElement('nav');tabs.className='tabs';tabs.setAttribute('aria-label','Разделы истории');
    const categories=[['series','Сериалы'],['movie','Фильмы'],['watched','Просмотренное']];
    const categoryButtons=new Map();
    let selectedCategory=null, selectedManually=false;
    for(const [key,label] of categories){
      const button=document.createElement('button');button.type='button';button.textContent=label;
      button.addEventListener('click',()=>{selectedCategory=key;selectedManually=true;render();});
      categoryButtons.set(key,button);tabs.append(button);
    }
    const rows=document.createElement('div');rows.className='rows';
    const footer=document.createElement('footer'),clear=document.createElement('button');clear.type='button';clear.className='clear';clear.textContent='Очистить всё';footer.append(clear);
    const track=document.createElement('button'),status=document.createElement('div');
    track.type='button';track.className='track';status.className='status';
    status.setAttribute('role','status');
    let lastProgressId='';
    function trackCurrent(){
      const key=id();
      if(!/^\d{1,15}$/.test(key))return;
      removedThisPage.delete(key);
      let entry=getEntries().find(x=>String(x.id)===key);
      if(!entry){
        entry={id:key,title:document.title.trim().slice(0,200)||('Видео '+key),updated:Date.now(),seconds:0};
        const player=currentPlayer(historyPlayer());
        if(player)entry.player=player;
        GM_setValue(historyStore,[entry,...getEntries()].slice(0,60));
      }
      selectedCategory=category(entry);selectedManually=false;
      panel.hidden=false;open.hidden=true;
      render();
      rows.querySelector('.current')?.scrollIntoView({block:'nearest'});
    }
    track.addEventListener('click',trackCurrent);
    GM_registerMenuCommand('Отслеживать текущее видео',trackCurrent);
    panel.append(header,track,status,tabs,rows,footer);
    const open=document.createElement('button');open.type='button';open.className='open';open.textContent='История ▸';open.hidden=true;
    close.addEventListener('click',()=>{panel.hidden=true;open.hidden=false;});
    open.addEventListener('click',()=>{panel.hidden=false;open.hidden=true;});
    shadow.append(panel,open);document.body.append(host);
    GM_addStyle(`
      #wc-local-history-host {
        position:fixed !important;top:15vh !important;top:15dvh !important;
        left:calc(85vw + 10px) !important;width:calc(15vw - 20px) !important;max-width:320px !important;
        height:70vh !important;height:70dvh !important;
        z-index:2147483001 !important;box-sizing:border-box !important;
      }
      html:not(.windowed-cinema-active-v01) #wc-local-history-host,
      html:has(:fullscreen) #wc-local-history-host {display:none !important;}
    `);
    function id(){return new URL(location.href).searchParams.get('id')||'';}
    function getEntries(){
      const arr=GM_getValue(historyStore,[]);
      if(!Array.isArray(arr))return [];
      return arr.filter(x=>x&&/^\d{1,15}$/.test(String(x.id))&&typeof x.title==='string'&&Number.isFinite(x.updated))
        .sort((a,b)=>b.updated-a.updated).slice(0,60);
    }
    // Legacy records have no type/status fields: infer type from episode
    // metadata without deleting or rewriting any saved entries.
    function kind(entry){
      if(entry.kindOverride==='series'||entry.kindOverride==='movie')return entry.kindOverride;
      if(entry.kindDetected==='series'||entry.kindDetected==='movie')return entry.kindDetected;
      return entry.season>0||entry.episode>0?'series':'movie';
    }
    const watchedThreshold=0.95;
    function nearEnd(entry){
      return Number.isFinite(entry?.duration)&&entry.duration>0&&
        Number.isFinite(entry.seconds)&&entry.seconds>=entry.duration*watchedThreshold;
    }
    function category(entry){return entry.watched===true?'watched':kind(entry);}
    function updateEntry(key,changes){
      GM_setValue(historyStore,getEntries().map(x=>String(x.id)===key?{...x,...changes}:x));render();
    }
    function clock(seconds) {
      const n=Math.max(0,Math.floor(Number(seconds)||0)), h=Math.floor(n/3600),m=Math.floor(n/60)%60,s=n%60;
      return (h?h+':':'')+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
    }
    function render(){
      const all=getEntries();
      const current=all.find(x=>String(x.id)===id());
      track.textContent=current?'✓ В истории · Показать':'+ Отслеживать';
      if(!current)lastProgressId='';
      const label=!current?'':lastProgressId===id()?'Прогресс получен · '+clock(current.seconds):'Ждём данные плеера';
      if(status.textContent!==label)status.textContent=label;
      if(!selectedCategory)selectedCategory=all.length?category(all.find(x=>String(x.id)===id())||all[0]):'series';
      const records=all.filter(x=>category(x)===selectedCategory);
      for(const [key,button] of categoryButtons)button.setAttribute('aria-pressed',String(key===selectedCategory));
      rows.replaceChildren();
      if(!records.length){const empty=document.createElement('div');empty.className='empty';empty.textContent=all.length?'В этом разделе пока пусто.':'Начни смотреть видео — оно появится здесь.';rows.append(empty);return;}
      for(const entry of records) {
        const a=document.createElement('a');a.href=hostOrigin+'/watch?id='+entry.id;
        if(entry.player?.domain)a.hash=historyHash;
        if(String(entry.id)===id())a.className='current';
        const name=document.createElement('span');name.className='name';name.textContent=entry.title;
        const details=document.createElement('span');details.className='details';
        const episode=[entry.season?'Сезон '+entry.season:'',entry.episode?'серия '+entry.episode:''].filter(Boolean).join(', ');
        const progress=clock(entry.seconds)+(entry.duration?' / '+clock(entry.duration):'');
        const date=new Date(entry.updated).toLocaleDateString('ru-RU',{day:'numeric',month:'short'});
        const playerLabel=entry.player?.number?'Плеер '+entry.player.number:entry.player?.domain;
        details.textContent=[episode,playerLabel,progress,date].filter(Boolean).join(' · ');
        if(entry.player?.domain)details.title=entry.player.domain;
        a.append(name,details);
        if(Number.isFinite(entry.duration)&&entry.duration>0) {
          const rail=document.createElement('div'),fill=document.createElement('div');rail.className='rail';fill.className='fill';
          fill.style.width=Math.max(0,Math.min(100,entry.seconds/entry.duration*100))+'%';rail.append(fill);a.append(rail);
        }
        const row=document.createElement('div');row.className='entry';
        const remove=document.createElement('button');remove.type='button';remove.className='remove-entry';
        remove.textContent='×';remove.title='Удалить из истории';remove.setAttribute('aria-label','Удалить '+entry.title+' из истории');
        remove.addEventListener('click',event=>{
          event.preventDefault();event.stopPropagation();
          const key=String(entry.id);
          removedThisPage.add(key);
          GM_setValue(historyStore,getEntries().filter(x=>String(x.id)!==key));
          render();
        });
        const controls=document.createElement('div');controls.className='entry-tools';
        const type=document.createElement('button');type.type='button';type.textContent=kind(entry)==='series'?'Сериал ↔':'Фильм ↔';
        type.title='Изменить тип';type.setAttribute('aria-label','Изменить тип: '+entry.title);
        type.addEventListener('click',()=>updateEntry(String(entry.id),{kindOverride:kind(entry)==='series'?'movie':'series'}));
        const watched=document.createElement('button');watched.type='button';
        watched.textContent=entry.watched===true?'↩ Вернуть':'✓ Готово';
        watched.title=entry.watched===true?'Вернуть в список просмотра':'Отметить просмотренным';
        watched.setAttribute('aria-label',watched.title+': '+entry.title);
        watched.addEventListener('click',()=>updateEntry(String(entry.id),{watched:entry.watched!==true,watchedAuto:false,autoWatchSuppressed:entry.watched===true&&nearEnd(entry)}));
        controls.append(type,watched);row.append(a,remove,controls);rows.append(row);
      }
    }
    function record(data,frame) {
      // Ignore autoplay from the default iframe while Kinobox is switching.
      if(restoring)return;
      const key=id();
      if(removedThisPage.has(key) || !/^\d{1,15}$/.test(key) ||
         !Number.isFinite(data.seconds)||data.seconds<0||data.seconds>1000000)return;
      const validNumber=n=>Number.isInteger(n)&&n>0&&n<=10000?n:null;
      const d=Number.isFinite(data.duration)&&data.duration>0&&data.duration<=1000000?Math.floor(data.duration):null;
      const seconds=Math.floor(d?Math.min(data.seconds,d):data.seconds);
      const previous=getEntries().find(x=>String(x.id)===key);
      const entry={
        ...previous,
        id:key,title:document.title.trim().slice(0,200)||('Видео '+key),
        season:validNumber(data.season)||previous?.season||null,episode:validNumber(data.episode)||previous?.episode||null,
        seconds,duration:d,updated:Date.now(),atEnd:data.ended===true
      };
      const player=currentPlayer(frame);
      if(player)entry.player=player;
      // Positive serial evidence survives a temporarily hidden/unmounted
      // menu. A film header can repair stale numeric metadata from v0.6.2.
      if(data.mediaKind==='series')entry.kindDetected='series';
      else if(data.mediaKind==='movie'&&previous?.kindDetected!=='series'){
        entry.kindDetected='movie';entry.season=null;entry.episode=null;
      }
      if(kind(entry)==='series'&&entry.watchedAuto===true){entry.watched=false;entry.watchedAuto=false;}
      // A film is complete at 95%; an episode never completes a series.
      // If the user manually returns a film, do not immediately mark it
      // again. Crossing the threshold on a new pass can mark it again.
      if(d&&!nearEnd(entry))entry.autoWatchSuppressed=false;
      else if(previous?.autoWatchSuppressed===undefined&&previous?.watched===false&&nearEnd(previous))
        entry.autoWatchSuppressed=true;
      if(kind(entry)==='movie'&&nearEnd(entry)&&entry.watched!==true&&!entry.autoWatchSuppressed){
        entry.watched=true;entry.watchedAuto=true;
      }
      if(!selectedManually && (!previous||category(previous)!==category(entry)))selectedCategory=category(entry);
      const records=getEntries().filter(x=>String(x.id)!==key);
      lastProgressId=key;
      GM_setValue(historyStore,[entry,...records].slice(0,60));render();
    }
    function historyPlayer(){return findPlayer();}
    let connection=null, serial=0;
    function connectPlayer(reload=false){
      tryRestore();
      const frame=historyPlayer();
      const src=frame?.tagName==='IFRAME'?frame.src:'';
      if(!reload && connection && connection.frame===frame && connection.src===src && connection.key===id())return;
      if(connection){
        connection=null;
        lastProgressId='';
        render();
      }
      if(!src || !frame.contentWindow)return;
      let url;
      try{url=new URL(src);}catch{return;}
      if(url.protocol!=='https:' || (!frame.matches('iframe.kinobox__iframe') && !embedOrigins.has(url.origin)))return;
      const current=connection={frame,src,key:id(),origin:url.origin,session:++serial};
      requestReport();
      // Some frames suppress the referrer and inject userscripts after load.
      for(const delay of [500,2500,8000])setTimeout(()=>{
        if(connection===current && !current.ready && frame.src===src && frame===historyPlayer())requestReport();
      },delay);
    }
    function requestReport(){
      const c=connection;
      if(c)c.frame.contentWindow?.postMessage({type:connectMessage,session:c.session},c.origin);
    }
    document.addEventListener('load',e=>{
      if(e.target.tagName==='IFRAME' && e.target===historyPlayer())connectPlayer(true);
    },true);
    syncPlayer=connectPlayer;
    window.addEventListener('message',e=>{
      const c=connection;
      if(!c || e.origin!==c.origin || e.source!==c.frame.contentWindow || !e.source ||
         c.src!==c.frame.src || c.key!==id() || c.frame!==historyPlayer())return;
      if(e.data?.type===connectMessage){requestReport();return;}
      if(e.data?.type===connectMessage+'-ready' && e.data.session===c.session){c.ready=true;return;}
      if(e.data?.type!==historyMessage || e.data.session!==c.session)return;
      record(e.data,c.frame);
    });
    beginRestore();
    connectPlayer();
    let lastLocal=0;
    document.addEventListener('timeupdate', e=>{
      if(e.target.tagName!=='VIDEO' || Date.now()-lastLocal<5000 || e.target!==historyPlayer())return;
      lastLocal=Date.now();record({seconds:e.target.currentTime,duration:e.target.duration,ended:e.target.ended===true});
    },true);
    document.addEventListener('ended',e=>{
      if(e.target.tagName!=='VIDEO'||e.target!==historyPlayer())return;
      record({seconds:e.target.currentTime,duration:e.target.duration,ended:true});
    },true);
    clear.addEventListener('click',()=>{
      if(confirm('Удалить всю локальную историю во всех разделах?')) {
        removedThisPage.add(id());GM_setValue(historyStore,[]);render();
      }
    });
    GM_addValueChangeListener(historyStore,(_key,oldValue,newValue,remote)=>{
      // A deletion from another open tab must not be immediately undone by
      // progress updates on this same title. A fresh page can log it again.
      const current=id();
      if(remote && Array.isArray(oldValue) && Array.isArray(newValue) &&
          oldValue.some(x=>String(x?.id)===current) &&
          !newValue.some(x=>String(x?.id)===current)) removedThisPage.add(current);
      render();
    });
    render();
  }

  // The actual controls for the two observed providers are styled separately.
  // Never clone a player, overlay a new panel, hide its controls, or change playback.
  // Decorate the already existing dropdown panel once it is shown. Neither
  // its list nor entries are moved or recreated; selection remains native.
  function enhanceNativeLists() {
    const rootSelector = isAllplay ? '.selects.ui .select' : '.dropdown_2c1';
    const headerSelector = isAllplay ? '.select__item' : '.head_1gl';
    const marked = new Set();
    function scan() {
      const current = new Set();
      for (const root of document.querySelectorAll(rootSelector)) {
        const head = root.querySelector(headerSelector);
        if (!head) continue;
        const h = head.getBoundingClientRect();
        if (!h.width || !h.height) continue;
        const candidates = [...root.querySelectorAll('div,ul,ol,[role="listbox"],[role="menu"]')]
          .filter(el => !el.contains(head) && !head.contains(el) &&
            (el.children.length > 1 || el.matches('ul,ol,[role="listbox"],[role="menu"]')))
          .map(el => ({el, r: el.getBoundingClientRect()}))
          .filter(({r}) => r.height >= 30 && r.top >= h.bottom - 3 &&
            r.width >= h.width*.65 && r.width <= h.width*3 &&
            Math.abs(r.left-h.left) <= h.width*.55)
          .sort((a,b) => b.r.height*b.r.width - a.r.height*a.r.width);
        if (candidates.length) current.add(candidates[0].el);
      }
      for (const el of marked) if (!current.has(el)) {
        el.classList.remove('wc-native-dropdown-menu'); marked.delete(el);
      }
      for (const el of current) if (!marked.has(el)) {
        el.classList.add('wc-native-dropdown-menu'); marked.add(el);
      }
      if (isAllplay) {
        // The small quality label is an actual player element (or CSS
        // pseudo-element). Preserve its text; change only its contrast.
        const quality = /^(?:(?:[2348]K)|(?:FHD|UHD|HD|SD|AUTO|Авто)|(?:[1-9]\d{2,3}p))$/i;
        for (const btn of document.querySelectorAll('.allplay__menu > button.allplay__control')) {
          for (const node of btn.querySelectorAll('span,div,small,b')) {
            if (node.childElementCount === 0)
              node.classList.toggle('wc-quality-tag', quality.test(node.textContent.trim()));
          }
          for (const pseudo of ['before','after']) {
            const value = getComputedStyle(btn,'::'+pseudo).content.replace(/^["']|["']$/g,'').trim();
            btn.classList.toggle('wc-quality-'+pseudo,quality.test(value));
          }
        }
      }
    }
    let pending = false;
    function schedule() {
      if(pending) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; scan(); });
    }
    document.addEventListener('click',schedule,true);
    document.addEventListener('pointerover',schedule,true);
    window.addEventListener('resize',schedule);
    new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true});
    scan();
  }
  // Keep the original skip/next popup and its click handler; only lift
  // a visible, overlapping popup above the native seek/control panel.
  function liftNativePopups(){
    GM_addStyle('.wc-lift-native-popup{translate:0 var(--wc-popup-lift,0px) !important;}');
    const shifted=new Map();
    const label=/^(?:(?:пропустить|skip)\s+(?:заставку|вступление|интро|титры|рекап|повтор|intro|recap|credits|opening|ending)|(?:следующая серия|следующий эпизод|next episode|продолжить просмотр|continue watching))\s*[»›→]?$/iu;
    const skipLabel=/^(?:пропустить|skip)\s/iu;
    const clean=t=>String(t||'').replace(/\s+/g,' ').trim();
    function restore(el){
      el.classList.remove('wc-lift-native-popup');el.style.removeProperty('--wc-popup-lift');shifted.delete(el);
    }
    function scan(){
      const bar=document.querySelector('.allplay--video .allplay__controls,.controls_11s .bottom_dUl');
      if(!bar){for(const el of shifted.keys())restore(el);return;}
      const b=bar.getBoundingClientRect();
      if(b.width<100||b.height<10){for(const el of shifted.keys())restore(el);return;}
      const found=new Set();
      const scope=document.body;
      for(const node of scope.querySelectorAll('button,a,[role="button"],span,div')){
        if(node.childElementCount>4)continue;
        const t=clean(node.textContent);
        if(t.length>45||!label.test(t))continue;
        let el=node.closest('button,a,[role="button"]');
        if(!el){
          // Some native providers use clickable divs rather than buttons.
          for(let cur=node,i=0;cur&&cur!==scope&&i<4;cur=cur.parentElement,i++){
            if(!label.test(clean(cur.textContent)))break;
            const box=cur.getBoundingClientRect();
            if(getComputedStyle(cur).cursor==='pointer'&&box.width>=30&&box.height>=12&&box.height<=110&&box.width<=innerWidth*.7)el=cur;
          }
        }
        if(!el)continue;
        if(bar.contains(el)&&!skipLabel.test(t)&&!/(?:absolute|fixed)/.test(getComputedStyle(el).position))continue;
        const r=el.getBoundingClientRect(),old=shifted.get(el)||0;
        if(r.width<30||r.width>innerWidth*.7||r.height<12||r.height>110||
          r.bottom-old<b.top-100||r.top-old>innerHeight||
          getComputedStyle(el).visibility==='hidden'||getComputedStyle(el).display==='none')continue;
        const delta=Math.min(0,Math.floor(b.top-14-(r.bottom-old)));
        if(delta>=0)continue;
        found.add(el);
        if(old!==delta){
          el.style.setProperty('--wc-popup-lift',delta+'px');
          el.classList.add('wc-lift-native-popup');shifted.set(el,delta);
        }
      }
      for(const el of shifted.keys())if(!found.has(el))restore(el);
    }
    let pending=false;
    const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;scan();});}};
    new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,characterData:true});
    window.addEventListener('resize',schedule);
    setInterval(()=>{if(document.visibilityState!=='hidden')schedule();},500);
    schedule();
  }
  if (!hostPage) {
    // No video access or styling until the top-level site selects this frame.
    let reconnect;
    window.addEventListener('message',e=>{
      if(e.origin!==hostOrigin || e.source!==window.parent || e.data?.type!==connectMessage ||
         !Number.isSafeInteger(e.data.session))return;
      window.parent.postMessage({type:connectMessage+'-ready',session:e.data.session},hostOrigin);
      if(reconnect){reconnect(e.data.session);return;}
      reconnect=startPlaybackReporter(e.data.session);
      isAllplay ||= !!document.querySelector('.allplay--video,.allplay__controls');
      if(isAllplay || location.hostname==='api.datavex.ws' || document.querySelector('.controls_11s,.dropdown_2c1'))
        stylePlayer();
    });
    // Covers document-idle injection after the iframe load event.
    if(document.referrer.startsWith(hostOrigin+'/'))
      window.parent.postMessage({type:connectMessage},hostOrigin);
    return;
  }
  function stylePlayer(){
    if (isAllplay) {
      GM_addStyle(`
/* Allplay: existing responsive controls. No replacement elements. */
:root {
  color-scheme: dark;
  --allplay-color-main: #50565e !important;
  --allplay-video-control-color: #efefef !important;
  --allplay-video-control-color-hover: #fff !important;
  --allplay-video-control-background-hover: #303030 !important;
  --allplay-control-radius: 9px !important;
}
.allplay__controls {
  color: #eee !important;
}
.allplay__controls .allplay__control {
  border-radius: 10px !important;
  color: #e9e9e9 !important;
}
.allplay__control:hover, .allplay__control:focus-visible {
  background: #303030 !important;
  color: #fff !important;
}
.allplay__control--overlaid {
  background: rgba(15,15,15,.8) !important;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.25) !important;
  border-radius: 50% !important;
  color: #fff !important;
}
.allplay__controls input[role="slider"] {
  --allplay-color-main: #e8e8e8 !important;
  color: #e8e8e8 !important;
  accent-color: #e8e8e8 !important;
  filter: grayscale(1);
}
/* Keep the current-quality badge legible on the gear and in menus. */
.allplay__menu .allplay__badge,
.allplay__menu .wc-quality-tag,
.allplay__menu > button.wc-quality-before::before,
.allplay__menu > button.wc-quality-after::after {
  background: #50565e !important;
  color: #fff !important;
  text-shadow: none !important;
  font-weight: 600 !important;
  font-size: 10px !important;
  line-height: 1.15 !important;
  border-radius: 4px !important;
}
.allplay__menu__container [role="menuitemradio"][aria-checked="true"],
.allplay__menu__container [role="menuitemcheckbox"][aria-checked="true"] {
  --allplay-color-main: #dedede !important;
  background: #303238 !important;
  color: #fff !important;
  border-radius: 8px !important;
  box-shadow: inset 0 0 0 1px #62666b;
  font-weight: 600 !important;
}
.wc-native-dropdown-menu {
  border-radius:12px !important; background:rgba(18,18,18,.97) !important;
  box-shadow:0 6px 24px rgba(0,0,0,.4),inset 0 0 0 1px rgba(255,255,255,.09);
}
.wc-native-dropdown-menu > *,
.wc-native-dropdown-menu > :first-child > :first-child,
.wc-native-dropdown-menu > :last-child > :last-child { border-radius: 8px !important; }
.wc-native-dropdown-menu :is([aria-selected="true"],[aria-current="true"]) {
  background:#303238 !important;color:#fff !important;
}
.allplay__time {
  color:#d5d5d5 !important;
  font: 13px/1.35 system-ui,sans-serif !important;
  font-variant-numeric: tabular-nums !important;
}
.selects.ui .select__item {
  background: rgba(18,18,18,.84) !important;
  border-radius: 10px !important;
  color:#eee !important;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.1);
}
.selects.ui .select__item:hover {
  background:#303030 !important;
}
.selects.ui .select__item-text {
  font: 13px/1.25 system-ui,sans-serif !important;
}
.time_save {
  background:rgba(18,18,18,.94) !important;
  color:#eee !important;
  border-radius:14px !important;
}
.time_save__btn {
  border-radius:9px !important;
  background:#252525 !important;
  color:#fff !important;
}
@media(min-width:700px) {
  /* Put the player's own seek control above its existing buttons. */
  .allplay--video .allplay__controls {
    left: 14px !important; right: 14px !important; top: auto !important; bottom: 12px !important;
    width: auto !important; height: auto !important;
    box-sizing: border-box !important; padding: 6px 10px !important;
    flex-wrap: wrap !important; align-items: center !important;
    justify-content: flex-start !important; gap: 2px 6px !important;
    background: rgba(16,16,16,.91) !important;
    border-radius: 13px !important;
    box-shadow: 0 4px 18px rgba(0,0,0,.32), inset 0 0 0 1px rgba(255,255,255,.08);
  }
  .allplay--video .allplay__controls > .allplay__controls__item {
    margin: 0 !important;
    flex-shrink: 0 !important;
  }
  .allplay--video .allplay__controls > .allplay__progress__container {
    order: -1 !important; flex: 0 0 100% !important;
    width: 100% !important; min-width: 0 !important;
    height: 19px !important; padding: 0 3px !important;
    box-sizing: border-box !important; margin:0 0 3px !important;
  }
  .allplay--video .allplay__progress {
    min-width: 0 !important;
  }
  /* Resize only row controls; settings items share allplay__control but
     must retain natural width and their full labels. */
  .allplay--video .allplay__controls > button.allplay__control,
  .allplay--video .allplay__controls > .allplay__volume > button.allplay__control,
  .allplay--video .allplay__controls > .allplay__menu > button.allplay__control {
    width:36px !important;height:36px !important;
    box-sizing:border-box !important; padding:9px !important;
  }
  .allplay__controls .allplay__menu__container {
    min-width: 210px !important;
    max-width: min(320px, 85vw) !important;
    background: rgba(18,18,18,.97) !important;
    color: #eee !important;
    border-radius: 12px !important;
    box-shadow: 0 6px 24px rgba(0,0,0,.4);
  }
  .allplay__menu__container button.allplay__control {
    min-height: 34px !important;
    height: auto !important;
    width: 100% !important;
    padding: 8px 12px !important;
    text-align: left !important;
    box-sizing: border-box !important;
  }
  /* The arrow is positioned by the native menu. Reserve space after
     the selected value; specificity exceeds the generic button padding. */
  .allplay__menu__container button.allplay__control.allplay__control--forward {
    padding-inline-end: 40px !important;
  }
  .allplay__menu__container button.allplay__control.allplay__control--back {
    padding-inline-start: 34px !important;
  }
  .allplay__menu__container .allplay__menu__value {
    white-space: nowrap !important;
  }
  .allplay__time { flex-shrink: 0 !important; }
  .time_save { top: auto !important; bottom: 94px !important; }
  .allplay--video .allplay__controls > .allplay__volume {
    margin-left:auto !important;
  }
}
`);
    } else {
      GM_addStyle(`
/* Selectors observed in two Datavex snapshots (including prev/next controls). */
:root { color-scheme: dark; }
/* Only recolor the actual native popover. Preserve its dimensions, all
   original item layout, arrow placement and interactive behavior. */
:root .menu_1Lr {
  background:rgba(18,18,18,.96) !important;
  color:#eee !important;
  border-radius:12px !important;
  box-shadow:0 6px 24px rgba(0,0,0,.4),inset 0 0 0 1px rgba(255,255,255,.09);
}
.menu_1Lr .item_151,
.menu_1Lr .header_OYI.bgFill_2kK {
  border-radius:8px !important;
}
.menu_1Lr .header_OYI.bgFill_2kK:hover {
  background:#303238 !important;
}
.menu_1Lr .value_3ph { color:#eee !important; }
.controls_11s .quality_25l {
  background:#50565e !important;color:#fff !important;border-radius:4px !important;
}
@media(min-width:700px) {
  /* Native menu ended 22px inside the personalized control bar.
     Move the complete menu as a unit, not its individual rows. */
  .controls_11s .menu_1Lr { translate:0 -30px; }
}

/* Shape the existing expanded list after detecting it below its header. */
.wc-native-dropdown-menu {
  border-radius:12px !important; background:rgba(18,18,18,.97) !important;
  box-shadow:0 6px 24px rgba(0,0,0,.4),inset 0 0 0 1px rgba(255,255,255,.09);
}
.wc-native-dropdown-menu > *,
.wc-native-dropdown-menu > :first-child > :first-child,
.wc-native-dropdown-menu > :last-child > :last-child {
  border-radius:8px !important;
}
.wc-native-dropdown-menu :is([aria-selected="true"],[aria-current="true"]) {
  background:#303238 !important;color:#fff !important;
}

.head_1gl.bgFill_2RW {
  background:rgba(18,18,18,.84) !important;
  color:#eee !important;
  border-radius:10px !important;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.10);
}
.head_1gl.bgFill_2RW:hover {
  background:#303030 !important;
}
.headText_3i3 {
  font:13px/1.25 system-ui,sans-serif !important;
}
.button_1_n.icon_3ze {
  color:#e9e9e9 !important;
  border-radius:10px !important;
}
.button_1_n.icon_3ze:hover, .button_1_n.icon_3ze:focus-visible {
  background: #303030 !important;
  color: #fff !important;
}
.center_1Q6 .button_1_n.iconMD_2O8 {
  background:rgba(15,15,15,.8) !important;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.25) !important;
  border-radius: 50% !important;
}
.time_pkH {
  color:#d5d5d5 !important;
  font:13px/1.35 system-ui,sans-serif !important;
  font-variant-numeric:tabular-nums !important;
}
.timeline_3iH {
  filter: grayscale(1) brightness(1.16);
  border-radius:999px !important;
}
@media(min-width:700px) {
  /* The native bottom container keeps its event handlers and animation. */
  .controls_11s .bottom_dUl {
    left:14px !important;right:14px !important;top:auto !important;bottom:12px !important;
    width:auto !important;height:66px !important;
    box-sizing:border-box !important;
    background:rgba(16,16,16,.91) !important;
    border-radius:13px !important;
    box-shadow:0 4px 18px rgba(0,0,0,.32), inset 0 0 0 1px rgba(255,255,255,.08);
  }
  /* Native timeline track, not a replica. Keep its original height and hit area. */
  .controls_11s .bottom_dUl .wrap_zwf {
    top:1px !important;bottom:auto !important;
    left:12px !important;right:12px !important;
    width:auto !important;
  }
  .controls_11s > .wrap_zwf:has(.timeline_3iH) {
    top:auto !important; bottom:57px !important;
    left:26px !important;right:26px !important;width:auto !important;
    z-index:1 !important;
  }
  .controls_11s .bottom_dUl .timeline_3iH,
  .controls_11s > .wrap_zwf .timeline_3iH {
    width:100% !important;
  }
  .controls_11s .bottom_dUl .bottom-inner_1i- {
    position:absolute !important;
    left:8px !important;right:8px !important;bottom:5px !important;
    width:auto !important;height:38px !important;
    background:transparent !important;
    align-items:center !important;
  }
  .controls_11s .bottom-inner_1i- .bottom-left_3xB,
  .controls_11s .bottom-inner_1i- .bottom-right_14K {
    height:36px !important;gap:4px !important;align-items:center !important;
  }
  .controls_11s .bottom-inner_1i- .button_1_n.icon_3ze,
  .controls_11s .bottom-inner_1i- .sound_Hhk {
    width:36px !important;height:36px !important;
    box-sizing:border-box !important;
  }
}
`);
    }
    enhanceNativeLists();
    liftNativePopups();
    return;
  }
  let syncPlayer=()=>{};

  const rootClass = 'windowed-cinema-root-v01';
  const mediaClass = 'windowed-cinema-media-v01';
  const activeClass = 'windowed-cinema-active-v01';
  let active = null;
  let enabled = true;
  let pending = false;
  const scope = `html.${activeClass}:not(:has(:fullscreen))`;

  GM_addStyle(`
    ${scope}, ${scope} body {
      overflow: hidden !important;
      background: #080808 !important;
    }
    ${scope} .${rootClass} {
      position: fixed !important;
      inset: 15vh auto auto 15vw !important;
      top: 15dvh !important;
      width: 70vw !important;
      height: 70vh !important;
      height: 70dvh !important;
      max-width: none !important;
      max-height: none !important;
      min-height: 0 !important;
      margin: 0 !important;
      box-sizing: border-box !important;
      z-index: 2147483000 !important;
      background: #000 !important;
      box-shadow: 0 0 0 200vmax #080808 !important;
    }
    ${scope} .${rootClass} iframe.${mediaClass},
    ${scope} .${rootClass} video.${mediaClass} {
      width: 100% !important;
      height: 100% !important;
      max-width: none !important;
      max-height: none !important;
      border: 0 !important;
      box-sizing: border-box !important;
    }
    ${scope} video.${mediaClass} {
      object-fit: contain !important;
      background-color: #000 !important;
    }
  `);

  function area(el) {
    const r = el.getBoundingClientRect();
    const w = Math.max(0, Math.min(innerWidth, r.right) - Math.max(0, r.left));
    const h = Math.max(0, Math.min(innerHeight, r.bottom) - Math.max(0, r.top));
    const s = getComputedStyle(el);
    return s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) !== 0 &&
      w >= 240 && h >= 120 ? w * h : 0;
  }
  function findPlayer() {
    const candidates = [...document.querySelectorAll('iframe.kinobox__iframe, video, iframe[allowfullscreen], iframe[allow*="fullscreen"]')]
      .map(el => ({el, a: area(el)})).filter(x => x.a > 0)
      .sort((a, b) => b.a - a.a);
    return candidates.find(x=>x.el.matches('iframe.kinobox__iframe'))?.el || candidates[0]?.el || null;
  }

  function findContainer(media) {
    const known = media.closest('.jwplayer, .video-js, .plyr, .dplayer, .shaka-video-container, #player, #player-container, .player-container');
    let node = known || (media.tagName === 'IFRAME' ? media : media.parentElement || media);
    // Keep the existing player controls. Only expand a nearby wrapper of similar size.
    for (let i=0; i<3; i++) {
      const parent = node.parentElement;
      if (!parent || parent === document.body || parent === document.documentElement) break;
      const a = node.getBoundingClientRect(), b = parent.getBoundingClientRect();
      if (b.height > a.height + 80 || b.height < a.height * .8 ||
          b.width > a.width * 1.15 || b.width < a.width * .85) break;
      node = parent;
    }
    return node === document.body || node === document.documentElement ? media : node;
  }
  function restore() {
    if (!active) return;
    active.root.classList.remove(rootClass);
    active.media.classList.remove(mediaClass);
    document.documentElement.classList.remove(activeClass);
    active = null;
  }
  function apply() {
    if (!enabled) return;
    const media = findPlayer();
    if (active && active.root.isConnected && active.media===media) return;
    restore();
    if (!media) return;
    const root = findContainer(media);
    active = {root, media};
    root.classList.add(rootClass);
    media.classList.add(mediaClass);
    document.documentElement.classList.add(activeClass);
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; apply(); syncPlayer(); });
  }
  GM_registerMenuCommand('Кинорежим 70%: временно включить / выключить', () => {
    enabled = !enabled;
    if (enabled) apply(); else restore();
  });
  new MutationObserver(schedule).observe(document.body, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ['class', 'style', 'hidden', 'src', 'data-iframe-url', 'data-number']
  });
  document.addEventListener('loadedmetadata', schedule, true);
  document.addEventListener('load', schedule, true);
  window.addEventListener('resize', schedule);
  apply();
  initLocalHistory();
})();
