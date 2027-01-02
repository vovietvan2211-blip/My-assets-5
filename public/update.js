// Level 5, new item names, multi-item tasks, 5000-point goal, selected item name, instant buttons
(()=>{
/* ---------- Item names (Lv1 → Lv5) ---------- */
const ITEMS={
  env:[['🗑️','Trash Bin'],['🌟','Golden Trash Bin'],['💧','Hard Water'],['🌳','Green Tree'],['🏝️','Ha Long Bay']],
  tourism:[['🎫','Standard Ticket'],['🎟️','Golden Ticket'],['🧭','New Route'],['🥈','Sparkling Silver Award'],['🥇','Shining Gold Award']],
  edu:[['📄','Report'],['✉️','Letter'],['📌','Important Note'],['🪨','Lasting Memory'],['🎬','Promo Video']],
  culture:[['🛖','Floating Fishing Village'],['⛵','Bat-Wing Sailboat'],['⛩️','Bayside Temple Gate'],['🥬','Cooking Ingredients'],['🍤','Fried Squid Cake']]};
const PREFIX={env:'env',tourism:'tour',edu:'edu',culture:'culture'};
Object.entries(ITEMS).forEach(([k,list])=>list.forEach(([emoji,label],i)=>{
  const it=BRANCHES[k].items[i+1]||(BRANCHES[k].items[i+1]={emoji});
  it.label=label;if(!it.emoji.startsWith('<img'))it.emoji=emoji;
  art(`${PREFIX[k]}-${i+1}.png`,f=>{it.emoji=tag(f,'w-10 h-10 pointer-events-none');if(isGameActive){renderBoard();renderOrders();}});
}));

/* ---------- Lv4 + Lv4 = Lv5 ---------- */
const move=handleCellInteraction;
handleCellInteraction=(from,to,x,y)=>{
  const a=board[from],b=board[to];
  if(from!==to&&a&&b&&ITEMS[a.branch]&&a.branch===b.branch&&a.level===4&&b.level===4){
    selectedIndex=null;merges++;$id('merge-count').textContent=merges;
    board[from]=null;board[to]={branch:a.branch,level:5};
    spawnFloatingText('Lv5!',x,y,'#fff');renderBoard();renderOrders();return;
  }
  move(from,to,x,y);
};

/* ---------- Tasks: 1 to 3 items ---------- */
const LINES=['My next concert is by the bay. Could you bring me','I have a little mission for you. Find me','I want to remember this trip. May I have','Let’s make a deal. I’ll pay points for','No long talk. I need','A wise keeper plans ahead. Please prepare'];
LINES.forEach((t,i)=>{if(GUESTS[i])GUESTS[i][2]=t;});
const POINTS={2:60,3:150,4:350,5:800},BONUS={1:1,2:1.2,3:1.5};
const needOf=o=>o.need||[{branch:o.branch,level:o.level}];
createRandomOrder=()=>{
  const r=Math.random(),n=r<.45?1:r<.85?2:3,s=Math.random();
  const first=s<.4?2:s<.75?3:s<.93?4:5;
  const need=Array.from({length:n},(_,i)=>({branch:rnd(Object.keys(ITEMS)),level:i?rnd([2,2,3]):first}));
  const used=orders.map(o=>o.guest);
  return {need,points:Math.round(need.reduce((a,x)=>a+POINTS[x.level],0)*BONUS[n]/10)*10,guest:rnd([0,1,2,3,4,5].filter(i=>!used.includes(i)))};
};
const match=need=>{const used=[];return {used,has:need.map(x=>{const i=board.findIndex((c,j)=>c&&c.branch===x.branch&&c.level===x.level&&!used.includes(j));if(i<0)return false;used.push(i);return true;})};};
renderOrders=()=>{$id('orders-container').innerHTML=orders.map((o,i)=>{
  const need=needOf(o),g=GUESTS[o.guest]||GUESTS[0],{has}=match(need),ok=has.every(Boolean);
  const rows=need.map((x,k)=>{const it=BRANCHES[x.branch].items[x.level];
    return `<div class="flex items-center gap-2 mt-1"><span class="text-xl">${it.emoji}</span><b>${it.label}</b><span>Lv${x.level}</span><span>${has[k]?'✅':''}</span></div>`;}).join('');
  return `<div class="p-3 rounded-xl border-2 ${ok?'bg-emerald-50 order-ready':'bg-slate-50'}"><div class="flex gap-2 items-start"><div class="text-4xl">${g[0]}</div>
  <div class="flex-1 bg-white rounded-xl p-2 text-xs"><b>${g[1]}:</b> “${g[2]}:”${rows}</div></div>
  <button onclick="deliverOrder(${i},event)" ${ok?'':'disabled'} class="mt-2 w-full py-2 rounded-lg text-xs font-extrabold ${ok?'bg-emerald-700 text-white':'bg-slate-200 text-slate-500'}">${ok?'Give to '+g[1]:'Not yet'} (+${o.points*(buffTimeLeft>0?2:1)} pts)</button></div>`;}).join('');};
const TIPS=['Bring your own bottle and avoid plastic.','Use the bins, never litter in the sea.','Do not touch cave stalactites.','Do not buy coral.','Choose eco-friendly boats.'];
window.deliverOrder=(i,e)=>{
  if(!isGameActive)return;
  const o=orders[i],{used,has}=match(needOf(o));if(!has.every(Boolean))return;
  used.forEach(j=>board[j]=null);selectedIndex=null;
  addScore(o.points,e.clientX,e.clientY);showToast('🌱 '+rnd(TIPS),'bg-teal-800 text-white');
  orders[i]=createRandomOrder();renderBoard();renderOrders();
};

/* ---------- Goal: 5000 points ---------- */
const visuals=updateBayVisuals;
updateBayVisuals=()=>{const s=score;score=s/5;visuals();score=s;$id('bay-progress-label').textContent=`${s} / 5000`;};
const finish=endGame;
endGame=()=>{finish();$id('end-bay-rank').textContent=score>=5000?'🏆 UNESCO Legend!':score>=3000?'💎 Ha Long Ambassador':score>=1500?'🌊 Green Guardian':'🌱 Heritage Rookie';};
const help=$id('howto').querySelector('ol');
help.insertAdjacentHTML('beforeend','<li>Items go up to Lv5. Some tasks need 2 or 3 items. Goal: 5000 points!</li>');

/* ---------- Tip line shows the selected item ---------- */
const tipLine=[...document.querySelectorAll('#boardbox *')].find(e=>!e.children.length&&e.textContent.trim().startsWith('Tip:'));
if(tipLine){
  const idle=tipLine.textContent;
  const name=i=>{const c=board[i];if(!c){tipLine.textContent=idle;return;}
    const it=BRANCHES[c.branch].items[c.level];tipLine.textContent=c.branch==='part'?'Selected: '+it.label:`Selected: ${it.label} (Lv${c.level})`;tipLine.style.cssText='font-size:16px;font-weight:900;color:#115e59';};
  const draw=renderBoard;
  renderBoard=()=>{draw();if(selectedIndex!==null)name(selectedIndex);else{tipLine.textContent=idle;tipLine.style.cssText='';}};
  $id('merge-grid').addEventListener('pointerdown',e=>{const c=e.target.closest('#merge-grid>*');if(c&&isGameActive){const i=[...$id('merge-grid').children].indexOf(c);if(board[i])name(i);}});
}

/* ---------- Buttons work at once (no waiting for every picture to load) ---------- */
window.onload=null;
renderLeaderboard('start-leaderboard');
const start=$id('start-btn'),label=start.innerHTML;let busy=false;
const enter=async()=>{
  if(busy)return;busy=true;start.innerHTML='⏳ Connecting…';
  const q=new URLSearchParams(location.search).get('room');
  if(q&&!$id('room-in').value)$id('room-in').value=q.slice(0,5).toUpperCase();
  if($id('room-in').value)online=true;
  try{await startGame();}finally{busy=false;start.innerHTML=label;}
};
start.addEventListener('click',enter);
$id('player-name-input').addEventListener('keypress',e=>{if(e.key==='Enter')enter();});
$id('open-quiz-btn').addEventListener('click',()=>openQuizModal());
$id('close-quiz-btn').addEventListener('click',()=>$id('quiz-modal').classList.add('hidden'));
$id('play-again-btn').addEventListener('click',()=>{$id('end-modal').classList.add('hidden');$id('game-screen').classList.add('hidden');$id('start-screen').classList.remove('hidden');});
const joinRoom=$id('go-btn').onclick;
$id('go-btn').onclick=()=>{joinRoom();if(!begun)say('Connecting…');};
})();
