function line(pts,col,w){g.strokeStyle=col;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}
function dot(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function man(x,t,run=0){
 const f=t===p?1:-1,skin='#a8683c',step=run?Math.sin(animT*22)*14:0;
 line([[x-12+step,GY-3],[x-3,GY-42]],'#f4ead2',11);line([[x+12-step,GY-3],[x+3,GY-42]],'#f4ead2',11);
 line([[x-14+step,GY-2],[x-6+step,GY-2]],'#3b2414',6);line([[x+8-step,GY-2],[x+16-step,GY-2]],'#3b2414',6);
 g.fillStyle=COL[t];g.strokeStyle='#3b2414';g.lineWidth=2;g.beginPath();g.moveTo(x-10,GY-88);g.lineTo(x+10,GY-88);g.lineTo(x+15,GY-36);g.lineTo(x-15,GY-36);g.closePath();g.fill();g.stroke();
 line([[x,GY-80],[x+f*12-step*.5,GY-72]],skin,7);
 dot(x,GY-102,13,skin);dot(x+f*5,GY-104,2,'#201008');line([[x+f*2,GY-96],[x+f*11,GY-97]],'#201008',3);
 line([[x-f*9,GY-113],[x-f*19,GY-92]],COL[t],6);
 line([[x-10,GY-115],[x+10,GY-115]],'#3b2414',15);line([[x-10,GY-115],[x+10,GY-115]],COL[t],12);
 g.fillStyle='#3b2414';g.font="800 14px 'Baloo 2',sans-serif";g.textAlign='center';g.fillText(mode==='solo'?(t===p?'Tum':'Fielder'):'P'+(t+1),x,GY-135);
}
function board(x,w,i,name,score,on,prog){
 if(mode==='solo')x=(W-w)/2;else x=W/2+(i?5:-5-w);
 g.fillStyle=i?'#fffaf0':'#c93526';g.strokeStyle=on?'#ffc53d':'#3b2414';g.lineWidth=on?5:2;
 g.beginPath();g.roundRect(x,8,w,86,14);g.fill();g.stroke();
 g.fillStyle=i?'#3b2414':'#fff3d6';g.textAlign='left';g.font="800 15px 'Baloo 2',sans-serif";g.fillText((on?'▶ ':'')+name,x+10,30,w*.55);
 g.textAlign='right';g.font="800 24px 'Baloo 2',sans-serif";g.fillText(score,x+w-10,34,w*.45);
 if(prog!==undefined){g.fillStyle='#00000055';g.fillRect(x+10,42,w-20,8);g.fillStyle='#ffc53d';g.fillRect(x+10,42,(w-20)*Math.min(1,prog),8)}
 const r=Math.min(13,(w-20)/11),gap=(w-20)/N;g.textAlign='center';g.font="800 12px 'Baloo 2',sans-serif";
 for(let j=0;j<N;j++){const cx=x+10+gap*(j+.5),v=R[i][j];dot(cx,72,r,v===undefined?'#00000033':v?'#ffc53d':'#777');if(v!==undefined){g.fillStyle='#2a180b';g.fillText(v||'✕',cx,76)}}
}
function drawZones(){
 for(const z of zones){
  if(z.type==='mud'){
   g.fillStyle='#6b4226';g.beginPath();g.ellipse(z.x+z.w/2,GY+4,z.w/2,7,0,0,7);g.fill();
   g.fillStyle='#4a2c17';g.font="800 11px 'Baloo 2',sans-serif";g.textAlign='center';g.fillText('Keechad',z.x+z.w/2,GY+20);
  }else if(z.type==='stone'){
   g.fillStyle='#9b958e';g.beginPath();g.ellipse(z.x+z.w/2,GY+1,z.w*.38,8,0,0,7);g.fill();
   g.fillStyle='#d8d2c9';g.beginPath();g.ellipse(z.x+z.w/2-4,GY-1,z.w*.22,4,0,0,7);g.fill();
   g.fillStyle='#3b2414';g.font="800 11px 'Baloo 2',sans-serif";g.textAlign='center';g.fillText('Patthar',z.x+z.w/2,GY+20);
  }else{
   g.fillStyle='#ffc53d44';g.fillRect(z.x,GY-4,z.w,8);
   g.strokeStyle='#ffc53d';g.lineWidth=2;g.strokeRect(z.x,GY-4,z.w,8);
   g.fillStyle='#ffe680';g.font="800 11px 'Baloo 2',sans-serif";g.textAlign='center';g.fillText('+5 Bonus',z.x+z.w/2,GY+20);
  }
 }
}
function draw(){
 g.save();
 const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#5eb5e8');sky.addColorStop(1,'#a7ddf7');
 g.fillStyle=sky;g.fillRect(0,0,W,H);
 if(shake>0)g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
 g.translate(0,Math.min(0,(H-620*k)/2));g.scale(k,k);
 const vw=W/k;
 dot(vw-55,145,32,'#ffe57f');dot(vw-55,145,42,'#ffe57f33');
 // Clouds
 for(const cl of clouds){
  const cx=((cl.x-cam*.15)%1800+1800)%1800-150;
  dot(cx,cl.y+3,20*cl.s,'#d8eefc');dot(cx+22*cl.s,cl.y-5*cl.s,25*cl.s,'#d8eefc');dot(cx+44*cl.s,cl.y+3,18*cl.s,'#d8eefc');
  dot(cx,cl.y,20*cl.s,'#ffffff');dot(cx+22*cl.s,cl.y-7*cl.s,25*cl.s,'#ffffff');dot(cx+44*cl.s,cl.y,18*cl.s,'#ffffff');
 }
 // Distant village huts & trees
 for(let i=0;i<9;i++){
  const x=i*260+90-cam*.4;
  if(i%2===0){
   g.fillStyle='#e6c38c';g.fillRect(x+48,GY-52,64,52);
   g.fillStyle='#9c5728';g.beginPath();g.moveTo(x+38,GY-52);g.lineTo(x+80,GY-86);g.lineTo(x+122,GY-52);g.closePath();g.fill();
   g.fillStyle='#4a2c17';g.fillRect(x+72,GY-28,16,28);
   g.fillStyle='#fff3d6';g.fillRect(x+55,GY-42,12,12);
  }
  line([[x,GY],[x,GY-70]],'#6b4226',14);dot(x,GY-95,42,'#3f7d3a');dot(x+30,GY-75,28,'#4e9145');
 }
 // Ground + grass strip
 g.fillStyle='#55993b';g.fillRect(0,GY-12,vw,16);
 g.fillStyle='#73b856';g.fillRect(0,GY-12,vw,6);
 g.fillStyle='#c8894a';g.fillRect(0,GY+4,vw,800);
 g.translate(-cam,0);
 g.fillStyle='#fff3d6';g.font="500 13px 'Baloo 2',sans-serif";g.textAlign='center';
 for(let i=5;i<=45;i+=5){const x=X0+i*UNIT;g.fillRect(x-1,GY,3,12);g.fillText(i,x,GY+28)}
 drawZones();
 dot(X0,GY+2,9,'#80502a');
 man(X0-55,p);
 const hand=[X0-43,GY-72],a=swing>0?-.45+(.25-swing)*2:st==='ready'?1.1:.5;
 line([hand,[hand[0]+Math.cos(a)*64,hand[1]+Math.sin(a)*64]],'#5a3418',7);
 man(fx,1-p,st==='fly'?fielderRun:0);
 if(mode==='solo'&&lv>=3)man(fx2,1-p,st==='fly'?1:0);

 // Flight trail
 for(const tr of trail){
  const alpha=Math.max(0,tr.t/.55);
  dot(tr.x,tr.y,lastCrit?8*alpha:6*alpha,lastCrit?`rgba(255,130,30,${alpha*.8})`:`rgba(255,248,214,${alpha*.75})`);
 }
 for(const q of fxs){if(q.txt){g.font="800 28px 'Baloo 2',sans-serif";g.fillStyle='#3b2414';g.fillText(q.txt,q.x,q.y)}else dot(q.x,q.y,3.5,q.col)}

 // Sweet-spot ring: dim while going up, bright & pulsing when falling!
 if(st==='up'){
  const readyHit=vy<0;
  g.strokeStyle=readyHit?'#4cd964':'#ffffff66';
  g.lineWidth=readyHit?5:3;
  const r=readyHit?24+Math.sin(animT*20)*3:24;
  g.beginPath();g.arc(X0,GY-SWEET,r,0,7);g.stroke();
  if(readyHit){dot(X0,GY-SWEET,6,'#ffe14d88')}
 }else if(st==='ready'&&!tutDone){
  g.strokeStyle='#ffc53daa';g.lineWidth=3;
  g.beginPath();g.arc(X0,GY-h,18+Math.sin(animT*8)*4,0,7);g.stroke();
 }
 g.translate(gx,GY-h);g.rotate(rot);
 line([[-11,0],[11,0]],'#3b2414',9);line([[-9,0],[9,0]],lastCrit?'#ffe14d':'#f0b35e',5);
 g.restore();

 // Confetti overlay (even in menu)
 for(const cf of confetti){
  g.save();g.translate(cf.x,cf.y);g.rotate(cf.r);g.fillStyle=cf.col;g.fillRect(-5,-3,10,6);g.restore();
 }

 if(mode==='menu')return;
 if(mode==='solo')board(0,Math.min(W-20,360),0,'Level '+lv,`${sum(R[0])} / ${target()}`,true,sum(R[0])/target());
 else{const w=Math.min((W-30)/2,200);[0,1].forEach(i=>board(0,w,i,i?'Safed P2':'Laal P1',String(sum(R[i])),p===i))}
 g.textAlign='center';g.fillStyle='#3b2414';
 let m=msg;
 if(mode==='online')m=netErr?`Connection error: ${netErr}. Exit karke phir try karo`:room?.connected?.()===false?'Server se jud rahe hain...':!peer()?`Dost ka intezaar, wo code ${roomCode} daale`:st==='watch'?`Player ${p+1} khel raha hai. ${msg}`:msg;
 g.font="800 17px 'Baloo 2',sans-serif";g.fillText(m,W/2,120,W-16);
 if(wind!==0&&mode!=='online'){
  g.font="800 13px 'Baloo 2',sans-serif";
  g.fillText(`💨 Hawa: ${wind>0?'Aage →':'← Peeche'} (${Math.abs(wind)})`,W/2,140,W-16);
 }
 if(mode==='online')g.fillText(`Tum ${me?'Safed (P2)':'Laal (P1)'} ho, code ${roomCode}`,W/2,142,W-16);
 if(fielding()){
  const mx=x=>20+Math.max(0,Math.min(1,(x-X0)/950))*(W-40);
  line([[20,184],[W-20,184]],'#3b2414',4);dot(mx(fx),184,9,COL[me]);dot(mx(gx),184-h/12,6,'#ffe14d');
  g.fillStyle='#3b2414';g.fillText('◀ ▶ se gilli pakdo',W/2,210);
 }
}
