;(()=>{
 const gate=byId('gate'),canvas=byId('piste'),ctx=canvas.getContext('2d')
 const logo=document.querySelector('header span'),key='chilly-resort-entered'
 let raf,begin,depart=null,finishTimer
 function labels(){
   byId('gateLang').textContent=languageButton.textContent
   byId('gateSound').textContent=sound.textContent
   byId('tagline').textContent=translate('今天，你能扛住几度？','How cold can you go?')
   byId('admitText').textContent=translate('领取雪票','ENTER RESORT')
   byId('disclaimer').textContent=translate('本雪场只保证降温，不保证笑出声。','Laughter is not guaranteed. Frostbite is.')
   logo.title=translate('返回封面','Back to cover')
   logo.setAttribute('aria-label',logo.title)
 }
 function show(){
   if(gate.open)return
   labels();depart=null;gate.classList.remove('depart')
   begin=performance.now();gate.showModal();byId('admit').focus({preventScroll:true})
   frameGate(begin)
 }
 function done(){
   clearTimeout(finishTimer);cancelAnimationFrame(raf)
   try{localStorage.setItem(key,'1')}catch{}
   gate.close();if(!opened)playScene(-1);cover.hidden?next.focus({preventScroll:true}):cover.focus({preventScroll:true})
 }
 function enter(){
   if(depart!==null)return
   if(reduced.matches){done();return}
   depart=performance.now();gate.classList.add('depart')
   printSound(.09)
   finishTimer=setTimeout(done,1480)
   cancelAnimationFrame(raf);frameGate(depart)
 }
 function frameGate(now){
   const w=gate.clientWidth,h=gate.clientHeight,ratio=Math.min(devicePixelRatio,2)
   if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
     canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
   }
   ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h)
   const t=reduced.matches?1:(now-begin)/1000
   const u=depart===null?0:Math.min(1,(now-depart)/1470)
   // Upper lift line and cabins.
   ctx.save();ctx.lineWidth=1.7;ctx.strokeStyle='#103353'
   ctx.beginPath();ctx.moveTo(w*.54,h*.54);ctx.lineTo(w*1.1,h*.28);ctx.stroke()
   const k=Math.min(w/850,h/620)*.78
   for(let i=0;i<2;i++){
     const f=((t/25+i*.5+.11)%1)
     ctx.save();ctx.translate(w*(.54+.56*f),h*(.54-.26*f));ctx.scale(k*(.6+f),k*(.6+f));ctx.rotate(.045*Math.sin(t*2+i))
     ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,16);ctx.stroke()
     ctx.beginPath();ctx.roundRect(-24,15,48,38,12);ctx.fillStyle='#f15528';ctx.fill();ctx.stroke()
     for(let j=-1;j<=1;j++){ctx.fillStyle='#113958';ctx.fillRect(j*14-5,21,10,16)}
     ctx.fillStyle='#ffdb94';ctx.fillRect(-22,40,44,3);ctx.restore()
   }
   ctx.restore()
   const phase=t*.83,scale=Math.min(w/320,h/401,2.8)
   const travel=Math.sin(phase-.6),dir=Math.cos(phase-.6)>=0?1:-1
   const jump=Math.max(0,Math.cos(phase*2))**5
   const startX=w*(.46+travel*.23),x=startX+(w*1.4-startX)*u*u*2
   const y=h*(.586+.03*travel)-jump*scale*12
   const fall=Math.max(0,Math.sin(Math.PI*((t%13)-7)/1.25))*Number(t%13>7&&t%13<8.25&&u===0)
   ctx.save();ctx.translate(x,y);ctx.scale(scale*(u>.06?1:dir),scale)
   ctx.fillStyle='#13416c42';ctx.beginPath();ctx.ellipse(0,58+jump*12,55,5,0,0,Math.PI*2);ctx.fill()
   ctx.rotate(.09-.23*jump);ctx.strokeStyle='#102f51';ctx.lineWidth=3
   for(const dy of [0,7]){
     ctx.beginPath();ctx.moveTo(-55,47+dy);ctx.lineTo(42,47+dy);ctx.quadraticCurveTo(58,47+dy,61,35+dy);ctx.quadraticCurveTo(63,54+dy,43,54+dy);ctx.lineTo(-55,54+dy);ctx.closePath();ctx.fillStyle='#fa5b20';ctx.fill();ctx.stroke()
   }
   ctx.translate(0,46);ctx.rotate(fall*1.34);ctx.translate(0,-46)
   drawObserver(2,0,ctx,t,0);ctx.restore()
   for(let i=0;i<95;i++){
     const r=1+i%4,px=(i*193+t*(14+i%7))%(w+10),py=(i*137+t*(20+r*11))%(h+12)
     ctx.fillStyle='#fffefaab';ctx.beginPath();ctx.arc(px,py,r*.78,0,7);ctx.fill()
   }
   if(u>.19){
     const sweep=(u-.19)*1.85
     ctx.fillStyle='#fffaf0'
     for(let i=0;i<110;i++){
       const rad=h*(.03+(i%11)*.006)
       ctx.beginPath();ctx.arc(w*(sweep-.2+.14*Math.sin(i*77)),h*(i/108),rad,0,7);ctx.fill()
     }
     ctx.fillRect(0,0,Math.max(0,w*(sweep-.19)),h)
     if(u>.79)gate.style.opacity=Math.max(0,(1-u)/.21)
   }
   if(!reduced.matches)raf=requestAnimationFrame(frameGate)
 }
 gate.addEventListener('close',()=>{gate.style.opacity='';cancelAnimationFrame(raf)})
 gate.addEventListener('cancel',e=>{e.preventDefault();done()})
 gate.onclick=e=>{if(!e.target.closest('#gateTools'))enter()}
 byId('gateSound').onclick=()=>{sound.click();labels()}
 byId('gateLang').onclick=()=>{languageButton.click();labels()}
 languageButton.addEventListener('click',labels)
 logo.onclick=show
 logo.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();show()}}
 window.addEventListener('resize',()=>{if(gate.open&&reduced.matches)frameGate(performance.now())})
 labels()
 let seen=false
 try{seen=localStorage.getItem(key)==='1'}catch{}
 if(!gift&&(!seen||location.hash==='#cover'))show()
})()
