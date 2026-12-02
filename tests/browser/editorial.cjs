'use strict';
const assert=require('node:assert/strict');
const {temperature}=require('../editorial/temperature-contracts.cjs');
const anchors=['plan','mapa','temporadas','experiencias','reservas','traslados','alojamientos','dias','costes'];
const invalid=/\b(?:undefined|NaN|Invalid Date)\b/;
async function visibleContract(page,t,viewport){
 const id=t.id;
 await page.locator('.subnav a[href="#viaje/'+id+'/plan"]').waitFor();
 const nav=await page.locator('.subnav .subnav-sections a').evaluateAll(links=>links.map(a=>a.getAttribute('href').split('/').at(-1)));
 const legacySources=t.homeGroup==='ideas'&&t.sources?.length&&nav.includes('fuentes');
 assert.deepEqual(nav,legacySources?[...anchors,'fuentes']:anchors,id+': navegación');
 if(legacySources)assert.equal(await page.locator('#fuentes').count(),1,id+': fuentes históricas');
 for(const section of anchors){
  const loc=page.locator('#'+section);
  assert.equal(await loc.count(),1,id+': '+section);
  assert.ok(await loc.isVisible(),id+': sección invisible '+section);
 }
 const order=await page.locator(anchors.map(x=>'#'+x).join(',')).evaluateAll(nodes=>nodes.map(n=>n.id));
 assert.deepEqual(order,anchors,id+': orden de secciones');
 const text=await page.locator('main').innerText();
 const bad=invalid.exec(text);
 assert.ok(!bad,id+': valor inválido: '+(bad?text.slice(Math.max(0,bad.index-80),bad.index+100):''));
 assert.equal(await page.locator('#alojamientos h2').innerText(),'Tus alojamientos.',id);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth<=3),id+': desbordamiento '+viewport.width);
 const names=await page.locator('#mapa .map-city-name').evaluateAll(nodes=>nodes.map(n=>{
  const primary=n.querySelector('.map-city-primary'),secondary=n.querySelector('.map-city-qualifier');
  return {primary:primary?Number(getComputedStyle(primary).fontWeight):0,secondary:secondary?Number(getComputedStyle(secondary).fontWeight):0};
 }));
 assert.ok(names.every(n=>n.primary>=700&&n.secondary<=400),id+': jerarquía mapa');
 const localPoints=(t.mapPoints||[]).filter(p=>Array.isArray(p.coords)&&p.coords.length===2&&p.coords.every(Number.isFinite)&&typeof p.localName==='string'&&p.localName.trim()&&p.localName.trim()!==p.name.trim());
 if(localPoints.length){
  const cards=page.locator('#mapa .map-city-local');
  assert.deepEqual((await cards.allInnerTexts()).map(s=>s.trim()),localPoints.map(p=>'('+p.localName.trim()+')'),id+': nombres locales');
  assert.ok(await cards.evaluateAll(nodes=>nodes.every(n=>Number(getComputedStyle(n).fontWeight)<=400&&!n.closest('strong'))),id+': nombre local sin negritas');
  const overflow=await page.locator('#mapa .map-city-bilingual').evaluateAll(nodes=>nodes.flatMap(n=>[n,...n.querySelectorAll('.map-city-name,.map-city-stay')].filter(el=>el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1).map(el=>({text:el.textContent, width:el.clientWidth,scrollWidth:el.scrollWidth,height:el.clientHeight,scrollHeight:el.scrollHeight}))));
  assert.deepEqual(overflow,[],id+': nombres locales sin desbordar '+viewport.width);
 }
 assert.ok(await page.locator('#alojamientos .hotel-card h4').evaluateAll(nodes=>nodes.every(n=>n.scrollWidth<=n.clientWidth+3)),id+': título hotel');
 if(t.seasonality?.months){
  assert.equal(await page.locator('#temporadas .season-month').count(),12,id+': meses');
  if(t.homeGroup!=='ideas'){
   const temps=await page.locator('#temporadas .season-temperature').allInnerTexts();
   for(let i=0;i<12;i++){
    const status=t.seasonality.months[String(i+1).padStart(2,'0')]?.status;
    if(!status||status==='pending')assert.equal(temps[i],'—',id+': mes pendiente');
    else {
     const source=t.seasonality.months[String(i+1).padStart(2,'0')].description;
     const parsed=temperature(source);
     if(parsed.kind==='compact'){
      const displayed=temperature(temps[i],{allowLegacy:false});
      assert.deepEqual(displayed,parsed,id+': par compacto máximo/mínimo');
     }else assert.match(temps[i],/^(?:Máx\. |Máximas: |Intervalo: )/,id+': significado de temperatura');
    }
   }
  }
 }
 if(t.practicalIndicators?.length===3){
  const indicators=page.locator('#plan .overview-intro .practical-indicator');
  assert.deepEqual(await indicators.evaluateAll(nodes=>nodes.map(n=>n.dataset.indicatorId)),['style','language','entry'],id);
  const titles=await indicators.locator('strong').allInnerTexts();
  for(const title of ['Estilo de viaje','Idioma y moneda','Documentación y consejos prácticos'])assert.ok(titles.includes(title),id+': '+title);
  assert.equal(await page.locator('#plan .overview-side .overview-climate-card').count(),1,id);
  assert.equal(await page.locator('#plan .overview-intro .overview-climate-card').count(),0,id);
  const region=await page.locator('#plan').evaluate(root=>{
   const rect=selector=>{const r=root.querySelector(selector).getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom};};
   return {left:rect('.overview-intro'),right:rect('.overview-side'),climate:rect('.overview-climate-card'),budget:rect('.budget-teaser')};
  });
  if(viewport.width>800)assert.ok(region.right.x>=region.left.right-8,id+': columnas');
  else assert.ok(region.right.y>=region.left.y,id+': clima móvil');
  assert.ok(region.climate.y>=region.budget.bottom-3,id+': orden clima y presupuesto');
 }
 if(t.reservations?.length){
  assert.equal(await page.locator('#reservas .reservation-group').count(),t.reservations.length,id);
  if(t.homeGroup!=='ideas')assert.equal(await page.locator('#reservas h3').innerText(),'Reservaciones importantes',id);
 }
 const ready=(t.days||[]).filter(d=>d?.date&&Number.isInteger(d.n)&&Array.isArray(d.places)&&d.am&&d.pm&&d.night);
 assert.equal(await page.locator('#dias details.day').count(),ready.length,id+': días detallados');
 const pictures=page.locator('#dias .gallery img');
 assert.equal(await pictures.count(),await page.locator('#dias .gallery figure').count(),id+': figuras');
 assert.ok(await pictures.evaluateAll(nodes=>nodes.every(n=>n.alt.trim())),id+': texto alternativo');
 if(t.expenses?.length)assert.ok(await page.locator('#costes .budget-ledger').count()>0,id+': presupuesto');
 if(t.budgetPreliminary?.model==='integrated'){
  const ledger=page.locator('#costes .budget-ledger');
  const expected=await page.evaluate(async id=>{const {trips}=await window.ATLAS_READY;const t=trips.find(x=>x.id===id);const s=window.AtlasBudget.currentSummary(t);return {total:s.knownTotalMXN,entries:s.entries.length,issues:s.issues};},id);
  assert.equal(expected.issues.length,0,id+': contabilidad integral');
  assert.equal(await ledger.locator('.totalrow').count(),1,id+': total único');
  const parse=s=>Number(s.replace(/[^0-9.]/g,''));
  assert.equal(parse(await ledger.locator('.totalrow .budget-amount').innerText()),expected.total,id+': total visible');
  const rows=ledger.locator('.budget-item:not(.budget-optional):not(.budget-pending)');
  assert.equal(await rows.count(),expected.entries,id+': todas las partidas visibles');
  const amounts=await rows.locator('td:last-child').allInnerTexts();
  assert.equal(Math.round(amounts.reduce((sum,x)=>sum+parse(x),0)*100)/100,expected.total,id+': suma visible');
 }
}
module.exports={anchors,invalid,visibleContract};
