/* Original catalogue specimen. No upstream code or remote runtime.
   Techniques: exploded source order (dimensional-drawing); image-to-glyph
   sampling (ascii.rest); deterministic cell grammar (css-doodle). */
(() => {
  const canvas = $('specimenCanvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const sourceNames = [...new Set(data.map(row => row.source))];
  const layers = sourceNames.map(name => ({
    name, count: data.filter(row => row.source === name).length
  })).sort((a,b) => a.count-b.count);
  const github = new Set();
  for (const row of data) for (const link of [row.url,row.repo,...Object.values(row.links||{})]) {
    if (!link) continue;
    const url = new URL(link);
    if (url.hostname === 'github.com') github.add(url.pathname.split('/').slice(1,3).join('/').toLowerCase());
  }
  $('heroCount').textContent = data.length;
  $('repoCount').textContent = github.size;
  document.querySelector('[data-quick="0"] small').textContent = data.length;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tabs = [...document.querySelectorAll('[data-specimen]')];
  const modes = [
    { label:'DIMENSIONAL · SOURCE LAYERS', caption:'One layer per source · drag or rotate', name:'Dimensional Drawing', aria:'An exploded drawing of ten catalogue sources, with each layer sized by its actual resource count. Rotate to inspect.' },
    { label:'ASCII · IMAGE SAMPLING', caption:'The same source layers, sampled into glyphs', name:'ascii.rest', aria:'The exploded source layers represented as text glyphs. Rotate to inspect.' },
    { label:'PATTERN · ONE CELL PER RESOURCE', caption:'440 cells · pattern changes with rotation', name:'CSS Doodle', aria:'A deterministic pattern of one cell per catalogue resource. Rotate to vary the pattern.' }
  ];
  const palette = ['#e9ecff','#a6bafa','#758fee','#526cc9','#f6f0dc','#e5be81','#ff7452','#85c9d4','#c7cdef','#f5e1b5'];
  const ink = '#14214f';
  let mode = 0, angle = 35, spread = 1, folded = false, drag = null, frame = 0, animation = 0, foldAnimation = 0;
  let previousWidth = 0, previousHeight = 0;
  const scratch = document.createElement('canvas');
  const scratchCtx = scratch.getContext('2d', {willReadFrequently:true});
  const w = 760, h = 376;
  const line = (g, points, stroke, weight=1) => {
    g.beginPath(); points.forEach(([x,y],i) => i?g.lineTo(x,y):g.moveTo(x,y));
    g.strokeStyle=stroke;g.lineWidth=weight;g.stroke();
  };
  const poly = (g, points, fill, stroke, weight=1) => {
    g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
    if(fill){g.fillStyle=fill;g.fill()} if(stroke){g.strokeStyle=stroke;g.lineWidth=weight;g.stroke()}
  };
  function text(g, str, x,y, color='#e5e9fb', size=12, align='left') {
    g.font=`${size}px "Plex",monospace`;g.textAlign=align;g.textBaseline='middle';g.fillStyle=color;g.fillText(str,x,y);
  }
  function backdrop(g,compact=false) {
    g.fillStyle=ink;g.fillRect(0,0,w,h);
    g.strokeStyle='#253766';g.lineWidth=.6;
    g.beginPath();for(let x=20;x<w;x+=24){g.moveTo(x,0);g.lineTo(x,h)}
    for(let y=8;y<h;y+=24){g.moveTo(0,y);g.lineTo(w,y)}g.stroke();
    if(!compact)for(const [x,y] of [[18,18],[w-18,18],[18,h-18],[w-18,h-18]]) {
      line(g,[[x-5,y],[x+5,y]],'#a4b7ed');line(g,[[x,y-5],[x,y+5]],'#a4b7ed');
    }
    if(!compact){text(g,'SI / SOURCE MAP',30,29,'#c7d1ef',10);text(g,`${layers.length} SOURCES`,w-30,29,'#c7d1ef',10,'right');}
  }
  function drawStack(g, theta, base=true, compact=false) {
    if(base)backdrop(g,compact);else{g.fillStyle='#14214f';g.fillRect(0,0,w,h)}
    const a=theta*Math.PI/180, ca=Math.cos(a), sa=Math.sin(a);
    const center=[382,228-(1-spread)*36], project=(x,y,z)=>{
      const rx=x*ca-y*sa, ry=x*sa+y*ca;
      return [center[0]+rx*1.03,center[1]+ry*.54-z*.72];
    };
    const corners=(x0,y0,x1,y1,z)=>[project(x0,y0,z),project(x1,y0,z),project(x1,y1,z),project(x0,y1,z)];
    const basePlane=corners(-170,-105,170,105,-10);
    poly(g,basePlane,'#192951','#6576a9',1);
    // Construction plane, centerline and hatching.
    for(let x=-160;x<=160;x+=20)line(g,[project(x,-100,-10),project(x,100,-10)],'#344778',.7);
    for(let y=-100;y<=100;y+=20)line(g,[project(-160,y,-10),project(160,y,-10)],'#344778',.7);
    const stackTop=[];
    layers.forEach((layer,i)=>{
      const z=5+i*(6+13*spread), hw=86+Math.sqrt(layer.count)*8.4, hh=76;
      const x0=-hw,x1=hw,y0=-hh,y1=hh, shade=palette[i%palette.length];
      const P=corners(x0,y0,x1,y1,z), B=corners(x0,y0,x1,y1,z-6);
      // Draw the two outward faces that face the viewer, then the top.
      const sides=[[0,1],[1,2],[2,3],[3,0]].sort((u,v)=>((P[u[0]][1]+P[u[1]][1])-(P[v[0]][1]+P[v[1]][1])));
      sides.forEach(([u,v],j)=>{if(j>=2)poly(g,[P[u],P[v],B[v],B[u]],i===layers.length-1?'#c73e2a':'#7290ba','#15234d',.9)});
      poly(g,P,i===layers.length-1?'#f6ead0':shade,'#17254e',1.25);
      // All planes are simple data records; count controls actual width.
      const rows=Math.min(8,Math.ceil(layer.count/16));
      for(let r=0;r<rows;r++){
        const y=y0+18+r*10;
        line(g,[project(x0+14,y,z+.2),project(x1-18-(r%3)*15,y,z+.2)],i===layers.length-1?'#b3a68e':'#425d97',.75)
      }
      const tabStart=x0+Math.min(i*10,hw*.65);
      const tab=corners(tabStart,y0-14,tabStart+50,y0,z+.1);
      poly(g,tab,i===layers.length-1?'#ff6948':'#e9e9d8','#15234d',.8);
      // Legibility stays in a separate aligned annotation rail.
      stackTop.push({layer,P,z,x0,x1,y0,y1});
    });
    const top=stackTop.at(-1), T=top.z+.5;
    // Large original index glyph on the top plate, drawn as plane geometry.
    const filled=(points,color)=>poly(g,points.map(([x,y])=>project(x,y,T)),color);
    const xx=-top.x1+28, yy=-53;
    filled([[xx,yy],[xx+32,yy],[xx+32,yy+18],[xx+12,yy+18],[xx+12,yy+28],[xx+32,yy+28],[xx+32,yy+66],[xx,yy+66],[xx,yy+48],[xx+20,yy+48],[xx+20,yy+46],[xx,yy+46]],'#1b2b58');
    filled([[xx+41,yy],[xx+54,yy],[xx+54,yy+66],[xx+41,yy+66]],'#1b2b58');
    // Count marks and source layering leader lines: real values only.
    const railX=27, y1=76, dy=24;
    if(!compact)stackTop.slice().reverse().forEach(({layer,P},i)=>{
      const y=y1+i*dy, anchor=P.reduce((p,v)=>v[0]<p[0]?v:p);
      line(g,[[railX+111,y],[railX+125,y],[anchor[0]-11,anchor[1]],[anchor[0],anchor[1]]],'#7e94c6',.65);
      g.fillStyle=i===0?'#ff6848':palette[(layers.length-1-i)%palette.length];g.fillRect(railX,y-4,6,6);
      text(g,layer.name,railX+12,y,'#e1e6f4',10);
      text(g,String(layer.count).padStart(3,'0'),railX+107,y,'#fff2cd',10,'right');
    });
    const anchor=top.P.reduce((p,v)=>v[0]>p[0]?v:p);
    if(!compact)line(g,[anchor,[w-109,anchor[1]],[w-87,anchor[1]+22],[w-30,anchor[1]+22]],'#ff9577',1);
    if(!compact)text(g,`LAYER ${layers.length} / ${layers.length}`,w-30,anchor[1]+36,'#ffb19a',10,'right');
    line(g,[project(-170,105,-10),project(-170,122,-10),project(170,122,-10),project(170,105,-10)],'#8398c8',.8);
    if(!compact)text(g,`${data.length} INDEXED RESOURCES`,w-30,h-24,'#f3e7c7',11,'right');
  }
  function drawAscii(g,theta,compact=false) {
    backdrop(g,compact);
    if(!scratchCtx){drawStack(g,theta);return}
    const cols=114, rows=49;
    scratch.width=w;scratch.height=h;
    drawStack(scratchCtx,theta,false,compact);
    const pixels=scratchCtx.getImageData(0,0,w,h).data;
    const chars=' .:;+=*#%@';
    g.textBaseline='middle';g.textAlign='center';g.font='8.5px "Plex",monospace';
    for(let y=4;y<rows-3;y++)for(let x=1;x<cols-1;x++){
      const px=Math.floor((x+.5)*w/cols),py=Math.floor((y+.5)*h/rows),i=(py*w+px)*4;
      const [r,gg,b]=pixels.subarray(i,i+3);
      if(Math.abs(r-20)+Math.abs(gg-33)+Math.abs(b-79)<28)continue;
      const lum=(r*.2126+gg*.7152+b*.0722)/255;
      g.fillStyle=`rgb(${Math.min(255,r+35)},${Math.min(255,gg+35)},${Math.min(255,b+40)})`;
      g.fillText(chars[Math.min(chars.length-1,Math.floor(lum*chars.length))],px,py);
    }
    if(!compact)text(g,`${cols}×${rows} GLYPH MATRIX`,w-30,h-24,'#f3e7c7',11,'right');
  }
  const cellRows=layers.flatMap((layer,i)=>Array.from({length:layer.count},(_,j)=>({i,j})));
  function drawPattern(g,theta,compact=false) {
    backdrop(g);
    const cols=40, rows=Math.ceil(cellRows.length/cols), unit=15, ox=(w-cols*unit)/2, oy=60;
    const phase=Math.round(theta/8);
    cellRows.forEach(({i,j},n)=>{
      const x=ox+(n%cols)*unit, y=oy+Math.floor(n/cols)*unit;
      const color=palette[i%palette.length];
      const r=((j*7+i*19+phase)%4+4)%4;
      g.save();g.translate(x+unit/2,y+unit/2);g.rotate(r*Math.PI/2);
      g.fillStyle=color;g.strokeStyle=color;g.lineWidth=.85;
      if((j+i)%3===0){
        g.beginPath();g.arc(-unit*.34,-unit*.34,unit*.68,0,Math.PI/2);g.lineTo(-unit*.34,-unit*.34);g.closePath();g.fill();
        g.beginPath();g.arc(unit*.34,unit*.34,unit*.68,Math.PI,Math.PI*1.5);g.stroke();
      }else if((j+i)%3===1){
        g.strokeRect(-unit*.38,-unit*.38,unit*.76,unit*.76);g.fillRect(-unit*.38,-unit*.38,unit*.38,unit*.38);g.fillRect(0,0,unit*.38,unit*.38);
      }else{
        g.beginPath();g.moveTo(-unit*.4,unit*.4);g.lineTo(unit*.4,-unit*.4);g.lineTo(unit*.4,unit*.4);g.closePath();g.fill();
        g.beginPath();g.arc(-unit*.23,-unit*.23,unit*.15,0,Math.PI*2);g.stroke();
      }
      g.restore();
    });
    const y=oy+rows*unit+24;
    layers.forEach(({name,count},i)=>{
      const x=ox+(i%5)*120, yy=y+Math.floor(i/5)*28;
      g.fillStyle=palette[i];g.fillRect(x,yy-5,8,8);
      text(g,name,x+13,yy,'#e1e6f4',9);
      text(g,String(count),x+110,yy,'#fff2cd',10,'right');
    });
    text(g,`${cellRows.length} CELLS / ${cols} COLUMNS`,w-30,h-24,'#f3e7c7',10,'right');
  }
  function draw() {
    frame=0;
    const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
    const dpr=Math.min(devicePixelRatio||1,2);
    const width=Math.round(rect.width*dpr),height=Math.round(rect.height*dpr);
    if(width!==previousWidth||height!==previousHeight){
      canvas.width=width;canvas.height=height;previousWidth=width;previousHeight=height;
    }
    const small=rect.width<460;
    const ratio=Math.min(width/(small&&mode!==2?545:w),height/h);
    ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=ink;ctx.fillRect(0,0,width,height);
    ctx.setTransform(ratio,0,0,ratio,(width-w*ratio)/2,(height-h*ratio)/2);
    if(mode===0)drawStack(ctx,angle,true,small);else if(mode===1)drawAscii(ctx,angle,small);else drawPattern(ctx,angle,small);
    $('specimenAngle').textContent=`${Math.round(angle)}°`;
    canvas.parentElement.querySelector('.specimen-fallback').hidden=true;
  }
  function requestDraw(){if(!frame)frame=requestAnimationFrame(draw)}
  function setAngle(value,animate=true){
    const target=Math.max(-20,Math.min(70,value));cancelAnimationFrame(animation);
    if(!animate||reduced.matches){angle=target;requestDraw();return}
    const from=angle,start=performance.now();
    const update=now=>{
      const t=Math.min(1,(now-start)/240);angle=from+(target-from)*(1-Math.pow(1-t,3));draw();
      if(t<1)animation=requestAnimationFrame(update);
    };animation=requestAnimationFrame(update);
  }
  function setMode(i) {
    mode=i;
    tabs.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.specimen)===i));
    const {label,caption,name,aria}=modes[i];
    $('specimenLabel').textContent=label;
    $('specimenCaption').textContent=i===2?caption.replace('440',String(data.length)):caption;
    $('specimenResource').firstElementChild.textContent=name;canvas.setAttribute('aria-label',aria);
    $('foldSpecimen').disabled=i===2;$('foldSpecimen').style.visibility=i===2?'hidden':'';
    requestDraw();
    if(!reduced.matches&&canvas.animate)canvas.animate([{opacity:.55},{opacity:1}],{duration:260,easing:'cubic-bezier(.16,1,.3,1)'});
  }
  tabs.forEach(b=>b.onclick=()=>setMode(Number(b.dataset.specimen)));
  function setFold(on, animate=true) {
    folded=on; const target=on?0:1; cancelAnimationFrame(foldAnimation);
    $('foldSpecimen').setAttribute('aria-pressed',String(on));
    $('foldSpecimen').setAttribute('aria-label',on?'Explode source layers':'Fold specimen');
    $('foldSpecimen').title=on?'Explode source layers':'Fold source layers';
    if(!animate||reduced.matches){spread=target;requestDraw();return}
    const from=spread,start=performance.now();
    const update=now=>{
      const t=Math.min(1,(now-start)/430);
      spread=from+(target-from)*(1-Math.pow(1-t,3));draw();
      if(t<1)foldAnimation=requestAnimationFrame(update);
    };foldAnimation=requestAnimationFrame(update);
  }
  $('foldSpecimen').onclick=()=>setFold(!folded);
  $('rotateLeft').onclick=()=>setAngle(angle-10);
  $('rotateRight').onclick=()=>setAngle(angle+10);
  $('specimenResource').onclick=()=>{
    const resource=data.find(r=>r.name===modes[mode].name);if(resource)openEntry(resource);
  };
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0||e.pointerType==='touch')return;
    cancelAnimationFrame(animation);drag={id:e.pointerId,x:e.clientX,angle};canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove',e=>{if(drag&&drag.id===e.pointerId)setAngle(drag.angle+(e.clientX-drag.x)*.22,false)});
  for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,()=>{drag=null});
  new ResizeObserver(requestDraw).observe(canvas);
  requestDraw();
})();
