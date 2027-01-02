// Đổi tên 6 nhân vật và đưa họ vào nhiệm vụ hội thoại. Ảnh: public/img/char-1 .. char-6 (.png/.jpg/.webp/.gif)
(()=>{
  const NAMES=['Robin','Kafka','Firefly','Aventurine','Blade','Jing Yuan'];
  const ASK=['I want a cleaner bay. Do you have','My tour needs','I am studying heritage. May I have','My friends need','My team is looking for','For my next trip, I need'];
  NAMES.forEach((name,i)=>{
    const c=CHARACTERS[i];c.name=name;
    GUESTS[i]=[c.icon,name,ASK[i]]; // chưa có ảnh thì tạm dùng emoji
    const pickBtn=document.querySelectorAll('#picks button')[i];
    pickBtn.title=name;
    found(`char-${i+1}`,src=>{
      GUESTS[i][0]=`<img src="${src}" alt="${name}" class="w-12 h-12 object-cover object-top rounded-full">`;
      if(!pickBtn.querySelector('img'))pickBtn.innerHTML=`<img src="${src}" alt="${name}" class="w-8 h-8 object-cover object-top mx-auto rounded">`;
      if(isGameActive)renderOrders();
    });
  });
  const base=createRandomOrder;
  createRandomOrder=()=>{
    const used=orders.map(o=>o.guest);
    return {...base(),guest:rnd(NAMES.map((n,i)=>i).filter(i=>!used.includes(i)))};
  };
})();
