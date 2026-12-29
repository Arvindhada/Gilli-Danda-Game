function tap(){
 if(mode==='online'&&!peer())return;
 if(st==='ready'){
  beep(300,750,.14);st='up';vy=520;swing=.25;bounces=0;trail=[];lastCrit=false;
  msg='Neeche aane par maaro!';
 }else if(st==='up'&&vy<0){
  swing=.32;const d=h-SWEET,win=mode==='solo'?Math.max(30,68-4*lv):60;
  if(Math.abs(d)>win){beep(220,90,.2,'triangle');st='miss';msg='Arre! Chook gaye';return}
  const q=1-Math.abs(d)/win,crit=q>.86;
  lastCrit=crit;
  const v=480+q*450+(crit?90:0),a=(40+d*.3)*Math.PI/180;
  vx=v*Math.cos(a);vy=v*Math.sin(a);st='fly';
  if(crit){
   shake=10;beep(1300,260,.12,'square',.34);beep(880,1200,.14,'triangle',.2,0.05);
   burst(gx,GY-h,'#ffe14d',22);burst(gx,GY-h,'#ff6b35',10);
   fxs.push({x:gx,y:GY-h-30,vx:0,vy:-55,t:1.1,txt:'🔥 KADAK!'});
   msg='🔥 Kya KADAK shot!';
  }else{
   shake=4;beep(1100,180,.09,'square',.28);burst(gx,GY-h,'#ffe14d',14);
   msg=q>.45?'Badhiya shot!':'Halka laga';
  }
 }
}
let ac,fxs=[];
function syncMuteBtn(){const b=$('mute');if(b)b.textContent=muted?'🔇':'🔊'}
syncMuteBtn();
function beep(f,to,d,type='sine',v=.2,at=0){
 if(muted)return;
 try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),a=ac.createGain(),s=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(to,s+d);a.gain.setValueAtTime(v,s);a.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(a).connect(ac.destination);o.start(s);o.stop(s+d)}catch(e){}
}
function burst(x,y,col,n=14){for(let i=0;i<n;i++)fxs.push({x,y,vx:Math.random()*220-110,vy:-Math.random()*200-20,t:.55+Math.random()*.2,col})}
function updateTut(){
 const el=$('tut');if(!el)return;
 if(tutDone||mode==='menu'||!$('ask').hidden||st==='watch'||st==='result'){el.hidden=true;return}
 el.hidden=false;
 if(st==='ready')el.innerHTML='<b>STEP 1 / 3 · UCHHALO</b>Gilli ko hawa mein uchhalne ke liye kahin bhi TAP (ya Space) karo 👆';
 else if(st==='up'&&vy>=0)el.innerHTML='<b>STEP 2 / 3 · INTEZAAR</b>Ruko! Gilli ko upar se neeche aane do ⏳';
 else if(st==='up'&&vy<0)el.innerHTML='<b>STEP 3 / 3 · AB MAARO!</b>Green ghere mein aate hi turant TAP karo 🏏';
 else if(st==='fly'||st==='roll')el.innerHTML='<b>BADHIYA!</b>Fielder se bache toh jitne dande door, utne points 🎯';
 else el.hidden=true;
}
function end(text,pts){
 msg=text;R[p].push(pts);st='result';wait=1.8;
 if(!tutDone){tutDone=true;try{localStorage.setItem('gilliTutDone','1')}catch(e){}}
 updateTut();
 if(pts>0&&pts>bestShot&&mode!=='online'){
  bestShot=pts;try{localStorage.setItem('gilliBest',bestShot)}catch(e){}
 }
 if(pts>0){
  [523,659,784].forEach((f,i)=>beep(f,f,.15,'triangle',.2,i*.1));
  burst(gx,GY,'#f3d3a0',16);
  fxs.push({x:gx,y:GY-60,vx:0,vy:-45,t:1.4,txt:'+'+pts+(lastCrit?' 🔥':'')});
 }else beep(260,80,.4,'sawtooth',.12);
 send();
}
