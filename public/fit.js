// Fits the task list and the host screen to any device; lets you swap the small icons with pictures.
(()=>{
const css=t=>document.head.insertAdjacentHTML('beforeend',`<style>${t}</style>`);
const find=async base=>{for(const e of ['png','webp','jpg','gif']){try{const r=await fetch(`img/${base}.${e}`);if(r.ok)return `img/${base}.${e}`;}catch{}}return null;};
// Replace one emoji (text) with a picture from public/img
const swap=(root,emoji,name)=>root&&find(name).then(src=>{
  if(!src)return;
  const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while((n=walk.nextNode())){
    const i=n.data.indexOf(emoji);if(i<0)continue;
    const rest=n.splitText(i);rest.data=rest.data.slice(emoji.length);
    const img=new Image();img.src=src;img.alt='';img.style.cssText='display:inline-block;height:1.5em;width:1.5em;object-fit:contain;vertical-align:middle';
    rest.before(img);return;
  }
});
const game=document.getElementById('game-screen');
if(game){
  css(`#mid{display:flex!important;flex-direction:column;overflow:hidden!important}
  #mid>div{flex:1;min-height:0!important;display:flex;flex-direction:column;padding:8px!important;margin:0!important}
  #mid>div>*{margin-bottom:4px!important}
  #orders-container{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:6px;margin:0!important}
  #orders-container>*{margin:0!important;flex-shrink:0}
  .task{padding:6px!important}.task .text-4xl{font-size:26px;line-height:1}.task .text-4xl img{width:34px;height:34px}
  .task .need{display:flex;flex-wrap:wrap;gap:4px;margin-top:3px}
  .task .chip{display:inline-flex;align-items:center;gap:3px;padding:1px 6px;border-radius:8px;background:#f1f5f9;font-size:11px}
  .task .chip.got{background:#d1fae5}.task .chip img{width:18px;height:18px}
  .task button{margin-top:4px!important;padding:3px!important}`);
  const q=s=>document.querySelector(s),header=q('#game-screen>header');
  swap(q('#mid>div'),'📋','ui-tasks');
  swap(q('#open-quiz-btn'),'🎓','ui-quiz');
  swap(q('#open-quiz-btn'),'➡️','ui-arrow');
  swap(header,'🏝️','ui-island');
  swap(header,'⏱️','ui-timer');
  swap(q('#boardbox'),'🧩','ui-board');
  swap(q('#bxh'),'🏆','ui-rank');
}else{ /* ----- host screen ----- */
  css(`*{box-sizing:border-box}#qr svg{width:min(100%,46vh)!important}
  @media (orientation:landscape){
    body{height:100vh;height:100dvh;min-height:0;flex-wrap:nowrap;gap:2vw;padding:2vh 2vw}
    section{min-width:0;min-height:0;overflow:auto;padding:2vh 2vw!important;flex-basis:0!important}
    h1{font-size:min(28px,5vh);margin-bottom:1vh}#qr svg{width:min(100%,52vh)!important}
    #code{font-size:min(56px,9vh);margin:1vh}#link{font-size:min(14px,2.6vh)}#clock{font-size:min(64px,11vh)!important}
    button{font-size:min(22px,4.2vh);padding:min(10px,1.6vh) 16px;margin:min(6px,.8vh)}input{font-size:min(24px,4.2vh);padding:min(6px,.8vh)}
    li{font-size:min(22px,4vh);padding:min(10px,1.4vh) 14px}
  }
  @media (orientation:portrait){
    body{flex-direction:column;flex-wrap:nowrap;gap:14px;padding:12px}
    section{flex:none!important;padding:14px!important;border-radius:24px}
    h1{font-size:20px;margin-bottom:8px}#qr svg{width:min(64vw,34vh)!important}
    #code{font-size:34px;margin:4px}#link{font-size:11px}#clock{font-size:40px!important}
    button{font-size:17px;padding:8px 14px}input{font-size:18px;width:58px}li{font-size:16px;padding:7px 10px}
  }`);
}
})();
