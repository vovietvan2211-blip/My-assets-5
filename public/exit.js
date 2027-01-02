// Nút về màn đầu cho người chơi. Chủ phòng đóng phòng thì người chơi cũng tự về.
(()=>{
  let leaving=false;
  const home=async()=>{
    if(leaving)return;leaving=true;
    const code=room;
    begun=false;room='';clearInterval(pushTimer); // ngừng lưu và gửi điểm
    try{localStorage.removeItem(SAVE);localStorage.removeItem(BOARD_KEY);}catch{} // xoá tên, vật phẩm, điểm
    if(code)try{await fetch('api/leave',{method:'POST',body:JSON.stringify({code,id:pid})});}catch{}
    top.location.replace(top.location.pathname.replace(/game\.html$/,''));
  };
  const button=(text,style)=>{
    const b=document.createElement('button');b.textContent=text;b.style.cssText=style;
    let sure=false;
    b.onclick=()=>{
      if(sure)return home();
      sure=true;b.textContent='Bấm lần nữa để thoát';
      setTimeout(()=>{sure=false;b.textContent=text;},3000);
    };
    return b;
  };
  const corner=button('🏠','position:fixed;right:6px;top:6px;z-index:90;min-width:36px;height:36px;padding:0 8px;border:0;border-radius:18px;background:#fffd;font-weight:800');
  document.body.appendChild(corner);
  document.head.insertAdjacentHTML('beforeend','<style>#game-screen>header{padding-right:52px!important}</style>');
  document.getElementById('play-again-btn').insertAdjacentElement('afterend',button('🏠 Về màn đầu','display:block;margin:10px auto;padding:10px 20px;border:0;border-radius:12px;background:#f59e0b;color:#fff;font-weight:800'));
  const start=document.getElementById('start-screen');
  setInterval(async()=>{
    corner.hidden=!start.classList.contains('hidden');
    if(!room||!joined||leaving)return;
    try{const r=await fetch('api/room?code='+encodeURIComponent(room));if(r.status===410)home();}catch{}
  },2000);
})();
