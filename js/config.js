const $=id=>document.getElementById(id),c=$('c'),g=c.getContext('2d');
const G=900,X0=100,GY=470,SWEET=90,UNIT=30,N=5,COL=['#d6402f','#ffffff'];
let W,H,k,mode='menu',p=0,me=0,R=[[],[]],st='watch',gx=X0,h=6,vx=0,vy=0,rot=0,fx=500,fx2=820,cam=0,msg='',wait=0,swing=0,last=0,sent=0,level=1,lv=1,api=null,room=null,roomCode='',netErr='',busy=false,dir=0,nextLv=0;
let wind=0,zones=[],shake=0,bounces=0,trail=[],confetti=[],muted=false,bestShot=0,starsMap={},lastCrit=false,animT=0,fielderRun=0,tutDone=false;
const clouds=Array.from({length:6},(_,i)=>({x:i*240+40,y:150+(i%3)*34,s:.9+(i%3)*.28,sp:14+(i%3)*6}));
try{
 level=Math.max(1,+localStorage.getItem('gilliLevel')||1);
 bestShot=Math.max(0,+localStorage.getItem('gilliBest')||0);
 muted=localStorage.getItem('gilliMuted')==='1';
 tutDone=localStorage.getItem('gilliTutDone')==='1';
 starsMap=JSON.parse(localStorage.getItem('gilliStars')||'{}')||{};
}catch(e){}
if(!window.claude)bTwo.hidden=true;
(window.claude?.use?.('room')||Promise.resolve(null)).then(r=>api=r).catch(()=>{});
