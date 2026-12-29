(() => {
 const stages=[
  {date:'2021–2023',title:'Freelancing & Learning',tags:'Packaging · Amazon listings · Gaming thumbnails',photos:[['/work/natural-purely/01.webp','Natural Purely packaging design'],['/work/natural-purely/02.webp','Natural Purely packaging design']]},
  {date:'2023–2024',title:'Nexolt Visuals',tags:'Social campaigns · Branding · Part-time / remote',photos:[['/journey/nexolt.webp','Nexolt career milestone illustration']]},
  {date:'JAN–DEC 2025',title:'Mediagarh',tags:'Print · Ads · Brand manuals · Malaysia recognition',photos:[['/work/izee-print/02.webp','IZee print campaign'],['/work/brand-manuals/01.webp','Brand manual portfolio artwork']]},
  {date:'DEC 2025–PRESENT',title:'Capsitech / GameWise',tags:'Play Store creatives · Game icons · UI visuals',photos:[['/work/game-banners/01.webp','Arctic Waddle store artwork'],['/work/app-icons/05.webp','GameWise mobile game icon']]}
 ];
 const comparison=document.querySelector('.comparison'),opts={};
 function createEl(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
 for(const id of ['b','c']){
  const container=document.querySelector('[data-option="'+id+'"] .stages'),runner=container.querySelector('.runner'),isLevel=id==='c';
  const state={container,runner,active:0,points:[],timer:null};opts[id]=state;
  const order=isLevel?[3,2,1,0]:[0,1,2,3];
  order.forEach(i=>{
   const s=stages[i],row=createEl('article','milestone');row.dataset.index=i;
   if(isLevel)row.style.setProperty('--indent',(i*6)+'%');
   const point=createEl('button','checkpoint');point.type='button';point.setAttribute('aria-label','Go to '+s.title);point.setAttribute('aria-pressed','false');point.addEventListener('click',()=>{stop(id);move(id,i)});state.points[i]=point;
   const desc=createEl('div','details'),date=createEl(isLevel?'span':'div',isLevel?'level-date':'stamp',s.date),title=createEl('h4','',s.title),tags=createEl('p','',s.tags),art=createEl('div','artwork');
   s.photos.forEach(([src,alt])=>{let img=createEl('img');img.src=src;img.alt=alt;img.loading='lazy';if(isLevel){const f=createEl('figure');f.append(img);art.append(f)}else art.append(img)});
   if(isLevel){desc.append(date,title,tags);row.append(point,desc,art)}else{desc.append(title,art,tags);row.append(point,date,desc)}
   container.append(row);
  });
 }
 function position(id,animate=true){const s=opts[id],p=s.points[s.active],rect=s.container.getBoundingClientRect(),r=p.getBoundingClientRect();if(!rect.width)return;s.runner.style.left=(r.left+r.width/2-rect.left)+'px';s.runner.style.top=(r.top+r.height/2-rect.top)+'px';if(!animate){s.runner.style.transition='none';requestAnimationFrame(()=>requestAnimationFrame(()=>s.runner.style.removeProperty('transition')))}}
 function move(id,i,animate=true){const s=opts[id];s.active=i;s.points.forEach((p,j)=>p.setAttribute('aria-pressed',String(j===i)));position(id,animate);if(animate){s.runner.classList.remove('hop');void s.runner.offsetWidth;s.runner.classList.add('hop')}}
 function stop(id){const s=opts[id];clearInterval(s.timer);s.timer=null;const b=document.querySelector('[data-play="'+id+'"]');b.textContent='▶ Play journey'}
 document.querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',()=>{let id=b.dataset.play,s=opts[id];if(s.timer){stop(id);return}move(id,0);b.textContent='■ Stop';let i=0;s.timer=setInterval(()=>{if(i===3){stop(id);return}move(id,++i)},1000)}));
 document.querySelectorAll('[data-view]').forEach(b=>{if(b.tagName!=='BUTTON')return;b.addEventListener('click',()=>{comparison.dataset.view=b.dataset.view;document.querySelectorAll('.view-control button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));requestAnimationFrame(()=>{for(let id of ['b','c'])position(id,false)})})});
 function select(id){document.querySelectorAll('[data-choice]').forEach(b=>{let yes=b.dataset.choice===id;b.setAttribute('aria-pressed',String(yes));b.textContent=yes?'✓ Selected':'Choose '+b.dataset.choice.toUpperCase()});document.querySelector('.choice-status').textContent=id==='b'?'Selected B — Creative Passport':'Selected C — Design Levels';try{localStorage.setItem('spikey-journey-preference',id)}catch(e){}}
 document.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',()=>select(b.dataset.choice)));
 try{const p=localStorage.getItem('spikey-journey-preference');if(['b','c'].includes(p))select(p)}catch(e){}
 const theme=document.querySelector('.theme');function renderTheme(){let dark=document.documentElement.classList.contains('dark');theme.setAttribute('aria-pressed',String(dark));theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');theme.querySelector('b').textContent=dark?'☾':'☀'}theme.addEventListener('click',()=>{document.documentElement.classList.toggle('dark');try{localStorage.setItem('spikey-theme',document.documentElement.classList.contains('dark')?'dark':'light')}catch(e){}renderTheme()});renderTheme();
 function resize(){for(const id of ['b','c'])position(id,false)}
 window.addEventListener('resize',resize,{passive:true});if('ResizeObserver' in window){const ro=new ResizeObserver(resize);Object.values(opts).forEach(s=>ro.observe(s.container))}
 move('b',0,false);move('c',0,false);document.fonts.ready.then(resize);
})();
