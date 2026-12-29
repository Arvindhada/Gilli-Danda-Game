function loop(t){const dt=Math.min(.03,(t-last)/1000||0);last=t;if(mode!=='menu'&&$('ask').hidden){update(dt);if(t-sent>90){sent=t;send()}}draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
