/* A geographic layer for the existing campus canvas. The origin and first
   derivatives match the local metre grid, including the campus route points. */
const atlas=(()=>{
 const rad=Math.PI/180,world=360*103063,height=360*110745*Math.cos(origin[0]*rad);
 const sx=origin[1]/360+.5,sy=.5-Math.asinh(Math.tan(origin[0]*rad))/(2*Math.PI);
 const project=(lon,lat)=>[(lon/360+.5-sx)*world,(.5-Math.asinh(Math.tan(lat*rad))/(2*Math.PI)-sy)*height];
 const location=(x,y)=>[(sx+x/world-.5)*360,Math.atan(Math.sinh((.5-sy-y/height)*2*Math.PI))/rad];
 const level=()=>Math.log2(world*z/256);
 const minScale=()=>Math.max(.00175,Math.min(W/180000,H/200000));
 const cityBounds={'港深全图':[113.76,22.13,114.65,22.88],'香港':[113.817,22.15,114.475,22.569],'深圳':[113.76,22.456,114.64,22.88]};
 const campuses=[['香港','新景楼',origin[1],origin[0],17.4],['香港','香港大学',114.1369,22.2831,17],['香港','中环',114.158,22.282,16],['香港','尖沙咀',114.172,22.297,16],['香港','旺角',114.1684,22.3192,16],['香港','铜锣湾',114.184,22.2801,16],['香港','西九龙站',114.165,22.3048,16],['香港','香港国际机场',113.918,22.307,13],['深圳','深圳湾口岸',113.9453543,22.5060327,16],['深圳','福田口岸',114.06405,22.51842,16],['深圳','罗湖口岸',114.112,22.531,16],['深圳','后海 · 深圳湾万象城',113.9391053,22.519029,17],['深圳','福田 COCO Park',114.0489773,22.5363337,17],['深圳','南山站',113.918703,22.527154,16.5],['深圳','深圳北站',114.024,22.61,15.5],['深圳','深圳宝安机场',113.81,22.64,13]];
 const spots=atlasData.districts.concat(campuses).map(([city,name,lon,lat,l],i)=>({city,name,lon,lat,l,area:i<atlasData.districts.length,xy:project(lon,lat)}));
 function pack(lines,close=false){
  const path=new Path2D();
  for(let row of lines){for(let j=0;j<row.length;j+=2){const [x,y]=project(114+row[j]/1e5,22.5-row[j+1]/1e5);if(!j)path.moveTo(x,y);else path.lineTo(x,y)}if(close)path.closePath()}
  return path
 }
 const extent=pack([[ -32000,44000,76000,44000,76000,-44000,-32000,-44000]],true);
 const fallback={};for(const k of ['land','water','roads','primary','borders'])fallback[k]=pack(atlasData[k],['land','water'].includes(k));
 const mName=p=>(p['name:zh-Hans']||p['name:zh']||p['name:zh-Hant']||p.name||'').replace(/^([\u3400-\u9fff·（）0-9]+) [A-Z].*$/,'$1').trim();
 const parks=new Set(['garden','park','pitch','stadium','recreation_ground','village_green','cemetery','grass','forest','meadow','wood','farmland']);
 const roads=['path','service','minor','tertiary','secondary','primary','trunk','motorway'];
 const landKinds={education:'#deebe2',wood:'#b9dbbe',park:'#cce6c7',nature:'#d6e9cf',health:'#f6dedf',sand:'#f7edce',site:'#eae8e1',air:'#d7dad9',water:'#addcea'};
 const poiColor={railway:'#a72d59',bus:'#457daf',hospital:'#c85361',school:'#266e87',college:'#266e87',university:'#177664',park:'#40845b',stadium:'#40845b',shop:'#97557d',supermarket:'#a26c37',mall:'#904c80',attraction:'#965297',museum:'#965297',restaurant:'#b76621',cafe:'#b76621',library:'#426da5',airport:'#407da3',ferry_terminal:'#357699'};
 function tileData(buffer){
  const layers=decodeHKTile(buffer),paths={},names=[],blocks=[],counts={};
  function path(k){return paths[k]||(paths[k]=new Path2D())}
  for(const key of ['park','landcover','landuse','aeroway','waterway','water','building','transportation','boundary','transportation_name','place','poi','water_name','aerodrome_label','housenumber']){
   const layer=layers[key];if(!layer)continue;
   const ratio=4096/layer.extent;
   for(let j=0;j<layer.length;j++){
    const feature=layer.feature(j),p=feature.properties,c=p.class,kind=p.subclass;let k='',road=-1;
    if(key==='park')k='nature';
    else if(key==='landcover')k=c==='wood'?'wood':c==='sand'?'sand':'park';
    else if(key==='landuse')k=parks.has(c)?'park':['school','university','college','kindergarten'].includes(c)?'education':c==='hospital'?'health':['industrial','commercial','retail','construction'].includes(c)?'site':'';
    else if(key==='aeroway')k=feature.type===3?'air':'airline';
    else if(key==='water')k='water';
    else if(key==='waterway')k=c==='river'?'river':'stream';
    else if(key==='building')k='building';
    else if(key==='boundary'){if(p.maritime||p.admin_level>6)continue;k='border'}
    else if(key==='transportation'){
     if(c==='ferry')k='ferry';
     else if(c==='rail'||c==='transit')k=c;
     else if(feature.type===3)k='walkarea';
     else {road=roads.indexOf(c);if(road<0&&c==='track')road=0;if(road<0)continue;k='road'+road}
    }else{
     const name=key==='housenumber'?p.housenumber:mName(p);if(!name||name.length>36)continue;
     let priority=20,limit=15.4,tint='',icon=false;
     if(key==='place'){
      if(['country','state','continent'].includes(c)||/^(香港|深圳|深圳市|香港特别行政区|香港島|香港岛)$/.test(name))continue;
      priority=c==='city'?1:c==='town'?3:c==='suburb'?6:12;
      limit=c==='city'?10.4:c==='town'||c==='island'?11.2:c==='suburb'?11.7:c==='village'?12.7:14;
      if(spots.some(s=>s.area&&(s.name===name||s.name===name+'区')))continue;
     }else if(key==='water_name'){limit=11;priority=7;tint='#367e9d'}
     else if(key==='aerodrome_label'){limit=11;priority=5;tint=poiColor.airport;icon=true}
     else if(key==='transportation_name'){
      road=roads.indexOf(c);if(road<0||kind==='junction')continue;
      priority=road>=4?8:14;limit=[17.6,17.2,16.4,15.5,14.5,13.7,12.7,12.5][road]
     }else if(key==='housenumber'){limit=19;priority=52}
     else {
      tint=poiColor[c]||poiColor[kind]||'#697a78';icon=true;
      priority=c==='railway'?2:c==='hospital'||c==='university'||kind==='mall'?6:c==='park'||c==='attraction'?10:poiColor[c]?16:26;
      limit=c==='railway'?13.3:c==='bus'?17.4:priority===6?14.7:priority===10?15:priority===16?16.1:17;
      if((counts[priority]=(counts[priority]||0)+1)>900)continue
     }
     const geo=feature.loadGeometry();let x,y,dir=0,len=0;
     if(feature.type===1){x=geo[0][0].x;y=geo[0][0].y}
     else{
      for(const v of geo)for(let i=1;i<v.length;i++){
       const a=v[i-1],b=v[i],d=Math.hypot(b.x-a.x,b.y-a.y);
       if(d>len){x=(a.x+b.x)/2;y=(a.y+b.y)/2;len=d;dir=Math.atan2(b.y-a.y,b.x-a.x)}
      }
      if(dir>Math.PI/2)dir-=Math.PI;if(dir< -Math.PI/2)dir+=Math.PI;
     }
     if(x==null||x<0||x>=layer.extent||y<0||y>=layer.extent)continue;
     names.push({key,name:String(name),priority,limit,x:x*ratio,y:y*ratio,dir,len:len*ratio,tint,icon,rank:p.rank||0});
     continue
    }
    if(!k)continue;
    const g=feature.loadGeometry(),out=path(k);
    for(const ring of g){
     if(!ring.length)continue;
     const x=ring[0].x*ratio,y=ring[0].y*ratio;
     out.moveTo(x,y);
     for(let t=1;t<ring.length;t++)out.lineTo(ring[t].x*ratio,ring[t].y*ratio);
     if(feature.type===3)out.closePath();
     if(k==='building'&&ring.length>3){
      const points=new Float32Array(ring.length*2);let left=x,right=x,top=y,bottom=y;
      for(let t=0;t<ring.length;t++){
       const a=points[t*2]=ring[t].x*ratio,b=points[t*2+1]=ring[t].y*ratio;
       left=Math.min(a,left);right=Math.max(a,right);top=Math.min(b,top);bottom=Math.max(b,bottom)
      }
      if((left+right)/2>=0&&(left+right)/2<4096&&(top+bottom)/2>=0&&(top+bottom)/2<4096)
       blocks.push({points,left,right,top,bottom,h:clamp(+p.render_height||5,3,480)});
     }
    }
   }
  }
  names.sort((a,b)=>a.limit-b.limit||a.priority-b.priority);
  return {names,paths,blocks}
 }
 const cache=new Map(),pending=new Map(),bad=new Map();
 let endpoint='',fetching=false,tryAfter=0,queued=[],timer=0,stamp='',current=new Set(),labels=[],extrusions=[],active=false,hits=[],lastStatus='',usingHK=false,usingEOX=false;
 const available=()=>navigator.onLine!==false;
 function retry(){setTimeout(()=>{stamp='';redraw()},16000)}
 async function getIndex(){
  if(fetching||endpoint||!available()||Date.now()<tryAfter)return;
  fetching=true;
  try{
   const r=await fetch('https://tiles.openfreemap.org/planet',{signal:AbortSignal.timeout(11500)});
   const href=(await r.json()).tiles[0];
   if(!href.startsWith('https://tiles.openfreemap.org/planet/'))throw Error('Invalid map source');
   endpoint=href
  }catch{tryAfter=Date.now()+15000;retry()}
  finally{fetching=false;stamp='';redraw()}
 }
 const airURL=(n,x,y)=>'https://mapapi.hkmapservice.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/'+n+'/'+x+'/'+y+'.png';
 const globalURL=(n,x,y)=>'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/'+n+'/'+y+'/'+x+'.jpg';
 const tileKey=(type,n,x,y)=>[type,n,x,y].join('/');
 function job(type,n,x,y){
  const factor=2**n;
  return {id:tileKey(type,n,x,y),type,n,x,y,left:(x/factor-sx)*world,top:(y/factor-sy)*height,w:world/factor,h:height/factor}
 }
 function touch(id){
  const item=cache.get(id);if(item){cache.delete(id);cache.set(id,item)}
  return item
 }
 function storeJob(id,t){
  cache.set(id,t);
  while(cache.size>64){
   const victim=cache.keys().next().value;
   if(cache.get(victim).image?.close)cache.get(victim).image.close();
   cache.delete(victim)
  }
 }
 async function request(t){
  const {id,type,n,x,y}=t,ctrl=new AbortController();pending.set(id,ctrl);
  const tid=setTimeout(()=>ctrl.abort(),16000);
  try{
   const url=type==='V'?endpoint.replace('{z}',n).replace('{x}',x).replace('{y}',y):type==='H'?airURL(n,x,y):globalURL(n,x,y);
   const r=await fetch(url,{signal:ctrl.signal,credentials:'omit'});
   if(!r.ok)throw Error('Unavailable tile');
   if(type==='V'){
    const raw=await r.arrayBuffer();
    if(!current.has(id))return;
    await new Promise(resolve=>setTimeout(resolve,0));
    t.data=tileData(raw)
   }else t.image=await createImageBitmap(await r.blob());
   storeJob(id,t);
  }catch{
   if(current.has(id)){bad.set(id,Date.now()+15000);if(!lastRetry||lastRetry<Date.now()-14000){lastRetry=Date.now();retry()}}
  }finally{clearTimeout(tid);pending.delete(id);pump();redraw()}
 }
 let lastRetry=0;
 function pump(){
  if(!available()||timer)return;
  while(pending.size<4&&queued.length){
   const t=queued.shift();if(!current.has(t.id)||pending.has(t.id)||cache.has(t.id)||bad.get(t.id)>Date.now())continue;
   if(t.type==='V'&&!endpoint){getIndex();continue}
   request(t)
  }
 }
 function schedule(tiles){
  const key=tiles.map(t=>t.id).join(',');
  if(key===stamp&&(key||!current.size))return;
  stamp=key;current=new Set(tiles.map(t=>t.id));
  queued=tiles.filter(t=>!cache.has(t.id)&&!pending.has(t.id));
  clearTimeout(timer);
  timer=setTimeout(()=>{
   timer=0;
   for(let [id,c] of pending)if(!current.has(id))c.abort();
   pump()
  },90)
 }
 window.addEventListener('online',()=>{stamp='';tryAfter=0;bad.clear();redraw()});
 window.addEventListener('offline',()=>{stamp='';redraw()});
 function visible(){
  const corners=[[0,0],[W,0],[W,H],[0,H]].map(p=>ground(...p));
  return [Math.min(...corners.map(v=>v[0])),Math.min(...corners.map(v=>v[1])),Math.max(...corners.map(v=>v[0])),Math.max(...corners.map(v=>v[1]))]
 }
 function jobs(type,n,box){
  const [l,t,r,b]=box,f=2**n,list=[];
  const i0=Math.floor((l/world+sx)*f),i1=Math.floor((r/world+sx)*f);
  const j0=Math.floor((t/height+sy)*f),j1=Math.floor((b/height+sy)*f);
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
   const a=job(type,n,i,j);a.d=Math.hypot(a.left+a.w/2-cx,a.top+a.h/2-cy);
   list.push(a)
  }
  return list.sort((a,b)=>a.d-b.d)
 }
 function drawFallback(l){
  ctx.save();ctx.fillStyle='#e8efea';ctx.fillRect(cx-W*2/z,cy-H*2.2/z,W*4/z,H*4.4/z);
  ctx.clip(extent);ctx.fillStyle='#afdae8';ctx.fillRect(cx-W*2/z,cy-H*2.2/z,W*4/z,H*4.4/z);
  ctx.fillStyle='#eff2e8';ctx.fill(fallback.land,'evenodd');ctx.fillStyle='#b3dae7';ctx.fill(fallback.water,'evenodd');
  stroke(fallback.primary,'#fff',clamp((l-9)*.44,.5,2.5)/z);stroke(fallback.roads,'#c9cec5',clamp((l-7)*.6,1,4)/z);stroke(fallback.roads,'#fff5d7',clamp((l-8)*.56,.6,3)/z);ctx.restore()
 }
 function paintVector(tile,l){
  const {paths:p,names,blocks}=tile.data,rx=tile.w/4096,ry=tile.h/4096,u=1/(rx*z);
  ctx.save();ctx.translate(tile.left,tile.top);ctx.scale(rx,ry);
  ctx.beginPath();ctx.rect(-u*.48,-u*.48,4096+u*.96,4096+u*.96);ctx.clip();
  ctx.fillStyle='#f3f3ec';ctx.fillRect(-2*u,-2*u,4096+4*u,4096+4*u);
  const area=(k,c)=>{if(p[k])fill(p[k],c)},line=(k,c,w)=>{if(p[k]&&w>0)stroke(p[k],c,w*u)};
  for(const k of ['site','education','health','nature','park','wood','sand','air','water'])area(k,landKinds[k]);
  line('airline','#bccbd0',clamp(z*31,1.5,50));line('river','#9fd2e2',clamp(z*14,1.2,24));line('stream','#aed8e4',clamp(z*4,.7,8));
  if(l>=14.4){area('building','#dcdeda');if(l>16.4)line('building','#c8cfcc',.55)}
  area('walkarea','#faf9f3');
  const ww=[1.7,3,5,7.5,9,11,13,15].map((m,i)=>Math.min(65,Math.max(m*z*.92,(.58+i*.29)*clamp((l-8.5)/5,.45,1.35))));
  if(l<16)ww[0]=0;if(l<14.7)ww[1]=0;if(l<13.8)ww[2]=0;
  for(let i=0;i<8;i++)if(ww[i])line('road'+i,i>=6?'#e4c891':'#d6d8d1',ww[i]+(i<2?.5:1.3));
  for(let i=0;i<8;i++)line('road'+i,i>=6?'#ffebaf':i>=4?'#fff9e2':'#fff',ww[i]);
  ctx.setLineDash([4*u,4*u]);line('ferry','#71afc6',1);line('border','#9087a4',1.15);ctx.setLineDash([]);
  line('rail','#abb6b9',l<12?.75:2);
  if(l>12){ctx.setLineDash([2*u,4*u]);line('rail','#fff',1.1);ctx.setLineDash([])}
  line('transit','#81abbb',1.25);ctx.restore();
  for(let item of names){
   if(item.limit>l)break;
   const [x,y]=pt(tile.left+item.x*rx,tile.top+item.y*ry);
   if(x<0||x>W||y<0||y>H)continue;
   if(item.len&&item.len/u<Math.min(78,item.name.length*7))continue;
   labels.push({item,x,y,dir:item.dir+angle,sort:item.priority+Math.min(2,item.rank/100)+Math.hypot(x-W/2,y-H/2)*.0001});
  }
  if(mode===2&&l>=15.5)for(const b of blocks){
   const x=tile.left+(b.left+b.right)*.5*rx,y=tile.top+(b.top+b.bottom)*.5*ry;
   const [a,d]=pt(x,y),pad=3+(b.right-b.left+b.bottom-b.top)*rx*z*.58;
   if(a< -pad||a>W+pad||d< -pad||d>H+pad+b.h*z)continue;
   extrusions.push({s:x*sa+y*ca,tile,b,rx,ry})
  }
 }
 function rise(){
  extrusions.sort((a,b)=>a.s-b.s);
  for(const {tile,b,rx,ry} of extrusions){
   const p=b.points,dx=-sa*b.h*st/ct,dy=-ca*b.h*st/ct;
   const top=new Path2D(),sides=new Path2D();
   let x=tile.left+p[0]*rx,y=tile.top+p[1]*ry;
   top.moveTo(x+dx,y+dy);
   for(let j=2;j<p.length;j+=2){
    const X=tile.left+p[j]*rx,Y=tile.top+p[j+1]*ry;
    top.lineTo(X+dx,Y+dy);
    sides.moveTo(x,y);sides.lineTo(X,Y);sides.lineTo(X+dx,Y+dy);sides.lineTo(x+dx,y+dy);sides.closePath();
    x=X;y=Y
   }
   top.closePath();ctx.fillStyle='#b7c9ca';ctx.fill(sides,'evenodd');stroke(sides,'#96adae',.35/z);fill(top,'#fffef8');stroke(top,'#a0b3b5',.62/z)
  }
 }

 const districts=spots.filter(p=>p.area);
 const borders=new Map(districts.map(o=>{
  const lines=atlasData.rings[o.name].map(row=>row.map((n,i)=>i%2?(22.5-n)*1e5:(n-114)*1e5));
  return [o,pack(lines,true)]
 }));
 const districtCtx=document.createElement('canvas').getContext('2d');
 const findArea=(x,y)=>districts.find(d=>districtCtx.isPointInPath(borders.get(d),x,y,'evenodd'));
 const browse=$('#browse'),list=$('#browseList'),search=$('#findArea'),group=$('#zoneTools'),state=$('#tileState');
 let target=null,status='',imageReady=0,mapFocus=null;
 function hka(x,y){
  const d=findArea(x,y);
  if(d)return d.city==='香港';
  const [lon,lat]=location(x,y);return lat<22.48&&lat>22.14&&lon>113.82&&lon<114.45
 }
 function statusText(s){
  if(s===lastStatus)return;lastStatus=s;state.textContent=s;state.hidden=!s
 }
 function draw(){
  labels=[];extrusions=[];hits=[];
  const box=visible(),l=level(),[x1,y1,x2,y2]=box;
  active=x1< -756||x2>918||y1< -572||y2>764||l<15.8;
  if(mode===1)active=x1< -742||x2>900||y1< -558||y2>761||l<15.8;
  $('#map').classList.toggle('wide',active);
  $('#legend').hidden=planner.active||tab!==0||!!selected||l<15.8||x1>560||y1>545||x2< -135||y2< -80;
  $('#landscape').hidden=!active;
  usingHK=mode===1&&(!active||(l>12.6&&hka(cx,cy)));
  usingEOX=mode===1&&!usingHK;
  $('#lands').hidden=$('#aircredit').hidden=!usingHK;
  $('#satcredit').hidden=!usingEOX;
  if(!active){
   imageReady=0;
   if(stamp||current.size)schedule([]);
   if(mapFocus||status){status='';mapFocus=null;if(!selected)realLinks(P.home)}
   statusText('');
   return false
  }
  status='wide';
  drawFallback(l);
  const type=mode===0||mode===2?'V':usingHK?'H':'S';
  const n=type==='V'?clamp(Math.floor(l-.8),7,14):clamp(Math.round(l-.3),7,type==='H'?20:14);
  let tasks=jobs(type,n,box);
  while(tasks.length>48&&tasks[0].n>7)tasks=jobs(type,tasks[0].n-1,box);
  schedule(tasks);
  let visibleNow=0;
  const used=new Set(),parts=[];
  for(const t of tasks){
   let source=touch(t.id);
   if(source)visibleNow++;
   for(let n=t.n-1;!source&&n>=Math.max(7,t.n-4);n--){
    const k=2**(t.n-n);source=touch(tileKey(type,n,Math.floor(t.x/k),Math.floor(t.y/k)))
   }
   if(source&&!used.has(source.id)){used.add(source.id);parts.push(source)}
  }
  for(const t of parts.sort((a,b)=>a.n-b.n)){
   if(t.image)ctx.drawImage(t.image,t.left,t.top,t.w+.6/z,t.h+.6/z);
   else paintVector(t,l)
  }
  if(extrusions.length)rise();
  if(l<14.35&&mode!==1){
   ctx.save();ctx.clip(fallback.land,'evenodd');ctx.setLineDash([4/z,3/z]);stroke(fallback.borders,'#88789fb5',1.2/z);
   if(target?.area){
    const path=borders.get(target);
    ctx.fillStyle='#00857912';ctx.fill(path,'evenodd');ctx.setLineDash([]);stroke(path,'#097e70',1.7/z)
   }
   ctx.restore();
  }
  const failed=tasks.some(t=>bad.get(t.id)>Date.now())||tryAfter>Date.now();
  imageReady=visibleNow;
  const msg=visibleNow<tasks.length?(!available()||failed?(type==='V'?'街道数据未加载，显示概览':'影像未加载，显示概览'):'加载地图…'):(usingEOX?'卫星影像 · 约 10 米分辨率':mode===2&&l<15.5?'继续放大可看楼宇':'');
  statusText(msg);
  if(!selected)updateLinks(cx,cy);
  return true
 }
 function wideLabels(){
  if(!active)return;
  const l=level(),seen=new Set(),narrow=W<560;
  function textAt(x,y,t,px,color,bold,point=null,rotation=0,dot=false,space=0){
   if(x<0||x>W||y<0||y>H||seen.has(t))return false;
   const w=px*t.length+12;
   if(space&&!fits([x-w/2-space,y-px/2-space,x+w/2+space,y+px/2+space],0))return false;
   if(!label(x,y,t,px,color,rotation,bold,mode===1?3.8:3.3))return false;
   seen.add(t);const b=boxes.at(-1);
   if(dot){const dx=b[0]-4;ctx.beginPath();ctx.arc(dx,y,3.5,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.lineWidth=1.4;ctx.strokeStyle='#fff';ctx.stroke();b[0]-=9}
   if(point)hits.push({box:b.slice(),point});return true
  }
  const geoText=(lon,lat,name,size,color,weight,point=null,pad=1)=>textAt(...pt(...project(lon,lat)),name,size,color,weight,point,0,false,pad);
  if(l<11.7){
   geoText(114.173,22.303,'香港',narrow?18:21,'#173944',710,'香港');
   geoText(114.075,l<9.5?22.61:22.584,'深圳',narrow?18:21,'#173944',710,'深圳')
  }
  if(l<15.35){
   const priority=['南山区','福田区','元朗区','沙田区','宝安区','龙岗区','大鹏新区','离岛区','西贡区','北区','屯门区','盐田区','龙华区','坪山区','光明区','罗湖区','中西区','油尖旺区'];
   const rank=o=>target===o?-1:priority.includes(o.name)?priority.indexOf(o.name):40;
   for(const o of districts.slice().sort((a,b)=>rank(a)-rank(b))){
    const [x,y]=pt(...o.xy),size=l<11.2?(narrow?11.5:13):l<13?14:16;
    if(l<10.4&&rank(o)>17)continue;
    textAt(x,y,o.name,size,target===o?'#007668':'#37575f',640,o,0,false,l<11.7?2:4)
   }
   for(const [lon,lat,t] of [[113.966,22.256,'大屿山'],[114.186,22.247,'香港岛'],[114.186,22.337,'九龙'],[114.108,22.416,'新界'],[113.987,22.474,'深圳湾'],[114.166,22.296,'维多利亚港'],[114.34,22.553,'大鹏湾'],[114.226,22.445,'吐露港']])
    geoText(lon,lat,t,12.5,/湾|港$/.test(t)?'#3e839f':'#678376',540,null,3)
  }
  if(target&&!target.area&&target.name!=='新景楼'){
   const [x,y]=pt(...target.xy);textAt(x,y-18,target.name,13,'#06675d',700,target);
   ctx.beginPath();ctx.arc(x,y,5,0,2*Math.PI);ctx.fillStyle='#007d71';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='white';ctx.stroke()
  }
  if(l>10.65)for(let p of campuses.slice(1)){
   const o=spots.find(d=>d.name===p[1]);geoText(o.lon,o.lat,o.name,narrow?11:12.5,'#386877',610,o,3)
  }
  const max=Math.min(360,Math.max(38,W*H/2450));
  labels.sort((a,b)=>a.sort-b.sort);
  for(let {x,y,dir,item} of labels){
   if(seen.size>max)break;
   const {name,key,icon,priority,tint}=item,place=key==='place',road=key==='transportation_name';
   if(name.length>(l>17?23:15)||key==='water_name'&&l>=16||seen.has(name))continue;
   if(mode===2&&l>15.5&&priority>12)continue;
   let size=(place?(priority<6?15:13):key==='housenumber'?10:priority<=6?13:12)-(narrow?.7:0);
   const angle=road?Math.atan(Math.tan(dir)):0;
   const color=tint||(place?'#536c6e':road?'#687575':'#798588');
   textAt(x,y,name,size,color,place||priority<7?600:480,road?null:{name,xy:ground(x,y)},angle,icon,icon?4:0)
  }
 }
 function updateLinks(x,y){
  const [lon,lat]=location(x,y),key=[lon.toFixed(5),lat.toFixed(5)].join(',');
  if(mapFocus===key)return;
  mapFocus=key;
  const hk=hka(x,y),a=$('#scene3'),b=$('#scene360'),pos=lat.toFixed(6)+','+lon.toFixed(6);
  if(hk){
   a.href=official+pos+',600c&l=zh-CN';b.href=webmap+'@?api=1&map_action=pano&viewpoint='+pos;
  }else{
   a.href=webmap+'@?api=1&map_action=map&basemap=satellite&zoom=18&center='+pos;
   b.href='https://www.openstreetmap.org/#map=18/'+lat.toFixed(6)+'/'+lon.toFixed(6)
  }
  const kind=hk?'hk':'sz';
  if(a.dataset.kind!==kind){
   a.dataset.kind=kind;
   a.innerHTML=ico(hk?'cube':'air')+(hk?'3D 实景':'卫星地图')+ico('out');b.innerHTML=ico(hk?'camera':'map')+(hk?'街景 360°':'街道图')+ico('out')
  }
  a.title=hk?'Open3Dhk · 当前地点':'在 Google 地图看卫星影像';b.title=hk?'附近的 Google 街景 · 视覆盖情况':'在 OpenStreetMap 查看此处'
 }
 function jump(o){
  closeMenu();hideCard();target=null;snap=false;angle=0;tilt=.58;
  if(o==='新景楼'||o?.name==='新景楼'){planner.close();reset();return}
  if(typeof o==='string'){
   const [west,south,east,north]=cityBounds[o];
   const [l,t]=project(west,north),[r,b]=project(east,south);
   const top=W<550?105:133,bottom=W<550?35:52;
   const s=clamp(Math.min((W-(W<550?44:100))/(r-l),(H-top-bottom)/(b-t))*(mode===2?1.05:1),minScale(),7);
   setView((l+r)/2,(t+b)/2-(top-bottom)/2/s,s);
  }else{
   target=o;
   const s=clamp(256*2**o.l/world*(W<510?.82:1.17),minScale(),7);
   setView(o.xy[0],o.xy[1]-21/s,s)
  }
 }
 function openPoint(x,y,name){
  const [lon,lat]=location(x,y),area=findArea(x,y),p=P.pick;
  selected='pick';p.x=x;p.y=y;p.h=0;cLabel='选点';
  $('#legend').hidden=true;
  const title=name||(area?.name||'地图')+'选点';
  const safe=title.replace(/[&<>"']/g,'');
  const loc=lat.toFixed(6)+','+lon.toFixed(6);
  const open=webmap+'search/?api=1&query='+loc;
  updateLinks(x,y);
  const c=$('#card');c.hidden=false;
  c.innerHTML='<div class="row"><h3>'+safe+'</h3><button id="dismiss" aria-label="关闭地点" class="iconbtn">'+ico('close')+'</button></div><p class="info">'+(area?area.city+' · '+area.name+'　':'')+loc+'</p><div class="go"><button class="action" id="closer">放大这里</button>'+link(open,'地图定位 ↗','action light')+link($('#scene3').href,hka(x,y)?'3D 实景 ↗':'卫星地图 ↗','action light')+'</div>';
  if(area)c.insertAdjacentHTML('beforeend','<button class="action" data-planhere>从新景楼到这里</button>');
  $('#dismiss').onclick=()=>hideCard();
  $('#closer').onclick=()=>{hideCard();snap=false;setView(x,y,Math.min(7,Math.max(1.1,z*2)))};
  c.scrollTop=0;redraw()
 }
 function click(x,y){
  if(!active)return false;
  const hit=hits.find(({box:b})=>x>b[0]-4&&x<b[2]+4&&y>b[1]-4&&y<b[3]+4);
  if(hit){
   const p=hit.point;
   if(typeof p==='string'){
    if(level()<9.45)jump(p);else {snap=false;setView(...ground(x,y),z*2.5)}
   }else if(p.area&&level()>=p.l-.4){snap=false;setView(...p.xy,Math.min(3,z*2.5))}
   else if(p.l&&level()<p.l-.4)jump(p);
   else openPoint(...p.xy,p.name)
  }else if(level()<13.8){
   const [X,Y]=ground(x,y),d=findArea(X,Y);
   if(d&&level()<Math.min(d.l-.4,11.8))jump(d);else {snap=false;setView(X,Y,Math.min(3,z*2.5))}
  }else openPoint(...ground(x,y));
  return true
 }
 function renderList(){
  const q=search.value.trim().toLowerCase().replaceAll('區','区').replaceAll('灣','湾').replaceAll('龍','龙').replaceAll('東','东').replaceAll('門','门').replaceAll('寶','宝').replaceAll('環','环').replaceAll('羅','罗').replaceAll('鹽','盐').replaceAll('華','华').replaceAll('鵬','鹏');
  const match=o=>(o.city+o.name).toLowerCase().includes(q);
  list.textContent='';
  for(let [group,rows] of [['香港',districts.filter(p=>p.city==='香港')],['深圳',districts.filter(p=>p.city==='深圳')],['常用地点',spots.filter(p=>!p.area)]]){
   const found=rows.filter(match);if(!found.length)continue;
   const title=document.createElement('b');title.textContent=group;list.append(title);
   for(let o of found){
    const b=document.createElement('button');b.textContent=o.name;b.type='button';b.onclick=()=>jump(o);if(target===o)b.className='chosen';list.append(b)
   }
  }
  list.scrollTop=0;
  if(!list.children.length)list.textContent='没有匹配项，试试区名或上方城市按钮。'
 }
 function closeMenu(){browse.hidden=true;$('#locateDistrict').setAttribute('aria-expanded','false')}
 $('#locateDistrict').onclick=()=>{
  if(!browse.hidden)return closeMenu();browse.hidden=false;search.value='';renderList();
  $('#locateDistrict').setAttribute('aria-expanded','true');
  if(!small())search.focus({preventScroll:true})
 };
 $('#dismissArea').onclick=closeMenu;
 search.oninput=renderList;search.onkeydown=e=>{if(e.key==='Enter')list.querySelector('button')?.click()};
 all('[data-jump]').forEach(b=>b.onclick=()=>jump(b.dataset.jump));
 document.addEventListener('pointerdown',e=>{if(!group.contains(e.target))closeMenu()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!browse.hidden){e.preventDefault();e.stopImmediatePropagation();closeMenu();$('#locateDistrict').focus()}},true);
 return {draw,district:findArea,labels:wideLabels,click,level,location,minScale,project,jump,closeMenu,
  isActive:()=>active,clear:()=>{target=null},clearLink:()=>{mapFocus=null},
  bounds:[...project(113.63,22.99),...project(114.81,22.055)],spots,
  stats:()=>({imageReady,cached:cache.size,loading:pending.size,level:level(),labels:hits.length,online:available()})}
})();
