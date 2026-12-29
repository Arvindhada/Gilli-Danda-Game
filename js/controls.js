c.addEventListener('pointerdown',tap);
$('mute').onclick=e=>{
 e.stopPropagation();muted=!muted;
 try{localStorage.setItem('gilliMuted',muted?'1':'0')}catch(err){}
 syncMuteBtn();
 if(!muted)beep(600,820,.08);
};
$('exit').onclick=()=>{$('ask').hidden=false;$('tut').hidden=true};
$('no').onclick=()=>{$('ask').hidden=true;updateTut()};
$('yes').onclick=()=>{
 leave();mode='menu';st='watch';R=[[],[]];p=0;gx=X0;h=6;cam=rot=0;msg='';zones=[];wind=0;
 $('ask').hidden=true;$('exit').hidden=true;
 home('Gilli Danda','Game chhod diya. Naya khel chuno.');
};
addEventListener('keydown',e=>{
 if(e.code==='Space'&&mode!=='menu'&&$('ask').hidden){e.preventDefault();if(!e.repeat)tap()}
});
