function edition(t,w,h){
 const a=[],n=t.edition,ink=t.ink;
 function photo(i,x,y,width,height,angle=0,mask='Plain',frame=0){
 a.push({...photoEl(108+4*n+i,x,y,width,height,angle),mask,frame})}
 function label(str,y,size,font='Lora',color=ink,x=32,width=936,angle=0){
 a.push(textEl(str,x,y,width,size*1.25,color,font,size,angle))}
 function block(x,y,w,h,color,angle=0,shape='rect'){a.push(shapeEl(shape,x,y,w,h,color,angle))}
 function tape(x,y,angle){block(x,y,170,42,'#ffebbbda',angle)}
 switch(n){
 case 0:
 label('becoming me',19,148,'Parisienne');photo(0,54,239,538,872,0,'Arch');photo(3,627,230,321,399);photo(2,627,655,321,380);photo(1,517,889,334,322,10,'Polaroid',15);tape(628,879,11);block(84,1169,81,77,'#ce4560',-12,'heart');label('a little more myself, every day',1280,53,'Caveat');break;
 case 1:
 photo(0,0,0,1000,608);block(0,562,1000,286,'#ffda42');label('DREAM BIG',567,224,'Bebas Neue','#201b22');photo(1,0,848,480,552);photo(2,480,848,520,288);photo(3,480,1136,520,264);block(48,64,475,82,'#fffdfa',-5);label('TAKE THE FIRST STEP',83,38,'Oswald','#161616',48,475,-5);break;
 case 2:
 photo(0,0,0,1000,1400);block(75,86,850,1228,'#f8f6df');label('F I E L D   N O T E S',145,30,'Montserrat');photo(1,207,232,586,542,0,'Oval');label('good things',788,105,'Lora');label('grow',864,139,'Parisienne');photo(2,127,1075,359,194);photo(3,510,1075,359,194);break;
 case 3:
 block(24,24,952,1352,'#fffcef');photo(0,51,51,898,650);label('places to go',706,136,'Pacifico');photo(1,58,935,280,400,-4,'Postage');photo(2,360,957,280,370,3,'Postage');photo(3,660,917,280,408,-3,'Postage');label('S U M M E R   P O S T C A R D S',870,25,'Montserrat');break;
 case 4:
 photo(0,0,0,575,1400);block(575,0,425,1400,'#e7dcfa');photo(1,622,44,332,340,0,'Rounded');photo(2,622,423,332,328,0,'Rounded');photo(3,622,1030,332,320,0,'Rounded');block(64,784,884,203,'#fffdf3',-3);label('keep learning',801,114,'Special Elite',ink,81,838,-3);tape(27,770,-23);tape(800,940,-25);break;
 case 5:
 label('slow &',25,108,'Bodoni Moda');label('steady',109,146,'Allura');photo(0,75,322,850,488,0,'Rounded');photo(1,53,889,278,278,0,'Oval');photo(2,361,889,278,278,0,'Oval');photo(3,669,889,278,278,0,'Oval');label('breathe   •   nourish   •   move',1244,51,'Caveat');break;
 case 6:
 photo(0,38,38,924,558);label('build my future',615,105,'Playfair Display','#fff6db');label('S A V E    /    P L A N    /    I N V E S T',783,26,'DM Sans','#e5cb83');photo(1,38,878,378,486);photo(2,438,878,524,230);photo(3,438,1130,524,234);block(459,553,82,82,'#edcb78',0,'star');break;
 case 7:
 photo(0,66,88,417,455,-8,'Polaroid',16);photo(1,530,78,402,479,6,'Polaroid',14);photo(2,65,817,408,452,6,'Polaroid',16);photo(3,531,815,392,450,-8,'Polaroid',16);tape(160,54,-16);tape(693,67,15);tape(134,791,-8);tape(663,786,7);block(105,569,790,208,'#ffd1db',-5);label('more of this',575,139,'Caveat','#ba244a',100,800,-5);block(845,644,91,88,'#e54e4b',10,'heart');break;
 }
 const factor=h/w/1.4;
 for(const e of a){e.y*=factor;e.h*=factor;if(e.size)e.size*=Math.min(factor,1);if(e.frame)e.frame*=Math.min(factor,1)}
 return {id:uid(),name:t.name,w,h,bg:t.bg,elements:a}
}
