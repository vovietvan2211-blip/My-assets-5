// Giọng nói nhân vật. Bỏ file vào public/voice (xem DANH-SACH.txt). Thiếu file thì chỉ hiện chữ như cũ.
(()=>{
  const bubble=document.getElementById('bubble');
  if(!bubble)return;
  const player=new Audio();
  let turn=0;
  const muted=()=>[...document.querySelectorAll('button')].some(b=>b.textContent==='🔇'); // nút tắt tiếng sẵn có
  new MutationObserver(()=>{
    const line=who().lines.indexOf(bubble.textContent);
    if(line<0)return;
    const mine=++turn;
    player.pause();
    if(muted())return;
    // Thử file riêng cho từng câu (3-2.mp3), không có thì dùng file chung của nhân vật (3.mp3)
    const files=[`voice/${pick+1}-${line+1}.mp3`,`voice/${pick+1}.mp3`];
    const tryPlay=k=>{
      if(mine!==turn||k>=files.length)return;
      player.onerror=()=>tryPlay(k+1);
      player.onplaying=()=>clearTimeout(bubbleTimer); // giữ khung thoại đến khi nói xong
      player.onended=()=>bubble.hidden=true;
      player.src=files[k];
      player.play().catch(()=>{if(mine===turn&&!bubble.hidden){clearTimeout(bubbleTimer);bubbleTimer=setTimeout(()=>bubble.hidden=true,3500);}});
    };
    tryPlay(0);
  }).observe(bubble,{childList:true});
})();
