const {chromium} = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const base = 'http://127.0.0.1:5219';
const root = __dirname;
(async()=>{
 const browser = await chromium.launch();
 const p = await browser.newPage({deviceScaleFactor:1,reducedMotion:'reduce',locale:'pt-BR'});
 const dist=fs.realpathSync(process.argv[2]);
 await p.route('**/*', async r=>{
  const url=new URL(r.request().url());
  if(url.origin!==base)return r.abort();
  let file=path.resolve(dist,'.'+decodeURIComponent(url.pathname));
  if(file!==dist && !file.startsWith(dist+path.sep))return r.abort();
  if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  const found=fs.existsSync(file);
  await r.fulfill({path:found?file:path.join(dist,'404.html'),status:found?200:404});
 });
 const sitemap=fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8');
 const routes=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>new URL(x[1]).pathname).concat('/pagina-inexistente','/noticias/artigo-inexistente');
 const records=[];
 for(const [width,height] of [[360,800],[390,844],[768,1024],[1440,900],[1920,1080]]){
  await p.setViewportSize({width,height});
  for(const route of routes){
   const response=await p.goto(base+route);
   await p.evaluate(async()=>{
    for(const i of document.images)i.loading='eager';
    await Promise.allSettled([...document.images].map(i=>i.decode()));
    await document.fonts.ready;
   });
   const name=(route.slice(1)||'home').replaceAll('/','_')+'-'+width;
   const data=await p.evaluate(()=>{
    const rect=e=>{const {x,y,width,height}=e.getBoundingClientRect();return {x,y,width,height}};
    const visible=e=>e.getBoundingClientRect().width&&e.getBoundingClientRect().height;
    const nodes=[...document.querySelectorAll('header,footer,main,section,h1,h2,button,input,a,summary')].filter(visible);
    return {overflow:document.documentElement.scrollWidth-innerWidth, pageHeight:document.documentElement.scrollHeight,
     nodes:nodes.map(e=>({tag:e.tagName,label:(e.getAttribute('aria-label')||e.innerText||'').trim().slice(0,85),box:rect(e),color:getComputedStyle(e).color,bg:getComputedStyle(e).backgroundColor,href:e.getAttribute('href')})),
     imgs:[...document.images].filter(visible).map(i=>({box:rect(i),loaded:i.naturalWidth>0,src:i.getAttribute('src')}))};
   });
   const file=type=>path.join(root,'screenshots',name+'-'+type+'.png');
   await p.screenshot({path:file('inicio'),animations:'disabled'});
   await p.screenshot({path:file('pagina'),fullPage:true,animations:'disabled'});
   await p.evaluate(()=>{
    const host=document.createElement('div');
    host.style.cssText='position:absolute;width:0;height:0;pointer-events:none';
    host.innerHTML='<svg width="0" height="0"><filter id="media-mask" color-interpolation-filters="sRGB"><feFlood flood-color="#00ff00"/><feComposite in2="SourceAlpha" operator="in"/></filter></svg>';
    document.body.append(host);
   });
   const tmp=path.join(require('node:os').tmpdir(),name+'-aceff-mask.png');
   await p.screenshot({path:tmp,fullPage:true,style:'img,video,iframe{filter:url(#media-mask)!important}',animations:'disabled'});
   require('node:child_process').execFileSync('python3',[path.join(root,'mask.py'),tmp,path.join(root,'measurements',name+'-mask.png')]);
   fs.unlinkSync(tmp);
   records.push({name,route,width,height,status:response.status(),browser:browser.version(),...data});
   fs.writeFileSync(path.join(root,'measurements','dom.json'),JSON.stringify(records));
  }
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
