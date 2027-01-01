'use strict';
const $=id=>document.getElementById(id), uid=()=>crypto.randomUUID?.()||Date.now()+'-'+Math.random(), clone=x=>({...x,goals:x.goals?.map(g=>({...g,notes:{...g.notes}})),elements:x.elements?.map(e=>({...e}))});
const photos=['Dream destinations','Career dreams','Healthy habits','Adventure','Dream home','Travel plans','Little joys','Savings goals','Learning','Self-care','City escapes','Peaceful moments'];
const launch=[
['The Dream Life','Lifestyle','#f9efdf','#684632','Home, freedom & everyday joy'],
['Ambitious Era','Career','#f9f7ef','#221f1d','Career, finances & confidence'],
['Soft Life','Lifestyle','#ffe3eb','#9e3554','Rest, beauty & self-care'],
['Growth & Gratitude','Growth','#e8ecdf','#2b4936','Wellness, habits & reflection'],
['A Year of Adventures','Travel','#fff2d4','#15537e','Travel, discovery & new experiences'],
['Intentional Living','Minimal','#f5f4f1','#262624','Simplicity, purpose & balance']
].map(([name,cat,bg,ink,title],theme)=>({name,cat,bg,ink,title,theme,outer:bg}));
const names='Paris mornings|Breakfast in bed|Wildflower walk|Poolside|Sunlit home|Peonies|Friendship|Palm sunrise|Manhattan|Career confidence|Office desk|Boardroom|Architecture|Leather accessories|Skyline|Focus|Tulips|Ballet|Matcha|Blush bedroom|Garden arch|Satin ribbon|Strawberry cake|Pink waves|Sunlit forest|Yoga|Journal|Daisies|Seedlings|Tea ritual|Mountain path|Reading|Amalfi coast|Lisbon|Window seat|Balloons|Road trip|Beach umbrellas|Swiss train|Camera|Quiet home|Book and coffee|Beach walk|Archway|Books|Linen|Still water|City style'.split('|');
const sheets=Array.from({length:8},(_,i)=>{const im=new Image();im.src='assets/collection'+i+'.webp';return im});
function bespoke(t,w,h){
 const a=[],ink=t.ink,base=12+t.theme*8;
 function paper(x,y,b,d,c,angle=0){a.push(shapeEl('rect',x,y,b,d,c,angle))}
 function photo(i,x,y,b,d,angle=0,frame=0){a.push({...photoEl(base+i,x,y,b,d,angle),frame})}
 function words(s,x,y,b,d,size,font='Georgia',italic=false,c=ink,angle=0){a.push({...textEl(s,x,y,b,d,c,font,size,angle),italic})}
 function tape(x,y,angle,c='#e9d1a7'){paper(x,y,160,37,c,angle)}
 function star(x,y,c){a.push(shapeEl('star',x,y,68,82,c,6))}
 switch(t.theme){
 case 0:
 photo(0,0,0,600,566);photo(3,599,0,401,360);photo(1,599,360,401,355);photo(2,0,565,410,485);photo(4,409,697,591,390);photo(6,0,1049,570,351);photo(7,570,1086,430,314);
 photo(5,360,277,280,270,9,14);tape(440,265,14);
 paper(105,556,795,222,'#fffbef',-3);words('the dream life',115,557,775,145,101,'Georgia',true,ink,-3);words('M Y   V I S I O N   •   2 0 2 7',150,691,690,59,25,'Arial',false,ink,-3);star(63,526,'#e9b357');star(848,690,'#e9b357');break;
 case 1:
 words('A M B I T I O U S',26,15,948,136,100);paper(35,158,930,4,ink);photo(1,35,188,549,704);photo(0,605,188,360,340);photo(2,605,550,360,342);
 paper(35,906,930,150,ink);words('Own the room.',38,906,924,150,93,'Georgia',true,'#fff7ef');photo(5,35,1074,300,295);photo(3,350,1074,300,295);photo(7,665,1074,300,295);
 paper(368,745,328,117,'#e59967');words('MY ERA',368,745,328,117,61,'Arial');break;
 case 2:
 photo(0,0,0,510,438);photo(3,510,0,490,438);photo(7,0,438,1000,590);photo(6,0,1028,320,372);photo(4,320,1028,367,372);photo(1,687,1028,313,372);
 photo(5,70,305,353,395,-8,18);photo(2,590,706,345,350,9,15);tape(145,282,-12,'#ffd4df');tape(715,697,7,'#ffeedd');
 paper(121,608,758,187,'#ffedf1',-3);words('soft life',120,593,760,207,155,'Georgia',true,ink,-3);paper(80,846,476,98,'#fff1e7',-6);words('make time for joy',80,846,476,98,48,'Georgia',true,ink,-6);a.push(shapeEl('heart',794,541,106,118,'#d4557a',14));break;
 case 3:
 photo(0,32,30,936,426);photo(1,34,481,453,408);photo(3,513,481,454,408);photo(4,32,916,295,452);photo(2,349,916,301,452);photo(6,671,916,297,452);
 paper(101,298,798,249,'#f7f4e7');words('growth &',116,298,768,111,81);words('gratitude',116,395,768,144,106,'Georgia',true);paper(210,845,580,97,'#334f40');words('N O T I C E   T H E   G O O D',210,845,580,97,29,'Arial',false,'#fffefa');break;
 case 4:
 photo(3,0,0,1000,632);photo(5,0,632,517,768);photo(1,517,632,483,386);photo(4,517,1018,483,382);photo(0,39,266,432,400,-9,17);photo(2,536,371,398,351,9,18);tape(155,250,-15);tape(675,362,11);
 paper(47,685,905,193,'#fff8dc',-3);words('A year of',55,684,890,76,47,'Georgia',true,ink,-3);words('ADVENTURES',50,741,900,127,109,'Georgia',false,ink,-3);photo(6,239,941,370,347,8,14);tape(349,927,12,'#f2bc63');star(39,832,'#f7ba37');break;
 case 5:
 photo(0,56,56,532,582);photo(3,610,56,334,277);photo(1,610,355,334,283);words('Intentional',55,664,890,149,130);words('living',55,796,890,118,93,'Georgia',true);
 paper(56,929,888,3,ink);photo(2,56,962,335,319);photo(6,413,962,531,319);words('L E S S   •   B U T   B E T T E R',56,1295,888,85,26,'Arial');break;
 }
 const factor=h/w/1.4;
 for(const e of a){e.y*=factor;e.h*=factor;if(e.size)e.size*=Math.min(1,factor);if(e.frame)e.frame*=Math.min(1,factor)}
 return {id:uid(),name:t.name,w,h,bg:t.bg,elements:a}
}

photos.push(...names,...'Leadership|Paris at night|Graduation|Entrepreneurship|Luxury SUV|Takeoff|Business|Celebration|Passport|Savings|Penthouse|London|Runner|Toast|Team|City lights|Atlas|Concert|Trail|Blossom|Sailing|Berries|Vinyl|Highway|Picnic|Together|Garden|Bicycle|Cliffside|Interiors|Vintage camera|Island|Cherry ribbon|Mary Janes|Marigolds|Iced latte|Pottery|Poolside afternoon|Painting|Sunlit cat|Temple sunrise|Kerala|Jaipur|Lanterns|Vinyl records|Yellow car|Train journal|Dawn'.split('|'));launch.unshift(...stories);
photos.push(...'Pink terrace|Ballet slippers|Perfume|Rose mirror|Manhattan towers|Fashion designer|Microphone|High heels|Fern forest|Seedling|Potting bench|Chamomile|Santorini|Italian scooter|Turquoise bay|Picnic lemons|University library|Graduation cap|Study desk|Lavender books|Sunrise Pilates|Smoothie bowl|Yoga mat|Running shoes|Dream villa|Gold coins|Home keys|Savings planner|Cherries|Picnic friends|Ice cream|Flower market'.split('|'));
const templates=[
 {name:'Soft dreams',cat:'Lifestyle',bg:'#f9e8ed',outer:'#f9dce7',ink:'#9c536e',title:'becoming me',edition:0},
 {name:'Big energy',cat:'Career',bg:'#fff4d3',outer:'#fce5a9',ink:'#a15e26',title:'DREAM BIG',edition:1},
 {name:'Fresh starts',cat:'Growth',bg:'#eaf4e5',outer:'#d7ebd2',ink:'#467553',title:'good things grow',edition:2},
 {name:'Somewhere new',cat:'Travel',bg:'#e4f1fb',outer:'#d5e7fc',ink:'#416e96',title:'places to go',edition:3},
 {name:'My next chapter',cat:'Education',bg:'#eee5f9',outer:'#e4d5fa',ink:'#76549b',title:'keep learning',edition:4},
 {name:'At my own pace',cat:'Wellness',bg:'#ffeadc',outer:'#fcdcc8',ink:'#9d604d',title:'slow & steady',edition:5},
 {name:'Abundant days',cat:'Finances',bg:'#123e36',outer:'#d1efe3',ink:'#3b7864',title:'build my future',edition:6},
 {name:'The little joys',cat:'Lifestyle',bg:'#fff1d8',outer:'#fce5ba',ink:'#a75470',title:'more of this',edition:7}
];
templates.unshift(...launch);
const dimensions={A3:[3508,4961],A4:[2480,3508],A5:[1748,2480],Mobile:[1080,1920],Desktop:[1920,1080],Square:[1080,1080],Custom:[1200,1600]};
const palette=['#ffffff','#fff4f7','#f7e8f9','#fce7cf','#e5f4e7','#dcecfb','#fff6d9','#e8ddf8','#d83f76','#ee735a','#278d9d','#8254b7'];
const sheet=new Image();sheet.src='assets/inspiration.webp';let sheetReady=false;const uploadCache=new Map();
function sprite(el,i){if(i>=12){let n=i-12;el.style.backgroundImage='url('+sheets[Math.floor(n/16)].src+')';el.style.backgroundSize='400% 400%';el.style.backgroundPosition=(n%4)*100/3+'% '+Math.floor(n%16/4)*100/3+'%';return}el.style.backgroundPosition=(i%4)*100/3+'% '+Math.floor(i/4)*50+'%'}
document.querySelectorAll('[data-photo]').forEach(el=>sprite(el,+el.dataset.photo));
function textEl(text,x,y,w,h,color,font='Georgia',size=52,angle=0){return {id:uid(),type:'text',text,x,y,w,h,color,font,size,angle}}
function photoEl(n,x,y,w,h,angle=0){return {id:uid(),type:'photo',photo:n,x,y,w,h,angle,scale:100}}
function shapeEl(shape,x,y,w,h,color,angle=0){return {id:uid(),type:'shape',shape,x,y,w,h,color,angle}}
function templateBoard(t,w=2480,h=3508){if(t?.dense)return collage(t,w,h);if(t?.theme!==undefined)return bespoke(t,w,h);const els=[];if(!t)return {id:uid(),name:'My vision board',w,h,bg:'#fffdfb',elements:els};return edition(t,w,h);
}
function cover(ctx,img,sx,sy,sw,sh,x,y,w,h,e){
 const z=e.zoom||1,fit=e.fit||'Fill',scale=(fit==='Fit'?Math.min:Math.max)(w/sw,h/sh);
 let dw=(fit==='Stretch'?w:sw*scale)*z,dh=(fit==='Stretch'?h:sh*scale)*z;
 if(fit==='Fit'){ctx.fillStyle='#fffbf5';ctx.fillRect(x,y,w,h)}
 const dx=(e.panX||0)*Math.abs(dw-w)/200,dy=(e.panY||0)*Math.abs(dh-h)/200;
 ctx.drawImage(img,sx,sy,sw,sh,dx-dw/2,dy-dh/2,dw,dh)
}
function getUpload(src){if(!uploadCache.has(src)){const im=new Image();im.onload=()=>{if(board)draw()};im.src=src;uploadCache.set(src,im)}return uploadCache.get(src)}
function render(canvas,b,sel=null){const ctx=canvas.getContext('2d'),H=1000*b.h/b.w;ctx.setTransform(canvas.width/1000,0,0,canvas.height/H,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";backdrop(ctx,b,H);
 for(const e of b.elements){ctx.save();ctx.translate(e.x+e.w/2,e.y+e.h/2);ctx.rotate((e.angle||0)*Math.PI/180);let x=-e.w/2,y=-e.h/2;
 if(e.type==='photo'){ctx.globalAlpha=(e.opacity??100)/100;if(e.frame){ctx.fillStyle='#fffdf9';let f=e.frame;ctx.fillRect(x-f,y-f,e.w+2*f,e.h+3*f)}ctx.save();imagePath(ctx,e,x,y);if(e.brightness||e.saturation!=null)ctx.filter='brightness('+(e.brightness??100)+'%) saturate('+(e.saturation??100)+'%)';if(e.src){const im=getUpload(e.src);if(im.complete&&im.naturalWidth)cover(ctx,im,0,0,im.naturalWidth,im.naturalHeight,x,y,e.w,e.h,e)}else if(e.photo>=12){const n=e.photo-12,im=sheets[Math.floor(n/16)],cw=im.naturalWidth/4,ch=im.naturalHeight/4;if(cw)cover(ctx,im,n%4*cw+1,Math.floor(n%16/4)*ch+1,cw-2,ch-2,x,y,e.w,e.h,e)}else if(sheetReady){let cw=sheet.naturalWidth/4,ch=sheet.naturalHeight/3;cover(ctx,sheet,e.photo%4*cw,Math.floor(e.photo/4)*ch,cw,ch,x,y,e.w,e.h,e)}ctx.restore()}
 else if(e.type==='shape'&&!['circle','star','rect','heart'].includes(e.shape))ornament(ctx,e);else if(e.type==='shape'){ctx.fillStyle=e.color||'#f6c1d9';ctx.beginPath();if(e.shape==='circle')ctx.ellipse(0,0,e.w/2,e.h/2,0,0,Math.PI*2);else if(e.shape==='heart'){ctx.moveTo(0,e.h*.45);ctx.bezierCurveTo(-e.w*.65,-e.h*.05,-e.w*.45,-e.h*.65,0,-e.h*.21);ctx.bezierCurveTo(e.w*.45,-e.h*.65,e.w*.65,-e.h*.05,0,e.h*.45)}else if(e.shape==='star'){for(let i=0;i<8;i++){let a=-Math.PI/2+i*Math.PI/4,r=i%2?.23:.5;ctx.lineTo(Math.cos(a)*e.w*r,Math.sin(a)*e.h*r)}ctx.closePath()}else{ctx.rect(x,y,e.w,e.h)}ctx.fill()}
 else if(e.tile)paintTile(ctx,e,b,x,y);else lettering(ctx,e,x,y);if(!e.tile&&e.goalId&&b.goals?.some(g=>g.id===e.goalId&&g.done))stamp(ctx,e,x,y);
 ctx.restore();
 }}
let board=null,selected=null,pendingTemplate=null,pendingPhoto=null,chosen='A4',resizing=false,undoStack=[],redoStack=[],panelName='photos',changed=false;const boardCanvas=$('board');
function draw(){if(!board)return;goalCount();const H=1000*board.h/board.w;const scale=Math.min(1.15,1200/Math.max(1000,H));boardCanvas.width=Math.round(1000*scale);boardCanvas.height=Math.round(H*scale);render(boardCanvas,board,selected);$('dimensions').textContent=board.w+' × '+board.h+' px';$('selection').hidden=!getSelected();const e=getSelected();$('remove').hidden=!!e?.tile;$('duplicate').hidden=!!e?.tile;$('changePhoto').hidden=e?.type!=='photo';$('upload').title=e?.type==='photo'?'Replace selected photo. Tap empty space to add a new photo.':'Add one or more images';$('photoHint').hidden=e?.type!=='photo';if($('upload').dataset.mode!==(e?.type||'')){$('upload').dataset.mode=e?.type||'';$('upload').innerHTML=e?.type==='photo'?'<span>↑</span>Replace photo':'<span>↑</span>Upload images'}if(!e&&['adjust','text','tile'].includes(panelName))switchPanel('photos');if(e){$('selectedLabel').textContent=e.type==='photo'?'Photo':e.type==='text'?'Text':'Element';syncNumbers();outline();$('colorControl').hidden=e.type==='photo';if(e.color)$('elementColor').value=e.color;}}
function getSelected(){return board?.elements.find(e=>e.id===selected)}
function history(){undoStack.push(clone(board));if(undoStack.length>50)undoStack.shift();redoStack=[]}
function mutate(fn){if(!board)return;history();fn();draw();saveSoon()}
function add(e){mutate(()=>{board.elements.push(e);selected=e.id});}
function addPhoto(n,src){const H=pageHeight(),im=src?getUpload(src):null,r=im?im.naturalWidth/im.naturalHeight:1,w=Math.min(650,H*.65*r),h=w/r;let e=photoEl(n,(1000-w)/2,(H-h)/2,w,h);if(src)e.src=src;add(e);adjustPhoto()}
function addText(t){let H=1000*board.h/board.w;add(textEl(t,170,H*.4,660,Math.min(170,H*.35),'#513f60','Georgia',54));switchPanel('text')}
function setFilter(cat){document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b.dataset.cat===cat));activeFilter=cat;renderTemplates()}
let activeFilter='All';
let expanded=true;const filters=['All','Lifestyle','Career','Travel','Growth','Minimal','Wellness','Education','Finances'];
filters.forEach((f,i)=>{let b=document.createElement('button');b.className='filter'+(i===0?' active':'');b.dataset.cat=f;b.textContent=f;b.onclick=()=>setFilter(f);$('filters').append(b)});
let queued=false;function queuePreviews(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;if(!board)renderTemplates();else draw()})}
function renderTemplates(){const q=$('search').value.trim().toLowerCase();$('templateGrid').replaceChildren();const short=!q&&activeFilter==='All'&&!expanded;$('more').hidden=!!q||activeFilter!=='All';$('more').textContent=expanded?'Show fewer templates':'More templates';(short?launch:templates).filter(t=>(activeFilter==='All'||t.cat===activeFilter)&&(!q||(t.name+' '+t.cat+' '+t.title).toLowerCase().includes(q))).forEach(t=>{const b=document.createElement('button');b.className='templateCard';const p=document.createElement('div');p.className='preview';p.style.background=t.outer;const c=document.createElement('canvas');if(t.dense){b.classList.add('story');c.width=1056;c.height=594;render(c,templateBoard(t,1920,1080))}else{c.width=390;c.height=552;render(c,templateBoard(t))}p.append(c);const name=document.createElement('strong');name.textContent=t.name;const cat=document.createElement('small');cat.textContent=t.dense||t.theme!==undefined?t.title:t.cat+' · '+t.title;b.append(p,name,cat);b.onclick=()=>openSetup(t);$('templateGrid').append(b)});if(!$('templateGrid').children.length){$('templateGrid').innerHTML='<p>No templates found. Try a different search.</p>'}}
$('search').oninput=renderTemplates;
photos.slice(0,12).forEach((p,i)=>{const el=document.createElement('button');el.className='photo photoPin';el.title='Create with '+p;el.setAttribute('aria-label','Create with '+p);sprite(el,i);const span=document.createElement('span');span.textContent=p;el.append(span);el.onclick=()=>{openSetup(null);pendingPhoto=i;$('setupTitle').textContent='Start with a photo';$('setupHint').textContent='Choose a size, then drag your photo into place.'};$('photoGrid').append(el)});
$('more').onclick=()=>{expanded=!expanded;renderTemplates()};for(const im of sheets){im.onload=()=>{queuePreviews()};im.onerror=()=>toast('Photo collection unavailable. Please reload.')};sheet.onload=()=>{sheetReady=true;queuePreviews()};sheet.onerror=()=>{renderTemplates();toast('Inspiration photos could not load. Upload your own photos instead.')};renderTemplates();
const sizeLabels={A3:'Print large',A4:'Print standard',A5:'Journal',Mobile:'9:16',Desktop:'16:9',Square:'1:1',Custom:'Your size'};
Object.keys(dimensions).forEach(s=>{let b=document.createElement('button');b.type='button';b.className='sizeOption';b.dataset.size=s;b.innerHTML='<span>'+s+'</span><small>'+sizeLabels[s]+'</small>';b.onclick=()=>{chosen=s;updateSizes()};$('sizes').append(b)});
function updateSizes(){$('orientation').parentElement.hidden=['Mobile','Desktop','Square','Custom'].includes(chosen);document.querySelectorAll('.sizeOption').forEach(b=>b.classList.toggle('active',b.dataset.size===chosen));$('customSize').hidden=chosen!=='Custom';$('orientation').disabled=['Mobile','Desktop','Square','Custom'].includes(chosen)}
function openSetup(t=null,resize=false){if(board&&!resize)saveNow();pendingTemplate=t;pendingPhoto=null;resizing=resize;chosen=resize?'Custom':t?.dense?'Desktop':'A4';if(resize){$('customW').value=board.w;$('customH').value=board.h}$('setupTitle').textContent=resize?'Adjust canvas size':t?t.name:'Start a blank board';$('setupHint').textContent=resize?'Changing the canvas changes the shape of the frames.':t?'Select a photo on your board to replace it in the same frame.':'Pick a size or enter custom dimensions. Add photos from your device, drag files in or paste copied images.';$('confirmSize').textContent=resize?'Apply size':'Start creating';updateSizes();$('setupModal').showModal()}
$('blank').onclick=$('start').onclick=$('navCreate').onclick=()=>openSetup();$('sizeButton').onclick=()=>openSetup(null,true);
$('confirmSize').onclick=()=>{let [w,h]=dimensions[chosen];if(chosen==='Custom'){w=Number($('customW').value);h=Number($('customH').value);if(!Number.isInteger(w)||!Number.isInteger(h)||w<100||h<100||w>6000||h>6000||w*h>36000000){toast('Choose dimensions between 100 and 6000 pixels.');return}}else if(['A3','A4','A5'].includes(chosen)&&$('orientation').value==='Landscape')[w,h]=[h,w];$('setupModal').close();
 if(resizing){mutate(()=>{let r=(h/w)/(board.h/board.w);board.elements.forEach(e=>{e.y*=r;e.h*=r});board.w=w;board.h=h});if(getSelected()?.type==='photo')adjustPhoto();return}
 board=pendingTemplate?.kind?special(pendingTemplate,w,h):templateBoard(pendingTemplate,w,h);openEditor();if(pendingPhoto!==null)addPhoto(pendingPhoto);};
function openEditor(){focusView(false);document.body.classList.add('editing');uploadCache.clear();selected=null;undoStack=[];redoStack=[];$('homeView').hidden=true;$('editorView').hidden=false;$('boardName').value=board.name;window.scrollTo(0,0);switchPanel('photos');draw();saveSoon();location.hash='studio';if(board.kind==='bingo')tilePanel();else if(board.kind==='compare')$('panel').querySelector('p').textContent='Select the left photo for Before or the right for After. Choose From device to replace just that photo.'}
function goHome(){focusView(false);saveNow();document.body.classList.remove('editing');uploadCache.clear();undoStack=[];redoStack=[];$('editorView').hidden=true;$('homeView').hidden=false;board=null;selected=null;location.hash='home';queuePreviews()}
$('backHome').onclick=goHome;document.querySelectorAll('a[href="#home"],a[href="#templates"]').forEach(a=>a.addEventListener('click',()=>{if(board)goHome()}));
$('boardName').onchange=()=>{if(board){board.name=$('boardName').value.trim()||'My vision board';saveSoon()}};
function switchPanel(name){if(name==='text'&&getSelected()?.tile)return tilePanel();panelName=name;document.querySelectorAll('[data-panel]').forEach(b=>b.classList.toggle('active',b.dataset.panel===name));replaceMode=false;const p=$('panel');p.replaceChildren();p.scrollTop=0;const title=document.createElement('h3');title.textContent={photos:'Inspiration',upload:'Your photos',text:'Express yourself',quotes:'Words to live by',elements:'Little details',style:'Your palette'}[name];p.append(title);
 const btn=(t,fn)=>{const b=document.createElement('button');b.textContent=t;b.onclick=fn;p.append(b);return b};
 if(name==='photos'){const grid=document.createElement('div');grid.className='miniGrid';const tip=document.createElement('p'),search=document.createElement('input'),empty=document.createElement('p');tip.textContent=getSelected()?.type==='photo'?'Pick a photo here to add a new layer. Use Swap photo to replace the outlined image.':'Upload, drop or paste images onto your board. Select a photo to reshape it or swap it.';search.type='search';search.placeholder='Search photos, e.g. Jaipur';search.setAttribute('aria-label','Search photos');empty.hidden=true;empty.textContent='Try a different word or upload your own photo.';p.append(tip,search,empty);search.oninput=()=>{let count=0;for(const b of grid.children){b.hidden=!b.title.toLowerCase().includes(search.value.trim().toLowerCase());if(!b.hidden)count++}empty.hidden=!!count};photos.map((caption,i)=>({caption,i})).reverse().forEach(({caption,i})=>{let b=document.createElement('button');b.className='photo';b.title=caption;b.setAttribute('aria-label','Add '+caption);sprite(b,i);b.onclick=()=>{if(replaceMode&&getSelected()?.type==='photo'){swap(i);adjustPhoto()}else addPhoto(i)};grid.append(b)});p.append(grid)}
 else editorChoices(name,p,btn)
}
document.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>switchPanel(b.dataset.panel));
let replaceMode=false,replaceId=null;
function swap(i,src){const e=getSelected();if(e?.type!=='photo')return;mutate(()=>Object.assign(e,{src,photo:i,zoom:1,panX:0,panY:0}));replaceMode=false;toast('Photo replaced in the selected frame. Undo to restore it.')}
$('upload').onclick=()=>{replaceId=getSelected()?.type==='photo'?selected:null;$('fileInput').multiple=true;$('fileInput').click()};
$('changePhoto').onclick=()=>{switchPanel('photos');replaceMode=true;for(const b of $('panel').querySelectorAll('.photo'))b.setAttribute('aria-label','Replace with '+b.title);$('panel').querySelector('p').textContent='Choose a photo to keep the same frame and position.';$('panel').querySelector('h3').textContent='Choose a replacement';$('panel').scrollTop=0};
$('fileInput').onchange=async ev=>{
 const files=Array.from(ev.target.files);ev.target.value='';await importFiles(files,replaceId)
};
async function importFiles(files,id=null){
 const target=board;let k=0;
 if(!target||!files.length)return;
 for(const file of files){try{let src=await new Promise((res,rej)=>{const reader=new FileReader();reader.onload=()=>res(reader.result);reader.onerror=rej;reader.readAsDataURL(file)});await getUpload(src).decode();if(board!==target)return;
 if(id&&board.elements.some(e=>e.id===id)){selected=id;swap(null,src);id=null}
 else{addPhoto(null,src);let e=getSelected();e.x+=k*28;e.y+=k*18;constrain(e);k=(k+1)%6}
 }catch{toast('Could not open a photo. Try JPG or PNG.')}}
 draw();saveSoon();if(getSelected()?.type==='photo')adjustPhoto()
};
function point(ev){let r=boardCanvas.getBoundingClientRect();return {x:(ev.clientX-r.left)/r.width*1000,y:(ev.clientY-r.top)/r.height*(1000*board.h/board.w)}}
function hit(e,p){const dx=p.x-(e.x+e.w/2),dy=p.y-(e.y+e.h/2),a=-(e.angle||0)*Math.PI/180;const x=dx*Math.cos(a)-dy*Math.sin(a),y=dx*Math.sin(a)+dy*Math.cos(a);return Math.abs(x)<=e.w/2&&Math.abs(y)<=e.h/2}
$('elementColor').onchange=()=>{if(getSelected())mutate(()=>getSelected().color=$('elementColor').value)};
$('front').onclick=()=>{if(getSelected())mutate(()=>{let i=board.elements.findIndex(e=>e.id===selected);if(i<board.elements.length-1)[board.elements[i],board.elements[i+1]]=[board.elements[i+1],board.elements[i]]})};
$('back').onclick=()=>{if(getSelected())mutate(()=>{let i=board.elements.findIndex(e=>e.id===selected);if(i>0)[board.elements[i],board.elements[i-1]]=[board.elements[i-1],board.elements[i]]})};
$('duplicate').onclick=()=>{const el=getSelected();if(el){let copy=clone(el);copy.id=uid();if(copy.tile){copy.text=board.goals.find(g=>g.id===el.goalId)?.title||copy.text;delete copy.tile}delete copy.goalId;copy.x+=25;copy.y+=25;constrain(copy);add(copy);if(copy.type==="photo")adjustPhoto();if(copy.type==="text")switchPanel("text")}};
$('remove').onclick=()=>{if(getSelected()?.tile){editGoal(getSelected().goalId);return}if(getSelected())mutate(()=>{board.elements=board.elements.filter(e=>e.id!==selected);selected=null})};
$('undo').onclick=()=>{if(undoStack.length){redoStack.push(clone(board));board=undoStack.pop();selected=null;draw();saveSoon()}};
$('redo').onclick=()=>{if(redoStack.length){undoStack.push(clone(board));board=redoStack.pop();selected=null;draw();saveSoon()}};
document.addEventListener('keydown',e=>{if(!board||document.querySelector("dialog[open]")||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='Delete'||e.key==='Backspace'){$('remove').click();e.preventDefault()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?$('redo').click():$('undo').click()}});
const dbPromise=new Promise((resolve,reject)=>{const r=indexedDB.open('manifest-boards',1);r.onupgradeneeded=()=>r.result.createObjectStore('boards',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
dbPromise.catch(()=>{});
async function dbOp(mode,op){const db=await dbPromise;return new Promise((res,rej)=>{const tx=db.transaction('boards',mode),request=op(tx.objectStore('boards'));tx.oncomplete=()=>res(request.result);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)})}
let saveTimer;function saveSoon(){clearTimeout(saveTimer);$('saveStatus').textContent='Saving…';saveTimer=setTimeout(saveNow,300)}
async function saveNow(){clearTimeout(saveTimer);if(!board)return;const data=clone(board);data.updated=Date.now();try{await dbOp('readwrite',s=>s.put(data));$('saveStatus').classList.remove('warning');$('saveStatus').textContent='Saved locally'}catch{$('saveStatus').textContent='Not saved — download before leaving';$('saveStatus').classList.add('warning');toast('Local saving unavailable. Download your board to keep it.')}}
$('myBoards').onclick=async()=>{await saveNow();$('savedBoards').replaceChildren();try{const all=await dbOp('readonly',s=>s.getAll());if(!all.length)$('savedBoards').innerHTML='<p class="empty">Your creations will appear here.</p>';all.sort((a,b)=>b.updated-a.updated).forEach(b=>{const row=document.createElement('div');row.className='savedRow';const open=document.createElement('button');open.className='openSaved';open.textContent=b.name+(b.goals?.length?' · '+b.goals.filter(g=>g.done).length+'/'+b.goals.length+' achieved':'');open.onclick=()=>{board=b;$('boardsModal').close();openEditor()};const del=document.createElement('button');del.className='delSaved';del.textContent='Delete';del.onclick=async()=>{if(confirm('Delete this saved board?')){await dbOp('readwrite',s=>s.delete(b.id));row.remove();if(board?.id===b.id){clearTimeout(saveTimer);board=null;goHome()}}};row.append(open,del);$('savedBoards').append(row)})}catch{$('savedBoards').innerHTML='<p>Local boards are unavailable in this browser.</p>'}$('boardsModal').showModal()};$('closeBoards').onclick=()=>$('boardsModal').close();
let toastTimer;function toast(t){$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3500)}
window.addEventListener('pagehide',()=>{if(board)saveNow()});

Promise.allSettled(faces.slice(0,18).map(f=>document.fonts.load('24px "'+f+'"'))).then(()=>{queuePreviews()});
$('unselect').onclick=()=>{selected=null;draw();switchPanel('photos')};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&board)saveNow()});
let resizingFrame=0;
new ResizeObserver(()=>{cancelAnimationFrame(resizingFrame);resizingFrame=requestAnimationFrame(()=>{if(board)draw()})}).observe(document.querySelector('.canvaswrap'));
function focusView(on){
 document.body.classList.toggle('focused',on);
 $('focusCanvas').textContent=on?'Show tools':'Expand canvas';
 $('focusCanvas').setAttribute('aria-pressed',String(on))
}
$('focusCanvas').onclick=()=>focusView(!document.body.classList.contains('focused'));
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!document.querySelector('dialog[open]'))focusView(false)});
