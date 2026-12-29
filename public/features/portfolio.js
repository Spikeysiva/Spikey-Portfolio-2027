import { isSoundEnabled, setSoundEnabled, playClick, playHover, playFlip, playToneSwitch } from './sound.js';

// Browser-native integration of the supplied Spikey feature components.
// The original React source is preserved under src/. These independent
// additions mount after the pre-rendered Next.js page has hydrated.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const readSetting = (key, fallback) => { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } };
const writeSetting = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
};
const root = document.documentElement;

// Full document navigation from the static About/Works pages must not replay
// the entry gate. The short-lived marker is one-use and carries no authority.
if (/^\/(about|works)\/?$/.test(location.pathname)) {
  document.addEventListener('click', event => {
    const link=event.target instanceof Element?event.target.closest('a[href]'):null;
    if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target==='_blank')return;
    const url=new URL(link.href,location.href);
    if(url.origin===location.origin&&url.pathname==='/')writeSettingInternal(url);
  },{capture:true});
}
function writeSettingInternal(url){try{sessionStorage.setItem('spikey-internal-nav',JSON.stringify({target:url.pathname+url.search+url.hash,at:Date.now()}));}catch{}}


function mountControls() {
  const dock = el('div','spikey-controls');
  dock.setAttribute('aria-label','Portfolio settings');
  const theme = el('button','spikey-theme');
  theme.type = 'button'; theme.setAttribute('role','switch');
  theme.dataset.soundCustom='true';
  theme.innerHTML = `<svg class="spikey-stars" viewBox="0 0 40 24" aria-hidden="true"><path d="M10 4 11.4 8 15.5 9.4 11.4 10.8 10 15 8.6 10.8 4.5 9.4 8.6 8Z" fill="#f9c74e"/><circle cx="22" cy="6.5" r="1.4" fill="#fff"/><circle cx="19" cy="17.5" r="1.2" fill="#a9e6ff"/></svg><svg class="spikey-cloud" viewBox="0 0 40 24" aria-hidden="true"><path d="M10 18H29C32 18 34 15.8 34 13.3C34 11 32.2 9.2 30 9C29.1 6.2 26.5 4.4 23.4 4.4C19.7 4.4 16.8 7.2 16.5 10.7C13.7 10.9 11.5 13 11.5 15.6C11.5 16.5 11.8 17.3 12.2 18Z" fill="#fffdf7" stroke="#111215" stroke-width="1.4"/></svg><span class="spikey-knob"><svg class="spikey-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="white"/>${[0,45,90,135,180,225,270,315].map(deg=>'<line x1="12" y1="3.4" x2="12" y2="5.4" stroke="white" stroke-width="1.9" stroke-linecap="round" transform="rotate('+deg+' 12 12)"/>').join('')}</svg><svg class="spikey-moon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#111215" d="M15.5 15.2A6.2 6.2 0 0 1 8.8 6.4A6.4 6.4 0 1 0 17.6 14.5A6.2 6.2 0 0 1 15.5 15.2Z"/><circle cx="15.8" cy="8.2" r="1.2" fill="#111215" opacity=".55"/></svg></span>`;
  const sound = el('button','spikey-sound'); sound.type='button'; sound.dataset.soundCustom='true';
  sound.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3Z"/><g class="spikey-waves"><path d="M16 9a4 4 0 0 1 0 6"/><path d="M19 6a8 8 0 0 1 0 12"/></g><g class="spikey-mute"><path d="m16 9 5 6m0-6-5 6"/></g></svg>';
  let dark = root.classList.contains('spikey-dark') || readSetting('spikey-theme','light')==='dark';
  const renderTheme = () => {
    theme.setAttribute('aria-checked',String(dark));
    theme.setAttribute('aria-label',`Switch to ${dark?'light':'dark'} mode`);
    theme.title=theme.getAttribute('aria-label');
  };
  const applyTheme = () => {
    root.classList.toggle('spikey-dark',dark);
    writeSetting('spikey-theme',dark?'dark':'light');
    renderTheme();
    window.dispatchEvent(new CustomEvent('spikey:theme-change',{detail:{dark}}));
  };
  window.addEventListener('spikey:theme-change',()=>{
    dark=root.classList.contains('spikey-dark');
    renderTheme();
  });
  const applySound = () => {
    const on=isSoundEnabled(); sound.setAttribute('aria-pressed',String(on));
    sound.setAttribute('aria-label',on?'Mute sound effects':'Enable sound effects'); sound.title=sound.getAttribute('aria-label');
  };
  theme.addEventListener('click',()=>{playToneSwitch();dark=!dark;applyTheme();});
  sound.addEventListener('click',()=>{const on=!isSoundEnabled();setSoundEnabled(on);applySound();if(on)playClick();});
  dock.append(theme,sound); document.body.append(dock);
  applyTheme(); applySound();
  let activated=false;
  document.addEventListener('pointerdown',()=>{activated=true;},{once:true,passive:true});
  document.addEventListener('keydown',()=>{activated=true;},{once:true,passive:true});
  document.addEventListener('click',event=>{
    const target=event.target instanceof Element?event.target.closest('button,[role=button]'):null;
    if(target && target.dataset.soundCustom!=='true')playClick();
  });
  document.addEventListener('pointerover',event=>{
    if(!activated || event.pointerType==='touch')return;
    const target=event.target instanceof Element?event.target.closest('button,a[href],[role=button]'):null;
    if(target && !(event.relatedTarget instanceof Node && target.contains(event.relatedTarget))) playHover();
  },{passive:true});
}

const printItems=[
  {label:'Posters',kicker:'01 · PRINT',caption:'IZee — Alumni Stories and Placement Hireathon launches',images:['/work/izee-print/02.webp','/work/izee-print/03.webp']},
  {label:'Billboard',kicker:'02 · OOH',caption:'IZee Business School — Learn. Innovate. Lead.',images:['/work/izee-print/01.webp']},
  {label:'Standee',kicker:'03 · POS',caption:'Roll-ups for IZee admissions and placements',images:['/work/izee-print/04.webp']},
  {label:'Window',kicker:'04 · VINYL',caption:'100 days, 100 companies — Hireathon window graphics',images:['/work/izee-print/05.webp']},
  {label:'Invitation',kicker:'05 · FOIL',caption:'Mediagarh — opening of the Jaipur office, light and night',images:['/work/mediagarh-invites/01.webp','/work/mediagarh-invites/03.webp']},
  {label:'Flyers',kicker:'06 · GSM',caption:'Hybrid MBA admissions, front and back',images:['/work/izee-print/06.webp','/work/izee-print/07.webp']}
];
function mountPrint(){
  const section=document.getElementById('print');if(!section)return;
  const design=el('div','spikey-print-host');
  const header=el('div','spikey-print-header');
  const heading=el('div');heading.append(el('p','spikey-print-kicker','SPIKEY PRINT LAB'));
  const title=el('h2','spikey-print-title');title.append(document.createTextNode('Printing'),el('span','','work'));heading.append(title);
  const description=el('div','spikey-print-description');description.append(el('span','spikey-header-pillar'),el('p','','Posters, billboards, standees, window wraps, invitations and flyers — crafted press-ready for physical brands.'));header.append(heading,description);design.append(header);
  const dialog=el('dialog','spikey-print-dialog');dialog.setAttribute('aria-labelledby','spikey-print-dialog-title');
  const inner=el('div','spikey-dialog-inner');const bar=el('div','spikey-dialog-bar');const dt=el('h3','','');dt.id='spikey-print-dialog-title';
  const close=el('button','spikey-dialog-close','Close ×');close.type='button';close.dataset.soundCustom='true';bar.append(dt,close);
  const large=el('img','spikey-dialog-image');const footer=el('div','spikey-dialog-footer');
  const prev=el('button','','← Previous');prev.type='button';prev.dataset.soundCustom='true';
  const counter=el('span');const next=el('button','','Next →');next.type='button';next.dataset.soundCustom='true';
  footer.append(prev,counter,next);inner.append(bar,large,footer);dialog.append(inner);document.body.append(dialog);
  let active=null,index=0,opener=null;
  function display(){if(!active)return;dt.textContent=active.label;large.src=active.images[index];large.alt=active.caption+' — '+(index+1);counter.textContent=(index+1)+' / '+active.images.length;prev.disabled=next.disabled=active.images.length<2;}
  function step(direction){if(!active||active.images.length<2)return;index=(index+direction+active.images.length)%active.images.length;display();playFlip();}
  close.addEventListener('click',()=>{playClick();dialog.close();});
  prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>{large.removeAttribute('src');opener?.focus();});
  dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();step(-1);}else if(event.key==='ArrowRight'){event.preventDefault();step(1);}});
  const spine=item=>{const rail=el('div','spikey-print-spine');rail.setAttribute('aria-hidden','true');rail.append(el('span','spikey-spine-kicker',item.kicker),el('span','spikey-spine-label',item.label),el('span','spikey-spine-pillar'));return rail;};
  printItems.forEach((item,i)=>{
    const row=el('div','spikey-print-row'+(i%2?' spikey-print-row-alt':''));
    const card=el('div','spikey-print-card');const button=el('button','spikey-print-inspect');button.type='button';button.dataset.soundCustom='true';button.setAttribute('aria-label','Inspect '+item.label);
    const image=el('img');image.src=item.images[0];image.alt=item.caption;image.loading='lazy';image.decoding='async';
    button.append(image,el('span','spikey-print-cta','Inspect '+item.label+' ↗'));card.append(button,el('p','spikey-print-caption',item.caption));
    button.addEventListener('click',()=>{playClick();active=item;index=0;opener=button;display();dialog.showModal();close.focus();});
    if(i%2)row.append(spine(item),card);else row.append(card,spine(item));
    design.append(row);
  });
  section.prepend(design);section.classList.add('spikey-print-ready');
  if(!reduced.matches&&'IntersectionObserver'in window){
    const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('spikey-revealed');observer.unobserve(e.target);}},{threshold:.15});
    for(const node of design.querySelectorAll('.spikey-print-row,.spikey-print-header')){node.classList.add('spikey-reveal');observer.observe(node);}
  }
}

function mount(){
  if(document.querySelector('.spikey-controls'))return;
  // Keep each enhancement independent so the original site remains functional
  // if a browser does not support an optional enhancement.
  for(const fn of [mountControls,mountPrint])try{fn();}catch(error){console.warn('Spikey feature:',fn.name,error);}
}
const start=()=>setTimeout(mount,800);
if(document.readyState==='complete')start();else addEventListener('load',start,{once:true});
