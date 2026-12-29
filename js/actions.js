function tap(){
 if(mode==='online'&&!peer())return;
 if(st==='ready'){beep(300,750,.14);st='up';vy=520;swing=.2;msg='Ghere mein aane do...'}
 else if(st==='up'&&vy<0){
  swing=.25;const d=h-SWEET,win=mode==='solo'?Math.max(30,68-4*lv):60;
  if(Math.abs(d)>win){beep(220,90,.2,'triangle');st='miss';msg='Arre! Chook gaye';return}
  const q=1-Math.abs(d)/win,v=480+q*430,a=(40+d*.3)*Math.PI/180;
  vx=v*Math.cos(a);vy=v*Math.sin(a);st='fly';beep(1100,180,.09,'square',.3);burst(gx,GY-h,'#ffe14d');msg=q>.8?'Kya zordaar shot!':q>.45?'Badhiya!':'Halka laga';
 }
}
let ac,fxs=[];
function beep(f,to,d,type='sine',v=.2,at=0){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),a=ac.createGain(),s=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(to,s+d);a.gain.setValueAtTime(v,s);a.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(a).connect(ac.destination);o.start(s);o.stop(s+d)}catch(e){}}
function burst(x,y,col){for(let i=0;i<14;i++)fxs.push({x,y,vx:Math.random()*200-100,vy:-Math.random()*180,t:.6,col})}
function end(text,pts){msg=text;R[p].push(pts);st='result';wait=1.8;
 if(pts>0){[523,659,784].forEach((f,i)=>beep(f,f,.15,'triangle',.2,i*.1));burst(gx,GY,'#f3d3a0');fxs.push({x:gx,y:GY-60,vx:0,vy:-40,t:1.4,txt:'+'+pts})}else beep(260,80,.4,'sawtooth',.12);
 send()}
