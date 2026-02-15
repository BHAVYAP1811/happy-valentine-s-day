
function checkAnswer(keyword,id,next){
 let v=document.getElementById(id).value.toLowerCase();
 if(v.includes(keyword)) location.href=next;
 else location.href='fail.html';
}
function checkDate(id,next){
 let v=document.getElementById(id).value.trim();
 if(v==='24/03/2024') location.href=next;
 else location.href='fail.html';
}
function movingNo(btn){
 btn.style.position='absolute';
 btn.style.left=Math.random()*70+'%';
 btn.style.top=Math.random()*70+'%';
}
setInterval(()=>{
 let h=document.createElement('div');
 h.className='heart';
 h.innerHTML='❤️';
 h.style.left=Math.random()*100+'%';
 document.body.appendChild(h);
 setTimeout(()=>h.remove(),6000);
},400);
