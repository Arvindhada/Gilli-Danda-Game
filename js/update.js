function update(t){
 animT+=t;
 updateTut();
 swing=Math.max(0,swing-t);
 shake=Math.max(0,shake-t*28);
 for(const cl of clouds){cl.x+=cl.sp*t;if(cl.x>1400)cl.x=-160}
 for(const q of fxs){q.t-=t;q.x+=q.vx*t;q.y+=q.vy*t;if(!q.txt)q.vy+=500*t}
 fxs=fxs.filter(q=>q.t>0);
 for(const tr of trail)tr.t-=t;
 trail=trail.filter(tr=>tr.t>0);
 for(const cf of confetti){cf.t-=t;cf.x+=cf.vx*t;cf.y+=cf.vy*t;cf.vy+=240*t;cf.r+=cf.vr*t}
 confetti=confetti.filter(cf=>cf.t>0);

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

 if(st==='up'||st==='miss'||st==='fly'||st==='roll'){
  if(st==='fly'){
   vy-=G*t;
   vx+=wind*t;
   h+=vy*t;gx+=vx*t;rot+=t*18;
   trail.push({x:gx,y:GY-h,t:.32});
   const sp=mode==='solo'?95+11*Math.min(lv,10):125;
   if(mode!=='online'){
    const land=gx+vx*(vy+Math.sqrt(Math.max(0,vy*vy+2*G*Math.max(h,0))))/G;
    if(mode==='local'&&dir!==0){
     fx=Math.max(X0+60,Math.min(X0+1150,fx+dir*210*t));
     fielderRun=1;
    }else{
     const dx=land-fx;
     if(Math.abs(dx)>4){fx+=Math.sign(dx)*Math.min(Math.abs(dx),sp*t);fielderRun=1}else fielderRun=0;
    }
    if(mode==='solo'&&lv>=3){
     const dx2=land-fx2;
     if(Math.abs(dx2)>4)fx2+=Math.sign(dx2)*Math.min(Math.abs(dx2),(sp*.85)*t);
    }
   }
   const caught=(f)=>vy<0&&h<85&&Math.abs(gx-f)<(mode==='online'?30:20);
   if(caught(fx)||(mode==='solo'&&lv>=3&&caught(fx2)))return end('Catch out! 0 point',0);

   if(h<=4){
    h=4;
    if(mode==='online'){
     const s=Math.max(0,Math.round((gx-X0)/UNIT));return end(s+' dande door!',s);
    }
    // Check field zones on ground contact
    const z=zones.find(z=>gx>=z.x&&gx<=z.x+z.w);
    if(z&&z.type==='mud'){
     vx=0;vy=0;burst(gx,GY,'#6b4226',12);
     const s=Math.max(0,Math.round((gx-X0)/UNIT));
     return end('Keechad mein phansi! '+s+' dande',s);
    }
    if(z&&z.type==='stone'&&bounces<2){
     bounces++;vy=Math.max(240,-vy*.65);vx*=1.05;beep(520,760,.08,'triangle',.18);
     burst(gx,GY,'#e6d5b8',10);fxs.push({x:gx,y:GY-36,vx:0,vy:-40,t:.9,txt:'⚡ PATTHAR!'});
    }else if(Math.abs(vy)>170&&bounces<2){
     bounces++;vy=-vy*.4;vx*=.74;beep(190,110,.06,'sine',.14);
     burst(gx,GY,'#d9a76a',7);
    }else{
     st='roll';vy=0;vx*=.68;burst(gx,GY,'#d9a76a',8);
    }
   }
  }else if(st==='roll'){
   gx+=vx*t;rot+=vx*t*.05;
   const z=zones.find(z=>gx>=z.x&&gx<=z.x+z.w);
   const drag=z&&z.type==='mud'?900:260;
   vx=Math.max(0,vx-drag*t);
   if(z&&z.type==='mud'&&vx<80)vx=0;
   if(vx<=8){
    let s=Math.max(0,Math.round((gx-X0)/UNIT));
    let bonusTxt='';
    if(z&&z.type==='bonus'){s+=5;bonusTxt=' (+5 Bonus 🎯)'}
    else if(lastCrit){s+=3;bonusTxt=' (+3 Kadak 🔥)'}
    return end(s+' dande door!'+bonusTxt,s);
   }
  }else{
   vy-=G*t;h+=vy*t;gx+=vx*t;rot+=t*10;
   if(h<=4){h=4;return end('Chook gaye! 0 point',0)}
  }
 }else if(st==='result'&&(wait-=t)<=0)return reset();
 cam+=(Math.max(0,gx-W/k*.45)-cam)*Math.min(1,t*8);
}
