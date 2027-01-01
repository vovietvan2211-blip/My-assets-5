// Video nhân vật: public/img/char-1.mp4 ... char-6.mp4. Không có video thì hiện ảnh/GIF như cũ.
(()=>{
  const side=document.getElementById('side'),hero=document.getElementById('hero');
  if(!side||!hero)return;
  const css=document.createElement('style');
  css.textContent='#side>#charvid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center bottom;z-index:0;pointer-events:none}'
    +'#side.has-video #hero{font-size:0}#side.has-video #hero img,#side.has-video #fullchar{display:none}';
  document.head.appendChild(css);
  // Chỉ dùng 1 khung video duy nhất, đổi nhân vật thì thay file => đỡ tốn bộ nhớ
  const v=document.createElement('video');
  v.id='charvid';v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.hidden=true;
  side.prepend(v);
  const play=()=>v.play().catch(()=>{});
  let shown=-1,turn=0;
  const show=()=>{
    if(pick===shown)return;
    shown=pick;
    const mine=++turn,n=pick+1;
    const files=[`img/char-${n}.mp4`,`img/char-${n}.webm`];
    v.hidden=true;side.classList.remove('has-video');
    const load=k=>{
      if(mine!==turn)return;
      if(k>=files.length){v.removeAttribute('src');v.load();return;}
      v.onerror=()=>load(k+1);
      v.onloadeddata=()=>{if(mine!==turn)return;v.hidden=false;side.classList.add('has-video');play();};
      v.src=files[k];v.load();
    };
    load(0);
  };
  new MutationObserver(show).observe(hero,{childList:true});
  show();
  // Một số điện thoại chặn tự chạy video: chạm màn hình là chạy
  document.addEventListener('click',()=>{if(!v.hidden&&v.paused)play();});
})();
