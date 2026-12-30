'use strict';
// The first release's storage is retained. New modules add their data without erasing it.
sections.splice(sections.findIndex(s=>s[0]==='career'),0,['moving','Mudanza','home']);
sections.splice(sections.findIndex(s=>s[0]==='family'),0,['giveback','Ayuda comunitaria','heart']);
for(const [id,name]of Object.entries({home:'Panel principal',planner:'Planificador maestro',capture:'Captura rápida',reset:'Reinicio dominical',travel:'Viajes y vacaciones',faith:'Fe y crecimiento espiritual',family:'Maternidad y familia',progress:'Progreso'}))sections.find(s=>s[0]===id)[1]=name;
const field=(key,title,type='text',options=[])=>({key,title,type,options});
const basicFields=[field('title','Título'),field('date','Fecha','date'),field('notes','Notas','textarea')];
const schema=(title,fields=basicFields,check=false)=>({title,fields,check});
const statusOptions=['Por empezar','En curso','Completado'];
const schemas={
 countdowns:schema('Cuentas regresivas',[field('title','Nombre del acontecimiento'),field('date','Fecha','date'),field('image','Imagen','image'),field('notes','Mensaje','textarea')]),
 milestones:schema('Hitos importantes',[field('title','Hito'),field('date','Fecha','date'),field('area','Área','select',sections.filter(s=>!['settings','home','progress'].includes(s[0])).map(s=>s[1])),field('notes','Notas','textarea')],true),
 goals:schema('Objetivos',[field('title','Mi objetivo'),field('area','Área','select',sections.filter(s=>!['settings','home','progress'].includes(s[0])).map(s=>s[0])),field('period','Período','select',['Anual','Trimestral','Mensual','Semanal','Diario']),field('year','Año','number'),field('quarter','Trimestre','select',['Q1','Q2','Q3','Q4']),field('date','Fecha objetivo','date'),field('status','Estado','select',statusOptions),field('notes','Notas','textarea')],true),
 captures:schema('Notas e ideas',[field('title','Título'),field('category','Categoría','select',['Idea','Nota','Pendiente','Recordatorio']),field('date','Fecha','date'),field('notes','Contenido','textarea')]),
 groceries:schema('Lista de compra',[field('title','Producto'),field('quantity','Cantidad'),field('category','Sección de la tienda'),field('notes','Notas','textarea')],true),
 checklist:schema('Lista de preparación',[field('title','Tarea'),field('date','Fecha','date'),field('notes','Notas','textarea')],true),
 routines:schema('Menús y rutinas',[field('title','Rutina'),field('frequency','Frecuencia','select',['Diaria','Semanal','Mensual']),field('notes','Pasos','textarea')],true),
 funds:schema('Fondos de ahorro',[field('title','Nombre del fondo'),field('target','Objetivo','money'),field('current','Ahorrado','money'),field('date','Fecha objetivo','date'),field('notes','Propósito','textarea')]),
 debts:schema('Deudas y amortización',[field('title','Deuda'),field('total','Importe inicial','money'),field('paid','Pagado antes de usar la app','money'),field('rate','Interés anual (%)','number'),field('payment','Cuota prevista','money'),field('date','Próxima fecha de pago','date'),field('notes','Notas','textarea')]),
 bills:schema('Facturas',[field('title','Concepto'),field('amount','Importe','money'),field('date','Vencimiento','date'),field('frequency','Frecuencia','select',['Única','Mensual','Trimestral','Anual']),field('notes','Notas','textarea')],true),
 targets:schema('Objetivos de presupuesto por categoría',[field('title','Categoría'),field('amount','Límite mensual','money'),field('notes','Notas','textarea')]),
 estimates:schema('Estimaciones y reservas',[field('title','Concepto'),field('amount','Importe estimado','money'),field('link','Enlace de reserva','url'),field('date','Fecha','date'),field('notes','Notas','textarea')]),
 documents:schema('Pasaportes y documentos',[field('title','Persona / documento'),field('type','Tipo','select',['Pasaporte','Visado','Seguro','Identificación','Otro']),field('date','Caducidad','date'),field('cost','Coste previsto','money'),field('status','Estado','select',['Pendiente','Solicitado','Recibido']),field('notes','Notas (evita guardar números sensibles)','textarea')],true),
 itinerary:schema('Itinerario y actividades',[field('title','Actividad'),field('date','Fecha','date'),field('time','Hora','time'),field('location','Lugar'),field('cost','Coste previsto','money'),field('link','Enlace','url'),field('notes','Notas','textarea')],true),
 packing:schema('Equipaje',[field('title','Elemento'),field('quantity','Cantidad'),field('notes','Notas','textarea')],true),
 housing:schema('Viviendas y opciones',[field('title','Vivienda / zona'),field('amount','Coste mensual','money'),field('deposit','Depósito','money'),field('date','Visita','date'),field('link','Anuncio','url'),field('notes','Ventajas y dudas','textarea')]),
 inventory:schema('Inventario de mudanza',[field('title','Objeto / caja'),field('room','Habitación'),field('status','Estado','select',['Por preparar','Empacado','Trasladado','Desempacado']),field('notes','Notas','textarea')],true),
 services:schema('Servicios y trámites',[field('title','Servicio / trámite'),field('provider','Proveedor'),field('date','Fecha','date'),field('cost','Coste previsto','money'),field('notes','Notas','textarea')],true),
 applications:schema('Solicitudes de empleo',[field('title','Puesto'),field('company','Empresa'),field('date','Fecha de solicitud','date'),field('status','Estado','select',['Preparando','Enviada','Entrevista','Oferta','Cerrada']),field('link','Enlace','url'),field('notes','Notas','textarea')]),
 courses:schema('Cursos y trabajos',[field('title','Asignatura / entrega'),field('course','Curso'),field('date','Fecha límite','date'),field('grade','Calificación'),field('notes','Notas del curso','textarea')],true),
 certifications:schema('Certificaciones e hitos',[field('title','Certificación / hito'),field('date','Fecha','date'),field('status','Estado','select',statusOptions),field('link','Enlace','url'),field('notes','Notas','textarea')],true),
 study:schema('Registro de horas de estudio',[field('title','Tema'),field('date','Fecha','date'),field('hours','Horas','number'),field('notes','Qué aprendí','textarea')]),
 clinical:schema('Registro de horas clínicas',[field('title','Centro / práctica'),field('date','Fecha','date'),field('hours','Horas','number'),field('notes','Observaciones','textarea')]),
 practice:schema('Historial de simulacros',[field('title','Simulacro'),field('date','Fecha','date'),field('score','Puntuación obtenida','number'),field('total','Puntuación máxima','number'),field('notes','Áreas a repasar','textarea')]),
 materials:schema('Horario y materiales',[field('title','Tema / material'),field('date','Fecha de estudio','date'),field('time','Hora','time'),field('link','Enlace','url'),field('notes','Plan de estudio','textarea')],true),
 exams:schema('Exámenes y fechas',[field('title','Examen'),field('date','Fecha','date'),field('notes','Preparación','textarea')],true),
 prayers:schema('Diario de oración',[field('title','Petición / intención'),field('date','Fecha','date'),field('notes','Oración y reflexión','textarea')],true),
 gratitude:schema('Gratitud y oraciones respondidas',[field('title','Hoy agradezco'),field('date','Fecha','date'),field('notes','Mi reflexión','textarea')],true),
 familyCalendar:schema('Calendario familiar y cuidados',[field('title','Cita / actividad'),field('person','Persona'),field('date','Fecha','date'),field('time','Hora','time'),field('notes','Cuidados / notas','textarea')],true),
 memories:schema('Recuerdos y rutinas',[field('title','Recuerdo / momento'),field('date','Fecha','date'),field('image','Foto','image'),field('notes','Lo que quiero recordar','textarea')]),
 appointments:schema('Citas de salud',[field('title','Especialidad','select',['Dentista','Medicina general','Ginecología','Gastroenterología','Visión / oftalmología','Otra']),field('provider','Profesional / centro'),field('date','Fecha','date'),field('time','Hora','time'),field('notes','Notas','textarea')],true),
 steps:schema('Historial de pasos',[field('title','Actividad'),field('date','Fecha','date'),field('count','Pasos','number'),field('notes','Notas','textarea')]),
 workouts:schema('Historial de entrenamientos',[field('title','Entrenamiento'),field('date','Fecha','date'),field('minutes','Minutos','number'),field('notes','Notas','textarea')]),
 wellness:schema('Registro de bienestar',[field('title','Cómo me siento'),field('date','Fecha','date'),field('sleep','Horas de sueño','number'),field('water','Vasos de agua','number'),field('mood','Ánimo','select',['Muy bien','Bien','Regular','Necesito descanso']),field('notes','Reflexión','textarea')]),
 projects:schema('Proyectos y contenido',[field('title','Proyecto'),field('date','Fecha objetivo','date'),field('status','Estado','select',statusOptions),field('notes','Próximos pasos','textarea')],true),
 content:schema('Ideas de contenido',[field('title','Idea'),field('platform','Plataforma'),field('date','Publicación prevista','date'),field('status','Estado','select',['Idea','Borrador','Preparado','Publicado']),field('notes','Contenido','textarea')],true),
 journal:schema('Diario',[field('title','Título'),field('date','Fecha','date'),field('notes','Mi reflexión','textarea')]),
 wishlist:schema('Lista de deseos y enlaces',[field('title','Deseo / artículo'),field('cost','Coste previsto','money'),field('link','Enlace','url'),field('notes','Notas','textarea')],true),
 menu:schema('Menú de ayuda comunitaria',[field('title','Plato / alimento'),field('quantity','Raciones previstas','number'),field('notes','Preparación','textarea')],true),
 supplies:schema('Suministros',[field('title','Suministro'),field('quantity','Cantidad'),field('notes','Notas','textarea')],true),
 volunteers:schema('Voluntarios y responsabilidades',[field('title','Nombre'),field('role','Responsabilidad'),field('notes','Coordinación','textarea')],true),
 photos:schema('Fotos con permiso',[field('title','Descripción'),field('image','Foto','image'),field('notes','Permiso y notas','textarea')]),
 custom:schema('Mi lista',basicFields,true)
};
let plannerPeriod='Trimestral',plannerYear=new Date().getFullYear(),plannerQuarter='Q'+(Math.floor(new Date().getMonth()/3)+1),plannerDate=today();
let visionMode='Escrito',visionCategory='Salud',selectedVision=null,mealWeek=weekDates()[0],selectedCalendarDay=today(),financeMonth=today().slice(0,7),selectedAccount='personal',careerTab='general',devotionalDay=today(),devotionalMonth=today().slice(0,7),wellnessMode='Semanal',wellnessDate=today(),outreachYear=new Date().getFullYear(),outreachPlan=null,editingPage=false;
const visionCategories=['Salud','Finanzas','Relaciones','Viajes','Carrera','Estilo de vida','Crecimiento personal'];
function migrate(){
 state.details??={};const d=state.details;
 d.groups??={};d.values??={};d.layout??={};d.accounts??=[{id:'personal',name:'Mi presupuesto personal'},{id:'familiar',name:'Presupuesto familiar'}];
 d.devotional??={};d.board??={title:`Mi visión ${new Date().getFullYear()}`,subtitle:'Fe · Enfoque · Florecer',background:'#e9ddf3',layout:'Horizontal',font:'Georgia'};
 d.customSchemas??={};d.sectionOrder??=sections.map(s=>s[0]);
 d.values['clinical.target']??=120;d.values['steps.target']??=8000;
 d.values['ccs.official']??='https://ahima.org/certification-careers/certifications-overview/ccs';
 d.values['profile.brand']??='Fe, enfoque y florecer';d.values['profile.tagline']??='Con raíces en la fe · Convirtiéndome en ella';
 d.values['profile.welcome']??='Bienvenida,';d.values['profile.verse']??='Encomienda al Señor tus obras, y tus pensamientos serán afirmados.';d.values['profile.verseRef']??='Proverbios 16:3';
 for(const trip of state.trips){trip.returnDate??=trip.date;trip.details??={};trip.account??='personal'}
 if(!d.migrated){
  d.groups.funds=[{id:uid(),values:{title:'Mi meta de ahorro',current:state.saving.current,target:state.saving.target,date:'',notes:''},done:false}];
  for(const [section,cards]of Object.entries(state.customCards)){d.layout[section]??={cards:{},order:[]};for(const c of cards){d.customSchemas[c.id]={title:c.title,fields:[field('title','Título'),field('notes','Notas','textarea')],kind:'notes'};d.values[c.id]=c.notes;d.layout[section].order.push(c.id)}}
  d.migrated=true;
 }
 if(!d.notesMigrated){for(const [key,notes]of Object.entries(state.notes)){if(!notes)continue;const section=key.split('-')[0];if(!sections.some(s=>s[0]===section))continue;const id='legacy-'+key;d.layout[section]??={cards:{},order:[]};d.customSchemas[id]={title:'Mis notas guardadas',fields:basicFields,kind:'notes'};d.values[id]=notes;if(!d.layout[section].order.includes(id))d.layout[section].order.push(id)}d.notesMigrated=true}
 if(d.values['examples.loaded']){for(const t of state.trips)if(t.name==='Bahamas 2027 · Ejemplo'&&!t.image)t.image='bahamas.png';for(const r of d.groups.countdowns||[])if(r.values.title==='Mi graduación · Ejemplo'&&!r.values.image)r.values.image='graduacion.png'}
}
migrate();
const originalTheme=theme;
theme=function(){originalTheme();const d=state.details;if(!d)return;const cs=d.customPalette;if(state.profile.theme==='custom'&&cs)Object.entries(cs).forEach(([k,v])=>{if(/^#[0-9a-f]{6}$/i.test(v))document.documentElement.style.setProperty('--'+k,v)});};
Object.assign(palettes,{champagne:['#f5f0fa','#fffcff','#3b2b49','#917f9c','#8b61a9','#604277','#e6d5f0','#e4d7ed','#392443'],cream:['#f5f1f8','#fffdfc','#3d3048','#8e8099','#826497','#5a426e','#e9dff1','#e6ddea','#34283f'],midnight:['#201926','#302638','#f5edf9','#b9a5c6','#b293cc','#d1b6e5','#493953','#51405c','#160f1b']});
function vals(){return state.details.values}
function value(key,fallback=''){return vals()[key]??fallback}
function group(key){return state.details.groups[key]??=[]}
function schemaFor(key){return state.details.customSchemas[key]||schemas[key.split(':').at(-1)]||schemas.custom}
function nvalue(key,fallback=0){return Number(value(key,fallback))||0}
function getPayments(source){return state.transactions.filter(t=>t.source===source)}
function paidTo(source){return getPayments(source).reduce((n,t)=>n+t.amount,0)}
function fundTotal(){return Object.entries(state.details.groups).filter(([key])=>/(^|:)funds$/.test(key)).flatMap(([,rows])=>rows).reduce((n,r)=>n+(Number(r.values.current)||0),0)+nvalue('car.saved')}
function debtProgress(r){const paid=(Number(r.values.paid)||0)+paidTo('debt:'+r.id),total=Number(r.values.total)||0;return {paid,total,remaining:Math.max(0,total-paid),percent:pct(paid,total)}}
function accountTransactions(){return state.transactions.filter(t=>(t.account||'personal')===selectedAccount&&t.date.startsWith(financeMonth))}
function getTrip(id=selectedTrip){return state.trips.find(t=>t.id===id)}
function dateLabel(date){const d=new Date(date+'T12:00:00');return Number.isNaN(d.getTime())?'Sin fecha':d.toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})}
function safeUrl(link){try{const u=new URL(link);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}}
function rangeDates(start,n=7){return Array.from({length:n},(_,i)=>{const d=new Date(start+'T12:00:00');d.setDate(d.getDate()+i);return localDate(d)})}
function dateShift(date,days){const d=new Date(date+'T12:00:00');d.setDate(d.getDate()+days);return localDate(d)}
function setGroupRecord(key,values,id){const rows=group(key);let row=rows.find(r=>r.id===id);if(row){row.values=values;if(values.status==='Completado')row.done=true}else{row={id:uid(),values,done:values.status==='Completado'};rows.push(row)}return row}
function allCalendarEvents(){const events=state.events.map(e=>({...e,origin:'Evento',editable:true}));const push=(title,date,origin,notes='')=>{if(/^\d{4}-\d{2}-\d{2}$/.test(date||''))events.push({id:origin+title+date,title,date,notes,origin,time:''})};
 for(const t of state.trips){push('Salida: '+t.name,t.date,'Viajes');if(t.returnDate!==t.date)push('Regreso: '+t.name,t.returnDate,'Viajes')}
 for(const [key,rows]of Object.entries(state.details.groups)){if(/(appointments|familyCalendar|exams|milestones|countdowns|itinerary|courses|services|certifications|applications)$/.test(key))for(const r of rows)push(r.values.title,r.values.date,({milestones:'Hitos',countdowns:'Cuentas regresivas',nursing:'Enfermería',ccs:'Preparación CCS',outreach:'Ayuda comunitaria'})[key.split(':')[0]]||label(key.split(':')[0])||key,r.values.notes)}
 push('Examen CCS',value('ccs.date'),'Carrera y estudios');push('Mudanza',value('moving.date'),'Mudanza');
 for(const [key,v]of Object.entries(vals()))if(/^outreach\.\d+\.(marzo|noviembre)\.date$/.test(key))push('Ayuda comunitaria · '+key.split('.')[2],v,'Ayuda comunitaria');
 return events.sort((a,b)=>a.date.localeCompare(b.date));
}
function countdownText(date){const ms=Math.max(0,new Date(date+'T00:00:00')-new Date());if(!Number.isFinite(ms))return 'Elige una fecha';const s=Math.floor(ms/1000);return `${Math.floor(s/86400)}d ${Math.floor(s%86400/3600)}h ${Math.floor(s%3600/60)}m ${s%60}s`}
function devotionalStats(year){const dates=Object.keys(state.details.devotional).filter(d=>d.startsWith(String(year))&&state.details.devotional[d].done).sort();let longest=0,run=0,previous='';for(const d of dates){run=previous&&dateShift(previous,1)===d?run+1:1;longest=Math.max(run,longest);previous=d}let current=0,cursor=today();if(!dates.includes(cursor))cursor=dateShift(cursor,-1);while(dates.includes(cursor)){current++;cursor=dateShift(cursor,-1)}const total=(new Date(year,1,29).getMonth()===1)?366:365;const yearStart=`${year}-01-01`;const elapsed=year>new Date().getFullYear()?0:Math.min(total,Math.max(0,Math.ceil((new Date(today()+'T12:00:00')-new Date(yearStart+'T12:00:00'))/86400000)));return {completed:dates.length,total,longest,current,missed:Math.max(0,elapsed-dates.filter(d=>d<today()).length),remaining:total-dates.length}}
function validateDetails(s){const d=s.details;if(!d)return;const object=v=>v&&typeof v==='object'&&!Array.isArray(v),scalar=v=>typeof v==='string'||typeof v==='boolean'||(typeof v==='number'&&Number.isFinite(v));if(!object(d)||!object(d.groups)||!object(d.values)||!object(d.layout)||!Array.isArray(d.accounts)||!object(d.devotional)||!object(d.board)||!object(d.customSchemas))throw Error('Datos adicionales inválidos');if(!Object.values(d.groups).every(rows=>Array.isArray(rows)&&rows.every(r=>object(r)&&typeof r.id==='string'&&object(r.values)&&Object.values(r.values).every(scalar)&&typeof r.done==='boolean'))||!Object.values(d.values).every(scalar))throw Error('Registros inválidos');for(const rows of Object.values(d.groups))for(const r of rows)if(r.values.image&&!['bahamas.png','graduacion.png'].includes(r.values.image)&&!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(r.values.image))throw Error('Imagen inválida');if(!d.accounts.every(a=>object(a)&&typeof a.id==='string'&&typeof a.name==='string')||!Object.values(d.devotional).every(v=>object(v)&&Object.values(v).every(scalar))||!Object.values(d.board).every(scalar))throw Error('Configuración inválida');for(const l of Object.values(d.layout)){if(!object(l)||!object(l.cards)||!Array.isArray(l.order))throw Error('Diseño inválido');for(const c of Object.values(l.cards))if(!object(c)||!Object.values(c).every(v=>scalar(v)||object(v)&&Object.values(v).every(scalar)))throw Error('Tarjetas inválidas')}for(const sc of Object.values(d.customSchemas))if(!object(sc)||typeof sc.title!=='string'||!Array.isArray(sc.fields)||!sc.fields.every(f=>object(f)&&typeof f.key==='string'&&typeof f.title==='string'&&typeof f.type==='string'))throw Error('Plantilla inválida');if(d.customPalette&&!Object.values(d.customPalette).every(c=>/^#[0-9a-f]{6}$/i.test(c)))throw Error('Color inválido');}
const originalValidateBackup=validateBackup;
validateBackup=function(s){const themeName=s.profile?.theme;const check=themeName==='custom'?{...s,profile:{...s.profile,theme:'lavanda'}}:s;originalValidateBackup(check);validateDetails(s);const safeId=id=>typeof id==='string'&&/^[A-Za-z0-9:_-]{1,200}$/.test(id);for(const key of ['tasks','events','habits','visions','transactions','trips'])if(!s[key].every(r=>safeId(r.id)))throw Error('Identificador inválido');if(s.details){const d=s.details;if(!/^#[0-9a-f]{6}$/i.test(d.board.background)||!['Horizontal','Vertical','Cuadrado'].includes(d.board.layout)||!['Georgia','Arial','cursive'].includes(d.board.font))throw Error('Tablero inválido');for(const [key,v]of Object.entries(d.values))if(/(\.image|\.cover)$/.test(key)&&v&&!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v))throw Error('Portada inválida');for(const sc of Object.values(d.customSchemas))if(!sc.fields.every(f=>/^[A-Za-z0-9_-]+$/.test(f.key)&&!['__proto__','constructor','prototype'].includes(f.key)&&['text','date','time','textarea','number','money','select','image','url'].includes(f.type)))throw Error('Campo inválido');for(const v of s.visions)for(const k of ['x','y','width'])if(v[k]!==undefined&&(!Number.isFinite(v[k])||v[k]<0||v[k]>100))throw Error('Posición inválida')}};
