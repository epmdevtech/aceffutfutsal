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
 const results=[];
 const log=(event,data)=>{results.push({event,...data});fs.writeFileSync(path.join(root,'measurements','interactions.json'),JSON.stringify(results,null,2))};
 await p.setViewportSize({width:390,height:844});
 for(const route of routes){
  await p.goto(base+route);
  await p.addScriptTag({path:process.argv[3]});
  const audit=await p.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
   return {version:r.testEngine.version,violations:r.violations.map(i=>({id:i.id,impact:i.impact,nodes:i.nodes.map(n=>({target:n.target,detail:n.failureSummary}))})),incomplete:r.incomplete.map(i=>({id:i.id,targets:i.nodes.map(n=>n.target)}))}});
  log('axe',{route,...audit});
 }
 const shot=state=>p.screenshot({path:path.join(root,'screenshots','estado-'+state+'.png')});
 await p.goto(base+'/');
 const menu=p.getByRole('button',{name:'Abrir menu de navegação'});
 await menu.focus();await p.keyboard.press('Enter');await p.waitForSelector('#mobile-menu:not([hidden])');await shot('menu');
 await p.keyboard.press('Escape');log('menu-Escape',{closed:await menu.getAttribute('aria-expanded')==='false',focus:await menu.evaluate(e=>e===document.activeElement)});
 await p.goto(base+'/galeria');const photo=p.getByRole('button',{name:/Ver imagem ampliada/}).first();
 await photo.focus();await p.keyboard.press('Enter');await p.waitForSelector('dialog[open]');await p.keyboard.press('ArrowRight');await shot('lightbox');await p.keyboard.press('Escape');log('lightbox',{closed:await p.locator('dialog[open]').count()===0,focus:await photo.evaluate(e=>e===document.activeElement)});
 await p.goto(base+'/formacao');const tab=p.getByRole('tab').first();await tab.focus();await p.keyboard.press('ArrowRight');log('categoria',{selected:await p.locator('[role=tab][aria-selected=true]').innerText()});await shot('categoria');
 await p.goto(base+'/noticias');await p.locator('input[type=search]').fill('xyzxyz');await shot('busca-vazia');log('busca',{text:await p.locator('main').innerText()});
 await p.goto(base+'/matriculas');await p.getByRole('button',{name:'Copiar mensagem'}).click();log('copia',{feedback:await p.locator('[role=status]').allInnerTexts()});
 await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await p.getByRole('button',{name:'Voltar ao topo'}).click();log('voltar',{scrollY:await p.evaluate(()=>window.scrollY)});
 await p.goto(base+'/');
 const action=p.locator('.hero__cta');
 const style=()=>action.evaluate(e=>{const s=getComputedStyle(e);return {bg:s.backgroundColor,color:s.color,outline:s.outline}});
 log('hero-normal',await style());await action.hover();log('hero-hover',await style());await p.mouse.down();log('hero-active',await style());await p.mouse.move(0,0);await p.mouse.up();
 await p.keyboard.press('Tab');await action.focus();log('hero-focus',await style());
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
