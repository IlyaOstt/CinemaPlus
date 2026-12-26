// Standalone integration test. All requests are fulfilled from local fixtures.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const script = path.join(__dirname, '..', 'cinema.user.js');
const base = 'https://fixtyflux.cfd/watch?id=161252';
const legacy = {id:'12',title:'Old',updated:1,seconds:97,watched:true,kindOverride:'series',episode:2};
const one = 'https://theatre.standoffyc.com/?token=temporary';
const two = 'https://api.datavex.ws/embed/movie/22?token=other';

(async()=>{
  const browser = await chromium.launch({channel:'msedge',headless:true});
  try {
    const page = await browser.newPage({serviceWorkers:'block'});
    const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    await page.route('**/*',route=>route.fulfill({contentType:'text/html',body:
      route.request().url().startsWith(base) ?
        '<title>Movie</title><div class="kinobox"><nav></nav><iframe class="kinobox__iframe" width="800" height="500" src="'+one+'"></iframe></div>' :
        '<script>onmessage=e=>{if(e.data.type==="wc-connect-player-v1")window.session=e.data.session}</script>'}));
    async function setup(url,entries){
      await page.goto(url);
      await page.evaluate(({entries,one,two})=>{
        window.entries=entries;
        window.clicks=[];
        window.writes=0;
        window.GM_getValue=()=>structuredClone(window.entries);
        window.GM_setValue=(k,v)=>{
          if(k!=='wc-local-watch-history-v1')throw Error('wrong key');
          window.entries=structuredClone(v);window.writes++;
        };
        window.GM_registerMenuCommand=window.GM_addValueChangeListener=()=>{};
        window.GM_addStyle=css=>{
          const s=document.createElement('style');s.textContent=css;document.head.append(s);
        };
        const attach=Element.prototype.attachShadow;
        Element.prototype.attachShadow=function(o){return window.panel=attach.call(this,o)};
        window.menu=(swap=false)=>{
          const nav=document.querySelector('nav');
          for(const [i,src] of (swap?[two,one]:[one,two]).entries()){
            const el=document.createElement('button');
            el.className='kinobox__menuItem';
            el.dataset.number=String(i+1);el.dataset.iframeUrl=src;
            el.onclick=()=>{
              window.clicks.push(src);
              document.querySelector('iframe').src=src;
            };
            nav.append(el);
          }
        };
      },{entries,one,two});
      await page.addScriptTag({path:script});
    }
    async function progress(src,seconds){
      await page.waitForFunction(src=>document.querySelector('iframe').src===src,src);
      const frame=page.frames().find(f=>f.parentFrame());
      await frame.waitForURL(src);
      await frame.waitForFunction(()=>window.session);
      await frame.evaluate(seconds=>parent.postMessage({type:'wc-current-playback-v1',session:window.session,
        seconds,duration:1000,mediaKind:'movie'},'https://fixtyflux.cfd'),seconds);
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    }
    const read=()=>page.evaluate(()=>window.entries);
    await setup(base,[legacy]);
    assert.equal(await page.evaluate(()=>panel.querySelector('a').href),'https://fixtyflux.cfd/watch?id=12');
    assert.equal(await page.evaluate(()=>writes),0);
    await page.evaluate(()=>{menu();document.querySelectorAll('nav button')[1].click()});
    await progress(two,123);
    const saved=await read();
    assert.deepEqual(saved[1],legacy);
    assert.deepEqual(saved[0].player,{domain:'api.datavex.ws',number:'2'});
    assert.equal(saved[0].seconds,123);
    assert(!JSON.stringify(saved).includes('token'));
    const link=await page.evaluate(()=>panel.querySelector('a.current').href);
    assert.equal(link,base+'#cinemaplus-history');
    console.log('PASS legacy history, player 2, no tokens');
    await page.goto('about:blank');
    await setup(link,saved);
    await progress(one,1);
    assert.deepEqual(await read(),saved);
    await page.evaluate(()=>menu(true));
    await progress(two,145);
    assert.deepEqual(await page.evaluate(()=>clicks),[two]);
    assert.equal((await read())[0].player.number,'1');
    assert.equal((await read())[0].seconds,145);
    await page.evaluate(()=>document.querySelectorAll('nav button')[1].click());
    await progress(one,165);
    assert.equal((await read())[0].player.domain,'theatre.standoffyc.com');
    console.log('PASS delayed menu, reordered players, autoplay guard, manual switch');
    await setup(base,saved);
    await page.evaluate(()=>menu());
    assert.deepEqual(await page.evaluate(()=>clicks),[]);
    await page.evaluate(()=>panel.querySelector('a.current').click());
    await progress(two,155);
    assert.deepEqual(await page.evaluate(()=>clicks),[two]);
    assert.equal((await read())[0].seconds,155);
    console.log('PASS direct URL and same-tab history link');
    await setup(base,saved);
    await page.evaluate(()=>menu());
    await page.evaluate(()=>panel.querySelector('.remove-entry').click());
    await progress(one,170);
    assert.deepEqual(await read(),[legacy]);
    await page.evaluate(()=>panel.querySelector('.track').click());
    assert.equal((await read())[0].player.number,'1');
    assert.deepEqual(errors,[]);
    console.log('PASS deletion guard, manual tracking');
    await page.goto('about:blank');
    await setup(link,saved);
    await page.evaluate(()=>{
      menu();
      document.querySelectorAll('nav button')[1].remove();
    });
    await progress(one,3);
    assert.deepEqual(await read(),saved);
    assert.deepEqual(await page.evaluate(()=>clicks),[]);
    await page.click('nav button');
    await progress(one,190);
    assert.equal((await read())[0].seconds,190);
    assert.deepEqual((await read())[1],legacy);
    assert.deepEqual(errors,[]);
    console.log('PASS missing provider, explicit user choice');
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
