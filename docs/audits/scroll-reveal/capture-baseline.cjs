const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium, devices} = require('@playwright/test');
const origin = process.env.ACEFF_MOTION_URL || 'http://127.0.0.6:5219';
const out = process.argv[2];
const sizes = [[320,568],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]];
const profiles = {
  mobile: { ...devices['Pixel 5'], viewport:{width:412,height:823}, deviceScaleFactor:1.75 },
  desktop: { viewport:{width:1440,height:900} }
};

async function isolate(context, targetOrigin = origin) {
  await context.route('**/*', route => new URL(route.request().url()).origin === targetOrigin ? route.continue() : route.abort());
}

async function captureMatrix(browser, routes) {
  const result = [];
  for (const [width, height] of sizes) {
    const context = await browser.newContext({viewport:{width,height}, reducedMotion:'reduce'});
    await isolate(context);
    try {
      for (const route of routes) {
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        const response = await page.goto(origin+route);
        assert.equal(response.status(),200,route);
        await page.evaluate(() => document.fonts.ready);
        const data = await page.evaluate(() => {
          const main = document.querySelector('main');
          return {
            width:innerWidth, height:innerHeight,
            documentWidth:document.documentElement.scrollWidth,
            main:main?.id,
            h1s:[...main?.querySelectorAll('h1') || []].map(node=>node.textContent.trim()),
            headings:[...main?.querySelectorAll('h2,h3') || []].map(node=>({
              tag:node.tagName,text:node.textContent.trim()
            })),
            sections:[...main?.querySelectorAll('section,[role="region"]') || []].map(node=>({
              id:node.id, labelledBy:node.getAttribute('aria-labelledby'),
              heading:node.querySelector('h2,h3')?.textContent.trim()
            })),
            images:[...main?.querySelectorAll('img') || []].length
          };
        });
        let screenshot;
        if ([390,1440].includes(width)) {
          const name = route === '/' ? 'home' : route.slice(1).replaceAll('/','-');
          screenshot = `screenshots/${name}-${width}x${height}.png`;
          await page.screenshot({path:path.join(out,screenshot),animations:'disabled'});
        }
        result.push({route,status:response.status(),...data,errors,screenshot});
        await page.close();
      }
    } finally {
      await context.close();
    }
  }
  return result;
}

async function measure(browser, route, type, targetOrigin = origin, observationMs = 750) {
  const context = await browser.newContext(profiles[type]);
  await isolate(context, targetOrigin);
  try {
    const page=await context.newPage();
    const session=await context.newCDPSession(page);
    await session.send('Network.enable');
    await session.send('Network.setCacheDisabled',{cacheDisabled:true});
    if(type==='mobile') {
      await session.send('Emulation.setCPUThrottlingRate',{rate:4});
      await session.send('Network.emulateNetworkConditions',{
        offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750
      });
    }
    await page.addInitScript(() => {
      const results = {lcp:[],shifts:[],longTasks:[]};
      window.motionAudit = results;
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          const element = entry.element;
          results.lcp.push({ms: entry.startTime, url: entry.url || null,
            target: element?.tagName || null,
            text: entry.url ? null : element?.textContent?.trim().replace(/\s+/g,' ').slice(0,100) || null});
        }
      }).observe({ type:'largest-contentful-paint', buffered:true });
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput)
          results.shifts.push([entry.startTime,entry.value]);
      }).observe({type:'layout-shift', buffered:true});
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) results.longTasks.push(entry.duration);
      }).observe({type:'longtask', buffered:true});
    });
    assert.equal((await page.goto(targetOrigin+route)).status(),200,route);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(observationMs);
    return await page.evaluate(() => {
      const data=window.motionAudit;
      let first=0,last=0,score=0,cls=0;
      for(const [time,value] of data.shifts) {
        if(!score || time-first>=5000 || time-last>=1000){first=time;score=0;}
        last=time;score+=value;cls=Math.max(cls,score);
      }
      const resources=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')]
        .filter(entry=>new URL(entry.name).origin===location.origin);
      return {
        lcp:data.lcp.at(-1)||null,cls, requests:resources.length,
        bytes:resources.reduce((sum,r)=>sum+r.transferSize,0),
        javascript:resources.filter(r=>/\.js$/.test(new URL(r.name).pathname)).reduce((sum,r)=>sum+r.transferSize,0),
        longTasks:data.longTasks
      };
    });
  } finally {
    await context.close();
  }
}

async function main() {
  fs.mkdirSync(path.join(out,'screenshots'), {recursive:true});
  const browser=await chromium.launch();
  try {
    const response=await browser.newContext();
    const sitemap=await response.request.get(origin+'/sitemap.xml');
    assert.ok(sitemap.ok());
    const routes=[...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>new URL(match[1]).pathname);
    assert.ok(routes.length);
    console.log(`${routes.length} rotas públicas verificadas no sitemap`);
    const matrix=await captureMatrix(browser,routes);
    fs.writeFileSync(path.join(out,'rotas.json'),JSON.stringify({origin,browser:browser.version(),routes,matrix},null,2)+'\n');
    console.log(`${matrix.length} cenários e ${matrix.filter(r=>r.screenshot).length} capturas`);
    const results={};
    for(const route of routes){
      results[route]={};
      for(const type of Object.keys(profiles)){
        results[route][type]=[];
        for(let i=0;i<3;i++) results[route][type].push(await measure(browser,route,type));
      }
      fs.writeFileSync(path.join(out,'desempenho.json'),JSON.stringify({origin,browser:browser.version(),results},null,2)+'\n');
      console.log('Baseline de performance medido:',route);
    }
    const noJs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844},reducedMotion:'reduce'});
    await isolate(noJs);
    const staticRoutes=[];
    for(const route of routes){
      const page=await noJs.newPage();
      const result=await page.goto(origin+route);
      staticRoutes.push({route,status:result.status(),heading:await page.locator('main h1').first().innerText()});
      await page.close();
    }
    fs.writeFileSync(path.join(out,'sem-js.json'),JSON.stringify(staticRoutes,null,2)+'\n');
  }finally{await browser.close();}
}

module.exports = { measure };

if (require.main === module) {
  main().catch(error=>{console.error(error);process.exitCode=1});
}
