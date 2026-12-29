(() => {
  'use strict';
  const studio = document.querySelector('.studio-canvas');
  if (!studio) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const sheet = studio.closest('.studio-sheet');
  const verticalRuler = sheet?.querySelector('.canvas-ruler-side');
  const horizontalRuler = sheet?.querySelector('.canvas-ruler-top');
  function updateRulers(){
    if(!verticalRuler||!horizontalRuler)return;
    const taller=verticalRuler.clientHeight;
    const labels=document.createDocumentFragment();
    for(let y=0;y<taller-24;y+=200){
      const tick=document.createElement('span');tick.textContent=String(y);
      tick.style.setProperty('--ruler-y',(y+14)+'px');labels.append(tick);
    }
    verticalRuler.replaceChildren(labels);
    const width=horizontalRuler.clientWidth, horizontal=document.createDocumentFragment(), step=width<600?100:200;
    for(let x=0;x<=width-65;x+=step){
      const tick=document.createElement('span');tick.textContent=String(x);tick.style.position='absolute';tick.style.left=(38+x)+'px';horizontal.append(tick);
    }
    horizontalRuler.replaceChildren(horizontal);
  }
  if(sheet&&'ResizeObserver' in window)new ResizeObserver(updateRulers).observe(sheet);
  else window.addEventListener('resize',updateRulers);
  updateRulers();

  let color = '#d40201', mode = 'select';
  const states = {ghost:true,notes:true,guides:true};
  const hint = studio.querySelector('.canvas-tool-hint');
  const draw = studio.querySelector('#studio-draw');
  const ctx = draw.getContext('2d');
  const strokes = [];
  let stroke = null;
  function repaint(){
    if(!ctx)return;
    const r=draw.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
    const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);
    if(draw.width!==w||draw.height!==h){draw.width=w;draw.height=h;}
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,r.width,r.height);
    ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=3.5;
    for(const s of strokes){
      ctx.strokeStyle=s.color;ctx.fillStyle=s.color;
      if(s.points.length===1){ctx.beginPath();ctx.arc(s.points[0][0]*r.width,s.points[0][1]*r.height,1.75,0,Math.PI*2);ctx.fill();continue;}
      ctx.beginPath();
      s.points.forEach(([x,y],i)=>i?ctx.lineTo(x*r.width,y*r.height):ctx.moveTo(x*r.width,y*r.height));
      ctx.stroke();
    }
  }
  function normalize(e){const r=draw.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];}
  draw.addEventListener('pointerdown',e=>{
    if(mode!=='pen'||e.button!==0)return;
    e.preventDefault();draw.setPointerCapture(e.pointerId);
    stroke={color,points:[normalize(e)]};strokes.push(stroke);repaint();
  });
  draw.addEventListener('pointermove',e=>{if(stroke&&draw.hasPointerCapture(e.pointerId)){stroke.points.push(normalize(e));repaint();}});
  for(const name of ['pointerup','pointercancel','lostpointercapture'])draw.addEventListener(name,()=>{stroke=null;});
  if('ResizeObserver' in window)new ResizeObserver(repaint).observe(draw);
  else window.addEventListener('resize',repaint);
  function setMode(value){
    mode=value;studio.dataset.mode=value;
    for(const b of studio.querySelectorAll('[data-tool=select],[data-tool=pen]'))b.setAttribute('aria-pressed',String(b.dataset.tool===value));
    hint.textContent=value==='pen'?'Pen tool · draw over the portrait canvas':'Select tool · drag taped notes';
  }
  function setLayer(name,visible){
    states[name]=visible;
    studio.querySelectorAll('[data-layer="'+name+'"]').forEach(x=>x.hidden=!visible);
    const button=studio.querySelector('[data-layer-toggle="'+name+'"]');
    if(button){button.setAttribute('aria-pressed',String(visible));button.querySelector('.layer-state').textContent=visible?'ON':'OFF';}
    studio.querySelectorAll('[data-toggle="'+name+'"]').forEach(b=>b.setAttribute('aria-pressed',String(visible)));
  }
  function setColor(value){
    color=value;studio.style.setProperty('--canvas-accent',value);
    studio.querySelector('#accent-value').textContent=value.toUpperCase();
    studio.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===value)));
  }
  studio.querySelectorAll('[data-tool]').forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.tool==='clear'){strokes.length=0;stroke=null;repaint();hint.textContent='Doodles cleared';}
    else setMode(b.dataset.tool);
  }));
  studio.querySelectorAll('[data-layer-toggle],[data-toggle]').forEach(b=>b.addEventListener('click',()=>{const name=b.dataset.layerToggle||b.dataset.toggle;setLayer(name,!states[name]);}));
  studio.querySelectorAll('[data-color]').forEach(b=>b.addEventListener('click',()=>setColor(b.dataset.color)));
  const movers=Array.from(studio.querySelectorAll('[data-move]')).map(node=>{
    const grip=node.querySelector('.note-grip');let x=0,y=0,drag=null;
    function apply(a,b){
      // Keep each sticker fully reachable within the workspace.
      const rect=node.getBoundingClientRect(), bounds=studio.getBoundingClientRect();
      const minX=x+bounds.left+8-rect.left,maxX=x+bounds.right-8-rect.right;
      const minY=y+bounds.top+26-rect.top,maxY=y+bounds.bottom-30-rect.bottom;
      x=Math.max(minX,Math.min(maxX,a));y=Math.max(minY,Math.min(maxY,b));
      node.style.setProperty('--dx',x+'px');node.style.setProperty('--dy',y+'px');
    }
    grip.addEventListener('pointerdown',e=>{if(mode!=='select'||e.button!==0)return;drag={x,y,cx:e.clientX,cy:e.clientY};grip.setPointerCapture(e.pointerId);});
    grip.addEventListener('pointermove',e=>{if(drag)apply(drag.x+e.clientX-drag.cx,drag.y+e.clientY-drag.cy);});
    for(const name of ['pointerup','pointercancel','lostpointercapture'])grip.addEventListener(name,()=>drag=null);
    grip.addEventListener('keydown',e=>{const dir={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(!dir)return;e.preventDefault();apply(x+dir[0],y+dir[1]);});
    return ()=>{x=0;y=0;node.style.removeProperty('--dx');node.style.removeProperty('--dy');};
  });
  studio.querySelector('.reset-canvas').addEventListener('click',()=>{
    setMode('select');setColor('#d40201');Object.keys(states).forEach(k=>setLayer(k,true));
    movers.forEach(reset=>reset());strokes.length=0;stroke=null;repaint();
    studio.querySelector('.canvas-ghost').dataset.pose='0';hint.textContent='Canvas reset · drag taped notes';
  });
  function ghostInteraction(button){
    let pose=0,timer;
    button.addEventListener('click',()=>{
      pose=(Number(button.dataset.pose||pose)+1)%3;button.dataset.pose=String(pose);
      clearTimeout(timer);button.classList.remove('pop');void button.offsetWidth;button.classList.add('pop');
      timer=setTimeout(()=>button.classList.remove('pop'),600);
    });
  }
  document.querySelectorAll('.canvas-ghost,.film-ghost').forEach(ghostInteraction);
  repaint();

  const journey=document.querySelector('.film-journey'),strip=journey.querySelector('.journey-scroll');
  const cards=Array.from(strip.querySelectorAll('.journey-polaroid'));
  const stages=[
    ['2021–2023','Freelancing & Learning','Packaging · Amazon listings · Gaming thumbnails','Packaging for Natural Purely, Amazon product design for Zapiq and thumbnails for gaming creators including 8Bit Mafia, 8Bit Luci, Yeah Noob Gamer and Nexolt.'],
    ['2023–2024','Nexolt Visuals','Social campaigns · Branding','Part-time / remote. Created social media campaigns and branding materials for clients.'],
    ['JAN–DEC 2025','Mediagarh','Print · Ads · Brand manuals','Handled client projects across print, social, ads and brand manuals. Recognised with a company-sponsored trip to Malaysia for outstanding performance.'],
    ['DEC 2025–PRESENT','Capsitech / GameWise','Play Store creatives · Game icons · UI visuals','Designing game icons, Play Store creatives, UI visuals, branding and marketing materials for mobile games.']
  ];
  const nodes=Array.from(journey.querySelectorAll('.journey-node'));
  const trail=journey.querySelector('.journey-trail');
  let active=0,manualAt=null,scheduled=false;
  function placeGhost(progress){
    const r=trail.getBoundingClientRect(),first=nodes[0].getBoundingClientRect(),last=nodes[nodes.length-1].getBoundingClientRect();
    if(!r.width)return;
    const from=first.left+first.width/2-r.left,to=last.left+last.width/2-r.left;
    trail.style.setProperty('--ghost-x',(from+(to-from)*Math.max(0,Math.min(1,progress)))+'px');
  }
  function scrollGhost(){
    scheduled=false;
    if(reduce.matches){placeGhost(active/(cards.length-1));return;}
    if(manualAt!==null && Math.abs(window.scrollY-manualAt)<8)return;
    manualAt=null;
    const r=journey.getBoundingClientRect();
    const progress=(window.innerHeight*.8-r.top)/Math.max(280,r.height*.83);
    placeGhost(progress);
  }
  function onScroll(){if(!scheduled){scheduled=true;requestAnimationFrame(scrollGhost);}}
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',()=>{manualAt=null;onScroll();},{passive:true});
  if('ResizeObserver' in window)new ResizeObserver(()=>{if(manualAt!==null)placeGhost(active/(cards.length-1));else onScroll();}).observe(trail);
  function select(index,scroll){
    active=(index+cards.length)%cards.length;
    const stage=stages[active];
    cards.forEach((card,n)=>card.setAttribute('aria-pressed',String(n===active)));
    nodes.forEach((node,n)=>node.setAttribute('aria-pressed',String(n===active)));
    journey.querySelector('.film-date').textContent=stage[0];
    journey.querySelector('.film-detail h3').textContent=stage[1];
    journey.querySelector('.film-tags').textContent=stage[2];
    journey.querySelector('.film-description').textContent=stage[3];
    journey.querySelector('.film-count b').textContent=String(active+1).padStart(2,'0');
    placeGhost(active/(cards.length-1));
    if(scroll)manualAt=window.scrollY;
    if(scroll){
      const rect=cards[active].getBoundingClientRect(),viewport=strip.getBoundingClientRect();
      let delta=0;
      if(rect.left<viewport.left+12)delta=rect.left-viewport.left-12;
      else if(rect.right>viewport.right-12)delta=rect.right-viewport.right+12;
      if(delta)strip.scrollBy({left:delta,behavior:reduce.matches?'instant':'smooth'});
    }
  }
  cards.forEach((card,i)=>card.addEventListener('click',()=>select(i,true)));
  nodes.forEach((node,i)=>node.addEventListener('click',()=>select(i,true)));
  journey.querySelector('.film-prev').addEventListener('click',()=>select(active-1,true));
  journey.querySelector('.film-next').addEventListener('click',()=>select(active+1,true));
  strip.addEventListener('keydown',e=>{if(e.target!==strip)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(active+(e.key==='ArrowRight'?1:-1),true);cards[active].focus({preventScroll:true});}});
  // Drag with a mouse, retain ordinary native touch scrolling and click selection.
  let drag=null,suppressClick=false;
  strip.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,scroll:strip.scrollLeft,id:e.pointerId,moved:false};suppressClick=false;});
  strip.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x;
    if(!drag.moved&&Math.abs(dx)>6){drag.moved=true;strip.setPointerCapture(e.pointerId);strip.classList.add('dragging');}
    if(drag.moved){strip.scrollLeft=drag.scroll-dx;e.preventDefault();}
  });
  function endDrag(){if(drag?.moved){suppressClick=true;setTimeout(()=>suppressClick=false,0);}drag=null;strip.classList.remove('dragging');}
  strip.addEventListener('pointerup',endDrag);strip.addEventListener('pointercancel',endDrag);strip.addEventListener('pointerleave',()=>{if(drag&&!drag.moved)endDrag();});
  strip.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopImmediatePropagation();}},true);
  select(0,false);onScroll();
})();
