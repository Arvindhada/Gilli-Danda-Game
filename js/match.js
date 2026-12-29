function size(){const d=devicePixelRatio||1;W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;k=Math.min(H/620,W/340);g.setTransform(d,0,0,d,0,0)}
addEventListener('resize',size);size();
const sum=a=>a.reduce((s,v)=>s+v,0),goal=l=>Math.min(100,40+10*l),target=()=>goal(lv);
const turn=()=>mode==='solo'||R[0].length<N?0:1;
const over=()=>mode==='solo'?R[0].length>=N||sum(R[0])>=target():R[0].length>=N&&R[1].length>=N;
function home(t,m){title.textContent=t;info.textContent=m;main.hidden=false;bNext.hidden=true;online.hidden=true;levels.hidden=true;pad.hidden=true;dir=0;menu.style.display='flex'}
const fielding=()=>mode==='online'&&p!==me;
function reset(){
 if(over())return finish();
 p=turn();gx=X0;h=6;vx=vy=rot=cam=0;
 if(mode==='online'&&p!==me){st='watch';return}
 if(mode!=='online')fx=330+Math.random()*450;st='ready';msg=(mode==='solo'?'':'Player '+(p+1)+': ')+'tap karke uchhalo';
}
function begin(m){mode=m;R=[[],[]];fx=450;p=0;menu.style.display='none';$('exit').hidden=false;reset();send()}
function finish(){
 let t;const a=sum(R[0]),b=sum(R[1]);
 let head='Khel khatam';
 if(mode==='solo'){
  const win=a>=target(),stars=Math.max(1,Math.min(3,N-R[0].length+1)),list='Baari: '+R[0].join(' · ');
  nextLv=win?lv+1:lv;
  if(win){level=Math.max(level,lv+1);try{localStorage.setItem('gilliLevel',level)}catch(e){}
   head='⭐'.repeat(stars)+'☆'.repeat(3-stars);t=`Level ${lv} paar! 🎉\n${a} dande (target ${target()})\n${list}\nAgla target: ${goal(lv+1)}`;
   bNext.textContent=`▶ Level ${lv+1} khelo`;[523,659,784,1047].forEach((n,i)=>beep(n,n,.2,'triangle',.2,i*.13));
  }else{head='Thoda aur! 💪';t=`Level ${lv}: ${a}/${target()} dande\nSirf ${target()-a} kam pade.\n${list}`;bNext.textContent=`🔁 Level ${lv} dobara`}
 }else t=`Laal (P1): ${a}  |  Safed (P2): ${b}\n`+(a===b?'Barabar!':(a>b?'Laal':'Safed')+' team jeeti!');
 send();mode='menu';st='watch';$('exit').hidden=true;$('ask').hidden=true;home(head,t);if(head!=='Khel khatam')bNext.hidden=false;
}
function leave(){if(room){room.leave().catch(()=>{});room=null}}
