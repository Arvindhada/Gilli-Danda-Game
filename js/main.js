function loop(t){
 const dt=Math.min(.03,(t-last)/1000||0);last=t;
 if(mode!=='menu'&&$('ask').hidden){
  update(dt);
  if(t-sent>90){sent=t;send()}
 }else{
  animT+=dt;
  for(const cl of clouds){cl.x+=cl.sp*dt;if(cl.x>1400)cl.x=-160}
  for(const cf of confetti){cf.t-=dt;cf.x+=cf.vx*dt;cf.y+=cf.vy*dt;cf.vy+=240*dt;cf.r+=cf.vr*dt}
  confetti=confetti.filter(cf=>cf.t>0);
 }
 draw();
 requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
