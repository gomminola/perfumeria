(()=>{'use strict';
const WHATSAPP='573127894040';
const businesses=[
{id:'gomminola',name:'Gomminola',category:'moda',type:'Perfumería · relojes · accesorios',zone:'Tienda digital',icon:'◇',offer:'20% OFF en carteras y morrales',description:'Emprendimiento destacado de la semana. Explora su catálogo de perfumes, relojes, carteras y accesorios.',keywords:'perfumes perfume cartera morral relojes regalo accesorios',href:'gomminola.html'}
];
const jobs=[];
const zones=[{name:'Centro',coords:[10.4765,-73.2436]},{name:'Novalito',coords:[10.4938,-73.2633]},{name:'Los Cortijos',coords:[10.4888,-73.2754]},{name:'Valle Meza',coords:[10.4662,-73.2581]},{name:'La Nevada',coords:[10.4892,-73.2305]},{name:'Mayales',coords:[10.4497,-73.2395]}];
const state={filter:'todos',query:'',stars:0,map:null,markers:new Map()};
const byId=id=>businesses.find(b=>b.id===id);const grid=document.querySelector('#businessGrid');const filters=document.querySelector('#directoryFilters');
function renderBusinesses(){
  const list=businesses.filter(b=>(state.filter==='todos'||b.category===state.filter)&&`${b.name} ${b.type} ${b.zone} ${b.offer} ${b.keywords}`.toLocaleLowerCase('es').includes(state.query.toLocaleLowerCase('es')));
  grid.innerHTML=list.map(b=>`<article class="business-card"><div class="business-art art-${b.category} ${b.id==='gomminola'?'has-business-photo':''}">${b.id==='gomminola'?'<img class="business-photo" src="assets/gomminola/00_Banner_Publicidad_Hero_16x9.webp" alt="Productos y fragancias Gomminola" loading="lazy"><span class="business-logo-wrap"><img src="logo_gomminola.svg" alt="Gomminola"></span>':'<span>'+b.icon+'</span>'}<em>EMPRENDIMIENTO DESTACADO</em></div><div class="business-body"><div class="business-type">${b.type}</div><h4>${b.name}</h4><p>${b.offer}</p><div class="business-meta"><span>⌖ ${b.zone}</span><span>Catálogo disponible</span></div><button class="business-open" type="button" data-business="${b.id}">Conocer ficha <span>↗</span></button></div></article>`).join('');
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
  info.textContent='Tienda digital · Explora catálogo, disponibilidad y compra directamente en la tienda.';
  const actions=document.createElement('div');actions.className='dialog-actions';
  if(b.href){const visit=document.createElement('a');visit.className='button button-dark';visit.href=b.href;visit.textContent='Visitar Gomminola ↗';actions.append(visit)}
  else{const advertise=document.createElement('a');advertise.className='button button-dark';advertise.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola, quiero publicar o actualizar el perfil de ${b.name} en Promos Valledupar.`)}`;advertise.target='_blank';advertise.rel='noopener';advertise.textContent='Publicar una ficha real ↗';actions.append(advertise)}
  content.append(icon,kind,h,p,info,actions);document.querySelector('#businessDialog').showModal();
}function renderJobs(){
  const target=document.querySelector('#jobsList');
  if(jobs.length){target.innerHTML=jobs.map(job=>'<article class="job-item"><span class="job-icon">↗</span><div><h4>'+job.title+'</h4><p>'+job.company+' · '+job.zone+'</p></div><span class="job-kind">'+job.kind+'</span></article>').join('');return;}
  target.innerHTML='<div class="jobs-empty"><span>↗</span><h4>Aún no hay vacantes confirmadas</h4><p>Las empresas pueden enviar una oferta para revisión y las personas pueden compartir qué trabajo están buscando.</p><a href="#jobVacancyForm">Publicar una vacante ↓</a></div>';
}
function setupJobForms(){
  const send=(form,subject,fields)=>form.addEventListener('submit',event=>{
    event.preventDefault();if(!form.reportValidity())return;
    const values=new FormData(form);
    const detail=fields.map(([label,key])=>label+': '+String(values.get(key)||'').trim()).join(String.fromCharCode(10));
    const nl=String.fromCharCode(10);const url='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent('Hola, Promos Valledupar.'+nl+nl+subject+nl+nl+detail);
    const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.click();
  });
  send(document.querySelector('#jobVacancyForm'),'Quiero publicar o actualizar esta vacante:',[['Empresa','company'],['Cargo','title'],['Zona','zone'],['Tipo','kind'],['Detalles','details'],['Contacto','contact'],['WhatsApp de contacto','phone']]);
  send(document.querySelector('#jobSeekerForm'),'Estoy buscando empleo y quiero compartir mi perfil:',[['Nombre','name'],['Área o cargo','role'],['Zona','zone'],['WhatsApp','phone'],['Experiencia','details']]);
}
function initHeroMap(){
  const map=document.querySelector('#googleMapHero');
  const open=document.querySelector('#openHeroGoogleMap');
  const showQuery=(value)=>{const query=value+' Valledupar Cesar';map.src='https://maps.google.com/maps?q='+encodeURIComponent(query)+'&t=k&z=14&ie=UTF8&iwloc=&output=embed';open.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query);map.title='Google Maps: '+query;};
  document.querySelectorAll('[data-hero-map-query]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-hero-map-query]').forEach(item=>item.classList.toggle('active',item===button));showQuery(button.dataset.heroMapQuery);}));
}
function initMap(){
  const map=document.querySelector('#googleMap');
  const open=document.querySelector('#openGoogleMaps');
  const showPlace=(name,zoom=14)=>{
    const query=`${name}, Valledupar, Cesar, Colombia`;
    map.src=`https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`;
    open.href=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    map.title=`Mapa interactivo de Google Maps: ${query}`;
  };
  const target=document.querySelector('#zoneList');
  target.innerHTML=zones.map((zone,index)=>`<button class="zone-button" type="button" data-zone="${index}"><span class="zone-index">${String(index+1).padStart(2,'0')}</span>${zone.name}<b>↗</b></button>`).join('');
  target.querySelectorAll('[data-zone]').forEach(button=>button.addEventListener('click',()=>{
    target.querySelectorAll('[data-zone]').forEach(item=>item.classList.toggle('selected',item===button));
    showPlace(button.childNodes[1].textContent.trim());
  }));
}
function readReviews(){try{const rows=JSON.parse(localStorage.getItem('promosValleduparReviews')||'[]');return Array.isArray(rows)?rows.slice(0,20):[]}catch{return[]}}
function renderReviews(){
  const rows=readReviews();const count=document.querySelector('#reviewCount');count.textContent=String(rows.length);
  const summary=document.querySelector('#reviewSummary');
  if(rows.length){const average=rows.reduce((sum,item)=>sum+item.stars,0)/rows.length;summary.textContent=`${average.toFixed(1)} · ${rows.length} ${rows.length===1?'opinión':'opiniones'}`}else summary.textContent='TU OPINIÓN PUEDE SER LA PRIMERA';
  const list=document.querySelector('#reviewList');list.replaceChildren();
  if(!rows.length){const empty=document.createElement('article');empty.className='review-empty';const icon=document.createElement('span');icon.textContent='✦';const title=document.createElement('h4');title.textContent='La primera recomendación puede ser tuya.';const copy=document.createElement('p');copy.textContent='Aún no hay opiniones guardadas en este navegador. Cuéntanos dónde comiste rico o qué emprendimiento recomiendas.';empty.append(icon,title,copy);list.append(empty);return;}
  rows.slice().reverse().slice(0,4).forEach(item=>{const card=document.createElement('article');card.className='review-entry';const top=document.createElement('div');top.className='review-entry-top';const name=document.createElement('strong');name.textContent=item.name;const stars=document.createElement('span');stars.className='stars';stars.setAttribute('aria-label',`${item.stars} de 5 estrellas`);stars.textContent='★'.repeat(item.stars)+'☆'.repeat(5-item.stars);top.append(name,stars);const p=document.createElement('p');p.textContent=`“${item.review}”`;const time=document.createElement('time');time.textContent=[item.business,item.date].filter(Boolean).join(' · ');card.append(top,p,time);list.append(card);});
}function setupSearch(){const form=document.querySelector('#globalSearch'),input=document.querySelector('#searchInput');const apply=q=>{const normalized=q.toLocaleLowerCase('es');if(/empleo|trabajo|vacante/.test(normalized)){state.query='';state.filter='todos';filters.querySelectorAll('.pill').forEach(b=>b.classList.toggle('active',b.dataset.filter==='todos'));renderBusinesses();document.querySelector('#empleos').scrollIntoView({behavior:'smooth'});return;}state.query=q;state.filter='todos';filters.querySelectorAll('.pill').forEach(b=>b.classList.toggle('active',b.dataset.filter==='todos'));renderBusinesses();document.querySelector('#directorio').scrollIntoView({behavior:'smooth'});};form.addEventListener('submit',e=>{e.preventDefault();apply(input.value.trim())});document.querySelectorAll('[data-query]').forEach(btn=>btn.addEventListener('click',()=>{input.value=btn.dataset.query;apply(btn.dataset.query)}));document.querySelectorAll('[data-category]').forEach(btn=>btn.addEventListener('click',()=>{input.value='';filterTo(btn.dataset.category)}));filters.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('#searchInput').value='';state.query='';filterTo(btn.dataset.filter)}));}
function setupStars(){
  const businessField=document.querySelector('#reviewBusiness');
  const picks=[...document.querySelectorAll('[data-review-choice]')];
  picks.forEach(button=>button.addEventListener('click',()=>{
    picks.forEach(pick=>{const selected=pick===button;pick.classList.toggle('is-selected',selected);pick.setAttribute('aria-pressed',String(selected));});
    businessField.value=button.dataset.reviewChoice;
    document.querySelector('#reviewForm').scrollIntoView({behavior:'smooth',block:'center'});
    window.setTimeout(()=>document.querySelector('#reviewText')?.focus({preventScroll:true}),350);
  }));
  businessField?.addEventListener('input',()=>{
    picks.forEach(pick=>{const selected=pick.dataset.reviewChoice===businessField.value;pick.classList.toggle('is-selected',selected);pick.setAttribute('aria-pressed',String(selected));});
  });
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
    rows.push({name:document.querySelector('#reviewName').value.trim(),business:document.querySelector('#reviewBusiness')?.value||'',review:document.querySelector('#reviewText').value.trim(),stars:state.stars,date:new Intl.DateTimeFormat('es-CO',{dateStyle:'medium'}).format(new Date())});
    try{
      localStorage.setItem('promosValleduparReviews',JSON.stringify(rows.slice(-20)));
      event.currentTarget.reset();state.stars=0;
      document.querySelectorAll('[data-stars]').forEach(star=>{star.classList.remove('selected');star.textContent='☆';star.setAttribute('aria-checked','false');});
      renderReviews();
    }catch{alert('No pudimos guardar la reseña en este dispositivo. Intenta de nuevo.');}
  });
}function setupBusinessIntake(){
  const dialog=document.querySelector('#businessIntakeDialog');
  const form=document.querySelector('#businessIntakeForm');
  document.querySelectorAll('[data-open-business-form]').forEach(button=>button.addEventListener('click',event=>{event.preventDefault();dialog.showModal();}));
  dialog.querySelector('.intake-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  form.addEventListener('submit',event=>{
    event.preventDefault();if(!form.reportValidity())return;
    const data=new FormData(form);const value=name=>String(data.get(name)||'').trim();
    const rows=[
      'Hola, Promos Valledupar. Quiero postular mi negocio para crear o actualizar su ficha.',
      '',
      'TIPO DE NEGOCIO: '+value('type'),
      'NOMBRE: '+value('business'),
      'QUÉ OFRECE: '+value('description'),
      'SECTOR / BARRIO: '+value('zone'),
      'PERSONA DE CONTACTO: '+value('contact'),
      'WHATSAPP DEL NEGOCIO: '+value('phone'),
      'INSTAGRAM: '+(value('instagram')||'No compartido'),
      'TIKTOK: '+(value('tiktok')||'No compartido'),
      'FACEBOOK: '+(value('facebook')||'No compartido'),
      'CATÁLOGO / MENÚ / WEB: '+(value('catalog')||'Lo compartiré por WhatsApp'),
      '',
      'RESUMEN PARA EL EQUIPO: revisar datos y enlaces, validar el catálogo o menú, definir la categoría, preparar una descripción breve y crear o actualizar el perfil del negocio en el directorio. Confirmar la información antes de publicarla.',
      'Compartiré las fotos y archivos en esta conversación.'
    ];
    const message=rows.join('\n');
    const link=document.createElement('a');link.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(message);link.target='_blank';link.rel='noopener noreferrer';link.click();
  });
}
function setupNav(){document.querySelector('#searchShortcut')?.addEventListener('click',()=>setTimeout(()=>document.querySelector('#searchInput')?.focus(),250));const menu=document.querySelector('.menu-toggle');menu.addEventListener('click',()=>{const open=document.body.classList.toggle('nav-open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{document.body.classList.remove('nav-open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));document.querySelector('.dialog-close').addEventListener('click',()=>document.querySelector('#businessDialog').close());document.querySelector('#businessDialog').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});document.querySelectorAll('.plan-cta').forEach(a=>{a.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola, quiero información para contratar el ${a.dataset.plan} de Promos Valledupar. También quisiera conocer precios y disponibilidad.`)}`;a.target='_blank';a.rel='noopener'});}
function initNewYearCountdown(){
  const root=document.querySelector('#newyearCountdown');if(!root)return;
  const target=new Date('2027-01-01T00:00:00-05:00').getTime();
  const slots={days:root.querySelector('[data-count-days]'),hours:root.querySelector('[data-count-hours]'),minutes:root.querySelector('[data-count-minutes]'),seconds:root.querySelector('[data-count-seconds]')};
  const pad=value=>String(value).padStart(2,'0');
  function update(){
    const remaining=Math.max(0,target-Date.now());
    const totalSeconds=Math.floor(remaining/1000);
    slots.days.textContent=pad(Math.floor(totalSeconds/86400));
    slots.hours.textContent=pad(Math.floor(totalSeconds%86400/3600));
    slots.minutes.textContent=pad(Math.floor(totalSeconds%3600/60));
    slots.seconds.textContent=pad(totalSeconds%60);
    if(remaining===0){root.setAttribute('aria-label','¡Feliz año nuevo 2027!');document.querySelector('.newyear-copy>strong').textContent='¡Feliz año nuevo, Valledupar!';document.querySelector('.newyear-subtitle').textContent='Que el 2027 nos encuentre creciendo juntos';}
  }
  update();window.setInterval(update,1000);
}
initNewYearCountdown();renderBusinesses();renderJobs();setupJobForms();setupBusinessIntake();setupSearch();setupStars();setupNav();renderReviews();initHeroMap();initMap();
})();



