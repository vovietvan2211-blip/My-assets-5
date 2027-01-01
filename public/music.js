(()=>{
  const a=new Audio('music/bgm.mp3');a.loop=true;a.volume=0.4;
  const b=document.createElement('button');b.textContent='🔊';
  b.style.cssText='position:fixed;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:70;font-size:22px;background:#fff;border-radius:99px;width:44px;height:44px;box-shadow:0 2px 8px #0004';
  let off=false;
  const play=()=>{if(!off)a.play().catch(()=>{});};
  a.oncanplay=()=>{if(!b.isConnected)document.body.appendChild(b);};
  b.onclick=e=>{e.stopPropagation();off=!a.paused;off?a.pause():a.play().catch(()=>{});b.textContent=off?'🔇':'🔊';};
  document.addEventListener('click',play);play();
})();
