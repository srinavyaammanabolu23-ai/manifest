const faces=['DM Sans','Lora','Great Vibes','Parisienne','Allura','Sacramento','Dancing Script','Caveat','Kalam','Pacifico','Playfair Display','Bodoni Moda','Abril Fatface','Oswald','Bebas Neue','Special Elite','Josefin Sans','Montserrat','Georgia','Arial','Courier New','Trebuchet MS'];
const stories=[{name:'My Year of Firsts',title:'Ambition, travel & milestones',cat:'Career',outer:'#eeddda',dense:1},{name:'Collected Adventures',title:'Vintage cutouts, travel & everyday joy',cat:'Travel',outer:'#f6d8b1',dense:2}];
function collage(t,w,h){
 const vintage=t.dense===2, a=[],ratio=h/w,unit=1000/1600,sy=ratio/.5625;
 const photo=(i,x,y,b,d,r=0)=>a.push(photoEl(i,x,y,b,d,r));
 const tag=(s,x,y,b,d,bg,ink,font='Georgia',size=40,r=0,italic=false)=>a.push({...textEl(s,x,y,b,d,ink,font,size,r),paper:bg,italic,torn:vintage});
 const ivory='#fff6dd',black='#211e1d',rust='#922c24', peach='#eecda6';
 if(!vintage){
 const cols=[[0,186,[202,265,230,203],[60,63,62,72]],[186,185,[253,210,223,214],[61,9,64,16]],[371,205,[238,191,180,291],[22,66,68,70]],[576,190,[154,268,206,272],[14,65,69,75]],[766,220,[224,241,200,235],[21,23,73,74]],[986,215,[269,207,228,196],[13,20,67,19]],[1201,187,[205,211,255,229],[25,72,61,23]],[1388,212,[181,203,290,226],[74,69,71,67]]];
 for(let [x,b,sizes,ids] of cols){let y=0;sizes.forEach((d,i)=>{photo(ids[i],x,y,b+1,d+1);y+=d})}
 tag('Mood:\nmy own CEO',360,0,360,160,'#e9d8d1',black,'Bodoni Moda',51,0,true);
 tag('Grateful for\nanother day\nto begin.',758,0,240,224,'#fff4ef',black,'Georgia',43);
 tag('I deserve the life\nI am building.',1200,0,400,134,'#ecb999','#311f21','Playfair Display',44);
 tag('My work\nhas value.',420,188,212,119,'#efeae2',black,'Lora',37);
 tag('ON MY\nTERMS',1005,292,200,194,'#161619','#ffffff','Bebas Neue',76);
 tag('It’s already\nin motion.',1211,364,196,140,'#f8dfe3',black,'Georgia',35,0,true);
 tag('I AM STRONG,\nCONFIDENT &\nCAPABLE.',639,601,260,149,'#fffefa',black,'Josefin Sans',33);
 tag('I keep the promises I make\nto myself. I take the next step,\neven when it is small.',993,539,394,157,'#fffdf9',black,'DM Sans',26);
 tag('This is my year\nof firsts.',492,745,394,155,'#fffef9',black,'DM Sans',52);
 }else{
 const rows=[[41,315,[425,307,278,251,246],[76,90,77,79,78]],[288,317,[237,300,284,255,210,222],[82,81,80,84,89,85]],[574,304,[346,211,294,345,312],[85,80,83,88,87]]];
 let j=0;for(const [y,d,widths,ids] of rows){let x=43;widths.forEach((b,i)=>{photo(ids[i],x,y,b+19,d,[2,-4,3,-2,4,-3][j++%6]);x+=b})}
 tag('THE GOOD LIFE',55,62,283,67,ivory,black,'Special Elite',30,-8);
 tag('MAKE ROOM\nFOR WONDER',568,30,461,129,'#f4ddc5',black,'Bodoni Moda',50,-2);
 tag('TRAVEL NOW',106,271,489,94,'#f2b35d',black,'Abril Fatface',58,-17);
 tag('Music City',205,380,365,88,ivory,black,'Pacifico',49,-7);
 tag('follow the sun',624,193,353,85,'#f5d3b7',rust,'Georgia',47,3,true);
 tag('LIVE',630,302,204,78,rust,ivory,'Oswald',53,-6);
 tag('a little louder',737,371,310,63,ivory,black,'Special Elite',29,2);
 tag('hit the',998,252,202,81,ivory,black,'Great Vibes',52,6);
 'TRAILS'.split('').forEach((c,i)=>tag(c,1180+i*53,268+i%2*7,57,80,[ivory,'#e69463','#f0d481'][i%3],[black,rust,'#185654'][i%3],'Georgia',48,i%2?5:-4));
 tag('Take the plunge',339,525,309,69,'#f9d6a9',black,'Georgia',35,-12,true);
 tag('LOVE',657,473,285,94,'#dbd1ab','#384740','Bodoni Moda',66,-3);
 tag('New places.\nOld friends.',58,542,279,133,'#f2cec3',black,'DM Sans',39,-3);
 tag('my own pace',1123,510,347,86,ivory,rust,'Caveat',57,-11);
 tag('SAIL ON',382,675,166,52,ivory,'#14565a','Oswald',33,6);
 tag('Happy',245,738,255,87,'#eac2a1',black,'Dancing Script',60,-8);
 tag('ACCIDENTS',384,811,282,56,ivory,black,'Georgia',36,-4);
 tag('Collect moments',827,656,368,77,'#e7b4a1',black,'Georgia',40,3,true);
 tag('BEAUTIFULLY ALIVE',1021,779,547,91,black,ivory,'Georgia',46,-2);
 }
 for(const e of a){e.x*=unit;e.w*=unit;e.y*=unit*sy;e.h*=unit*sy;if(e.size)e.size*=unit*Math.min(1,sy)}
 return {id:uid(),name:t.name,w,h,bg:vintage?'#d6a778':'#faf4eb',pattern:vintage?'Kraft':'Solid',elements:a};
}
function sheetOfPaper(ctx,e,x,y){
 ctx.fillStyle=e.paper;
 if(!e.torn){ctx.fillRect(x,y,e.w,e.h);return}
 ctx.shadowColor='#32170566';ctx.shadowBlur=3;ctx.shadowOffsetY=2;ctx.beginPath();
 for(let i=0;i<=32;i++)ctx.lineTo(x+i*e.w/32,y+Math.sin(i*55)*1.4);
 for(let i=32;i>=0;i--)ctx.lineTo(x+i*e.w/32,y+e.h+Math.sin(i*42)*1.6);
 ctx.closePath();ctx.fill();ctx.shadowColor='transparent';
}
function lettering(ctx,e,x,y){
 if(e.paper)sheetOfPaper(ctx,e,x,y);
 let sz=e.size||50,lines,lh;
 for(let attempt=0;attempt<60;attempt++){
 ctx.font=(e.italic?'italic ':'')+(e.bold?'bold ':'')+sz+'px "'+e.font+'", Georgia, serif';
 lines=[];for(const p of e.text.split('\n')){let line='';for(const word of p.split(' ')){const n=line?line+' '+word:word;if(line&&ctx.measureText(n).width>e.w*.94){lines.push(line);line=word}else line=n}lines.push(line)}
 lh=sz*1.1;if(e.exact||lines.length*lh<=e.h*.98&&lines.every(l=>ctx.measureText(l).width<e.w*.95))break;sz*=.95
 }
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=e.color;
 lines.forEach((l,i)=>ctx.fillText(l,0,(i-(lines.length-1)/2)*lh,e.w*.96))
}
const surfaces={'Solid':[],'Sunset':['#ffc9b2','#f5adc1','#c7b7fb'],'Daybreak':['#bce6ff','#fff1c7','#ffcfbd'],'Orchid':['#d1bcff','#ffe1f6'],'Sea glass':['#e3ffce','#9adacb','#92c5ed'],'Kraft':['#d6a778'],'Linen':['#f9f2df'],'Notebook':['#fcf9f1'],'Grid':['#f2f4ff'],'Dots':['#ffecf3'],'Gingham':['#fff9f4'],'Confetti':['#fff8ed']};
function backdrop(ctx,b,H){
 const type=b.pattern||'Solid',colors=surfaces[type]||[];let fill=b.bg;
 if(colors.length>1){fill=ctx.createLinearGradient(0,0,1000,H);colors.forEach((c,i)=>fill.addColorStop(i/(colors.length-1),c))}
 ctx.fillStyle=fill;ctx.fillRect(0,0,1000,H);if(!colors.length||colors.length>1)return;
 ctx.save();ctx.fillStyle='#65597d29';
 if(type==='Kraft'||type==='Linen'){let seed=73;const rand=()=>((seed=seed*16807%2147483647)/2147483647);for(let i=0;i<9500;i++){ctx.fillStyle=i%2?'#52241318':'#ffffff32';ctx.fillRect(rand()*1000,rand()*H,rand()*6,1.5)}}
 else if(type==='Dots'||type==='Confetti'){for(let i=0;i<1000;i+=42)for(let j=0;j<H;j+=42){if(type==='Confetti')ctx.fillStyle=['#d764884d','#5bb6c359','#deaa5359'][(i/42+j/42)%3];ctx.beginPath();ctx.arc(i+20,j+20,type==='Dots'?3:5,0,7);ctx.fill()}}
 else{const g=type==='Gingham';if(g)ctx.fillStyle='#de7e9c42';for(let i=0;i<H;i+=g?80:44)ctx.fillRect(0,i,1000,g?40:1.5);if(type!=='Notebook')for(let i=0;i<1000;i+=g?80:44)ctx.fillRect(i,0,g?40:1.5,H)}
 ctx.restore()
}
const sayings={
'Confidence':['I trust my own voice.','I can be new at something.','My ideas deserve space.','I am proud of how far I have come.','I can do hard things gently.','I am learning to say yes to myself.','I show up before I feel ready.','I belong in the rooms I dream of.'],
'Career':['One brave application at a time.','My work has value.','I am building a career I love.','Progress over perfection.','I make time to learn.','Today I take the next step.','My first offer is worth working for.','Practice is part of the dream.'],
'Adventure':['I have places to be.','Take the scenic route.','More mornings in new cities.','Collect moments, keep stories.','I make room for adventure.','Travel light, dream big.','Watch more sunsets.','Let curiosity choose the next stop.'],
'Self-care':['Rest belongs on my calendar.','Make time for joy.','Slow mornings, full heart.','My peace matters.','I can start again tomorrow.','I give myself time.','My body deserves kindness.','A quiet day is still a good day.'],
'Gratitude':['Good things are growing.','I notice the little wins.','More of what makes me happy.','I have enough for this moment.','I remember who helped me grow.','Ordinary days are worth keeping.','I celebrate small beginnings.','Look how far I have come.'],
'Love':['I choose people who choose me.','More time around the table.','Call the people I miss.','Love grows in everyday moments.','Show up for the ones I love.','Home is a feeling.','Make memories together.','Let people know they matter.'],
'Goals':['Create the life you imagine.','One day at a time.','I keep the promises I make to myself.','I am becoming who I want to be.','My future is mine to create.','Small steps, big dreams.','A little closer every day.','I choose consistency over perfection.']
};
const ornaments=['Firework','Starburst','Confetti','Party popper','Twinkles','Sparkle','Heart','Sun','Daisy','Flower','Bow','Moon','Butterfly','Leaf','Rainbow','Cherry','Camera','Postcard','Plane','Pin','Tape','Underline','Circle','Paper'];
function ornament(ctx,e){
 ctx.save();ctx.scale(e.w/200,e.h/200);ctx.fillStyle=ctx.strokeStyle=e.color;ctx.lineWidth=6;ctx.lineCap='round';
 const stroke=(x,y,u,v)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()};
 const dot=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()};
 const glyph=['Daisy','Flower','Bow','Moon','Butterfly','Leaf','Rainbow','Cherry','Camera','Postcard','Plane','Pin'].indexOf(e.shape);
 if(glyph>=0){ctx.font='145px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(['🌼','🌸','🎀','🌙','🦋','🌿','🌈','🍒','📷','💌','✈️','📌'][glyph],0,0,190)}
 else if(e.shape==='Twinkles'){for(const [x,y,s] of [[-32,12,58],[50,-53,32],[58,53,22]]){ctx.beginPath();ctx.moveTo(x,y-s);for(let i=0;i<4;i++)ctx.quadraticCurveTo(x,y,x+s*Math.cos(i*Math.PI/2),y+s*Math.sin(i*Math.PI/2));ctx.fill()}}
 else if(e.shape==='Underline'){ctx.beginPath();ctx.moveTo(-94,15);ctx.quadraticCurveTo(-6,-36,96,0);ctx.stroke();stroke(-65,24,64,12)}
 else if(e.shape==='Tape'){ctx.fillRect(-98,-94,196,188);ctx.fillStyle='#ffffff63';for(let i=-90;i<95;i+=22)ctx.fillRect(i,-94,10,188)}
 else if(e.shape==='Confetti'||e.shape==='Party popper'){for(let i=0;i<26;i++){ctx.save();ctx.translate(Math.sin(i*42)*85,Math.cos(i*37)*84);ctx.rotate(i);ctx.fillStyle=[e.color,'#f2af36','#41aaa7','#af76cc'][i%4];ctx.fillRect(-5,-10,10,20);ctx.restore()}if(e.shape==='Party popper'){ctx.beginPath();ctx.moveTo(-94,94);ctx.lineTo(-47,-37);ctx.lineTo(37,47);ctx.fill();ctx.strokeStyle='#fff7dd';stroke(-59,4,-5,56);stroke(-70,38,-41,68)}}
 else{const sun=e.shape==='Sun',burst=e.shape==='Starburst';if(sun)dot(0,0,44);for(let i=0;i<18;i++){ctx.rotate(Math.PI/9);stroke(0,sun?58:burst?9:24,0,i%2?72:88);if(!sun&&!burst)dot(0,i%2?85:97,4)}}ctx.restore()
}
function editorChoices(name,p,btn){
 const el=(kind,text,parent=p)=>{let n=document.createElement(kind);if(text)n.textContent=text;parent.append(n);return n};
 if(name==='text'){
 const current=()=>getSelected()?.type==='text'?getSelected():null;let face=current()?.font||'Lora',italic=!!current()?.italic;
 const field=el('textarea');field.value=current()?.text||'';field.placeholder='Write a goal or affirmation';field.setAttribute('aria-label','Your text');
 const apply=()=>{if(!field.value.trim())return toast('Enter some text first.');if(current())mutate(()=>{let e=current();e.text=field.value;if(e.exact)fontSize(e,e.size*unitPx())});else{const requestedSize=+size.value||54*unitPx();addText(field.value);Object.assign(getSelected(),{font:face,italic});fontSize(getSelected(),requestedSize);draw();saveSoon();switchPanel('text')}};
 btn(current()?'Apply text':'Add text',apply);if(current()){btn('Toggle paper backing',()=>mutate(()=>{const e=current();if(e)e.paper=e.paper?null:'#fff6dd'}));}
 if(current())btn('New text layer',()=>{selected=null;draw();switchPanel('text')});
 const toggle=btn('Italic',()=>{italic=!italic;toggle.classList.toggle('chosen',italic);field.style.fontStyle=italic?'italic':'normal';if(current())mutate(()=>current().italic=italic)});toggle.style.fontStyle='italic';toggle.classList.toggle('chosen',italic);
 let size=el('input',null,el('label','Font size (px)'));size.type='number';size.id='fontNumber';size.min=1;size.max=20000;size.value=Math.round((current()?.size||54)*unitPx());size.onchange=()=>{if(current())mutate(()=>fontSize(current(),+size.value||current().size*unitPx()))};size.onkeydown=ev=>{if(ev.key==='Enter')size.blur()};
 field.style.fontFamily=face;field.style.fontStyle=italic?'italic':'normal';
 for(const f of faces){let b=btn(f,()=>{face=f;field.style.fontFamily=f;p.querySelectorAll('.face').forEach(v=>v.classList.toggle('chosen',v===b));if(current())mutate(()=>{let e=current();e.font=f;if(e.exact)fontSize(e,e.size*unitPx())});document.fonts.load('30px "'+f+'"').then(()=>board&&draw())});b.className='face'+(f===face?' chosen':'');b.style.fontFamily=f}
 }else if(name==='quotes'){
 let select=el('select');select.setAttribute('aria-label','Quote topic');for(const key of ['All topics',...Object.keys(sayings)])select.add(new Option(key,key));let list=el('div');
 function show(){list.replaceChildren();for(const [topic,items] of Object.entries(sayings)){if(select.value!=='All topics'&&topic!==select.value)continue;el('h4',topic,list);for(const s of items){const b=el('button',s,list);b.onclick=()=>{addText(s);getSelected().paper='#fff6dd';draw();saveSoon()}}}}select.onchange=show;show();
 }else if(name==='elements'){
 const grid=el('div');grid.className='decor';ornaments.forEach((key,i)=>{const b=el('button',null,grid),c=el('canvas',null,b);c.width=c.height=120;const e=shapeEl(({Sparkle:'star',Heart:'heart',Paper:'rect',Circle:'circle'})[key]||key,0,0,200,200,['#d05279','#efae35','#438b83','#9151c6'][i%4]);render(c,{w:200,h:200,bg:'#fcf8ff',elements:[{...e,w:1000,h:1000}]});el('span',key,b);b.onclick=()=>{e.w=key==='Tape'||key==='Underline'?295:165;e.h=e.w===295?60:165;e.x=500-e.w/2;e.y=500*board.h/board.w-e.h/2;add(e)}})
 }else if(name==='style'){
 const grid=el('div');grid.className='decor';for(const [type,colors] of Object.entries(surfaces)){const b=el('button',null,grid),c=el('canvas',null,b);c.width=160;c.height=98;render(c,{w:160,h:98,bg:colors[0]||'#ffffff',pattern:type,elements:[]});el('span',type,b);b.onclick=()=>mutate(()=>{board.pattern=type;board.bg=colors[0]||'#ffffff'})}
 el('h4','Custom colour');const tint=color=>mutate(()=>{board.bg=color;if(surfaces[board.pattern]?.length>1)board.pattern='Solid'});for(const color of palette){let b=el('button');b.className='swatch';b.style.background=color;b.setAttribute('aria-label',color);b.onclick=()=>tint(color)}let c=el('input');c.type='color';c.value=board.bg;c.setAttribute('aria-label','Custom colour');c.onchange=()=>tint(c.value);
 }}

function imagePath(c,e,x,y){
 let w=e.w,h=e.h;c.beginPath();
 if(e.mask==='Oval')c.ellipse(0,0,w/2,h/2,0,0,7);
 else if(e.mask==='Rounded')c.roundRect(x,y,w,h,Math.min(w,h)*.12);
 else if(e.mask==='Arch'){let r=Math.min(h*.8,w/2);c.ellipse(0,y+r,w/2,r,0,Math.PI,Math.PI*2);c.lineTo(-x,-y);c.lineTo(x,-y);c.closePath()}
 else if(e.mask==='Postage'){c.rect(x,y,w,h);let r=Math.min(w,h)/38;for(let i=0;i<13;i++){let a=(i+.5)/13;for(let [u,v] of [[x+w*a,y],[x+w*a,-y],[x,y+h*a],[-x,y+h*a]]){c.moveTo(u+r,v);c.arc(u,v,r,0,Math.PI*2)}}}
 else c.rect(x,y,w,h);c.clip('evenodd')
}
