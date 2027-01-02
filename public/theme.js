// Giao diện màn chờ (người chơi + chủ phòng). Ảnh tuỳ chọn trong public/img:
//   Người chơi: bg-lobby (nền), lobby-frame (khung), lobby-top (hình trên đầu)
//   Chủ phòng:  bg-host  (nền), host-frame  (khung), host-top  (hình trên đầu)
(()=>{
const find=async base=>{for(const e of ['png','webp','jpg','gif']){try{const r=await fetch(`img/${base}.${e}`);if(r.ok)return `img/${base}.${e}`;}catch{}}return null;};
const css=t=>document.head.insertAdjacentHTML('beforeend',`<style>${t}</style>`);
const img=(base,use)=>find(base).then(s=>s&&use(s));
const frame=(sel,s)=>css(`${sel}{background:url(${s}) center/100% 100% no-repeat!important;border-color:transparent!important;box-shadow:none!important}`);
const lobby=document.getElementById('lobby');
if(lobby){ /* ----- NGƯỜI CHƠI ----- */
  css(`#lobby:not(.hidden){display:flex;align-items:center;justify-content:center;position:fixed;inset:0;overflow:hidden;padding:3vh 3vw;
    background-color:#0e7490;background-image:radial-gradient(circle at 80% 10%,#fef3c7,transparent 35%),linear-gradient(#7dd3fc,#22d3ee 45%,#0e7490 70%,#083344);background-size:cover;background-position:center}
  #lobby>div{position:relative;z-index:2;width:min(640px,94vw);max-width:none;max-height:94vh;box-sizing:border-box;padding:min(28px,4vh) 34px;border-radius:34px;text-align:center;
    background:linear-gradient(#fffffff2,#ecfeffee);border:5px solid #fbbf24;box-shadow:0 0 0 5px #fff,0 24px 60px #0008}
  #lobby .badge{display:inline-block;padding:5px 18px;border-radius:99px;background:linear-gradient(90deg,#0f766e,#0891b2);color:#fff;font:900 14px system-ui;letter-spacing:2px}
  #lobby>div>.text-5xl{display:block;font-size:min(64px,11vh);line-height:1.2}
  #lobby .hero-img{display:block;max-height:20vh;max-width:100%;margin:8px auto;object-fit:contain}
  #lobby-msg{font-size:min(23px,5.5vh);font-weight:900;color:#134e4a;line-height:1.3;margin:8px 0 0}
  #lobby .dots i{display:inline-block;width:11px;height:11px;margin:6px 4px 0;border-radius:50%;background:#f59e0b;animation:dot .6s infinite alternate}
  #lobby .dots i:nth-child(2){animation-delay:.2s}#lobby .dots i:nth-child(3){animation-delay:.4s}
  @keyframes dot{to{transform:translateY(-8px);opacity:.4}}
  #crew span{width:min(60px,11vh);height:min(60px,11vh);border:3px solid #fbbf24;background:#fff}
  .wave{display:block;position:absolute;left:0;bottom:0;width:200%;height:22vh;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 20' preserveAspectRatio='none'%3E%3Cpath d='M0 10Q25 0 50 10T100 10V20H0Z' fill='%23ffffff' fill-opacity='.22'/%3E%3C/svg%3E") repeat-x;background-size:25% 100%;animation:wave 8s linear infinite}
  @keyframes wave{to{transform:translateX(-50%)}}`);
  const card=lobby.firstElementChild,boat=card.querySelector('.text-5xl'),msg=document.getElementById('lobby-msg');
  card.insertAdjacentHTML('afterbegin','<span class="badge">HA LONG BAY</span>');
  msg.insertAdjacentHTML('afterend','<div class="dots"><i></i><i></i><i></i></div>');
  lobby.insertAdjacentHTML('beforeend','<span class="wave"></span>');
  img('lobby-top',s=>{boat.style.display='none';boat.insertAdjacentHTML('afterend',`<img class="hero-img" src="${s}" alt="">`);});
  img('lobby-frame',s=>frame('#lobby>div',s));
  img('bg-lobby',s=>lobby.style.backgroundImage=`url(${s})`);
  let last='';
  setInterval(()=>{ // cập nhật ảnh nhân vật khi đã tải xong
    const crew=document.getElementById('crew');if(!crew||lobby.classList.contains('hidden'))return;
    const html=[...document.querySelectorAll('#picks button')].map((b,i)=>{
      const a=GUESTS[i]&&GUESTS[i][0];
      return `<span style="animation-delay:${i*.15}s">${b.querySelector('img')||!a?b.innerHTML:a}</span>`;}).join('');
    if(html!==last){last=html;crew.innerHTML=html;}
  },700);
}else{ /* ----- CHỦ PHÒNG ----- */
  css(`body{background-color:#0e7490;background-image:radial-gradient(circle at 85% 8%,#fde68a,transparent 30%),linear-gradient(160deg,#38bdf8,#0e7490 55%,#083344);background-size:cover;background-attachment:fixed}
  section{background:linear-gradient(#fffffff5,#ecfeffee);border:5px solid #fbbf24;border-radius:34px;box-shadow:0 0 0 5px #fff,0 20px 50px #0007}
  h1{margin:0 auto 14px;display:table;padding:8px 24px;border-radius:99px;background:linear-gradient(90deg,#0f766e,#0891b2);color:#fff;font-size:28px}
  #qr svg{padding:12px;background:#fff;border-radius:22px;border:4px dashed #0891b2}
  #code{display:inline-block;padding:4px 20px 4px 26px;border-radius:18px;background:#134e4a;color:#fde047}
  #link{font-size:14px;color:#475569;word-break:break-all}
  #clock{color:#0f766e}
  button{box-shadow:0 5px 0 #0003;cursor:pointer}button:active{transform:translateY(3px);box-shadow:none}
  input{border:3px solid #99f6e4;border-radius:12px;text-align:center}
  li{border:2px solid #99f6e4}
  li:nth-child(1){background:#fef08a;border-color:#f59e0b}li:nth-child(2){background:#e2e8f0;border-color:#94a3b8}li:nth-child(3){background:#fed7aa;border-color:#ea580c}
  #list:empty::after{content:'⛵ Waiting for players to scan…';display:block;padding:24px;font-weight:800;color:#0891b2;animation:blink 1.2s infinite alternate}
  @keyframes blink{to{opacity:.35}}
  .hero-img{display:block;max-height:20vh;max-width:100%;margin:0 auto 12px;object-fit:contain}`);
  img('host-top',s=>document.querySelector('section').insertAdjacentHTML('afterbegin',`<img class="hero-img" src="${s}" alt="">`));
  img('host-frame',s=>frame('section',s));
  img('bg-host',s=>document.body.style.backgroundImage=`url(${s})`);
}
})();
