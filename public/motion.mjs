// Independent cartoon layers. No screenshot animation or mockup crops.
const rig=document.getElementById('kingRig');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
if(rig){
 const scene=rig.closest('.hero-scene');
 let frame=0,targetX=0,targetY=0,x=0,y=0;
 function render(){frame=0;if(reduce.matches)return;x+=(targetX-x)*.13;y+=(targetY-y)*.13;rig.style.setProperty('--look-x',x.toFixed(2)+'px');rig.style.setProperty('--look-y',y.toFixed(2)+'px');if(Math.abs(targetX-x)+Math.abs(targetY-y)>.06)frame=requestAnimationFrame(render);}
 function queue(){if(!frame&&!reduce.matches)frame=requestAnimationFrame(render);}
 scene.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const b=scene.getBoundingClientRect();targetX=Math.max(-4,Math.min(4,(e.clientX-b.left-b.width/2)/b.width*8));targetY=Math.max(-2,Math.min(2,(e.clientY-b.top-b.height/2)/b.height*4));queue();});
 scene.addEventListener('pointerleave',()=>{targetX=targetY=0;queue();});
 reduce.addEventListener('change',()=>{if(reduce.matches){cancelAnimationFrame(frame);frame=0;x=y=targetX=targetY=0;rig.style.removeProperty('--look-x');rig.style.removeProperty('--look-y');}});
}