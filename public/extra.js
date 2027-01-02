// Phần bổ sung: ảnh nhiệm vụ, quà, chuyển câu, câu hỏi Unit 6, màn chờ, bảng xếp hạng
(()=>{
/* ===== 10 CÂU HỎI UNIT 6 (sửa ở đây: answer là vị trí đáp án đúng, tính từ 0) ===== */
const Q=[
['Where is Ha Long Bay?',['In Quang Ninh Province','In Thua Thien Hue Province','In Ninh Binh Province','In Quang Nam Province'],0],
['What type of heritage is Ha Long Bay?',['Cultural heritage','Natural heritage','Intangible heritage','Man-made heritage'],1],
['How was Ha Long Bay formed?',['It was built by local people','By a volcano last century','By rainwater and seawater shaping limestone over millions of years','By digging canals from Hanoi'],2],
['How many limestone islands does Ha Long Bay have?',['About 100','About 500','Exactly 1,000','More than 1,600'],3],
['Which of these is a famous cave in Ha Long Bay?',['Phong Nha Cave','Sung Sot Cave','Son Doong Cave','Huong Tich Cave'],1],
['Which food is Ha Long famous for?',['Squid cake','Beef noodle soup','Broken rice','Spring pancake'],0],
['Which is an environmental problem in Ha Long Bay?',['Heavy snow','Forest fires','Plastic waste and water pollution','Sandstorms'],2],
['What should tourist cruises ban to keep the bay clean?',['Life jackets','Cameras','Kayaks','Single-use plastics'],3],
['What should visitors NOT do inside the caves?',['Take a guided tour','Touch or write on the rock formations','Stay on marked paths','Listen to the guide'],1],
['How can students help preserve Ha Long Bay?',['Buy coral souvenirs','Feed the fish with leftovers','Raise awareness on social media','Carve their names on rocks'],2]];
QUIZ_QUESTIONS.length=0;
Q.forEach(([question,options,answer],i)=>QUIZ_QUESTIONS.push({id:i+1,question,options,answer}));

document.head.insertAdjacentHTML('beforeend',`<style>
#quiz-modal{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
#quiz-modal:not(.hidden)>div{animation:qin .22s ease-out}
@keyframes qin{from{opacity:0;transform:translateY(16px) scale(.97)}}
.gift img{width:52px;height:52px;object-fit:contain}
#prize{position:fixed;inset:0;z-index:95;display:flex;align-items:center;justify-content:center;background:#042f2ecc;padding:16px}
#prize>div{background:#fff;border-radius:28px;padding:18px 28px;text-align:center;width:min(440px,100%);max-height:100%;overflow:auto;animation:pop .25s cubic-bezier(.2,1.6,.4,1)}
@keyframes pop{from{transform:scale(.4)}}
#prize .pic{font-size:84px;line-height:1.1}#prize .pic img{height:110px;margin:auto;object-fit:contain}
#prize h2{font-size:28px;font-weight:900;color:#b45309}
#prize button{margin:10px 5px 0;padding:11px 20px;border:0;border-radius:14px;background:#0f766e;color:#fff;font-weight:800}
#prize button+button{background:#e2e8f0;color:#334155}
#rank{max-height:32%;overflow:auto;flex-shrink:0}
#lobby{background-image:linear-gradient(160deg,#67e8f9,#0e7490 55%,#134e4a)}
#lobby>div{background:#ffffffee;border:3px solid #fff;box-shadow:0 20px 60px #0006;width:min(520px,100%);max-height:100%;overflow:auto;padding:20px 24px}
#lobby>div>.text-5xl{display:inline-block;animation:sail 2.4s ease-in-out infinite alternate}
@keyframes sail{from{transform:translateX(-40px) rotate(-7deg)}to{transform:translateX(40px) rotate(7deg)}}
#crew{display:flex;justify-content:center;gap:8px;margin-top:12px}
#crew span{width:48px;height:48px;border-radius:50%;background:#ccfbf1;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:26px;animation:bob 1.2s ease-in-out infinite alternate}
#crew img{width:100%;height:100%;object-fit:cover}
@keyframes bob{to{transform:translateY(-7px)}}
#tip{margin-top:12px;font-size:14px;font-weight:700;color:#0f766e;background:#f0fdfa;border-radius:12px;padding:8px}
</style>`);

/* ===== Ảnh 6 nhân vật trong nhiệm vụ: char-N > icon-N > cắt từ video ===== */
const find=async base=>{for(const e of ['png','webp','jpg','gif']){try{const r=await fetch(`img/${base}.${e}`,{method:'GET'});if(r.ok)return `img/${base}.${e}`;}catch{}}return null;};
const snap=n=>new Promise(done=>{
  const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';
  const end=x=>{v.removeAttribute('src');v.load();done(x);};
  v.onloadeddata=()=>{v.currentTime=Math.min(.3,v.duration||0);};
  v.onseeked=()=>{try{const c=document.createElement('canvas');c.width=c.height=128;const s=v.videoWidth*.6;c.getContext('2d').drawImage(v,v.videoWidth*.2,v.videoHeight*.06,s,s,0,0,128,128);end(c.toDataURL());}catch{end(null);}};
  v.onerror=()=>end(null);v.src=`img/char-${n}.mp4`;v.load();
});
CHARACTERS.slice(0,6).forEach(async(c,i)=>{
  if(await find(`char-${i+1}`))return; // names.js đã lo
  const icon=await find(`icon-${i+1}`),src=icon||await snap(i+1);if(!src)return;
  GUESTS[i][0]=`<img src="${src}" alt="${c.name}" class="w-12 h-12 object-cover rounded-full">`;
  if(!icon)document.querySelectorAll('#picks button')[i].innerHTML=`<img src="${src}" alt="${c.name}" class="w-8 h-8 object-cover mx-auto rounded">`;
  if(isGameActive)renderOrders();
});

/* ===== Quà: đổi icon bằng img/gift, img/reward-moves, reward-parts, reward-x2; hiện phần thưởng ngay ===== */
const ICON={moves:'⚡',parts:'🔧',x2:'✖️2',gift:'🎁'};
[['gift','gift'],['moves','reward-moves'],['parts','reward-parts'],['x2','reward-x2']].forEach(async([k,f])=>{const s=await find(f);if(s)ICON[k]=`<img src="${s}" alt="">`;});
const quiz=$id('quiz-modal');
const prize=(icon,title)=>{
  quiz.classList.add('hidden');
  const d=document.createElement('div');d.id='prize';
  d.innerHTML=`<div><div class="pic">${icon}</div><p>Bạn đã nhận được</p><h2>${title}</h2><button>Câu tiếp theo ▶</button><button>Về bàn chơi</button></div>`;
  const [next,back]=d.querySelectorAll('button');
  next.onclick=()=>{d.remove();openQuizModal();};
  back.onclick=()=>d.remove();
  document.body.appendChild(d);
};
const feedback=$id('quiz-feedback');
new MutationObserver(()=>{
  feedback.querySelectorAll('.gift:not([data-ready])').forEach(b=>{
    b.dataset.ready=1;b.innerHTML=ICON.gift;
    const open=b.onclick;
    b.onclick=()=>{
      const count=()=>parts+board.filter(x=>x&&x.branch==='part').length;
      const m=charges,p=count();
      open.call(b);
      if(feedback.querySelector('.gift'))return;
      if(charges>m)prize(ICON.moves,`+${charges-m} lượt ⚡`);
      else if(count()>p)prize(ICON.parts,'Cờ lê nâng cấp 🔧');
      else prize(ICON.x2,'Nhân đôi điểm 30 giây');
    };
  });
}).observe(feedback,{childList:true});
// Trả lời sai: tự chuyển sang câu mới (trừ khi người chơi bấm × đóng)
let closed=false;
$id('close-quiz-btn').addEventListener('click',()=>closed=true);
const answer=window.submitQuizAnswer;
window.submitQuizAnswer=i=>{
  if(!isGameActive||isAnsweringQuiz)return;
  const wrong=i!==currentQuiz.answer,id=currentQuiz.id;closed=false;
  answer(i);
  if(wrong)setTimeout(()=>{if(!closed&&isGameActive&&currentQuiz.id===id)openQuizModal();},1800);
};
// Tạm dừng video khi đang trả lời để máy đỡ khựng
new MutationObserver(()=>{const v=document.querySelector('.charvid.on');if(!v)return;quiz.classList.contains('hidden')?v.play().catch(()=>{}):v.pause();}).observe(quiz,{attributes:true,attributeFilter:['class']});

/* ===== Bảng xếp hạng hiện sẵn khi vào game ===== */
const go=$id('go-btn').onclick;
$id('go-btn').onclick=()=>{go();if(!room)renderLeaderboard('live');$id('rank').classList.remove('hidden');};

/* ===== Màn chờ ===== */
const lobby=$id('lobby'),card=lobby.firstElementChild;
card.insertAdjacentHTML('beforeend','<div id="crew"></div><div id="tip"></div>');
const tips=['Mang bình nước riêng, hạn chế đồ nhựa.','Không chạm hay viết lên nhũ đá.','Không mua san hô làm quà lưu niệm.','Ghép 2 vật giống nhau để lên cấp.','Trả lời đúng để nhận thêm lượt và quà.'];
let t=0;const tip=()=>$id('tip').textContent='💡 '+tips[t++%tips.length];tip();
setInterval(()=>{if(!lobby.classList.contains('hidden'))tip();},3500);
const crew=()=>{$id('crew').innerHTML=[...document.querySelectorAll('#picks button')].map((b,i)=>`<span style="animation-delay:${i*.15}s">${b.innerHTML}</span>`).join('');};
new MutationObserver(()=>{if(!lobby.classList.contains('hidden'))crew();}).observe(lobby,{attributes:true,attributeFilter:['class']});
crew();
})();
