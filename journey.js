'use strict';
const bodyBox=$('createBody'), modalBox=$('createDialog');
const suggestions=['Watch a sunrise','Read 6 books','Take a solo trip','Save for a dream','Try a new hobby','Move every day','Finish a course','Plant a garden','Host a dinner'];
const posters=['Garden type','Photo diary','Bold statement'];
function localDay(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function goal(title){return {id:uid(),title,done:false,notes:{},due:'',lead:1}}
function special(t,w=1500,h=2000){
 const a=[],goals=[],H=h/w*1000,k=H/1350;
 const photo=(id,x,y,W,L,mask='Plain',angle=0)=>a.push({...photoEl(id,x,y*k,W,L*k,angle),mask});
 const words=(txt,y,size,font,color,x=48,W=904,height=size*1.45)=>a.push(textEl(txt,x,y*k,W,height*k,color,font,size*Math.min(1,k)));
 const rect=(x,y,W,L,color)=>a.push(shapeEl('rect',x,y*k,W,L*k,color));
 let bg='#fff9f0',ink='#492c50';
 if(t.kind==='bingo'){
 bg='#fff7ef';words(t.title,28,106,'Bodoni Moda',ink);
 words('N I N E   L I T T L E   D R E A M S',194,28,'Montserrat','#94537c');
 t.list.forEach((str,i)=>{
 const g=goal(str);goals.push(g);
 a.push({...textEl(str,42+i%3*310,(278+Math.floor(i/3)*321)*k,294,304*k,ink,'DM Sans',37*Math.min(k,1)),tile:true,goalId:g.id,tint:['#ffdfeb','#ede4fc','#ffedb5','#dbedf8','#fbd1bf','#def1dc','#ffe8bb','#fcd9e6','#e0dcfa'][i]})
 })
 }else if(t.kind==='compare'){
 bg='#fff6e9';words(t.title,53,102,'Parisienne','#733b39');photo(40,34,257,455,850);photo(139,511,257,455,850);
 words('BEFORE',1155,47,'Montserrat','#733b39',34,455);words('AFTER',1155,47,'Montserrat','#733b39',511,455);
 }else if(t.design===0){
 bg='#fef1dd';photo(139,50,50,900,761,'Arch');words(t.title,841,120,'Playfair Display','#812d43',55,890,285);words(t.sub,1178,42,'DM Sans','#812d43');
 }else if(t.design===1){
 photo(100,0,0,1000,1350);rect(82,792,836,447,'#fffff1');words(t.title,830,100,'Parisienne','#974434',113,774,230);words(t.sub,1102,38,'Lora','#66384d',120,760);
 }else{
 bg='#fddd4e';words(t.title,18,192,'Bebas Neue','#241a48',35,930,401);photo(122,0,453,1000,705);words(t.sub,1202,53,'Oswald','#241a48')
 }
 return {id:uid(),name:t.name||t.title,kind:t.kind,bg,w,h,goals,elements:a}
}
function stamp(ctx,e,x,y){
 const r=Math.min(e.w,e.h)*.145;ctx.save();ctx.translate(-x-r*1.17,y+r*1.17);ctx.fillStyle='#206353';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.lineWidth=r*.17;ctx.strokeStyle='#fff';ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-r*.48,0);ctx.lineTo(-r*.12,r*.37);ctx.lineTo(r*.53,-r*.37);ctx.stroke();ctx.restore()
}
function paintTile(ctx,e,b,x,y){
 const g=b.goals.find(g=>g.id===e.goalId);
 ctx.beginPath();ctx.roundRect(x,y,e.w,e.h,Math.min(e.w,e.h)*.08);ctx.fillStyle=g.done?'#bfe6cf':e.tint;ctx.fill();
 lettering(ctx,{...e,text:g.title,w:e.w*.88,h:e.h*.65},x,y);
 if(g.done)stamp(ctx,e,x,y)
}
function showForm(html){bodyBox.innerHTML=html;if(!modalBox.open)modalBox.showModal();modalBox.scrollTop=0}
function startDesign(t){
 modalBox.close();openSetup(t);$('setupHint').textContent='Choose a size. Change photos, move layers and edit text on your canvas.';
 if(t.kind==='bingo'){chosen='Square';updateSizes();$('setupHint').textContent='Tap a square to mark it achieved. Use Goals to rename it or add reminders.'}
}
function posterForm(){
 showForm('<h2>Poster studio</h2><p>Pick a style and write your message.</p><div class="samples"></div><form id="posterForm"><label>Headline<textarea id="headline" maxlength="120" required>Make room for joy</textarea></label><label>Small print<input id="subhead" maxlength="100" value="A little more every day"></label><button class="primary full">Choose poster size</button></form>');
 let design=0;
 posters.forEach((label,i)=>{
 const b=document.createElement('button');b.innerHTML='<canvas width="290" height="390"></canvas>'+label;
 b.onclick=()=>{design=i;bodyBox.querySelectorAll('.samples button').forEach(v=>v.classList.toggle('picked',v===b))};
 bodyBox.querySelector('.samples').append(b);if(!i)b.click();
 render(b.firstChild,special({kind:'poster',design:i,title:['Make room for joy','A little escape','Dream big'][i],sub:'A little more every day'}))
 });
 $('posterForm').onsubmit=ev=>{ev.preventDefault();const title=$('headline').value.trim();if(title)startDesign({kind:'poster',title,name:title,sub:$('subhead').value.trim(),design})}
}
$('poster').onclick=posterForm;
$('compare').onclick=()=>{
 showForm('<h2>Before &amp; after</h2><p>Replace the sample pictures with your own. Save the first one today and return through My boards for the second.</p><form id="pair"><label>What changed?<input id="pairName" maxlength="65" value="Look how far I’ve come" required></label><button class="primary full">Choose a size</button></form>');
 $('pair').onsubmit=ev=>{ev.preventDefault();startDesign({kind:'compare',name:'Before & after',title:$('pairName').value.trim()||'Before & after'})}
};
$('bingo').onclick=()=>{
 showForm('<h2>Vision Bingo</h2><p>What do you want to learn, experience or make time for? Personalise these nine ideas.</p><form id="nine"><label>Board title<input id="nineTitle" maxlength="50" value="My Vision Bingo" required></label><div class="nine"></div><button class="primary full">Make my bingo board</button></form>');
 suggestions.forEach((v,i)=>{const a=document.createElement('textarea');a.value=v;a.maxLength=65;a.required=true;a.setAttribute('aria-label','Goal '+(i+1));bodyBox.querySelector('.nine').append(a)});
 $('nine').onsubmit=ev=>{ev.preventDefault();const list=[...bodyBox.querySelectorAll('textarea')].map((v,i)=>v.value.trim()||suggestions[i]);startDesign({kind:'bingo',title:$('nineTitle').value.trim()||'Vision Bingo',name:$('nineTitle').value.trim()||'Vision Bingo',list})}
};
function goalCount(){
 const list=board.goals||[];$('goals').textContent=list.length?'Goals '+list.filter(g=>g.done).length+'/'+list.length:'Goals';
}
function toggleGoal(id){
 const g=board.goals.find(v=>v.id===id);if(!g)return;
 mutate(()=>{g.done=!g.done;g.completed=g.done?localDay():''});
 if(panelName==='tile')tilePanel();
 const index=board.goals.indexOf(g);
 const win=board.kind==='bingo'&&g.done&&[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(line=>line.includes(index)&&line.every(i=>board.goals[i].done));
 toast(win?'Bingo! Three goals in a row.':g.done?'Marked as achieved':'Goal reopened')
}
function tilePanel(){
 panelName='tile';replaceMode=false;const p=$('panel');p.innerHTML='<h3>Vision Bingo</h3><p>Tap any square to tick or untick it. Three in a row makes a bingo.</p>';
 document.querySelectorAll('[data-panel]').forEach(b=>b.classList.remove('active'));
 const e=getSelected();if(e?.tile){
 const edit=document.createElement('button');edit.textContent='Edit this goal';edit.onclick=()=>editGoal(e.goalId);p.append(edit)}
 const all=document.createElement('button');all.textContent='Goals & monthly notes';all.onclick=goalList;p.append(all);
}
$('signature').onclick=()=>{
 const old=board.elements.find(e=>e.signed);
 showForm('<h2>Sign your design</h2><p>Optional. Your signature appears in the downloaded image.</p><form id="signForm"><label>Your signature<input id="signName" required maxlength="65" placeholder="Your name or initials"></label><label>Handwriting<select id="signFont"><option>Parisienne</option><option>Allura</option><option>Caveat</option><option>Great Vibes</option></select></label><div id="signSample"></div><button class="primary full">Add signature</button><button id="credit" class="secondary full" type="button">Use Made with Manifest</button></form>');
 const name=$('signName'),font=$('signFont');name.value=old?.text||'';font.value=old?.font||'Parisienne';
 function sample(){$('signSample').style.fontFamily=font.value;$('signSample').textContent=name.value||'Your signature'}
 name.oninput=font.onchange=sample;$('credit').onclick=()=>{name.value='Made with Manifest';sample()};sample();
 if(old)$('signForm').querySelector('.primary').textContent='Update signature';
 $('signForm').onsubmit=ev=>{ev.preventDefault();if(!name.value.trim())return;
 const H=pageHeight(),e=old||{...textEl('',555,H*.94,415,H*.055,'#593352',font.value,Math.min(47,H*.052)),paper:'#fff8ec',signed:true};
 mutate(()=>{e.text=name.value.trim();e.font=font.value;if(!old)board.elements.push(e);selected=e.id});modalBox.close();switchPanel('text')}
};
function goalList(){
 const list=board.goals||[],e=getSelected();
 showForm('<h2>My goals</h2><p>Track a milestone, keep monthly notes or set a deadline. Only checkmarks on linked items appear in downloads.</p><button class="primary full" id="addGoal">＋ New goal</button><div id="goalRows"></div><p class="privacy">Saved in this browser. Notes and reminders stay out of the image.</p>');
 if(e&&!e.goalId)$('addGoal').textContent='＋ Set a goal for this selection';
 $('addGoal').onclick=()=>editGoal(null,e&&!e.goalId?e.id:null);
 for(const g of list){
 const row=document.createElement('div'),toggle=document.createElement('button'),edit=document.createElement('button'),detail=document.createElement('small');
 row.className='goalRow';toggle.textContent=g.done?'✓':'○';toggle.setAttribute('aria-label',(g.done?'Reopen ':'Achieve ')+g.title);toggle.setAttribute('aria-pressed',g.done);toggle.onclick=()=>{toggleGoal(g.id);goalList()};
 edit.textContent=g.title;edit.onclick=()=>editGoal(g.id);
 detail.textContent=(g.done?'Achieved '+(g.completed||''):g.due?(g.due<localDay()?'Overdue · ':g.due===localDay()?'Today · ':'Due ')+g.due:'In progress')+' · '+Object.keys(g.notes).length+' monthly notes · Edit';
 edit.append(detail);row.append(toggle,edit);$('goalRows').append(row)
 }
}
$('goals').onclick=goalList;
function editGoal(id,link){
 const orig=board.goals?.find(g=>g.id===id),item=board.elements.find(e=>e.id===link);
 const draft=orig?{...orig,notes:{...orig.notes}}:goal(item?.text||'');
 const isTile=!!orig&&board.elements.some(e=>e.tile&&e.goalId===id);
 showForm(`<h2>${orig?'Edit goal':'New goal'}</h2><form id="entry">
 <label>What do you want to achieve?<input id="goalName" maxlength="100" placeholder="My first 5K" required></label>
 <label class="doneBox"><input type="checkbox" id="doneBox"> Achieved</label>
 <label>What is one next step?<input id="nextStep" placeholder="Walk for 20 minutes on Monday" maxlength="180"></label>
 <label>Deadline<input type="date" id="due"></label>
 <label>Remind me<select id="early"><option value="0">On the day</option><option value="1">1 day before</option><option value="3">3 days before</option><option value="7">1 week before</option></select></label>
 <button class="secondary full" id="ical" type="button">Save goal &amp; download reminder</button>
 <p class="privacy">Open the .ics file in your calendar and save the event. Check that calendar alerts are on. The event includes the goal title and a 9 am deadline in local time. If you change or complete a goal, update the calendar separately.</p><div role="status" id="calStatus"></div>
 <h3>Monthly journal</h3><label>Month<input id="month" type="month"></label><div id="savedMonths"></div>
 <label>What changed this month?<textarea id="reflection" rows="3" maxlength="3000" placeholder="Something I tried, learned or felt proud of…"></textarea></label>
 <button class="primary full">Save goal &amp; notes</button>
 <button type="button" class="secondary full" id="cancelEntry">Cancel</button></form>`);
 $('goalName').value=draft.title;$('nextStep').value=draft.step||'';$('due').value=draft.due;$('early').value=draft.lead;$('doneBox').checked=draft.done;
 let month=localDay().slice(0,7);
 function refreshNotes(){
 $('month').value=month;$('reflection').value=draft.notes[month]||'';$('savedMonths').replaceChildren();
 for(const m of Object.keys(draft.notes).sort()){let b=document.createElement('button');b.type='button';b.textContent=m;b.onclick=()=>{remember();month=m;refreshNotes()};$('savedMonths').append(b)}
 }
 function remember(){const note=$('reflection').value.trim();if(note)draft.notes[month]=note;else delete draft.notes[month]}
 refreshNotes();$('month').onchange=()=>{remember();month=$('month').value||month;refreshNotes()};
 $('cancelEntry').onclick=goalList;
 if(orig&&!isTile){
 const del=document.createElement('button');del.type='button';del.className='secondary full';del.textContent='Remove goal and notes';del.onclick=()=>{if(confirm('Remove this goal and its notes?')){mutate(()=>{board.goals=board.goals.filter(g=>g.id!==id);for(const e of board.elements)if(e.goalId===id)delete e.goalId});goalList()}};$('entry').append(del)}
 function commit(){
 if(!$('entry').reportValidity()||!$('goalName').value.trim())return false;
 remember();draft.title=$('goalName').value.trim();draft.step=$('nextStep').value.trim();draft.done=$('doneBox').checked;draft.completed=draft.done?draft.completed||localDay():'';draft.due=$('due').value;draft.lead=+$('early').value;
 mutate(()=>{board.goals??=[];const i=board.goals.findIndex(g=>g.id===draft.id);board.goals[i<0?board.goals.length:i]={...draft,notes:{...draft.notes}};if(item)item.goalId=draft.id;for(const e of board.elements)if(e.tile&&e.goalId===draft.id)e.text=draft.title});
 return true
 }
 $('entry').onsubmit=ev=>{ev.preventDefault();if(commit())goalList()};
 $('ical').onclick=()=>{
 const error=$('calStatus');
 if($('doneBox').checked){error.textContent='Reopen the goal before setting a reminder.';return}
 const at=new Date($('due').value+'T09:00:00');at.setDate(at.getDate()-Number($('early').value));
 if(!Number.isFinite(+at)||at<=new Date()){error.textContent='Pick a deadline and reminder that are still in the future.';return}
 if(commit()){calendarFile(draft);error.textContent='Goal saved. Import the downloaded file to get a calendar alert.'}
 }
}
function calendarFile(g){
 const day=g.due.replaceAll('-',''),safe=g.title.replaceAll('\\','\\\\').replaceAll(',','\\,').replaceAll(';','\\;').replace(/[\r\n]/g,' ');
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Manifest//Vision Goals//EN','BEGIN:VEVENT','UID:'+g.id+'@manifest.local','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z','DTSTART:'+day+'T090000','DTEND:'+day+'T091500','SUMMARY:'+safe,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+safe,'TRIGGER:'+(g.lead?'-P'+g.lead+'D':'PT0S'),'END:VALARM','END:VEVENT','END:VCALENDAR',''];
 const encoder=new TextEncoder();
 const data=lines.map(line=>{let s='',len=0;for(const ch of line){let size=encoder.encode(ch).length;if(len+size>75){s+='\r\n ';len=1}len+=size;s+=ch}return s}).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}));a.download='manifest-'+g.due+'.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function ideaPreviews(){
 for(const t of [{kind:'poster',title:'Make room for joy',sub:'A little more every day',design:0},{kind:'bingo',title:'Vision Bingo',list:suggestions},{kind:'compare',title:'Then & now'}]){
 const b=special(t);if(b.goals.length)for(const i of [0,4,6])b.goals[i].done=true;render($(t.kind).querySelector('canvas'),b)
 }
}
ideaPreviews();Promise.allSettled([sheets[1].decode(),sheets[7].decode(),document.fonts.ready]).then(ideaPreviews);
