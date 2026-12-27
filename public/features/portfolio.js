import { isSoundEnabled, setSoundEnabled, playClick, playHover, playFlip, playToneSwitch } from './sound.js';

// Browser-native integration of the supplied Spikey feature components.
// The original React source is preserved under src/. These independent
// additions mount after the pre-rendered Next.js page has hydrated.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const svgNS = 'http://www.w3.org/2000/svg';
const readSetting = (key, fallback) => { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } };
const writeSetting = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
};
const svgEl = (tag, attrs={}) => {
  const node = document.createElementNS(svgNS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
};
const root = document.documentElement;

function mountControls() {
  const dock = el('div','spikey-controls');
  dock.setAttribute('aria-label','Portfolio settings');
  const theme = el('button','spikey-theme');
  theme.type = 'button'; theme.setAttribute('role','switch');
  theme.dataset.soundCustom='true';
  theme.innerHTML = `<svg class="spikey-stars" viewBox="0 0 40 24" aria-hidden="true"><path d="M10 4 11.4 8 15.5 9.4 11.4 10.8 10 15 8.6 10.8 4.5 9.4 8.6 8Z" fill="#f9c74e"/><circle cx="22" cy="6.5" r="1.4" fill="#fff"/><circle cx="19" cy="17.5" r="1.2" fill="#a9e6ff"/></svg><svg class="spikey-cloud" viewBox="0 0 40 24" aria-hidden="true"><path d="M10 18H29C32 18 34 15.8 34 13.3C34 11 32.2 9.2 30 9C29.1 6.2 26.5 4.4 23.4 4.4C19.7 4.4 16.8 7.2 16.5 10.7C13.7 10.9 11.5 13 11.5 15.6C11.5 16.5 11.8 17.3 12.2 18Z" fill="#fffdf7" stroke="#111215" stroke-width="1.4"/></svg><span class="spikey-knob"><svg class="spikey-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="white"/>${[0,45,90,135,180,225,270,315].map(deg=>'<line x1="12" y1="3.4" x2="12" y2="5.4" stroke="white" stroke-width="1.9" stroke-linecap="round" transform="rotate('+deg+' 12 12)"/>').join('')}</svg><svg class="spikey-moon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#111215" d="M15.5 15.2A6.2 6.2 0 0 1 8.8 6.4A6.4 6.4 0 1 0 17.6 14.5A6.2 6.2 0 0 1 15.5 15.2Z"/><circle cx="15.8" cy="8.2" r="1.2" fill="#111215" opacity=".55"/></svg></span>`;
  const sound = el('button','spikey-sound'); sound.type='button'; sound.dataset.soundCustom='true';
  sound.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3Z"/><g class="spikey-waves"><path d="M16 9a4 4 0 0 1 0 6"/><path d="M19 6a8 8 0 0 1 0 12"/></g><g class="spikey-mute"><path d="m16 9 5 6m0-6-5 6"/></g></svg>';
  let dark = readSetting('spikey-theme','light')==='dark';
  const applyTheme = () => {
    root.classList.toggle('spikey-dark',dark);
    theme.setAttribute('aria-checked',String(dark));
    theme.setAttribute('aria-label',`Switch to ${dark?'light':'dark'} mode`);
    theme.title=theme.getAttribute('aria-label');
    writeSetting('spikey-theme',dark?'dark':'light');
  };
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

const ribbonPath='M 1064,0 L 1064,34 C 1064,125 935,155 810,205 C 675,260 725,385 845,350 C 945,320 900,220 775,265 C 590,330 420,435 270,555 C 145,655 205,795 335,755 C 435,725 395,615 290,660 C 165,715 185,885 340,965 C 520,1055 725,1105 885,1205 C 975,1260 1015,1325 1040,1375';
const ribbonTextPath='M 1040,1375 C 1015,1325 975,1260 885,1205 C 725,1105 520,1055 340,965 C 185,885 165,715 290,660 C 395,615 435,725 335,755 C 205,795 145,655 270,555 C 420,435 590,330 775,265 C 900,220 945,320 845,350 C 725,385 675,260 810,205 C 935,155 1064,125 1064,34 L 1064,0';
const segments=['SPIKEY STUDIO','FREELANCING','BRAND IDENTITY','PACKAGING','VISUAL CAMPAIGNS','PRINT DIRECTION','2D MOTION','DESIGN THAT CLICKS'];
function mountJourney() {
  const journey=document.getElementById('journey');
  if(!journey)return;
  const host=el('div','spikey-journey-ribbon'); host.setAttribute('aria-hidden','true');
  const svg=svgEl('svg',{viewBox:'0 0 1200 1380',preserveAspectRatio:'xMidYMin meet'});
  const defs=svgEl('defs');
  const measure=svgEl('path',{id:'spikey-journey-measure',d:ribbonPath,fill:'none'});
  const textCurve=svgEl('path',{id:'spikey-journey-text',d:ribbonTextPath,fill:'none'});
  const mask=svgEl('mask',{id:'spikey-journey-mask',maskUnits:'userSpaceOnUse',x:0,y:0,width:1200,height:1380});
  mask.append(svgEl('rect',{width:1200,height:1380,fill:'#000'}));
  const reveal=svgEl('path',{d:ribbonPath,fill:'none',stroke:'#fff','stroke-width':56,'stroke-linecap':'butt'});
  mask.append(reveal);
  // Protect every visible Journey title, milestone card and illustration,
  // including transparent text areas. These exclusion rectangles follow the
  // original responsive layout rather than sitting on top of its content.
  const safeMask=svgEl('mask',{id:'spikey-journey-safe',maskUnits:'userSpaceOnUse',x:0,y:0,width:1200,height:1380});
  safeMask.append(svgEl('rect',{width:1200,height:1380,fill:'#fff'}));
  const exclusionGroup=svgEl('g',{fill:'#000'});safeMask.append(exclusionGroup);
  defs.append(measure,textCurve,mask,safeMask);svg.append(defs);
  const safeLayer=svgEl('g',{mask:'url(#spikey-journey-safe)'});svg.append(safeLayer);
  safeLayer.append(svgEl('path',{d:ribbonPath,fill:'none',stroke:'currentColor','stroke-opacity':'.16','stroke-width':1,'stroke-dasharray':'4 8'}));
  const group=svgEl('g',{mask:'url(#spikey-journey-mask)'});
  const text=svgEl('text',{fill:'currentColor','font-size':20,'font-weight':800,'letter-spacing':2.4,'dominant-baseline':'central'});
  const textPath=svgEl('textPath',{href:'#spikey-journey-text',startOffset:'-50%'});
  for(let i=0;i<4;i++)for(const label of segments){textPath.append(document.createTextNode(label+'   '));const star=svgEl('tspan',{fill:'#d40201'});star.textContent='✦';textPath.append(star,document.createTextNode('   '));}
  if(!reduced.matches)textPath.append(svgEl('animate',{attributeName:'startOffset',from:'-50%',to:'0%',dur:'36s',repeatCount:'indefinite'}));
  else textPath.setAttribute('startOffset','0%');
  text.append(textPath);group.append(text);safeLayer.append(group);
  const marker=svgEl('g');marker.append(svgEl('circle',{r:18,fill:'#d40201','fill-opacity':'.18'}),svgEl('circle',{r:7.5,fill:'#d40201',stroke:'white','stroke-width':2.5}));safeLayer.append(marker);
  host.append(svg); journey.append(host);
  const marquee=el('div','spikey-journey-marquee');marquee.setAttribute('aria-hidden','true');
  const track=el('div','spikey-marquee-track');
  for(let i=0;i<2;i++){const run=el('span','spikey-marquee-run');for(const label of [...segments,...segments]){run.append(el('span','',label),el('span','spikey-marquee-star','✦'));}track.append(run);}
  marquee.append(track);journey.append(marquee);
  let length=0, frame=0;
  const layout=()=>{
    const visible=[...journey.querySelectorAll('h2')].find(h=>h.getBoundingClientRect().width>0&&h.getBoundingClientRect().height>0);
    if(visible){const rect=visible.getBoundingClientRect(), base=journey.getBoundingClientRect();const offset=Math.max(0,rect.bottom-base.top);host.style.top=offset+'px';}
    try{length=measure.getTotalLength();reveal.setAttribute('stroke-dasharray',String(length));}catch{}
  };
  const render=()=>{
    frame=0;
    if(!length) layout();
    if(!length)return;
    const rect=host.getBoundingClientRect();
    if(rect.width<1||rect.height<1)return;
    const desktop=[...journey.children].find(node=>node.classList.contains('portrait:hidden'));
    const stage=desktop?.querySelector('.absolute.inset-0');
    const obstacles=stage?[...stage.children].flatMap(node=>node.tagName==='H2'?[node]:[...node.children].filter(child=>child.classList.contains('absolute'))):[];
    const sx=1200/rect.width,sy=1380/rect.height;
    const exclusions=[];
    for(const obstacle of obstacles){
      const box=obstacle.getBoundingClientRect();
      if(box.width<1||box.height<1)continue;
      const pad=18;
      if(box.right+pad<rect.left||box.left-pad>rect.right||box.bottom+pad<rect.top||box.top-pad>rect.bottom)continue;
      exclusions.push(svgEl('rect',{x:(box.left-pad-rect.left)*sx,y:(box.top-pad-rect.top)*sy,width:(box.width+pad*2)*sx,height:(box.height+pad*2)*sy,rx:10}));
    }
    exclusionGroup.replaceChildren(...exclusions);
    const progress=reduced.matches?1:Math.max(0,Math.min(1,(innerHeight*.82-rect.top)/(rect.height+innerHeight*.2)));
    reveal.setAttribute('stroke-dashoffset',String(length*(1-progress)));
    const point=measure.getPointAtLength(length*progress);
    marker.setAttribute('transform',`translate(${point.x} ${point.y})`);
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(render);};
  layout();schedule();addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{layout();schedule();},{passive:true});
  if(document.fonts?.ready)document.fonts.ready.then(()=>{layout();schedule();});
  reduced.addEventListener('change',schedule);
}

// A self-contained red ribbon strip: the figure-eight remains decorative,
// while both text paths move left-to-right and keep their labels upright.
const curve='M 25 132 C 135 54 252 53 362 132 C 454 198 519 212 590 132 C 656 58 741 48 792 100 C 852 162 780 220 707 182 C 635 144 602 57 528 60 C 457 63 441 143 509 181 C 582 224 689 199 810 132 C 936 62 1065 58 1175 132';
const leftLabelPath='M 25 132 C 135 54 252 53 362 132';
const rightLabelPath='M 810 132 C 936 62 1065 58 1175 132';
function mountCurve() {
  const target=document.getElementById('capsitech');if(!target)return;
  const host=el('div','spikey-flow');host.setAttribute('aria-hidden','true');
  const svg=svgEl('svg',{viewBox:'0 0 1200 260',preserveAspectRatio:'xMidYMid meet'});
  const defs=svgEl('defs');
  defs.append(svgEl('path',{id:'spikey-flow-left',d:leftLabelPath}),svgEl('path',{id:'spikey-flow-right',d:rightLabelPath}));svg.append(defs);
  svg.append(svgEl('path',{d:curve,fill:'none',stroke:'#111215','stroke-opacity':'.25','stroke-width':46,'stroke-linecap':'round','stroke-linejoin':'round'}),svgEl('path',{d:curve,fill:'none',stroke:'#d40201','stroke-width':38,'stroke-linecap':'round','stroke-linejoin':'round'}));
  const labels=[['spikey-flow-left','SELECTED WORKS ✦ BRAND IDENTITY'],['spikey-flow-right','PACKAGING ✦ 2D MOTION']];
  const paths=labels.map(([id,label])=>{
    const text=svgEl('text',{fill:'#fff','font-size':15.5,'font-weight':800,'letter-spacing':'1','dominant-baseline':'central','text-anchor':'middle'});
    const tp=svgEl('textPath',{href:'#'+id,startOffset:'50%'});
    tp.textContent=label;text.append(tp);svg.append(text);return tp;
  });
  host.append(svg);target.classList.add('spikey-flow-enabled');target.prepend(host);
  let visible=true,phase=0,lastTime=0,lastY=scrollY,lastScroll=performance.now(),velocity=0;
  if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;},{rootMargin:'100px'}).observe(target);
  addEventListener('scroll',()=>{const now=performance.now();velocity=(scrollY-lastY)/Math.max(1,now-lastScroll)*1000;lastY=scrollY;lastScroll=now;},{passive:true});
  function tick(time){
    const dt=lastTime?Math.min(40,time-lastTime):16;lastTime=time;
    velocity*=.94;
    if(visible&&!reduced.matches){
      phase+=dt*.0005;
      const offset=50+Math.sin(phase)*2.5+Math.max(-2.5,Math.min(2.5,velocity/400));
      for(const tp of paths)tp.setAttribute('startOffset',offset.toFixed(2)+'%');
    }else if(reduced.matches)for(const tp of paths)tp.setAttribute('startOffset','50%');
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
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
  for(const fn of [mountControls,mountJourney,mountCurve,mountPrint])try{fn();}catch(error){console.warn('Spikey feature:',fn.name,error);}
}
const start=()=>setTimeout(mount,800);
if(document.readyState==='complete')start();else addEventListener('load',start,{once:true});
