const vm = require('node:vm');
const fs = require('node:fs');
const nodes = {};
const document = {
  querySelector: selector => nodes[selector] ??= {
    innerHTML: '', textContent: '', style: { setProperty() {} },
    classList: { add() {}, remove() {} }, addEventListener() {}, showModal() {}, close() {}
  },
  documentElement: { style: { setProperty() {} } }, addEventListener() {}, querySelectorAll() { return []; }
};
const context = vm.createContext({ document, localStorage: { getItem() { return null; }, setItem() {} },
  crypto: require('node:crypto').webcrypto, structuredClone, Date, Intl, console, setTimeout, clearTimeout,
  setInterval() {}, navigator: {onLine:true}, location: {protocol:'https:'}, window: {addEventListener(){},scrollTo(){}} });
for (const file of ['app.js','data.js','features.js','interactions.js']) vm.runInContext(fs.readFileSync(require('node:path').join(__dirname, '..',file), 'utf8'), context, {filename:file});
vm.runInContext(`
  for (const section of sections) {
    page = section[0]; render();
    if (!document.querySelector('#app').innerHTML.includes('<main')) throw Error(section[0]);
  }
  validateBackup(state);
  for(const tab of ['general','CCS','Enfermería']){page='career';careerTab=tab;render();}
  for(const mode of ['Escrito','Digital','Tablero completo']){page='vision';visionMode=mode;render();}
  for(const mode of ['Semanal','Mensual']){page='wellness';wellnessMode=mode;render();}
  page='giveback';outreachPlan='marzo';render();outreachPlan='noviembre';render();outreachPlan=null;
  page='planner';editingPage=true;render();editingPage=false;
  for(const period of ['Anual','Trimestral','Mensual','Semanal','Diario']){plannerPeriod=period;render();}
  state.transactions.push({id:uid(),title:'Prueba',type:'expense',amount:50,date:today(),category:'Hogar'});
  if (!finance().includes('1450')) throw Error('Presupuesto incorrecto');
  state.trips.push({id:'trip-test',name:'Aventura',date:today(),budget:1000,saved:200,image:'',packing:[{id:'item',name:'Libro',done:true}],notes:''});
  if (!travel().includes('800')) throw Error('Ahorro de viaje incorrecto');
  page='travel';selectedTrip='trip-test';render();
  state.transactions.push({id:uid(),title:'Hotel',type:'expense',amount:150,date:today(),category:'Hotel',source:'trip:trip-test',account:'personal'});
  if(paidTo('trip:trip-test')!==150)throw Error('Pago no vinculado');
  if(accountTransactions().filter(t=>t.source==='trip:trip-test').length!==1)throw Error('Pago duplicado');
  const debt=setGroupRecord('debts',{title:'Deuda',total:1000,paid:200,rate:0,payment:100,date:today(),notes:''});
  state.transactions.push({id:uid(),title:'Cuota',type:'expense',amount:100,date:today(),category:'Deuda',source:'debt:'+debt.id});
  if(debtProgress(debt).remaining!==700)throw Error('Amortización incorrecta');
  const tomorrow=dateShift(today(),1);
  state.details.devotional[today()]={done:true};state.details.devotional[dateShift(today(),-1)]={done:true};
  if(devotionalStats(new Date().getFullYear()).current!==2)throw Error('Racha devocional incorrecta');
  if(!allCalendarEvents().some(e=>e.title==='Salida: Aventura'))throw Error('Viaje ausente del calendario');
  vals()['moving.date']=tomorrow;
  if(!allCalendarEvents().some(e=>e.title==='Mudanza'))throw Error('Mudanza ausente del calendario');
  state.details.customSchemas['custom-test']={title:'Mi contador',kind:'counter',fields:basicFields};
  page='growth';layoutFor().order.push('custom-test');render();
  if(!document.querySelector('#app').innerHTML.includes('Mi contador'))throw Error('Tarjeta personalizada ausente');
  cardSettings('custom-test').hidden=true;render();
  if(document.querySelector('#app').innerHTML.includes('Mi contador'))throw Error('Tarjeta oculta visible');
  state.profile.theme='custom';state.details.customPalette={accent:'#775599'};state.profile.currency='CRC';
  validateBackup(state);
  const roundtrip=JSON.parse(JSON.stringify(state));validateBackup(roundtrip);
  state.trips[0].image='bahamas.png';setGroupRecord('countdowns',{title:'Graduación',date:today(),image:'graduacion.png',notes:''});validateBackup(state);
  let badImage=false;const malicious=JSON.parse(JSON.stringify(state));malicious.details.groups.bad=[{id:'bad',done:false,values:{image:'javascript:alert(1)'}}];try{validateBackup(malicious)}catch{badImage=true}if(!badImage)throw Error('Imagen peligrosa aceptada');
  let rejected = false;
  try { validateBackup({version:1}); } catch { rejected = true; }
  if (!rejected) throw Error('Copia inválida aceptada');
  const safe = esc('<img onerror="alert(1)">');
  if (safe.includes('<')) throw Error('Texto sin escapar');
  console.log('OK: 19 áreas, subpantallas CCS/enfermería/visión, 5 períodos, edición de tarjetas, pagos únicos, amortización, calendario integrado, rachas y restauración.');
`, context);
