const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const PUB=path.join(__dirname,'public'),rooms=new Map();
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg'};
Object.assign(TYPES,{'.mp4':'video/mp4','.webm':'video/webm','.gif':'image/gif','.webp':'image/webp'});
const send=(res,s,d)=>{res.writeHead(s,{'Content-Type':'application/json'});res.end(JSON.stringify(d));};
const top=r=>[...r.players.values()].sort((a,b)=>b.merges-a.merges||b.score-a.score);
const info=r=>({list:top(r),round:r.round,started:r.end>0,paused:r.pause>0,left:r.pause||Math.max(0,r.end-Date.now())});
setInterval(()=>{for(const[c,r]of rooms){for(const[i,p]of r.players)if(Date.now()-p.t>3*3600e3)r.players.delete(i);if(Date.now()-r.at>3*3600e3)rooms.delete(c);}},60000).unref();
const closed=new Set();
http.createServer((req,res)=>{
  const u=new URL(req.url,'http://x');
  // Đóng phòng / rời phòng
  if(u.pathname==='/api/room'&&req.method==='GET'&&closed.has(u.searchParams.get('code')))return send(res,410,{});
  if((u.pathname==='/api/close'||u.pathname==='/api/leave')&&req.method==='POST'){
    let b='';req.on('data',d=>{b+=d;if(b.length>500)req.destroy();});
    return req.on('end',()=>{try{
      const p=JSON.parse(b),r=rooms.get(p.code);
      if(!r)return send(res,404,{});
      if(u.pathname==='/api/leave')r.players.delete(String(p.id).slice(0,40));
      else{if(p.key!==r.key)return send(res,403,{});rooms.delete(p.code);closed.add(p.code);}
      send(res,200,{});
    }catch{send(res,400,{});}});
  }
  if(u.pathname==='/api/room'&&req.method==='POST'){
    if(rooms.size>500)return send(res,429,{});
    let c;do c=crypto.randomBytes(3).toString('hex').slice(0,5).toUpperCase();while(rooms.has(c));
    const key=crypto.randomUUID();rooms.set(c,{at:Date.now(),players:new Map(),key,round:1,end:0});return send(res,200,{code:c,key});
  }
  if(u.pathname==='/api/room'){const r=rooms.get(u.searchParams.get('code'));return r?send(res,200,info(r)):send(res,404,{});}
  if(['/api/start','/api/reset','/api/pause','/api/resume','/api/end'].includes(u.pathname)&&req.method==='POST'){
    let b='';req.on('data',d=>{b+=d;if(b.length>500)req.destroy();});
    return req.on('end',()=>{try{
      const p=JSON.parse(b),r=rooms.get(p.code);
      if(!r)return send(res,404,{});
      if(p.key!==r.key)return send(res,403,{});
      r.at=Date.now();
      if(u.pathname==='/api/reset'){r.round++;r.end=0;r.pause=0;r.players.clear();}
      else if(u.pathname==='/api/pause'){if(!r.pause&&r.end>Date.now())r.pause=r.end-Date.now();}
      else if(u.pathname==='/api/resume'){if(r.pause){r.end=Date.now()+r.pause;r.pause=0;}}
      else if(u.pathname==='/api/end'){if(r.end){r.end=Date.now();r.pause=0;}}
      else if(!r.end)r.end=Date.now()+Math.min(Math.max(Math.floor(+p.secs)||0,10),10800)*1000;
      send(res,200,info(r));
    }catch{send(res,400,{});}});
  }
  if(u.pathname==='/api/score'&&req.method==='POST'){
    let b='';req.on('data',d=>{b+=d;if(b.length>1000)req.destroy();});
    return req.on('end',()=>{try{
      const p=JSON.parse(b),r=rooms.get(p.code),id=String(p.id).slice(0,40);
      if(!r)return send(res,404,{});
      if(p.round!==r.round)return send(res,200,info(r));
      if(!r.players.has(id)&&r.players.size>=200)return send(res,429,{});
      r.at=Date.now();r.players.set(id,{name:String(p.name).slice(0,20),merges:+p.merges||0,score:+p.score||0,t:Date.now()});
      send(res,200,info(r));
    }catch{send(res,400,{});}});
  }
  const f=path.join(PUB,u.pathname==='/'?'index.html':u.pathname);
  if(!f.startsWith(PUB+path.sep))return send(res,403,{});
  fs.readFile(f,(e,d)=>{if(e)return send(res,404,{});const h={'Content-Type':TYPES[path.extname(f)]||'application/octet-stream','Accept-Ranges':'bytes'};
    const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
    if(m&&+m[1]<d.length){const a=+m[1],z=Math.max(a,Math.min(m[2]?+m[2]:d.length-1,d.length-1));h['Content-Range']=`bytes ${a}-${z}/${d.length}`;res.writeHead(206,h);return res.end(d.subarray(a,z+1));}
    res.writeHead(200,h);res.end(d);});
}).listen(process.env.PORT||3000,()=>console.log('http://localhost:'+(process.env.PORT||3000)));
