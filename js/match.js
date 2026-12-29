function size(){const d=devicePixelRatio||1;W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;k=Math.min(H/620,W/340);g.setTransform(d,0,0,d,0,0)}
addEventListener('resize',size);size();
const sum=a=>a.reduce((s,v)=>s+v,0),goal=l=>Math.min(110,40+10*l),target=()=>goal(lv);
const turn=()=>mode==='solo'||R[0].length<N?0:1;
const over=()=>mode==='solo'?R[0].length>=N||sum(R[0])>=target():R[0].length>=N&&R[1].length>=N;

function makeZones(){
 zones=[];
 if(mode==='online')return;
 const types=['stone','mud','bonus'];
 for(let i=0;i<3;i++){
  const x=340+i*250+Math.random()*110;
  zones.push({x,w:56,type:types[i%types.length]});
 }
}

function home(t,m){
 title.textContent=t;info.textContent=m;info.hidden=!m;
 resultBox.hidden=true;main.hidden=false;bNext.hidden=true;bRetry.hidden=true;
 online.hidden=true;levels.hidden=true;pad.hidden=true;$('tut').hidden=true;dir=0;menu.style.display='flex';
}
const fielding=()=>mode==='online'&&p!==me;
function reset(){
 if(over())return finish();
 p=turn();gx=X0;h=6;vx=vy=rot=cam=bounces=0;trail=[];lastCrit=false;fielderRun=0;
 if(mode==='online'&&p!==me){st='watch';return}
 if(mode!=='online'){
  fx=340+Math.random()*380;
  fx2=680+Math.random()*340;
  const maxW=mode==='solo'&&lv>=2?Math.min(75,20+lv*10):0;
  wind=maxW?Math.round((Math.random()*2-1)*maxW):0;
 }
 st='ready';msg=(mode==='solo'?'':`Player ${p+1}: `)+'tap karke uchhalo';
}
function begin(m){
 mode=m;R=[[],[]];fx=450;fx2=820;p=0;confetti=[];
 menu.style.display='none';$('exit').hidden=false;
 makeZones();reset();send();
}

function spawnConfetti(){
 const cols=['#ffc53d','#ff6b35','#4cd964','#5ac8fa','#ffffff','#ff3b30'];
 for(let i=0;i<65;i++){
  confetti.push({
   x:Math.random()*W,y:-20-Math.random()*120,
   vx:(Math.random()-.5)*220,vy:90+Math.random()*180,
   r:Math.random()*6,vr:(Math.random()-.5)*12,
   col:cols[i%cols.length],t:3.5+Math.random()*1.5
  });
 }
}

function renderTurnPills(arr){
 const mx=Math.max(0,...arr);
 return arr.map((v,i)=>`<span class="turn-pill ${v===0?'zero':v===mx&&mx>0?'best':''}">#${i+1}: ${v===0?'✕':v}</span>`).join('');
}

function finish(){
 const playedMode=mode,a=sum(R[0]),b=sum(R[1]);
 send();mode='menu';st='watch';$('exit').hidden=true;$('ask').hidden=true;
 home('Khel Khatam','');
 info.hidden=true;resultBox.hidden=false;
 bNext.className='primary';bRetry.className='alt';

 if(playedMode==='solo'){
  const win=a>=target(),stars=win?Math.max(1,Math.min(3,N-R[0].length+1)):0;
  nextLv=win?lv+1:lv;
  if(win){
   level=Math.max(level,lv+1);
   starsMap[lv]=Math.max(starsMap[lv]||0,stars);
   try{localStorage.setItem('gilliLevel',level);localStorage.setItem('gilliStars',JSON.stringify(starsMap))}catch(e){}
   spawnConfetti();
   [523,659,784,1047].forEach((n,i)=>beep(n,n,.2,'triangle',.2,i*.13));
  }
  title.textContent=win?`Level ${lv} Jeet! 🏆`:`Level ${lv} Haar`;
  resBadge.textContent=win?'CHAMPION 🎉':'THODA AUR! 💪';
  resBadge.className='res-badge '+(win?'win':'lose');
  resStars.innerHTML=[1,2,3].map(i=>`<span>${i<=stars?'⭐':'☆'}</span>`).join('');
  resStars.hidden=false;
  resScore.innerHTML=`<div class="score-hero"><span class="big">${a} <small style="font-size:1rem;color:#fff3d6">/ ${target()}</small></span><span class="sub">${win?`Agla target: ${goal(lv+1)} dande`:`Sirf ${target()-a} dande kam pade`}</span></div>`;
  resTurns.innerHTML=renderTurnPills(R[0]);
  const maxTurn=Math.max(0,...R[0]);
  resStats.innerHTML=`<div>Best Shot<b>${maxTurn} dande</b></div><div>All-Time Best<b>${bestShot} dande</b></div><div>Baari<b>${R[0].length}/${N}</b></div>`;
  if(win){
   bNext.textContent=`▶ Level ${lv+1} Khelo`;bNext.hidden=false;
   bRetry.textContent=`🔁 Level ${lv} Dobara`;bRetry.hidden=false;bRetry.onclick=()=>play(lv);
  }else{
   bNext.textContent=`🔁 Level ${lv} Dobara`;bNext.hidden=false;
  }
 }else{
  const draw=a===b,p1Win=a>b;
  if(!draw)spawnConfetti();
  [523,659,784,1047].forEach((n,i)=>beep(n,n,.18,'triangle',.18,i*.12));
  title.textContent=draw?'Match Barabar! 🤝':(p1Win?'Laal (P1) Jeeta! 🏆':'Safed (P2) Jeeta! 🏆');
  resBadge.textContent=draw?'DRAW MATCH':(p1Win?'LAAL TEAM WINNER':'SAFED TEAM WINNER');
  resBadge.className='res-badge win';
  resStars.hidden=true;
  resScore.innerHTML=`<div class="vs-card ${p1Win?'winner':''}"><span class="team">${p1Win?'👑 ':''}Laal P1</span><span class="pts">${a}</span></div><div class="vs-card ${!draw&&!p1Win?'winner':''}"><span class="team">${!draw&&!p1Win?'👑 ':''}Safed P2</span><span class="pts">${b}</span></div>`;
  resTurns.innerHTML=renderTurnPills(R[0]);
  const diff=Math.abs(a-b);
  resStats.innerHTML=`<div>Margin<b>${draw?'0 (Tie)':diff+' dande'}</b></div><div>P1 Best<b>${Math.max(0,...R[0])}</b></div><div>P2 Best<b>${Math.max(0,...R[1])}</b></div>`;
  bRetry.textContent='🔁 Phir Se Takkar';bRetry.hidden=false;
  bRetry.onclick=()=>begin(playedMode);
 }
}
function leave(){if(room){room.leave().catch(()=>{});room=null}}
