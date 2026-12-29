const play=n=>{leave();lv=n;begin('solo')};
bNext.onclick=()=>play(nextLv);
bRetry.onclick=()=>play(lv);
bMapBack.onclick=()=>home('Gilli Danda','Khel chuno.');
bSolo.onclick=()=>{
 bNext.hidden=true;bRetry.hidden=true;resultBox.hidden=true;info.hidden=false;
 main.hidden=true;levels.hidden=false;title.textContent='Levels';
 info.textContent=`${level-1} level paar · Best Shot: ${bestShot} dande`;
 grid.textContent='';
 for(let n=1;n<=Math.ceil((level+3)/3)*3;n++){
  const b=document.createElement('button');
  const st=starsMap[n]||0;
  const starTxt=n<level?('⭐'.repeat(st)+'☆'.repeat(3-st)):n===level?'Khelo':'Locked';
  b.innerHTML=`<span>${n<level?'✅ ':n>level?'🔒 ':'▶ '}${n}</span><span class="lv-stars">${starTxt}</span>`;
  b.disabled=n>level;b.onclick=()=>play(n);grid.append(b);
 }
};
bLocal.onclick=()=>{leave();begin('local')};
async function connect(cd,role){
 if(busy)return;busy=true;info.textContent='Connect ho raha hai, ruko...';
 try{
  if(!api)api=await window.claude?.use?.('room');
  if(!api){info.textContent='Yahan online mode nahi chal sakta. Game ko uske link se, Claude mein sign in karke kholo.';return}
  leave();netErr='';room=await api.join('gilli-'+cd);roomCode=cd;me=role;
  room.onConnection?.(()=>{},e=>netErr=e.code);begin('online')
 }catch(e){info.textContent='Room nahi juda ('+(e.code||'error')+'). Phir try karo.'}
 finally{busy=false}
}
bHost.onclick=()=>connect(String(1000+Math.floor(Math.random()*9000)),0);
bTwo.onclick=()=>{main.hidden=true;online.hidden=false;info.textContent='Ek khiladi match banaye, doosra uska code daale.'};
bBack.onclick=()=>home('Gilli Danda','Khel chuno.');
for(const [b,d] of [[bL,-1],[bR,1]]){b.onpointerdown=e=>{dir=d;b.setPointerCapture?.(e.pointerId)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>dir=0;b.oncontextmenu=e=>e.preventDefault()}
const key=(e,d)=>{if(e.code==='ArrowLeft'||e.code==='ArrowRight')dir=d?(e.code==='ArrowLeft'?-1:1):0};
addEventListener('keydown',e=>key(e,1));addEventListener('keyup',e=>key(e,0));
bJoin.onclick=()=>/^\d{4}$/.test(code.value)?connect(code.value,1):info.textContent='4 ank ka code likho.';
const peer=()=>room&&room.peers().filter(q=>!q.sameTab&&q.presence.role===1-me).sort((a,b)=>b.updatedAt-a.updatedAt)[0];
function send(){if(room&&mode==='online')room.presence({role:me,r:R[me],f:Math.round(fx),s:{gx:Math.round(gx),h:Math.round(h),fx:Math.round(fx),rot:+rot.toFixed(2),st,msg,sw:swing>0}}).catch(e=>{if(e.code!=='upstream_error')netErr=e.code})}
