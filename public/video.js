// Video nhân vật: public/img/char-1.mp4 ... char-6.mp4. Không có video thì hiện ảnh/GIF/emoji như cũ.
(()=>{
  const side=document.getElementById('side'),hero=document.getElementById('hero');
  if(!side||!hero)return;
  const css=document.createElement('style');
  css.textContent='#side>.charvid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center bottom;z-index:0;pointer-events:none;opacity:0}'
    +'#side>.charvid.on{opacity:1}'
    // Emoji/ảnh cũ chỉ hiện khi chắc chắn nhân vật đó không có video
    +'#side:not(.no-video) #hero{font-size:0}#side:not(.no-video) #hero img,#side:not(.no-video) #fullchar{display:none}';
  document.head.appendChild(css);
  const cache={};
  // Mỗi nhân vật 1 khung video, nạp sẵn 1 lần, đổi nhân vật là hiện ngay
  const get=n=>cache[n]||(cache[n]=(async()=>{
    for(const ext of ['mp4','webm']){
      try{
        const r=await fetch(`img/char-${n}.${ext}`);if(!r.ok)continue;
        const v=document.createElement('video');v.className='charvid';v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';
        const ok=await new Promise(done=>{v.onloadeddata=()=>done(true);v.onerror=()=>done(false);r.blob().then(b=>{v.src=URL.createObjectURL(b);v.load();},()=>done(false));side.prepend(v);});
        if(ok)return v;
        v.remove();
      }catch{}
    }
    return null;
  })());
  let front=null,shown=-1,turn=0;
  const show=async()=>{
    if(pick===shown)return;
    shown=pick;
    const mine=++turn,v=await get(pick+1);
    if(mine!==turn)return;
    if(v)await v.play().catch(()=>{}); // chờ video chạy rồi mới đổi
    if(mine!==turn){if(v&&v!==front)v.pause();return;}
    if(front&&front!==v){front.classList.remove('on');front.pause();}
    front=v;
    if(v)v.classList.add('on');
    side.classList.toggle('no-video',!v);
  };
  new MutationObserver(show).observe(hero,{childList:true});
  show();
  CHARACTERS.forEach((c,i)=>get(i+1));
  document.addEventListener('click',()=>{if(front&&front.paused)front.play().catch(()=>{});});
})();
