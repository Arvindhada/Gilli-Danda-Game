function update(t){
 swing=Math.max(0,swing-t);
 for(const q of fxs){q.t-=t;q.x+=q.vx*t;q.y+=q.vy*t;if(!q.txt)q.vy+=500*t}
 fxs=fxs.filter(q=>q.t>0);
 if(mode==='online'){
  const o=peer();
  pad.hidden=!fielding();
  if(fielding())fx=Math.max(X0+60,Math.min(X0+950,fx+dir*190*t));
  else if(o&&+o.presence.f)fx+=(+o.presence.f-fx)*Math.min(1,t*15);
  if(o){
   const r=o.presence.r,s=o.presence.s;
   if(Array.isArray(r)&&r.length>R[1-me].length)R[1-me]=r.slice(0,N).map(v=>+v||0);
   if(st==='watch'){
    if(over())return finish();
    if(turn()===me&&(!s||s.st!=='result'))return reset();
    p=turn();
    if(s&&p!==me){gx=+s.gx||X0;h=+s.h||0;rot=+s.rot||0;msg=String(s.msg).slice(0,50);swing=s.sw?.2:0;cam+=(Math.max(0,fx-W/k*.5)-cam)*Math.min(1,t*8);return}
   }
  }else if(st==='watch')return;
 }
 if(st==='up'||st==='miss'||st==='fly'){
  vy-=G*t;h+=vy*t;gx+=vx*t;rot+=t*(st==='fly'?18:10);
  if(st==='fly'){
   const land=gx+vx*(vy+Math.sqrt(vy*vy+2*G*Math.max(h,0)))/G,sp=mode==='solo'?95+12*Math.min(lv,10):125;
   if(mode!=='online')fx+=Math.sign(land-fx)*Math.min(Math.abs(land-fx),sp*t);
   if(vy<0&&h<85&&Math.abs(gx-fx)<(mode==='online'?30:20))return end('Catch out! 0 point',0);
   if(h<=4){h=4;const s=Math.max(0,Math.round((gx-X0)/UNIT));return end(s+' dande door!',s)}
  }else if(h<=4){h=4;return end('Chook gaye! 0 point',0)}
 }else if(st==='result'&&(wait-=t)<=0)return reset();
 cam+=(Math.max(0,gx-W/k*.45)-cam)*Math.min(1,t*8);
}
