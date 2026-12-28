// First search the local index. Public geocoders are used only on explicit request.
const finder=(()=>{
 const input=$('#placeQuery'),root=$('#finder'),drop=$('#findDrop'),list=$('#placeMatches'),status=$('#matchStatus'),more=$('#morePlaces');
 const dict=s=>{const d=new Map();for(let i=0;i<s.length;i+=2)d.set(s[i],s[i+1]);return d};
 const index=typeof placeIndex==='undefined'?{categories:[],simp:'',trad:'',rows:''}:placeIndex;
 const simp=dict(index.simp),trad=dict(index.trad);
 const convert=(s,d)=>s.replace(/[\u3400-\u9fff]/g,c=>d.get(c)||c);
 const simple=s=>convert(s,simp);
 const key=s=>simple(s.normalize('NFKC').toLowerCase()).replace(/[\s·.,、•&，()\/[\]_\-#'’]/g,'').replaceAll('号','').replaceAll('臺','台');
 const districts=atlasData.districts;
 const zone=(x,y)=>atlas.district(...atlas.project(x,y));
 const make=(name,lon,lat,city,kind,alias='',score=0)=>{
  const d=zone(lon,lat);
  return {name,lon,lat,city:city||d?.city,area:d?.name||'',kind,k:key(name),alt:key(alias),score}
 };
 const HK='香港',SZ='深圳',extra=[
 ['新景楼',origin[1],origin[0],HK,'出发点','Sun King House 皇后大道西580号 皇后大道西576号 576–584 Queens Road West'],
 ['香港大学',114.1369,22.2831,HK,'校园','港大 HKU The University of Hong Kong'],
 ['香港国际机场',113.936551,22.315921,HK,'机场快线','香港机场 机场 Hong Kong International Airport HKG 赤鱲角'],
 ['香港迪士尼乐园',114.0436,22.3141,HK,'乐园入口','迪士尼 香港迪士尼 Disneyland Disney 迪斯尼'],
 ['香港海洋公园',114.174368,22.24858,HK,'景点','海洋公园 Ocean Park'],
 ['太平山顶 · 凌霄阁',114.149986,22.271255,HK,'观景台','太平山顶 山顶 山顶缆车 The Peak Victoria Peak'],
 ['南丫岛 · 榕树湾码头',114.10886,22.22631,HK,'渡轮码头','南丫岛 榕树湾码头 Lamma Island'],
 ['南丫岛 · 索罟湾码头',114.13109,22.20633,HK,'渡轮码头','索罟湾码头'],
 ['长洲码头',114.02848,22.20861,HK,'渡轮码头','长洲 Cheung Chau'],
 ['维多利亚港 · 尖沙咀星光大道',114.174686,22.294272,HK,'海滨','维港 维多利亚港 尖沙咀星光大道 Victoria Harbour'],
 ['K11 MUSEA',114.174475,22.29458,HK,'商场','K11人文购物艺术馆 尖沙咀K11 Musea'],
 ['香港城市大学（九龙塘）',114.173197,22.335892,HK,'学校','香港城市大学 港城大 城大 CityU City University of Hong Kong'],
 ['香港浸会大学（逸夫校园）',114.18268,22.33796,HK,'学校','香港浸会大学 港浸会 浸大 HKBU'],
 ['香港理工大学（红磡）',114.177702,22.303412,HK,'学校','香港理工大学 港理工 理大 PolyU'],
 ['香港大学深圳医院',113.99112,22.528145,SZ,'医院','港大深圳医院 港大医院 深圳滨海医院'],
 ['香港科技大学',114.265737,22.336101,HK,'学校','港科大 HKUST 科大'],
 ['香港中文大学',114.206935,22.42005,HK,'学校','港中文 中大 CUHK'],
 ['香港中文大学（深圳）',114.203516,22.69142,SZ,'学校','港中大深圳 CUHKSZ 香港中文大学深圳 龙翔大道2001号'],
 ['深圳大学（丽湖校区）',113.986748,22.600973,SZ,'学校','深大丽湖 深圳大学丽湖'],
 ['深圳大学（沧海校区）',113.934547,22.531512,SZ,'学校','深大沧海 深圳大学沧海'],
 ['深圳大学（粤海校区）',113.93165,22.535893,SZ,'学校','深圳大学 深大 SZU Shenzhen University 南海大道3688号'],
 ['福田星河 COCO Park',114.048977,22.536334,SZ,'商场','福田COCO Park 星河COCO Park COCO PARK 购物公园'],
 ['深圳湾万象城',113.939105,22.519029,SZ,'商场','深圳湾万象城 后海万象城 深圳湾万象城商场 Shenzhen Bay MixC'],
 ['深圳宝安国际机场 T3',113.809035,22.626415,SZ,'机场站','深圳机场 宝安机场 深圳宝安机场 SZX 深圳宝安国际机场'],
 ['深圳北站',114.025376,22.613215,SZ,'铁路枢纽','深圳北 深圳北站 Shenzhen North Station'],
 ['深圳湾口岸',113.945354,22.506033,SZ,'口岸','深圳湾口岸 Shenzhen Bay Port'],
 ['福田口岸',114.06405,22.51842,SZ,'口岸','福田口岸 Futian Checkpoint'],
 ['香港西九龙站',114.165276,22.30371,HK,'铁路枢纽','西九龙高铁站 高铁西九龙站 West Kowloon'],
 ['世界之窗',113.968,22.537539,SZ,'景点','深圳世界之窗 Window of the World'],
 ['蛇口海上世界',113.911782,22.48609,SZ,'商圈','海上世界 Sea World'],
 ['深圳湾体育中心',113.944768,22.521318,SZ,'场馆','春茧 春茧体育馆'],
 ['深圳人才公园',113.943564,22.513679,SZ,'公园','人才公园 深圳湾人才公园']
 ].map(a=>make(...a,-18));
 for(const p of Object.values(P))if(!['home','pick'].includes(p.id)){
  const row=make(p.name,...atlas.location(p.x,p.y),HK,p.group,p.label+' '+(p.addr||''),-14);row.campus=p.id;extra.push(row)
 }
 for(const [city,entries] of [[HK,hkRail.stations],[SZ,szRail.stations]])for(const s of entries){
  const name=s.name.endsWith('站')?s.name:s.name+'站';
  const row=make(name,s.lon,s.lat,city,city===HK?'港铁站':'地铁站',s.name+' '+s.name+'地铁站 '+(s.en||'')+' '+(s.code||''),-5);
  row.rail=true;extra.push(row);
 }
 for(const p of atlas.spots){
  if(p.area){extra.push(make(p.name,p.lon,p.lat,p.city,'地区中心',p.name.replace(/区$/,''),-4));continue}
  if(!extra.some(r=>r.k===key(p.name))&&!/机场|万象城|COCO/.test(p.name))extra.push(make(p.name,p.lon,p.lat,p.city,'常用地点','',-7))
 }
 const exact=new Map();
 for(const p of extra)if(p.score===-18)exact.set(p.k,p);
 const aliases=['深圳大学粤海校区|深圳大学|深大|Shenzhen University','香港大学|港大|HKU','长洲|长洲岛','南丫岛|榕树湾','太平山顶|山顶|太平山','香港城市大学|港城大|城大','香港浸会大学|浸大','香港理工大学|理大|港理工','深圳宝安国际机场|深圳宝安机场|深圳机场|宝安机场','香港国际机场|香港机场','香港迪士尼乐园|香港迪士尼|迪士尼|迪士尼乐园|迪斯尼','维多利亚港|维港','蛇口海上世界|海上世界','福田星河COCOPark|福田COCOPark|星河COCOPark|COCOPark','香港西九龙站|香港西九龙|西九龙高铁站','香港海洋公园|海洋公园'];
 for(const row of aliases){
  const tokens=row.split('|'),p=extra.find(p=>p.k===key(tokens[0]))||extra.find(p=>p.k.startsWith(key(tokens[0])));
  if(p)for(const t of tokens)exact.set(key(t),p);
 }
 const presets=['尖沙咀','香港国际机场','福田星河 COCO Park','深圳湾万象城','深圳大学（粤海校区）','太平山顶 · 凌霄阁'].map(name=>extra.find(p=>p.name===name)).filter(Boolean);
 let ready=false,timer=0,current=[],cursor=-1,version=0,previous='',onlineAt=0,composing=false;
 const rows=[],keys=[],netCache=new Map();
 function prepare(){
  if(ready)return;
  if(!index.rows)return;
  const text=index.rows.split('\n');
  for(let i=0;i<text.length;i++){
   let row=text[i];rows.push(row);keys.push(key(row.slice(10)))
  }
  ready=true
 }
 function parse(i){
  const raw=rows[i],d=raw.charCodeAt(0)-65,c=raw.charCodeAt(1)-65,k=keys[i],a=k.indexOf('|');
  return {name:raw.slice(10).split('|')[0],lon:113+parseInt(raw.slice(2,6),36)/1e5,lat:22+parseInt(raw.slice(6,10),36)/1e5,city:districts[d][0],area:districts[d][1],kind:index.categories[c],k:a<0?k:k.slice(0,a),alt:a<0?'':k.slice(a+1),score:[1,1,1,1,1,3,3,4,2,4,6,8,6,6,19,16,9,5,10][c]}
 }
 function unique(arr){
  const out=[];
  for(let p of arr){
   if(out.some(q=>(p.k===q.k||p.k===q.k.replace(/站$/,'')||p.rail&&p.k===q.k+'站')&&Math.hypot(q.lon-p.lon,q.lat-p.lat)<.003))continue;
   out.push(p);if(out.length===10)break
  }
  return out
 }
 function find(q){
  q=q.trim();if(!q)return presets;
  const coords=q.match(/^(-?\d+\.\d+)[\s,，]+(-?\d+\.\d+)$/);
  if(coords){
   let [a,b]=coords.slice(1).map(Number);if(a<40)[a,b]=[b,a];
   if(a<113.73||a>114.66||b<22.14||b>22.89)return [];const p=make('坐标选点',a,b,'','WGS84');
   return p.city?[p]:[]
  }
  const original=key(q);if(!original)return [];
  const prefix=original.match(/^(香港|深圳市?)/)?.[0]||'',city=exact.get(original)?.city||(prefix.startsWith('深')?SZ:prefix);
  let term=original.slice(prefix.length)||original;
  const preferred=exact.get(original);
  let area='';
  for(let d of districts){
   if(term.startsWith(d[1])&&term.length>d[1].length){area=d[1];term=term.slice(area.length);break}
  }
  let locality='';
  if(!area&&!preferred)for(let p of ['尖沙咀','旺角','中环','上环','铜锣湾','油麻地','九龙塘','西九龙','石塘咀','香港岛','坚尼地城','福田','南山','罗湖','宝安','龙岗','盐田','龙华','光明','坪山','后海']){
   if(term.startsWith(p)&&term.length>=p.length+2){locality=p;term=term.slice(p.length);break}
  }
  const localDistrict={'尖沙咀':'油尖旺区','旺角':'油尖旺区','铜锣湾':'湾仔区','中环':'中西区','上环':'中西区','后海':'南山区','石塘咀':'中西区','西九龙':'油尖旺区','坚尼地城':'中西区','油麻地':'油尖旺区'}[locality]||locality+'区';
  const scored=[],test=p=>{
   if(city&&city!==p.city||area&&area!==p.area)return;
   const n=p.k,alt=p.alt||'',q=term;
   let base=n===original?-125:n===q?-119:alt===q?-115:n.startsWith(original)?-84:n.startsWith(q)?-75:n.includes(q)?-56:alt.includes(original)?-55:alt.includes(q)?-41:99;
   if(p.rail&&n===q+'站')base=-100;
   if(p.score===-18&&alt.includes(q)&&q.length>=2&&base>-96)base=-90;
   if(p.score===-18&&n===original)base=-130;
   if(p===preferred)base=-200;
   if(base===99)return;
   if(locality&&p.area===localDistrict)base-=19;
   if(p.kind==='地区中心'&&p.k===q+'区'&&p.city===SZ)base=-131;
   if(p.kind==='巴士站'&&q.length>1)base+=7;
   scored.push([base+(p.score||0)+Math.min(13,n.length*.6),p]);
  };
  for(const p of extra)test(p);
  prepare();
  for(let i=0;i<keys.length;i++)if(keys[i].includes(term))test(parse(i));
  scored.sort((a,b)=>a[0]-b[0]);
  return unique(scored.map(v=>v[1]))
 }
 const close=()=>{clearTimeout(timer);version++;cursor=-1;drop.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant')};
 function setIndex(i){
  cursor=i;Array.from(list.children).forEach((b,j)=>b.setAttribute('aria-selected',String(j===i)));
  if(list.children[i]){input.setAttribute('aria-activedescendant',list.children[i].id);list.children[i].scrollIntoView({block:'nearest'})}
  else input.removeAttribute('aria-activedescendant')
 }
 function draw(items,caption,offer){
  current=items;drop.hidden=false;input.setAttribute('aria-expanded','true');list.textContent='';status.textContent=caption;
  more.hidden=!offer;
  items.forEach((p,i)=>{
   const b=document.createElement('button');b.type='button';b.role='option';b.id='match-'+i;
   b.innerHTML='<i>'+ico(p.rail?'station':'pin')+'</i><span><b></b><small></small></span><em></em>';
   b.querySelector('b').textContent=p.name;b.querySelector('small').textContent=[p.city,p.area,p.address].filter(Boolean).join(' · ');
   b.querySelector('em').textContent=p.kind;
   b.onclick=()=>choose(p);list.append(b)
  });
  list.scrollTop=0;setIndex(-1)
 }
 function local(){
  clearTimeout(timer);version++;const q=input.value.trim();previous=q;
  $('#clearQuery').hidden=!input.value;
  const a=find(q);draw(a,!q?'常用目的地':a.length?'选择目的地，查看从新景楼出发的路线':'本地未找到，可联网查询或在地图上选点。',!!q)
 }
 async function online(){
  const q=input.value.trim();if(!q)return;
  const ticket=++version,terms=key(q);
  if(netCache.has(q)){const a=netCache.get(q);draw(a,a.length?'联网结果 · 请核对地区':'未找到，试试简短地名或地图选点。',false);return}
  if(navigator.onLine===false){status.textContent='当前离线，可用本地地名或在地图选点。';return}
  if(Date.now()-onlineAt<3200){status.textContent='请稍等几秒再查询。';return}
  onlineAt=Date.now();status.textContent='正在查找港深地点…';more.hidden=true;
  const req=(url,headers={})=>fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',headers,signal:AbortSignal.timeout(8500)}).then(r=>{if(!r.ok)throw Error();return r.json()});
  const tasks=[];
  if(!terms.startsWith('深圳'))tasks.push(req('https://www.als.gov.hk/lookup?n=6&q='+encodeURIComponent(convert(q,trad)),{Accept:'application/json','Accept-Language':'en,zh-Hant'}).then(data=>(data.SuggestedAddress||[]).map(r=>{
   const a=r.Address?.PremisesAddress,t=a?.ChiPremisesAddress||{},g=a?.GeospatialInformation||{},s=t.ChiStreet||{},addr=(s.StreetName||'')+(s.BuildingNoFrom?s.BuildingNoFrom+'號':'');
   const p=make(t.BuildingName||t.ChiEstate?.EstateName||addr,+g.Longitude,+g.Latitude,HK,'香港地址');
   if(addr!==p.name)p.address=addr;
   return p
  })));
  if(terms.startsWith('深圳')||!/[號号樓楼]/.test(q))tasks.push(req('https://photon.komoot.io/api/?bbox=113.73,22.13,114.68,22.91&limit=8&q='+encodeURIComponent(q)).then(data=>(data.features||[]).map(r=>{
   const a=r.properties,p=make(a.name||a.street||'',...r.geometry.coordinates,'','地点');
   p.address=[a.street,a.housenumber].filter(Boolean).join(' ');return p
  })));
  const done=await Promise.allSettled(tasks);
  if(ticket!==version)return;
  const found=unique(done.flatMap(r=>r.value||[]).filter(p=>p.name&&p.city&&Number.isFinite(p.lon+p.lat)&&(!terms.startsWith(HK)||p.city===HK)&&(!terms.startsWith(SZ)||p.city===SZ)));
  if(found.length)netCache.set(q,found);
  draw(found,found.length?'联网结果 · 请核对地区':done.some(r=>r.status==='rejected')?'部分服务不可用，请重试或在地图上选点。':'未找到，试试简短地名或地图选点。',!found.length);
 }
 function choose(p){planner.choose(p)}
 function setName(n){close();input.value=n;$('#clearQuery').hidden=!n;previous='';input.blur()}
 input.onfocus=()=>{local();input.select()};
 input.onclick=()=>{if(drop.hidden)local()};
 input.oncompositionstart=()=>{composing=true};
 input.oncompositionend=()=>{composing=false;local()};
 input.oninput=()=>{version++;clearTimeout(timer);$('#clearQuery').hidden=!input.value;if(!composing)timer=setTimeout(local,70)};
 input.onkeydown=e=>{
  if(e.isComposing||composing)return;
  if(e.key==='Escape'){e.preventDefault();close();input.blur()}
  if(['ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();if(drop.hidden||previous!==input.value.trim())local();if(current.length)setIndex((cursor+(e.key==='ArrowDown'?1:cursor<0?0:-1)+current.length)%current.length)
  }
 };
 $('#findForm').onsubmit=e=>{e.preventDefault();if(composing)return;
  if(drop.hidden||previous!==input.value.trim())local();
  if(input.value.trim()){const p=current[cursor<0?0:cursor];if(p)choose(p);else online()}else input.focus()
 };
 $('#cancelQuery').onclick=()=>{close();input.blur()};
 $('#clearQuery').onclick=()=>{setName('');input.focus()};
 more.onclick=online;
 document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))close()});
 document.addEventListener('keydown',e=>{if(!drop.hidden&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();input.blur()}},true);
 if(window.requestIdleCallback)requestIdleCallback(prepare,{timeout:3000});else setTimeout(prepare,450);
 return {find,setName,make,close,choose,open:()=>{input.focus();local()}}
})();
