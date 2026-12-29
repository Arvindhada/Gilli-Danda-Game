c.addEventListener('pointerdown',tap);
$('exit').onclick=()=>$('ask').hidden=false;
$('no').onclick=()=>$('ask').hidden=true;
$('yes').onclick=()=>{
 leave();mode='menu';st='watch';R=[[],[]];p=0;gx=X0;h=6;cam=rot=0;msg='';
 $('ask').hidden=true;$('exit').hidden=true;
 home('Gilli Danda','Game chhod diya. Naya khel chuno.');
};
addEventListener('keydown',e=>{if(e.code==='Space'&&mode!=='menu'&&$('ask').hidden){e.preventDefault();if(!e.repeat)tap()}});
