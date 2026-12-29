(() => {
  'use strict';
  const asset = (directory, count) => Array.from({length:count}, (_,i)=>'/work/'+directory+'/'+String(i+1).padStart(2,'0')+'.webp');
  const path = (dir, names) => names.map(name=>'/work/'+dir+'/'+name+'.webp');
  // 11 distinct projects using the portfolio's existing work. The standalone
  // Capsitech showcase is deliberately excluded.
  const projects=[
    {title:'Spikey Studio',category:'Branding',detail:'Logo · Mascot · Identity',desc:'The playful ghost-led identity for a creator-first game studio. A brand mark, mascot explorations and sticker expressions.',cover:path('spikey-studio',['ghost-wordmark']),style:'single brand',tone:'#fbf7ed',images:path('spikey-studio',['ghost-wordmark','concept-red-wordmark','concept-ghost-wordmark','ghost-expressions','ghost-stickers','mascot-exploration','headphone-ghost'])},
    {title:'CapsiBUG',category:'Branding',detail:'Logo · Typography · Identity',desc:'A technology brand built around finding what others miss. Its mark merges a computer mouse with a bug.',cover:path('capsibug',['screen']),style:'single',tone:'#17130c',images:path('capsibug',['screen','logo','sheet','sketch','type','palette'])},
    {title:'GameWise — Social',category:'Social',detail:'Campaigns · Launches · Hiring',desc:'Launch, hiring, industry data and festive creatives for GameWise’s social feed.',cover:path('feed-gamewise',['02','06']),tone:'#e9e9e8',images:asset('feed-gamewise',9)},
    {title:'GameWise — Play Store',category:'Game design',detail:'App icons · Store graphics',desc:'Game icons, feature graphics and screenshot sets for the GameWise mobile game catalogue.',cover:path('game-banners',['01','05']),tone:'#c5dfed',images:[...asset('game-banners',12),...asset('app-icons',14),...asset('store-screens',17)]},
    {title:'Mediagarh',category:'Social',detail:'Agency creative · Campaigns',desc:'Agency visuals and campaign design, with a focus on creativity, consistency and deadlines.',cover:path('mediagarh-social',['01','04']),tone:'#e7ded4',images:asset('mediagarh-social',9)},
    {title:'AIMS IBS',category:'Social',detail:'Social · MBA admissions',desc:'Days of note and MBA admission campaign artwork.',cover:path('feed-aims',['01','03']),tone:'#dbdfd8',images:asset('feed-aims',4)},
    {title:'Bodhi International School',category:'Social',detail:'School admissions campaign',desc:'Admissions campaign creative for pre-nursery through Grade XII.',cover:path('feed-bodhi',['01','04']),tone:'#d7e9df',images:asset('feed-bodhi',4)},
    {title:'International School of Design',category:'Social',detail:'Course launches · Social',desc:'Course launch visuals for interior and fashion design.',cover:path('feed-insd',['01','03']),tone:'#e4dce7',images:asset('feed-insd',4)},
    {title:'HeyGuru',category:'Social',detail:'Education marketing',desc:'Creative for Australian OC and selective exam preparation.',cover:path('feed-heyguru',['01','04']),tone:'#e3e7f1',images:asset('feed-heyguru',4)},
    {title:'IZee Business School',category:'Social',detail:'Events · Admissions · Social',desc:'Events, admissions and social calendar artwork for the business school.',cover:path('feed-izee',['01','04']),tone:'#eee4d2',images:asset('feed-izee',12)},
    {title:'Printing Work',category:'Print',detail:'Posters · Billboards · Invitations',desc:'Posters, standees, window wraps, invitations and flyers for IZee Business School and Mediagarh.',cover:path('izee-print',['02','04']),tone:'#eeded8',images:[...asset('izee-print',11),...asset('mediagarh-invites',4)]}
  ];
  const grid=document.querySelector('.work-grid'), dialog=document.querySelector('.work-dialog');
  const text=(tag,className,content)=>{const node=document.createElement(tag);node.className=className;node.textContent=content;return node;};
  const cards=[];
  projects.forEach((project,i)=>{
    const card=document.createElement('article');card.className='work-project'+(i===0?' featured':'');card.dataset.category=project.category;
    const button=document.createElement('button');button.className='work-open';button.type='button';button.setAttribute('aria-label','View '+project.title+' project');
    const cover=document.createElement('div');cover.className='work-cover '+(project.style||'duo');cover.style.setProperty('--cover',project.tone);
    project.cover.forEach((src,n)=>{const img=document.createElement('img');img.src=src;img.alt=project.title+' portfolio artwork '+(n+1);img.decoding='async';img.loading=i<2?'eager':'lazy';cover.append(img)});
    const info=document.createElement('div');info.className='project-info';const title=document.createElement('div');
    const meta=text('p','project-meta','');meta.append(text('b','',String(i+1).padStart(2,'0')),document.createTextNode(project.detail));
    title.append(meta,text('h2','project-title',project.title));const arrow=text('span','project-arrow','↗');arrow.setAttribute('aria-hidden','true');info.append(title,arrow);button.append(cover,info);card.append(button);grid.append(card);cards.push(card);
    button.addEventListener('click',()=>open(project,button));
  });
  const filters=Array.from(document.querySelectorAll('.work-filters button')), count=document.querySelector('.work-count');
  filters.forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let visible=0;cards.forEach(card=>{const show=filter==='All'||card.dataset.category===filter;card.hidden=!show;visible+=Number(show)});count.textContent=String(visible).padStart(2,'0')+' / 11 PROJECTS';}));
  let active=null,index=0,opener=null;
  const title=dialog.querySelector('h2'),category=dialog.querySelector('.gallery-category'),big=dialog.querySelector('.gallery-stage img'),caption=dialog.querySelector('.gallery-caption'),desc=dialog.querySelector('.gallery-description'),thumbs=dialog.querySelector('.gallery-thumbs'),prev=dialog.querySelector('.gallery-prev'),next=dialog.querySelector('.gallery-next'),counter=dialog.querySelector('.gallery-count'),close=dialog.querySelector('.gallery-close');
  function render(){big.src=active.images[index];big.alt=active.title+' — artwork '+(index+1);caption.textContent=active.title;counter.textContent=(index+1)+' / '+active.images.length;prev.disabled=index===0;next.disabled=index===active.images.length-1;Array.from(thumbs.children).forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));}
  function open(project,button){active=project;opener=button;index=0;title.textContent=project.title;category.textContent=project.category;desc.textContent=project.desc;thumbs.replaceChildren();project.images.forEach((src,i)=>{const thumb=document.createElement('button');thumb.type='button';thumb.setAttribute('aria-label','View artwork '+(i+1));const image=document.createElement('img');image.src=src;image.alt='';image.loading='lazy';thumb.append(image);thumb.addEventListener('click',()=>{index=i;render()});thumbs.append(thumb)});render();dialog.showModal();close.focus();}
  function step(delta){if(!active)return;index=Math.max(0,Math.min(active.images.length-1,index+delta));render();}
  prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));close.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();step(-1)}else if(event.key==='ArrowRight'){event.preventDefault();step(1)}});dialog.addEventListener('close',()=>{big.removeAttribute('src');thumbs.replaceChildren();opener?.focus();active=null});
})();
