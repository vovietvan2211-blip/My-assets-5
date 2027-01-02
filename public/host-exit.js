// Nút đóng phòng và về màn đầu cho chủ phòng. Người chơi trong phòng cũng về theo.
(()=>{
  const b=document.createElement('button'),text='🏠 Close room';
  b.textContent=text;b.style.background='#475569';
  let sure=false;
  b.onclick=async()=>{
    if(!sure){sure=true;b.textContent='Tap again to close';setTimeout(()=>{sure=false;b.textContent=text;},3000);return;}
    try{
      const r=await fetch('api/close',{method:'POST',body:JSON.stringify({code,key})});
      if(!r.ok&&r.status!==404)throw 0;
      code='';localStorage.removeItem('host');location.replace('./');
    }catch{b.textContent='Failed, tap again';sure=false;}
  };
  document.getElementById('list').before(b);
})();
