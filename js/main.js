(function(){
'use strict';
// Photos
var hi=document.getElementById('hero-img'),ai=document.getElementById('about-img');
if(hi)hi.src="assets/photo-hero.jpg";
if(ai)ai.src="assets/photo-about.jpg";

// Cursor glow
var cg=document.getElementById('cg');
if(cg&&window.matchMedia('(pointer:fine)').matches)
  document.addEventListener('mousemove',function(e){cg.style.left=e.clientX+'px';cg.style.top=e.clientY+'px'},{passive:true});

// Scroll utilities
var pb=document.getElementById('pb'),st=document.getElementById('st'),sh=document.getElementById('sh');
var allS=[...document.querySelectorAll('section[id]')];
var dAs=document.querySelectorAll('.dnav a');
function onScr(){
  var h=document.documentElement;
  var p=(window.scrollY/(h.scrollHeight-h.clientHeight))*100;
  if(pb)pb.style.width=p+'%';
  if(st)st.classList.toggle('show',window.scrollY>500);
  sh.classList.toggle('sc',window.scrollY>40);
  var y=window.scrollY+window.innerHeight*.28,c='';
  allS.forEach(function(s){if(y>=s.offsetTop)c=s.id});
  dAs.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+c)});
}
window.addEventListener('scroll',onScr,{passive:true});onScr();
if(st)st.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});

// Mobile nav
var ham=document.getElementById('ham'),mnav=document.getElementById('mnav');
function closeMnav(){mnav.classList.remove('o');ham.classList.remove('o');ham.setAttribute('aria-expanded','false');document.body.classList.remove('locked')}
ham.addEventListener('click',function(){var o=mnav.classList.toggle('o');ham.classList.toggle('o',o);ham.setAttribute('aria-expanded',String(o));document.body.classList.toggle('locked',o)});
mnav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMnav)});

// Reveal
var rvs=document.querySelectorAll('.rv,.rl,.rr');
var ro=new IntersectionObserver(function(es){
  es.forEach(function(e,i){if(!e.isIntersecting)return;setTimeout(function(){e.target.classList.add('in')},i*50);ro.unobserve(e.target)});
},{threshold:.07,rootMargin:'0px 0px -22px 0px'});
rvs.forEach(function(e){ro.observe(e)});

// Counters
function animCnt(el){
  var t=parseInt(el.dataset.count,10),sfx=el.dataset.sfx||'';
  if(t===0){el.textContent='0'+sfx;return}
  var c=0,steps=60,inc=Math.ceil(t/steps);
  var timer=setInterval(function(){c=Math.min(c+inc,t);el.textContent=c+sfx;if(c>=t)clearInterval(timer)},22);
}
var ce=document.querySelectorAll('[data-count]');
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;animCnt(e.target);co.unobserve(e.target)});},{threshold:.6});
ce.forEach(function(el){co.observe(el)});

// Architecture accordion
document.querySelectorAll('.al-btn').forEach(function(btn){
  btn.addEventListener('click',function(){
    var layer=btn.closest('.al'),isOpen=layer.classList.contains('open');
    document.querySelectorAll('.al').forEach(function(l){l.classList.remove('open');l.querySelector('.al-btn').setAttribute('aria-expanded','false')});
    if(!isOpen){layer.classList.add('open');btn.setAttribute('aria-expanded','true')}
  });
});

// Parallax
var hpf=document.getElementById('hpf'),raf=null;
if(hpf&&window.matchMedia('(pointer:fine)').matches){
  document.addEventListener('mousemove',function(e){
    if(raf)cancelAnimationFrame(raf);
    raf=requestAnimationFrame(function(){
      if(window.innerWidth<768)return;
      var cx=window.innerWidth/2,cy=window.innerHeight/2;
      hpf.style.transform='perspective(1200px) rotateY('+((e.clientX-cx)/cx*4.5)+'deg) rotateX('+(-(e.clientY-cy)/cy*4.5)+'deg)';
    });
  },{passive:true});
  document.addEventListener('mouseleave',function(){if(hpf)hpf.style.transform=''});
}

// Notes modal
var notes=[{"cat": "NETWORK", "badge": "chip-b", "time": "7 мин", "year": "2026", "title": "Почему хороший сервер не спасёт плохую сеть", "teaser": "Инфраструктуру строят «снизу вверх» — сначала серверы, сеть «как есть». Система ровно настолько надёжна, насколько надёжно её слабое звено.", "body": "<p>Частая история: покупают мощный сервер, переносят все сервисы — и получают те же симптомы. Причина почти всегда одна: сеть осталась прежней.</p><h3>Почему так происходит</h3><p>Производительность любой системы ограничена её самым слабым звеном. Если сервер обрабатывает запросы за миллисекунды, а данные добираются через перегруженный коммутатор — пользователь ощущает именно коммутатор. Сеть — это не провода, это логика. Если она не продумана, никакое железо её не компенсирует.</p><h3>Что важно проверить прежде</h3><p>Прежде чем менять серверы — нужно понять топологию. Есть ли перегруженные сегменты? Сколько устройств в одном broadcast-домене? Как маршрутизируется трафик между сервисами? Ответы на эти вопросы часто полностью меняют план действий.</p>"}, {"cat": "INFRASTRUCTURE", "badge": "chip-c", "time": "5 мин", "year": "2026", "title": "Когда VLAN действительно нужен", "teaser": "Многие применяют VLAN потому что «так принято». Разбираю — когда это реально меняет ситуацию, а когда только усложняет обслуживание.", "body": "<p>VLAN — инструмент логической сегментации. Позволяет разделить физическую сеть на изолированные зоны. Но это не значит, что он нужен везде.</p><h3>Когда VLAN реально помогает</h3><p>Нужно изолировать трафик разных групп: гостевой Wi-Fi от корпоративной сети, камеры от рабочих станций, серверный сегмент от пользователей. Или реализовать контроль доступа: устройства из разных зон не должны видеть друг друга без явного разрешения.</p><h3>Когда VLAN только усложняет</h3><p>15 однородных устройств без требований к изоляции — VLAN добавит конфигурации без реальной пользы. Инструмент должен решать задачу. Если задачи нет — инструмент не нужен.</p>"}, {"cat": "OBSERVABILITY", "badge": "chip-b", "time": "6 мин", "year": "2026", "title": "Резервное копирование — это не наличие копии", "teaser": "Большинство проблем с backup обнаруживаются в тот момент, когда копия уже нужна. Об иллюзии защиты.", "body": "<p>Backup часто воспринимается как процесс: «раз в ночь копируется — и ладно». Это только половина картины.</p><h3>Главный вопрос — не «есть ли копия»</h3><p>А «можно ли восстановиться». Копия без проверки восстановления — это архив с неизвестным содержимым. Реальная проверка — тестовое восстановление на изолированной среде с контролем работоспособности данных.</p><h3>Что ещё критично</h3><p>Хранение копий на том же сервере — распространённая ошибка. Правило 3-2-1: три копии, два разных носителя, одна вне основного местоположения. RTO и RPO должны быть определены заранее, не в момент инцидента.</p>"}];
var nmod=document.getElementById('nmod'),nc=document.getElementById('nmod-c'),nb=document.getElementById('nmod-back'),lf=null;
function openNote(i){
  var n=notes[i];if(!n)return;lf=document.activeElement;
  nc.style.cssText='opacity:0;transform:translateY(16px)';
  nc.innerHTML='<div style="display:flex;align-items:center;gap:10px;margin-bottom:14px"><span class="chip '+n.badge+'">'+n.cat+'</span><span style="font-size:.72rem;color:var(--dim)">'+n.year+' · '+n.time+'</span></div><h1>'+n.title+'</h1><span class="ld">'+n.teaser+'</span><div class="art-body">'+n.body+'</div>';
  nmod.classList.add('o');document.body.classList.add('locked');nb.focus();
  setTimeout(function(){nc.style.cssText='transition:opacity .38s ease,transform .38s ease;opacity:1;transform:translateY(0)'},20);
}
function closeNote(){nmod.classList.remove('o');document.body.classList.remove('locked');if(lf)lf.focus()}
document.querySelectorAll('.nc').forEach(function(c){
  c.addEventListener('click',function(){openNote(parseInt(c.dataset.n,10))});
  c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openNote(parseInt(c.dataset.n,10))}});
});
nb.addEventListener('click',closeNote);
nmod.addEventListener('keydown',function(e){
  if(e.key==='Escape'){closeNote();return}
  if(e.key!=='Tab')return;
  var fs=nmod.querySelectorAll('button,a,input,[tabindex]:not([tabindex="-1"])');
  var f=fs[0],l=fs[fs.length-1];
  if(e.shiftKey&&document.activeElement===f){e.preventDefault();l.focus()}
  else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f.focus()}
});


// Stats band counters (data-target)
var statEls = document.querySelectorAll('.stat-n[data-target]');
var statObs = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (!e.isIntersecting) return;
    var el = e.target;
    var target = parseInt(el.dataset.target, 10);
    var suffix = el.dataset.suffix || '';
    var cur = 0, steps = 55, inc = Math.ceil(target / steps);
    var timer = setInterval(function() {
      cur = Math.min(cur + inc, target);
      el.textContent = cur + suffix;
      if (cur >= target) clearInterval(timer);
    }, 22);
    statObs.unobserve(el);
  });
}, { threshold: 0.6 });
statEls.forEach(function(el) { statObs.observe(el); });

// Contact form
var cf=document.getElementById('cf'),fn=document.getElementById('fnote');
if(cf&&fn){
  var formBtn=cf.querySelector('button[type=submit]'),formFields=[].slice.call(cf.querySelectorAll('input,textarea')),
      isSubmitting=false;

  function fieldMessage(field){
    if(field.validity.valueMissing)return field.name==='message'?'Опишите задачу.':'Заполните это поле.';
    if(field.validity.typeMismatch)return 'Укажите корректный email.';
    return 'Проверьте это поле.';
  }
  function setFieldError(field,message){
    var error=document.getElementById(field.id+'-error');
    field.setAttribute('aria-invalid',message?'true':'false');
    if(error)error.textContent=message||'';
  }
  function validateField(field){
    var message=field.validity.valid?'':fieldMessage(field);
    setFieldError(field,message);
    return !message;
  }
  function clearFormErrors(){
    formFields.forEach(function(field){setFieldError(field,'')});
    fn.textContent='';fn.className='fnote';
  }
  function validateForm(){
    var isFormValid=cf.checkValidity(),firstInvalid=null;
    formFields.forEach(function(field){if(!validateField(field)&&!firstInvalid)firstInvalid=field});
    if(isFormValid&&!firstInvalid)return true;
    fn.textContent='Проверьте отмеченные поля.';fn.className='fnote err';
    firstInvalid.focus();
    return false;
  }
  formFields.forEach(function(field){
    field.addEventListener('input',function(){if(field.getAttribute('aria-invalid')==='true')validateField(field)});
    field.addEventListener('blur',function(){if(field.value||field.getAttribute('aria-invalid')==='true')validateField(field)});
  });
  cf.addEventListener('submit',async function(e){
    e.preventDefault();
    if(isSubmitting||!validateForm())return;
    isSubmitting=true;formBtn.disabled=true;formBtn.setAttribute('aria-busy','true');formBtn.textContent='Отправка…';
    fn.textContent='Отправляем сообщение…';fn.className='fnote';
    try{
      var r=await fetch(cf.action,{method:'POST',body:new FormData(cf),headers:{Accept:'application/json'}});
      if(!r.ok)throw new Error('Form submission failed');
      fn.textContent='✓ Отправлено. Отвечу в течение дня.';fn.className='fnote ok';cf.reset();clearFormErrors();
    }catch(_){
      fn.textContent='✕ Не удалось отправить сообщение. Напишите напрямую на email.';fn.className='fnote err';
    }finally{
      isSubmitting=false;formBtn.disabled=false;formBtn.removeAttribute('aria-busy');formBtn.textContent='Отправить сообщение';
    }
  });
}
})();
