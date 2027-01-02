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
  // Cards share the whole panel; green = you have it, grey = still missing
  css(`#orders-container>.task{flex:1 0 auto!important;display:flex;flex-direction:column;justify-content:space-between}
  .task .chip{background:#e2e8f0!important;color:#475569;border:2px solid #cbd5e1;font-size:12px!important}
  .task .chip.got{background:#15803d!important;border-color:#15803d;color:#fff}
  .task.order-ready{border-color:#15803d!important;background:#dcfce7!important}
  .task button{padding:5px!important}.task button:disabled{background:#cbd5e1!important;color:#475569!important}
  .task button:not(:disabled){background:#15803d!important;color:#fff!important}`);
  // The game always fills exactly one screen; tasks shrink when they are too tall to fit
  css(`#game-screen:not(.hidden){height:100vh!important;max-height:100vh!important;min-height:0!important;box-sizing:border-box;overflow:hidden!important;grid-template-rows:auto minmax(0,1fr)!important}
  #side,#mid,#boardbox{height:100%;max-height:100%;box-sizing:border-box}`);
  const list=q('#orders-container');
  const squeeze=()=>{
    const cards=[...list.children];if(!cards.length||!list.clientHeight)return;
    cards.forEach(c=>c.style.zoom=1);
    for(let k=1;k>.6&&list.scrollHeight>list.clientHeight+1;)cards.forEach(c=>c.style.zoom=(k-=.04));
  };
  new MutationObserver(squeeze).observe(list,{childList:true});
  new ResizeObserver(squeeze).observe(list);
  // Start screen: shrink the card until all of it is visible (no scrolling)
  const start=q('#start-screen'),card=start&&start.firstElementChild;
  const shrink=()=>{
    if(!card||start.classList.contains('hidden'))return;
    card.style.zoom=1;
    const pad=parseFloat(getComputedStyle(start).paddingTop)+parseFloat(getComputedStyle(start).paddingBottom);
    const k=(innerHeight-pad-4)/card.offsetHeight;
    if(k<1)card.style.zoom=k;
  };
  addEventListener('resize',shrink);addEventListener('load',shrink);[0,300,1000,2500].forEach(t=>setTimeout(shrink,t));
  new MutationObserver(shrink).observe(start,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
}else{ /* ----- host screen: drawn at a fixed design size, then scaled to fill ANY screen ----- */
  css(`*{box-sizing:border-box}html{overflow:hidden}
  body{flex-wrap:nowrap!important;min-height:0!important;margin:0;gap:20px;padding:20px;overflow:hidden}
  section{min-width:0;min-height:0;overflow:auto;padding:18px 20px!important;flex:1 1 0!important}
  h1{font-size:28px;margin-bottom:10px}#code{font-size:50px;margin:8px}#link{font-size:13px}#clock{font-size:56px!important}
  button{font-size:20px;padding:9px 16px;margin:4px}input{font-size:22px;padding:5px;width:70px}li{font-size:20px;padding:8px 14px}
  body.wide #qr svg{width:320px!important}
  body.tall{flex-direction:column;gap:14px;padding:12px}
  body.tall section{padding:12px!important}body.tall section:first-of-type{flex:none!important}
  body.tall h1{font-size:20px;margin-bottom:6px}body.tall #qr svg{width:220px!important}body.tall #code{font-size:32px;margin:4px}
  body.tall #clock{font-size:36px!important}body.tall button{font-size:16px;padding:7px 12px}body.tall input{font-size:17px;width:56px}body.tall li{font-size:15px;padding:6px 10px}`);
  const fit=()=>{
    const tall=innerHeight>innerWidth,W=tall?400:1000,H=tall?760:600;
    const k=Math.min(innerWidth/W,innerHeight/H),b=document.body;
    b.classList.toggle('tall',tall);b.classList.toggle('wide',!tall);
    b.style.zoom=k;b.style.width=innerWidth/k+'px';b.style.height=innerHeight/k+'px';
  };
  addEventListener('resize',fit);fit();
}
})();
