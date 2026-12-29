function line(pts,col,w){g.strokeStyle=col;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}
function dot(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function man(x,t){
 const f=t===p?1:-1,skin='#a8683c';
 line([[x-14,GY-3],[x-3,GY-42]],'#f4ead2',11);line([[x+14,GY-3],[x+3,GY-42]],'#f4ead2',11);
 line([[x-16,GY-2],[x-8,GY-2]],'#3b2414',6);line([[x+10,GY-2],[x+18,GY-2]],'#3b2414',6);
 g.fillStyle=COL[t];g.strokeStyle='#3b2414';g.lineWidth=2;g.beginPath();g.moveTo(x-10,GY-88);g.lineTo(x+10,GY-88);g.lineTo(x+15,GY-36);g.lineTo(x-15,GY-36);g.closePath();g.fill();g.stroke();
 line([[x,GY-80],[x+f*12,GY-72]],skin,7);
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
function draw(){
 g.save();g.fillStyle='#79c4ea';g.fillRect(0,0,W,H);
 g.translate(0,Math.min(0,(H-620*k)/2));g.scale(k,k);
 const vw=W/k;
 dot(vw-55,150,30,'#ffd95a');
 for(let i=0;i<9;i++){const x=i*260+90-cam*.4;line([[x,GY],[x,GY-70]],'#6b4226',14);dot(x,GY-95,42,'#3f7d3a');dot(x+30,GY-75,28,'#4e9145')}
 g.fillStyle='#c8894a';g.fillRect(0,GY,vw,800);
 g.translate(-cam,0);
 g.fillStyle='#fff3d6';g.font="500 13px 'Baloo 2',sans-serif";g.textAlign='center';
 for(let i=5;i<=40;i+=5){const x=X0+i*UNIT;g.fillRect(x-1,GY,3,12);g.fillText(i,x,GY+28)}
 dot(X0,GY+2,9,'#80502a');
 man(X0-55,p);
 const hand=[X0-43,GY-72],a=swing>0?-.3:st==='ready'?1.1:.5;
 line([hand,[hand[0]+Math.cos(a)*62,hand[1]+Math.sin(a)*62]],'#5a3418',7);
 man(fx,1-p);
 for(const q of fxs){if(q.txt){g.font="800 30px 'Baloo 2',sans-serif";g.fillStyle='#3b2414';g.fillText(q.txt,q.x,q.y)}else dot(q.x,q.y,3,q.col)}
 if(st==='up'){g.strokeStyle='#ffe14d';g.lineWidth=4;g.beginPath();g.arc(X0,GY-SWEET,24,0,7);g.stroke()}
 g.translate(gx,GY-h);g.rotate(rot);
 line([[-11,0],[11,0]],'#3b2414',9);line([[-9,0],[9,0]],'#f0b35e',5);
 g.restore();
 if(mode==='menu')return;
 if(mode==='solo')board(0,Math.min(W-20,360),0,'Level '+lv,`${sum(R[0])} / ${target()}`,true,sum(R[0])/target());
 else{const w=Math.min((W-30)/2,200);[0,1].forEach(i=>board(0,w,i,i?'Safed P2':'Laal P1',String(sum(R[i])),p===i))}
 g.textAlign='center';g.fillStyle='#3b2414';
 let m=msg;
 if(mode==='online')m=netErr?`Connection error: ${netErr}. Exit karke phir try karo`:room?.connected?.()===false?'Server se jud rahe hain...':!peer()?`Dost ka intezaar, wo code ${roomCode} daale`:st==='watch'?`Player ${p+1} khel raha hai. ${msg}`:msg;
 g.font="800 17px 'Baloo 2',sans-serif";g.fillText(m,W/2,120,W-16);
 if(mode==='online')g.fillText(`Tum ${me?'Safed (P2)':'Laal (P1)'} ho, code ${roomCode}`,W/2,142,W-16);
 if(fielding()){
  const mx=x=>20+Math.max(0,Math.min(1,(x-X0)/950))*(W-40);
  line([[20,184],[W-20,184]],'#3b2414',4);dot(mx(fx),184,9,COL[me]);dot(mx(gx),184-h/12,6,'#ffe14d');
  g.fillStyle='#3b2414';g.fillText('◀ ▶ se gilli pakdo',W/2,210);
 }
}
