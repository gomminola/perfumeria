(()=>{'use strict';
const WHATSAPP='573127894040';
const businesses=[
{id:'sazon',name:'Sazón del Valle',category:'comida',type:'Restaurante · comida típica',zone:'Centro',icon:'♨',offer:'Sugerencia del día',description:'Una idea de almuerzo casero con sabores del Cesar. Ficha de ejemplo para el directorio.',keywords:'almuerzo comida típica restaurante comida'},
{id:'parrilla',name:'La Esquina Parrillera',category:'comida',type:'Comidas rápidas · parrilla',zone:'Los Cortijos',icon:'♨',offer:'Plan para compartir',description:'Ejemplo de un lugar para buscar hamburguesas, parrilla y comidas para compartir.',keywords:'hamburguesa parrilla comida noche'},
{id:'cafecito',name:'Café al Paso',category:'comida',type:'Café · panadería',zone:'Novalito',icon:'☕',offer:'Pausa de la tarde',description:'Un perfil de muestra para descubrir café, pan fresco y algo rico para acompañar.',keywords:'café panadería desayuno postre'},
{id:'brilla',name:'Brilla Estudio',category:'belleza',type:'Uñas · belleza',zone:'Centro',icon:'✿',offer:'Agenda por confirmar',description:'Ejemplo de servicio de manicura y cuidado personal. Contactos y agenda pendientes de verificación.',keywords:'uñas manicure belleza spa'},
{id:'barber',name:'Distrito Barber',category:'belleza',type:'Barbería · cuidado',zone:'Valle Meza',icon:'✂',offer:'Corte y estilo',description:'Ficha demostrativa de una barbería local con servicios para consultar.',keywords:'barbería corte cabello barba belleza'},
{id:'botanica',name:'Botánica Serena',category:'belleza',type:'Bienestar · cuidado',zone:'Los Cortijos',icon:'✧',offer:'Rituales de bienestar',description:'Ejemplo de emprendimiento de cuidado, bienestar y productos botánicos.',keywords:'spa bienestar masajes cuidado belleza'},
{id:'gomminola',name:'Gomminola',category:'moda',type:'Perfumería · relojes · accesorios',zone:'Tienda digital',icon:'◇',offer:'20% OFF en carteras y morrales',description:'Emprendimiento destacado de la semana. Explora perfumes, relojes y accesorios en su tienda.',keywords:'perfumes perfume cartera morral relojes regalo accesorios',href:'gomminola.html'},
{id:'nativa',name:'Nativa Urbana',category:'moda',type:'Moda · accesorios',zone:'Centro',icon:'◈',offer:'Nuevas ideas para regalar',description:'Ficha de muestra para un emprendimiento de moda y accesorios.',keywords:'ropa zapatos moda bolso regalo'},
{id:'casa',name:'Casa Lista',category:'hogar',type:'Ferretería · hogar',zone:'La Nevada',icon:'⌂',offer:'Soluciones para tu casa',description:'Ejemplo de negocio de productos para hogar, herramientas y mantenimiento.',keywords:'ferretería construcción hogar materiales plomería'},
{id:'huellas',name:'Huellas Vet',category:'mascotas',type:'Veterinaria · mascotas',zone:'Los Cortijos',icon:'♡',offer:'Bienestar para tus mascotas',description:'Perfil demostrativo de atención veterinaria y productos para mascotas.',keywords:'veterinaria perro gato mascotas pet shop'},
{id:'tecno',name:'Tecno Cerca',category:'servicios',type:'Servicio técnico · tecnología',zone:'Centro',icon:'⚙',offer:'Ayuda con tus dispositivos',description:'Ficha de ejemplo para servicios técnicos y soporte de tecnología.',keywords:'celular computador servicio técnico tecnología'}
];
const jobs=[['Asesor/a de ventas','Comercio local · Zona Centro','Tiempo completo','▤'],['Auxiliar de cocina','Restaurante · Valledupar','Turnos','♨'],['Manicurista','Estudio de belleza · Valledupar','Por servicios','✿'],['Mensajero/a','Servicio local · Valledupar','Medio tiempo','↗'],['Auxiliar administrativo/a','Empresa local · Valledupar','Tiempo completo','▣']];
const zones=[{name:'Centro',coords:[10.4765,-73.2436]},{name:'Novalito',coords:[10.4938,-73.2633]},{name:'Los Cortijos',coords:[10.4888,-73.2754]},{name:'Valle Meza',coords:[10.4662,-73.2581]},{name:'La Nevada',coords:[10.4892,-73.2305]},{name:'Mayales',coords:[10.4497,-73.2395]}];
const state={filter:'todos',query:'',stars:0,map:null,markers:new Map()};
const byId=id=>businesses.find(b=>b.id===id);const grid=document.querySelector('#businessGrid');const filters=document.querySelector('#directoryFilters');
function renderBusinesses(){
  const list=businesses.filter(b=>(state.filter==='todos'||b.category===state.filter)&&`${b.name} ${b.type} ${b.zone} ${b.offer} ${b.keywords}`.toLocaleLowerCase('es').includes(state.query.toLocaleLowerCase('es')));
  grid.innerHTML=list.map(b=>`<article class="business-card"><div class="business-art art-${b.category}"><span>${b.icon}</span><em>${b.id==='gomminola'?'EMPRENDIMIENTO DESTACADO':'PERFIL DEMO'}</em></div><div class="business-body"><div class="business-type">${b.type}</div><h4>${b.name}</h4><p>${b.offer}</p><div class="business-meta"><span>⌖ ${b.zone}</span><span>${b.id==='gomminola'?'Promoción vigente':'Ficha de ejemplo'}</span></div><button class="business-open" type="button" data-business="${b.id}">Conocer ficha <span>↗</span></button></div></article>`).join('');
  document.querySelector('#emptyBusinesses').hidden=!!list.length;grid.hidden=!list.length;
  document.querySelectorAll('[data-business]').forEach(button=>button.addEventListener('click',()=>openBusiness(button.dataset.business)));
}
function openBusiness(id){
  const b=byId(id);if(!b)return;const content=document.querySelector('#dialogContent');content.replaceChildren();
  const icon=document.createElement('div');icon.className='dialog-icon';icon.textContent=b.icon;
  const h=document.createElement('h3');h.textContent=b.name;
  const kind=document.createElement('div');kind.className='business-type';kind.textContent=b.type.toUpperCase();
  const p=document.createElement('p');p.textContent=b.description;
  const info=document.createElement('div');info.className='dialog-info';
  info.textContent=b.id==='gomminola'?'Tienda digital · Perfumería, relojes y accesorios. Consulta referencias, disponibilidad y compra directamente en la tienda.':`Ficha de demostración · Zona de referencia: ${b.zone}. Dirección, horario y datos de contacto aún sin confirmar.`;
  const actions=document.createElement('div');actions.className='dialog-actions';
  if(b.href){const visit=document.createElement('a');visit.className='button button-dark';visit.href=b.href;visit.textContent='Visitar Gomminola ↗';actions.append(visit)}
  else{const advertise=document.createElement('a');advertise.className='button button-dark';advertise.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola, quiero publicar o actualizar el perfil de ${b.name} en Promos Valledupar.`)}`;advertise.target='_blank';advertise.rel='noopener';advertise.textContent='Publicar una ficha real ↗';actions.append(advertise)}
  content.append(icon,kind,h,p,info,actions);document.querySelector('#businessDialog').showModal();
}function renderJobs(){const target=document.querySelector('#jobsList');jobs.forEach(([title,place,kind,icon])=>{const row=document.createElement('article');row.className='job-item';const badge=document.createElement('span');badge.className='job-icon';badge.textContent=icon;const info=document.createElement('div');const h=document.createElement('h4');h.textContent=title;const p=document.createElement('p');p.textContent=place;info.append(h,p);const meta=document.createElement('span');meta.className='job-kind';meta.textContent=`${kind} · ejemplo`;row.append(badge,info,meta);target.append(row)});}
function renderZones(){const target=document.querySelector('#zoneList');target.innerHTML=zones.map((z,i)=>`<button class="zone-button" data-zone="${i}">${z.name}<span>↗</span></button>`).join('');target.querySelectorAll('[data-zone]').forEach(btn=>btn.addEventListener('click',()=>{const z=zones[Number(btn.dataset.zone)];if(state.map)state.map.setView(z.coords,15,{animate:true});state.markers.get(z.name)?.openPopup()}));}
function initMap(){const target=document.querySelector('#map');if(!window.L){target.innerHTML='<div style="height:100%;display:grid;place-items:center;color:#667067;background:linear-gradient(135deg,#f4f5f2,#e4e8e1);font:12px DM Sans,Arial">Mapa ilustrativo · Valledupar, Cesar</div>';return}state.map=L.map(target,{scrollWheelZoom:false}).setView([10.476,-73.246],13);L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',{attribution:'© OpenStreetMap · © CARTO',subdomains:'abcd',maxZoom:19}).addTo(state.map);zones.forEach(z=>{const marker=L.circleMarker(z.coords,{radius:7,weight:2,color:'#fff',fillColor:'#d92334',fillOpacity:.95}).addTo(state.map);marker.bindPopup(`<strong>${z.name}</strong><br>Zona de referencia · ficha demo`);state.markers.set(z.name,marker)});setTimeout(()=>state.map.invalidateSize(),150);}
function readReviews(){try{const rows=JSON.parse(localStorage.getItem('promosValleduparReviews')||'[]');return Array.isArray(rows)?rows.slice(0,20):[]}catch{return[]}}
function renderReviews(){const rows=readReviews();document.querySelector('#reviewCount').textContent=`${rows.length} ${rows.length===1?'reseña':'reseñas'}`;const list=document.querySelector('#reviewList');list.replaceChildren();rows.slice().reverse().slice(0,4).forEach(item=>{const row=document.createElement('article');row.className='review-entry';const name=document.createElement('strong');name.textContent=item.name;const stars=document.createElement('span');stars.className='stars';stars.textContent=' '+('★'.repeat(item.stars))+'☆'.repeat(5-item.stars);const p=document.createElement('p');p.textContent=item.review;const time=document.createElement('time');time.textContent=item.date;row.append(name,stars,p,time);list.append(row)});}
function setupSearch(){const form=document.querySelector('#globalSearch'),input=document.querySelector('#searchInput');const apply=q=>{const normalized=q.toLocaleLowerCase('es');if(/empleo|trabajo|vacante/.test(normalized)){state.query='';state.filter='todos';filters.querySelectorAll('.pill').forEach(b=>b.classList.toggle('active',b.dataset.filter==='todos'));renderBusinesses();document.querySelector('#empleos').scrollIntoView({behavior:'smooth'});return;}state.query=q;state.filter='todos';filters.querySelectorAll('.pill').forEach(b=>b.classList.toggle('active',b.dataset.filter==='todos'));renderBusinesses();document.querySelector('#directorio').scrollIntoView({behavior:'smooth'});};form.addEventListener('submit',e=>{e.preventDefault();apply(input.value.trim())});document.querySelectorAll('[data-query]').forEach(btn=>btn.addEventListener('click',()=>{input.value=btn.dataset.query;apply(btn.dataset.query)}));document.querySelectorAll('[data-category]').forEach(btn=>btn.addEventListener('click',()=>{input.value='';filterTo(btn.dataset.category)}));filters.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('#searchInput').value='';state.query='';filterTo(btn.dataset.filter)}));}
function setupStars(){
  document.querySelectorAll('[data-stars]').forEach(button=>{
    button.addEventListener('click',()=>{
      state.stars=Number(button.dataset.stars);
      document.querySelectorAll('[data-stars]').forEach(star=>{
        const selected=Number(star.dataset.stars)<=state.stars;
        star.classList.toggle('selected',selected);
        star.textContent=selected?'★':'☆';
        star.setAttribute('aria-checked',Number(star.dataset.stars)===state.stars?'true':'false');
      });
    });
  });
  document.querySelector('#reviewForm').addEventListener('submit',event=>{
    event.preventDefault();
    if(!state.stars){document.querySelector('[data-stars="1"]').focus();return;}
    const rows=readReviews();
    rows.push({name:document.querySelector('#reviewName').value.trim(),review:document.querySelector('#reviewText').value.trim(),stars:state.stars,date:new Intl.DateTimeFormat('es-CO',{dateStyle:'medium'}).format(new Date())});
    try{
      localStorage.setItem('promosValleduparReviews',JSON.stringify(rows.slice(-20)));
      event.currentTarget.reset();state.stars=0;
      document.querySelectorAll('[data-stars]').forEach(star=>{star.classList.remove('selected');star.textContent='☆';star.setAttribute('aria-checked','false');});
      renderReviews();
    }catch{alert('No pudimos guardar la reseña en este dispositivo. Intenta de nuevo.');}
  });
}function setupNav(){const menu=document.querySelector('.menu-toggle');menu.addEventListener('click',()=>{const open=document.body.classList.toggle('nav-open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{document.body.classList.remove('nav-open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));document.querySelector('.dialog-close').addEventListener('click',()=>document.querySelector('#businessDialog').close());document.querySelector('#businessDialog').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});document.querySelectorAll('.plan-cta').forEach(a=>{a.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola, quiero información para contratar el ${a.dataset.plan} de Promos Valledupar. También quisiera conocer precios y disponibilidad.`)}`;a.target='_blank';a.rel='noopener'});}
renderBusinesses();renderJobs();renderZones();setupSearch();setupStars();setupNav();renderReviews();initMap();
})();



