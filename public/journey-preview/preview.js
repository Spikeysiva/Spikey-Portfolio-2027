(() => {
 const stages=[
  {date:'2021–2023',title:'Freelancing & Learning',short:'Freelancing',tags:'Packaging · Amazon listings · Gaming thumbnails',desc:'Packaging for Natural Purely, Amazon product design for Zapiq and thumbnails for gaming creators including 8Bit Mafia, 8Bit Luci, Yeah Noob Gamer and Nexolt.',photos:[['/work/natural-purely/01.webp','Natural Purely packaging design'],['/work/natural-purely/02.webp','Natural Purely packaging design']]},
  {date:'2023–2024',title:'Nexolt Visuals',short:'Nexolt',tags:'Social campaigns · Branding',desc:'Part-time / remote. Created social media campaigns and branding materials for clients.',photos:[['/journey/nexolt.webp','Nexolt career milestone illustration']]},
  {date:'JAN–DEC 2025',title:'Mediagarh',short:'Mediagarh',tags:'Print · Ads · Brand manuals',desc:'Handled client projects across print, social, ads and brand manuals. Recognised with a company-sponsored trip to Malaysia for outstanding performance.',photos:[['/work/izee-print/02.webp','IZee print campaign'],['/work/brand-manuals/01.webp','Brand manual portfolio artwork']]},
  {date:'DEC 2025–PRESENT',title:'Capsitech / GameWise',short:'GameWise',tags:'Play Store creatives · Game icons · UI visuals',desc:'Designing game icons, Play Store creatives, UI visuals, branding and marketing materials for mobile games.',photos:[['/work/game-banners/01.webp','Arctic Waddle store artwork'],['/work/app-icons/05.webp','GameWise mobile game icon']]}
 ];
 const ids=['a','c','f','i'],names={a:'Creative Archive',c:'Studio Desk',f:'Creative Blueprint',i:'Collectible Cards'};
 const comparison=document.querySelector('.comparison'),state={a:{active:-1},c:{active:2},f:{active:0,photo:0},i:{active:2,flipped:false}};
 const $=(s,c=document)=>c.querySelector(s);
 const $$=(s,c=document)=>Array.from(c.querySelectorAll(s));
 function el(tag,cls,txt){const x=document.createElement(tag);if(cls)x.className=cls;if(txt!=null)x.textContent=txt;return x}
 function img(photo){const x=el('img');x.src=photo[0];x.alt=photo[1];x.decoding='async';return x}
 function btn(cls,text){const x=el('button',cls,text);x.type='button';return x}
 function stop(id){clearInterval(state[id].timer);state[id].timer=null;$('[data-demo="'+id+'"]').textContent='▶ Play demo'}
 function onManual(id,fn){return (...args)=>{stop(id);fn(...args)}}
 // A: tactile expanding editorial spreads.
 const archiveStack=$('.archive-stack'),archiveRows=[];
 stages.forEach((s,i)=>{
  const b=btn('archive-sheet');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Expand '+s.title);
  const copy=el('div','archive-copy'),date=el('span','detail-date',s.date),title=el('h4','detail-title',s.title),desc=el('p','detail-copy',s.desc),indicator=el('span','archive-toggle','+ Open spread'),art=el('div','archive-art');
  desc.hidden=true;copy.append(date,title,desc,indicator);s.photos.forEach(p=>art.append(img(p)));b.append(copy,art);b.addEventListener('click',onManual('a',()=>selectA(state.a.active===i?-1:i)));archiveStack.append(b);archiveRows.push({b,desc,indicator});
 });
 function selectA(i){state.a.active=i;archiveRows.forEach((r,n)=>{let selected=i===n;r.b.setAttribute('aria-expanded',String(selected));r.desc.hidden=!selected;r.indicator.textContent=selected?'− Close spread':'+ Open spread'})}
 // C: notebook chapter tabs with animated spread changes.
 const tabs=$('.book-tabs'),bookPage=$('.book-page'),tabButtons=[];
 stages.forEach((s,i)=>{const b=btn('book-tab');b.append(el('span','',s.date),el('strong','',s.title));b.setAttribute('aria-pressed','false');b.addEventListener('click',onManual('c',()=>selectC(i)));tabs.append(b);tabButtons.push(b)});
 function selectC(i,animated=true){state.c.active=i;const s=stages[i];tabButtons.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));const spread=el('div','spread'+(animated?' turn':''));const fig=el('figure','notebook-photo');fig.append(img(s.photos[0]));const detail=el('div','book-description');detail.append(el('span','detail-date',s.date),el('h4','detail-title',s.title),el('p','detail-copy',s.desc));spread.append(fig,detail);if(s.photos[1]){let f=el('figure','notebook-photo');f.append(img(s.photos[1]));spread.append(f)}bookPage.replaceChildren(spread)}
 // F: live creative canvas. Stickers and artwork arrows both actually work.
 const stickerGroup=$('.blueprint-stickers'),stickerButtons=[],art=$('.artboard-content'),artLabel=$('.artboard-label'),artPrev=$('.art-prev'),artNext=$('.art-next'),artStatus=$('.art-controls span');
 stages.forEach((s,i)=>{let b=btn('career-sticker');b.append(el('span','',s.date),el('strong','',s.title));b.setAttribute('aria-pressed','false');b.addEventListener('click',onManual('f',()=>selectF(i)));stickerGroup.append(b);stickerButtons.push(b)});
 function selectF(i,photo=0){state.f.active=i;state.f.photo=photo;const s=stages[i];stickerButtons.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));const picture=img(s.photos[photo]);picture.className='art-img';art.replaceChildren(picture);art.classList.remove('swap');void art.offsetWidth;art.classList.add('swap');artLabel.replaceChildren(el('h4','',s.title),el('p','',s.tags));artStatus.textContent=(photo+1)+' / '+s.photos.length;artPrev.disabled=s.photos.length<2;artNext.disabled=s.photos.length<2}
 artPrev.addEventListener('click',onManual('f',()=>selectF(state.f.active,(state.f.photo-1+stages[state.f.active].photos.length)%stages[state.f.active].photos.length)));
 artNext.addEventListener('click',onManual('f',()=>selectF(state.f.active,(state.f.photo+1)%stages[state.f.active].photos.length)));
 // I: selectable, animated card fan, flip for details.
 const deck=$('.deck-cards'),picker=$('.deck-picker'),deckCards=[],pickerButtons=[],flip=$('.flip');
 stages.forEach((s,i)=>{
  const b=btn('career-card');b.setAttribute('aria-label',s.title+' career card');b.setAttribute('aria-pressed','false');b.dataset.flipped='false';
  const inner=el('span','card-inner'),front=el('span','card-face card-front'),back=el('span','card-face card-back');front.append(el('span','card-date',s.date),img(s.photos[0]),el('strong','card-title',s.title),el('span','card-corner'));
  back.append(el('span','card-date',s.date),el('strong','',s.title),el('span','back-copy',s.desc),el('small','',s.tags));inner.append(front,back);b.append(inner);b.addEventListener('click',onManual('i',()=>{if(state.i.active===i)flipI();else selectI(i)}));deck.append(b);deckCards.push(b);
  const p=btn('',s.short);p.setAttribute('aria-pressed','false');p.addEventListener('click',onManual('i',()=>selectI(i)));picker.append(p);pickerButtons.push(p);
 });
 function selectI(i,flipped=false){state.i.active=i;state.i.flipped=flipped;deckCards.forEach((b,n)=>{b.setAttribute('aria-pressed',String(n===i));b.dataset.flipped=String(n===i&&flipped);b.querySelector('.card-front').setAttribute('aria-hidden',String(n===i&&flipped));b.querySelector('.card-back').setAttribute('aria-hidden',String(!(n===i&&flipped)));b.setAttribute('aria-label',stages[n].title+' career card'+(n===i&&flipped?', details visible':''))});pickerButtons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));flip.textContent=flipped?'↻ Show artwork':'↻ Flip card'}
 function flipI(){selectI(state.i.active,!state.i.flipped)}
 flip.addEventListener('click',onManual('i',flipI));$('.deck-prev').addEventListener('click',onManual('i',()=>selectI((state.i.active+3)%4)));$('.deck-next').addEventListener('click',onManual('i',()=>selectI((state.i.active+1)%4)));
 // Play every version with its actual effects rather than a simulated video.
 const actions={a:i=>selectA(i),c:i=>selectC(i),f:i=>selectF(i),i:i=>selectI(i)};
 $$('.demo').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.demo;if(state[id].timer){stop(id);return}let i=0;actions[id](i);b.textContent='■ Stop demo';state[id].timer=setInterval(()=>{if(++i>3){stop(id);return}actions[id](i)},1600)}));
 // Mascot interaction, individual full-width views and selection.
 $$('.mascot').forEach(b=>{let pose=0;b.addEventListener('click',()=>{pose=(pose+1)%3;b.dataset.pose=pose;b.classList.remove('jump');void b.offsetWidth;b.classList.add('jump')})});
 $$('.view-control button').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.view;comparison.dataset.view=id;$$('.option').forEach(x=>x.classList.toggle('shown',x.dataset.option===id));$$('.view-control button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));ids.forEach(x=>{if(id!=='all'&&id!==x)stop(x)})}));
 function choose(id){$$('[data-choice]').forEach(b=>{let yes=b.dataset.choice===id;b.setAttribute('aria-pressed',String(yes));b.textContent=yes?'✓ Selected':'Choose '+b.dataset.choice.toUpperCase()});$('.choice-status').textContent='Selected '+id.toUpperCase()+' — '+names[id];try{localStorage.setItem('spikey-journey-shortlist-choice',id)}catch(e){}}
 $$('[data-choice]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.choice)));
 try{const prev=localStorage.getItem('spikey-journey-shortlist-choice');if(ids.includes(prev))choose(prev)}catch(e){}
 const theme=$('.theme');function renderTheme(){let dark=document.documentElement.classList.contains('dark');theme.setAttribute('aria-pressed',String(dark));theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');$('b',theme).textContent=dark?'☾':'☀'}theme.addEventListener('click',()=>{document.documentElement.classList.toggle('dark');try{localStorage.setItem('spikey-theme',document.documentElement.classList.contains('dark')?'dark':'light')}catch(e){}renderTheme()});renderTheme();
 selectA(-1);selectC(2,false);selectF(0);selectI(2);
})();
