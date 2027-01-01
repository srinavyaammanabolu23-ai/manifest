const limit=(v,min,max)=>Math.min(max,Math.max(min,v)), unitPx=()=>board.w/1000, pageHeight=()=>board.h/unitPx();
function constrain(e){
 const min=Math.min(18,e.w/2,e.h/2);
 e.x=limit(e.x,min-e.w,1000-min);e.y=limit(e.y,min-e.h,pageHeight()-min)
}
function syncNumbers(){
 const e=getSelected();if(!e)return;
 for(const k of ['x','y','w','h','angle']){
 const input=$('num'+k);if(!input||document.activeElement===input)continue;
 input.value=Math.round((e[k]||0)*(k==='angle'?1:unitPx()))}
 $('lock').checked=!e.free;
 $('fontTray').hidden=e.type!=='text';
 $('adjust').hidden=e.type!=='photo';
 if(e.type==='text')for(const id of ['numsize','fontNumber'])$(id)?.showPoints(textPoints(e));
}
// Print presets are 300 pixels per inch. Screen canvases use CSS points.
function pixelsPerPoint(){
 const paper=['A3','A4','A5'].some(name=>{
  const [w,h]=dimensions[name];
  return (board.w===w&&board.h===h)||(board.w===h&&board.h===w)
 });
 return (paper?300:96)/72
}
function textPoints(e){return Math.max(1,Math.round(e.size*unitPx()/pixelsPerPoint()*100)/100)}
function pointControl(box,id,initial){
 const input=document.createElement('input'),menu=document.createElement('select');
 input.type='number';input.min=1;input.max=4800;input.step='any';input.id=id;input.inputMode='decimal';
 input.setAttribute('aria-label',id==='numsize'?'Toolbar font size in points':'Font size in points');
 menu.setAttribute('aria-label',id==='numsize'?'Toolbar font presets':'Font size presets');
 menu.add(new Option('Sizes',''));
 for(const n of [8,9,10,11,12,14,16,18,20,22,24,26,28,32,36,40,48,54,60,72,80,96,120,144,180,216,288])menu.add(new Option(n+' pt',n));
 box.append(input,menu);
 let last=initial,editing=null;
 input.showPoints=n=>{
  last=n;
  if(document.activeElement!==input)input.value=n;
  menu.value=String(n);if(menu.selectedIndex<0)menu.value=''
 };
 input.showPoints(initial);
 function apply(n){
  if(!Number.isFinite(n)||n<1||n>4800)return;
  input.showPoints(n);
  const e=getSelected();if(e?.type!=='text')return;
  if(editing!==e){history();editing=e}
  fontSize(e,n*pixelsPerPoint());draw();saveSoon()
 }
 menu.onchange=()=>{if(menu.value){input.value=menu.value;apply(+menu.value)}editing=null};
 input.oninput=()=>apply(input.valueAsNumber);
 input.onblur=()=>{editing=null;input.value=last};
 input.onkeydown=ev=>{if(ev.key==='Enter')input.blur()};
 return input
}
pointControl($('fontTray'),'numsize',24);
function fontSize(e,px){
 e.size=limit(px,1,20000)/unitPx();e.exact=true;
 const ctx=boardCanvas.getContext('2d');
 ctx.font=(e.italic?'italic ':'')+e.size+'px "'+e.font+'", Georgia, serif';
 const lines=e.text.split('\n');
 e.w=Math.max(e.w,Math.min(1000,Math.max(...lines.map(t=>ctx.measureText(t).width))/.92));
 let count=0;for(const line of lines){let cur='';for(const word of line.split(' ')){let t=cur?cur+' '+word:word;if(cur&&ctx.measureText(t).width>e.w*.94){count++;cur=word}else cur=t}count++}
 e.h=Math.max(e.h,count*e.size*1.2);constrain(e)
}
for(const key of ['x','y','w','h','angle']){
 const input=$('num'+key);
 input.onchange=()=>{let e=getSelected();if(!e)return;
 if(input.value!=='')mutate(()=>{let v=input.valueAsNumber;if(!Number.isFinite(v))return;if(key==='angle')e.angle=limit(v,-180,180);

 else if(key==='w'||key==='h'){
 const other=key==='w'?'h':'w',value=limit(v,1,30000)/unitPx(),ratio=value/e[key];
 if(!e.free){e[other]*=ratio;if(e.size)e.size*=ratio;if(e.frame)e.frame*=ratio}e[key]=value
 }else e[key]=v/unitPx();constrain(e)});
 syncNumbers()};
 input.onkeydown=ev=>{if(ev.key==='Enter')input.blur()}
}
$('lock').onchange=()=>{if(getSelected())mutate(()=>getSelected().free=!$('lock').checked)};
$('center').onclick=()=>{let e=getSelected();if(e)mutate(()=>{e.x=(1000-e.w)/2;e.y=(pageHeight()-e.h)/2})};
const rotateBy=(x,y,deg)=>{let t=deg*Math.PI/180;return {x:x*Math.cos(t)-y*Math.sin(t),y:x*Math.sin(t)+y*Math.cos(t)}};
function handles(e){const a=[[-1,-1],[1,-1],[-1,1],[1,1]];if(e.type==='photo')a.push([0,-1],[0,1],[1,0],[-1,0]);return a}
function corners(e){return handles(e).map(([i,j])=>{let d=rotateBy(i*e.w/2,j*e.h/2,e.angle||0);return {i,j,x:e.x+e.w/2+d.x,y:e.y+e.h/2+d.y}})}
function outline(){
 const e=getSelected();if(!e||!boardCanvas.clientWidth)return;
 const ctx=boardCanvas.getContext('2d'),u=1000/boardCanvas.clientWidth;
 ctx.save();ctx.translate(e.x+e.w/2,e.y+e.h/2);ctx.rotate((e.angle||0)*Math.PI/180);
 ctx.lineWidth=u*2;ctx.strokeStyle='#8241cb';ctx.strokeRect(-e.w/2,-e.h/2,e.w,e.h);
 ctx.fillStyle='white';for(const [i,j] of handles(e)){ctx.beginPath();ctx.arc(i*e.w/2,j*e.h/2,u*6,0,7);ctx.fill();ctx.stroke()}ctx.restore()
}
function handleAt(p){const e=getSelected();if(!e)return;const dist=c=>Math.hypot(c.x-p.x,c.y-p.y);return corners(e).sort((a,b)=>dist(a)-dist(b)).find(c=>dist(c)<13000/boardCanvas.clientWidth)}
let gesture=null;
boardCanvas.onpointerdown=ev=>{
 if(gesture||!board)return;ev.preventDefault();const p=point(ev),corner=handleAt(p),e=corner?getSelected():[...board.elements].reverse().find(o=>hit(o,p));
 selected=e?.id||null;
 if(e){gesture={id:ev.pointerId,p,corner,start:{...e}};boardCanvas.setPointerCapture(ev.pointerId)}
 if(e?.type==='text')switchPanel('text');else if(e?.type==='photo')adjustPhoto();else if(['adjust','text'].includes(panelName)||replaceMode)switchPanel('photos');
 draw()
};
boardCanvas.onpointermove=ev=>{
 const p=point(ev);if(!gesture){let h=handleAt(p);boardCanvas.style.cursor=!h?'grab':!h.i?'ns-resize':!h.j?'ew-resize':h.i===h.j?'nwse-resize':'nesw-resize';return}
 if(gesture.id!==ev.pointerId)return;
 const e=getSelected(),{start:s,corner:c}=gesture;
 if(!e||s.id!==e.id)return;
 let dx=p.x-gesture.p.x,dy=p.y-gesture.p.y;
 if(!gesture.changed){if(Math.hypot(dx,dy)<2)return;history();gesture.changed=true}
 if(!c){e.x=s.x+dx;e.y=s.y+dy}
 else{
 const d=rotateBy(dx,dy,-s.angle);
 let w=Math.max(5,s.w+d.x*c.i),h=Math.max(5,s.h+d.y*c.j);
 if(!c.i||!c.j)e.free=true;else if(!s.free&&!ev.shiftKey){let ratio=Math.max(5/Math.min(s.w,s.h),(w*s.w+h*s.h)/(s.w*s.w+s.h*s.h));w=s.w*ratio;h=s.h*ratio}
 const offset=rotateBy((w-s.w)*c.i/2,(h-s.h)*c.j/2,s.angle);
 e.x=s.x+(s.w-w)/2+offset.x;e.y=s.y+(s.h-h)/2+offset.y;
 e.w=w;e.h=h;if(s.size)e.size=s.size*w/s.w;if(s.frame)e.frame=s.frame*w/s.w
 }
 constrain(e);draw()
};
boardCanvas.onpointerup=boardCanvas.onpointercancel=boardCanvas.onlostpointercapture=ev=>{if(ev.type==="pointerup"&&gesture&&!gesture.changed&&getSelected()?.tile&&gesture.start.id===selected)toggleGoal(getSelected().goalId);if(gesture?.changed){saveSoon();if(gesture.corner&&panelName==='adjust')adjustPhoto()}gesture=null};
function adjustPhoto(){
 let e=getSelected();if(e?.type!=='photo')return;
 panelName='adjust';replaceMode=false;document.querySelectorAll('[data-panel]').forEach(t=>t.classList.remove('active'));
 const p=$('panel');p.innerHTML='<h3>Adjust photo</h3><p>Drag a side to reshape or a corner to resize. Replace photo keeps this frame in place.</p><div class="swapActions"></div><h4>Frame size</h4><div class="ratios"></div><h4>Image inside frame</h4><div class="modes"></div><p class="explain"></p><div class="frames"></div><h4>Photo finish</h4><div class="finishes"></div><h4>Fine adjustments</h4><p>Use the crop sliders to move the visible part of a zoomed or cropped photo.</p>';p.scrollTop=0;
 function action(holder,name,fn){let b=document.createElement('button');b.textContent=name;b.onclick=()=>{if(e===getSelected()){mutate(fn);adjustPhoto()}};p.querySelector(holder).append(b);return b}
 for(const [label,id] of [['From device','upload'],['From library','changePhoto']]){
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>$(id).click();p.querySelector('.swapActions').append(b)}
 for(const [name,r] of [['Square 1:1',1],['Portrait 4:5',.8],['Tall 9:16',9/16],['Wide 16:9',16/9]]){
 const b=action('.ratios',name,()=>{const w=Math.min(1000,pageHeight()*r,Math.sqrt(e.w*e.h*r)),h=w/r;
 e.x=limit(e.x+(e.w-w)/2,0,1000-w);e.y=limit(e.y+(e.h-h)/2,0,pageHeight()-h);
 Object.assign(e,{w,h,free:false,zoom:1,panX:0,panY:0})});b.classList.toggle('chosen',Math.abs(e.w/e.h-r)<.002)}
 for(const [mode,info] of Object.entries({Fill:'Crops the edges to fill the frame. Adjust the crop below.',Fit:'Keeps the whole photo with cream margins. Use a plain frame for all four corners.',Stretch:'Matches the frame exactly. This can change how people and objects look.'})){
 const b=action('.modes',mode,()=>Object.assign(e,{fit:mode,zoom:1,panX:0,panY:0}));if((e.fit||'Fill')===mode){b.classList.add('chosen');p.querySelector('.explain').textContent=info}}
 action('.frames','Original ratio',()=>{let im=e.src?getUpload(e.src):null;const r=im?.naturalWidth?im.naturalWidth/im.naturalHeight:1;const w=Math.min(e.w,pageHeight()*r,1000);e.x+=(e.w-w)/2;e.y+=(e.h-w/r)/2;Object.assign(e,{w,h:w/r,zoom:1,panX:0,panY:0,free:false});constrain(e)});
 action('.frames','Fill canvas',()=>Object.assign(e,{x:0,y:0,w:1000,h:pageHeight(),angle:0,frame:0,mask:'Plain',fit:'Fill',zoom:1,panX:0,panY:0}));
 for(const mask of ['Plain','Polaroid','Rounded','Oval','Arch','Postage']){let b=action('.finishes',mask,()=>{e.mask=mask;e.frame=mask==='Polaroid'?Math.min(e.w,e.h)*.05:0});b.classList.toggle('chosen',(e.mask||(e.frame?'Polaroid':'Plain'))===mask)}
 for(const [key,label,min,max] of [['zoom','Crop zoom',100,400],['panX','Horizontal crop',-100,100],['panY','Vertical crop',-100,100],['opacity','Opacity',5,100],['brightness','Brightness',30,170],['saturation','Saturation',0,200]]){
 const l=document.createElement('label'),r=document.createElement('input'),out=document.createElement('output');r.type='range';r.min=min;r.max=max;r.setAttribute('aria-label',label);r.value=key==='zoom'?(e.zoom||1)*100:e[key]??(key.startsWith('pan')?0:100);
 out.textContent=r.value+'%';l.append(label,out,r);p.append(l);let editing=false;
 r.oninput=()=>{if(e!==getSelected())return;if(!editing)history();editing=true;e[key]=+r.value/(key==='zoom'?100:1);out.textContent=r.value+'%';draw();saveSoon()};r.onchange=()=>editing=false
 }
 action('.frames','Reset effects',()=>Object.assign(e,{opacity:100,saturation:100,brightness:100,frame:0,mask:'Plain',fit:'Fill',zoom:1,panX:0,panY:0}));
 let another=document.createElement('button');another.textContent='Add another';another.onclick=()=>{replaceId=null;$('fileInput').click()};p.querySelector('.frames').append(another)
}
$('adjust').onclick=adjustPhoto;
document.addEventListener('keydown',ev=>{
 if(!board||!getSelected()||document.querySelector('dialog[open]')||ev.target.matches('input,textarea,select'))return;
 if(getSelected()?.tile&&ev.key.toLowerCase()==='d')return;if((ev.metaKey||ev.ctrlKey)&&ev.key.toLowerCase()==='d'){ev.preventDefault();$('duplicate').click();return}
 const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[ev.key];if(!d)return;ev.preventDefault();const e=getSelected(),step=(ev.shiftKey?10:1)/unitPx();mutate(()=>{e.x+=d[0]*step;e.y+=d[1]*step;constrain(e)})
});

const dropZone=document.querySelector('.canvaswrap')
dropZone.ondragover=ev=>{ev.preventDefault();dropZone.classList.add('dropping')}
dropZone.ondragleave=()=>dropZone.classList.remove('dropping')
dropZone.ondrop=ev=>{ev.preventDefault();dropZone.classList.remove('dropping');const files=Array.from(ev.dataTransfer.files).filter(f=>f.type.startsWith('image/'));if(files.length)importFiles(files);else toast('Drop a saved photo file here.')}
document.addEventListener('paste',ev=>{
 if(!board||ev.target.matches('input,textarea,select')||document.querySelector('dialog[open]'))return;
 const files=Array.from(ev.clipboardData.files).filter(f=>f.type.startsWith('image/'));if(files.length){ev.preventDefault();importFiles(files)}
})

let preparedFile=null;
function updateExport(){
 preparedFile=null;$('exportNote').textContent='';
 $('doubleSize').disabled=board.w*board.h*4>16000000||Math.max(board.w,board.h)>4000;
 if($('doubleSize').disabled&&$('quality').value==='2')$('quality').value='1';
 const q=+$('quality').value;
 $('exportResolution').textContent=Math.round(board.w*q)+' × '+Math.round(board.h*q)+' pixels';
 const small=board.elements.some(e=>{
 if(e.type!=='photo')return false;
 const src=e.src?getUpload(e.src):e.photo<12?sheet:sheets[Math.floor((e.photo-12)/16)];
 const w=src.naturalWidth/(e.src?1:4),h=src.naturalHeight/(e.src?1:e.photo<12?3:4);
 return (e.fit==='Fit'?Math.min:Math.max)(e.w/w,e.h/h)*unitPx()*q*(e.zoom||1)>1.05
 });
 $('sharpness').textContent=small?'Some photos will be enlarged and may look soft. For a sharper print, replace them with larger originals.':'For the sharpest photos, use original files from your camera.';
 $('share').hidden=!navigator.canShare?.({files:[new File(['x'],'board.png',{type:'image/png'})]});
 $('share').textContent='Share or save to Photos'
}
$('exportButton').onclick=()=>{updateExport();$('exportModal').showModal()};
$('quality').onchange=$('format').onchange=updateExport;
async function prepareImage(){
 if(preparedFile)return preparedFile;
 const q=+$('quality').value,format=$('format').value,canvas=document.createElement('canvas');
 canvas.width=Math.round(board.w*q);canvas.height=Math.round(board.h*q);
 await Promise.allSettled(board.elements.filter(e=>e.font).map(e=>document.fonts.load((e.italic?'italic ':'')+'32px "'+e.font+'"')));
 await document.fonts.ready;
 await Promise.all(board.elements.filter(e=>e.type==='photo').map(e=>(e.src?getUpload(e.src):e.photo>=12?sheets[Math.floor((e.photo-12)/16)]:sheet).decode()));
 render(canvas,board);
 const blob=await new Promise(r=>canvas.toBlob(r,'image/'+format,.99));
 canvas.width=canvas.height=1;
 if(!blob)throw Error('Encoding failed');
 const name=(board.name.replace(/[^a-z0-9 -]/gi,'').trim()||'manifest-vision-board')+'.'+(format==='jpeg'?'jpg':'png');
 return preparedFile=new File([blob],name,{type:blob.type})
}
async function saveImage(share){
 const controls=['share','download','format','quality'].map($);
 controls.forEach(b=>b.disabled=true);$('exportNote').textContent='Preparing your image…';
 try{
 const file=preparedFile||await prepareImage();
 if(share){
 if(!navigator.canShare?.({files:[file]})){$('exportNote').textContent='Use Download image to save this format.';return}
 if(navigator.userActivation&&!navigator.userActivation.isActive){$('exportNote').textContent='Your image is ready. Tap Share again to save it.';return}
 await navigator.share({files:[file]})
 }else{
 const a=document.createElement('a'),url=URL.createObjectURL(file);a.href=url;a.download=file.name;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
 }
 $('exportModal').close();toast(share?'Image shared.':'Image ready. Check your downloads.')
 }catch(err){$('exportNote').textContent=err.name==='AbortError'?'':share?'Sharing unavailable. Use Download image.':'Unable to create this image. Try a smaller size or check the photos.'}
 finally{controls.forEach(b=>b.disabled=false)}
}
$('download').onclick=()=>saveImage(false);
$('share').onclick=()=>saveImage(true);
