/* Hong Kong MTR station sequence + Octopus fares from HKU © MTR Corporation Limited.
   https://data.gov.hk/en-data/dataset/mtr-data-routes-fares-barrier-free-facilities
   Station positions © OpenStreetMap contributors (ODbL), supplemented for HOK, KWF and DIH.
   Approximate segment & interchange minutes, not a timetable or a pedestrian routing service. */
const hkRail=(()=>{
 const data={
  AWE:["博览馆","AsiaWorld-Expo",113.942221,22.321988,120.0,120.0,56,"博覽館"],
  AIR:["机场","Airport",113.936551,22.315921,120.0,120.0,47,"機場"],
  TSY:["青衣","Tsing Yi",114.106753,22.358497,15.8,7.4,42,"青衣"],
  KOW:["九龙","Kowloon",114.1616,22.304925,13.2,6.5,40,"九龍"],
  HOK:["香港","Hong Kong",114.158,22.285,5.9,3.2,39,"香港"],
  SUN:["欣澳","Sunny Bay",114.028915,22.331984,22.2,11.1,54,"欣澳"],
  DIS:["迪士尼","Disneyland Resort",114.045141,22.315392,27.9,14.2,55,"迪士尼"],
  LOW:["罗湖","Lo Wu",114.113339,22.528177,54.4,46.7,76,"羅湖"],
  SHS:["上水","Sheung Shui",114.128033,22.501162,24.5,12.4,75,"上水"],
  FAN:["粉岭","Fanling",114.13881,22.491989,24.5,12.4,74,"粉嶺"],
  TWO:["太和","Tai Wo",114.161055,22.451068,23.0,11.6,73,"太和"],
  TAP:["大埔墟","Tai Po Market",114.170635,22.444651,23.0,11.6,72,"大埔墟"],
  UNI:["大学","University",114.210103,22.413569,20.9,10.0,71,"大學"],
  FOT:["火炭","Fo Tan",114.198108,22.395287,19.9,9.8,69,"火炭"],
  SHT:["沙田","Sha Tin",114.187739,22.382999,19.5,9.4,68,"沙田"],
  TAW:["大围","Tai Wai",114.178448,22.37305,19.5,9.4,67,"大圍"],
  KOT:["九龙塘","Kowloon Tong",114.176298,22.336938,15.8,7.4,8,"九龍塘"],
  MKK:["旺角东","Mong Kok East",114.172709,22.322191,15.8,7.4,65,"旺角東"],
  HUH:["红磡","Hung Hom",114.182248,22.302901,14.8,7.2,64,"紅磡"],
  EXC:["会展","Exhibition Centre",114.17569,22.281613,5.9,3.2,94,"會展"],
  ADM:["金钟","Admiralty",114.165524,22.278628,5.9,3.2,2,"金鐘"],
  LMC:["落马洲","Lok Ma Chau",114.065682,22.514457,54.4,46.7,78,"落馬洲"],
  CHW:["柴湾","Chai Wan",114.237137,22.264607,11.0,4.9,37,"柴灣"],
  HFC:["杏花邨","Heng Fa Chuen",114.23972,22.276673,11.0,4.9,36,"杏花邨"],
  SKW:["筲箕湾","Shau Kei Wan",114.228891,22.279067,9.2,4.4,35,"筲箕灣"],
  SWH:["西湾河","Sai Wan Ho",114.222289,22.28163,9.2,4.4,34,"西灣河"],
  TAK:["太古","Tai Koo",114.216322,22.284637,9.2,4.4,33,"太古"],
  QUB:["鲗鱼涌","Quarry Bay",114.208992,22.288165,9.2,4.4,32,"鰂魚涌"],
  NOP:["北角","North Point",114.200753,22.290909,9.2,4.4,31,"北角"],
  FOH:["炮台山","Fortress Hill",114.193315,22.287563,7.4,3.7,30,"炮台山"],
  TIH:["天后","Tin Hau",114.191704,22.282276,7.4,3.7,29,"天后"],
  CAB:["铜锣湾","Causeway Bay",114.18374,22.279389,7.4,3.7,28,"銅鑼灣"],
  WAC:["湾仔","Wan Chai",114.17286,22.277584,5.9,3.2,27,"灣仔"],
  CEN:["中环","Central",114.159198,22.281897,5.9,3.2,1,"中環"],
  SHW:["上环","Sheung Wan",114.152161,22.28684,4.9,3.2,26,"上環"],
  SYP:["西营盘","Sai Ying Pun",114.142642,22.285435,4.9,3.2,81,"西營盤"],
  HKU:["香港大学","HKU",114.135507,22.283976,0.0,0.0,82,"香港大學"],
  KET:["坚尼地城","Kennedy Town",114.128424,22.281361,4.9,3.2,83,"堅尼地城"],
  TIK:["调景岭","Tiu Keng Leng",114.25237,22.304075,15.8,7.4,49,"調景嶺"],
  YAT:["油塘","Yau Tong",114.237159,22.297788,15.8,7.4,48,"油塘"],
  LAT:["蓝田","Lam Tin",114.233079,22.306886,15.8,7.4,38,"藍田"],
  KWT:["观塘","Kwun Tong",114.226511,22.312127,15.8,7.4,15,"觀塘"],
  NTK:["牛头角","Ngau Tau Kok",114.21896,22.315449,15.8,7.4,14,"牛頭角"],
  KOB:["九龙湾","Kowloon Bay",114.214088,22.323467,15.8,7.4,13,"九龍灣"],
  CHH:["彩虹","Choi Hung",114.208818,22.334993,15.8,7.4,12,"彩虹"],
  DIH:["钻石山","Diamond Hill",114.2016,22.3401,15.8,7.4,11,"鑽石山"],
  WTS:["黄大仙","Wong Tai Sin",114.194009,22.341572,15.8,7.4,10,"黃大仙"],
  LOF:["乐富","Lok Fu",114.187233,22.338023,15.8,7.4,9,"樂富"],
  SKM:["石硤尾","Shek Kip Mei",114.168852,22.332022,13.2,6.5,7,"石硤尾"],
  PRE:["太子","Prince Edward",114.168302,22.324455,13.2,6.5,16,"太子"],
  MOK:["旺角","Mong Kok",114.169374,22.319308,13.2,6.5,6,"旺角"],
  YMT:["油麻地","Yau Ma Tei",114.170581,22.312804,13.2,6.5,5,"油麻地"],
  HOM:["何文田","Ho Man Tin",114.182624,22.309515,13.2,6.5,84,"何文田"],
  WHA:["黄埔","Whampoa",114.189536,22.304951,13.2,6.5,85,"黃埔"],
  WKS:["乌溪沙","Wu Kai Sha",114.243898,22.42913,22.9,11.4,103,"烏溪沙"],
  MOS:["马鞍山","Ma On Shan",114.231614,22.42482,22.9,11.4,102,"馬鞍山"],
  HEO:["恒安","Heng On",114.225753,22.417506,22.9,11.4,101,"恆安"],
  TSH:["大水坑","Tai Shui Hang",114.222803,22.408598,22.9,11.4,100,"大水坑"],
  SHM:["石门","Shek Mun",114.208319,22.387656,20.4,9.9,99,"石門"],
  CIO:["第一城","City One",114.20355,22.382882,20.4,9.9,98,"第一城"],
  STW:["沙田围","Sha Tin Wai",114.194987,22.377027,20.4,9.9,97,"沙田圍"],
  CKT:["车公庙","Che Kung Temple",114.186176,22.374767,20.4,9.9,96,"車公廟"],
  HIK:["显径","Hin Keng",114.170813,22.363959,19.5,9.4,90,"顯徑"],
  KAT:["启德","Kai Tak",114.199367,22.330499,15.8,7.4,91,"啟德"],
  SUW:["宋皇台","Sung Wong Toi",114.191327,22.325896,13.2,6.5,92,"宋皇臺"],
  TKW:["土瓜湾","To Kwa Wan",114.187595,22.3168,13.2,6.5,93,"土瓜灣"],
  ETS:["尖东","East Tsim Sha Tsui",114.175072,22.295561,13.2,6.5,80,"尖東"],
  AUS:["柯士甸","Austin",114.166601,22.304236,13.2,6.5,111,"柯士甸"],
  NAC:["南昌","Nam Cheong",114.153667,22.326392,13.2,6.5,53,"南昌"],
  MEF:["美孚","Mei Foo",114.137868,22.338409,15.8,7.4,20,"美孚"],
  TWW:["荃湾西","Tsuen Wan West",114.109928,22.368349,17.8,9.1,114,"荃灣西"],
  KSR:["锦上路","Kam Sheung Road",114.063415,22.434801,28.0,14.3,115,"錦上路"],
  YUL:["元朗","Yuen Long",114.035286,22.446223,29.3,15.2,116,"元朗"],
  LOP:["朗屏","Long Ping",114.025449,22.447672,29.3,15.2,117,"朗屏"],
  TIS:["天水围","Tin Shui Wai",114.004258,22.447703,29.3,15.2,118,"天水圍"],
  SIH:["兆康","Siu Hong",113.978824,22.411863,29.3,15.2,119,"兆康"],
  TUM:["屯门","Tuen Mun",113.973112,22.394947,29.3,15.2,120,"屯門"],
  TUC:["东涌","Tung Chung",113.941374,22.289245,24.3,12.5,43,"東涌"],
  LAK:["荔景","Lai King",114.126059,22.348322,15.8,7.4,21,"荔景"],
  OLY:["奥运","Olympic",114.160281,22.317697,13.2,6.5,41,"奧運"],
  POA:["宝琳","Po Lam",114.257903,22.322491,15.8,7.4,52,"寶琳"],
  HAH:["坑口","Hang Hau",114.264678,22.314587,15.8,7.4,51,"坑口"],
  TKO:["将军澳","Tseung Kwan O",114.25992,22.307362,15.8,7.4,50,"將軍澳"],
  LHP:["康城","LOHAS Park",114.268752,22.295559,15.8,7.4,57,"康城"],
  TSW:["荃湾","Tsuen Wan",114.117642,22.373738,15.8,7.4,25,"荃灣"],
  TWH:["大窝口","Tai Wo Hau",114.125006,22.370817,15.8,7.4,24,"大窩口"],
  KWH:["葵兴","Kwai Hing",114.131199,22.36317,15.8,7.4,23,"葵興"],
  KWF:["葵芳","Kwai Fong",114.1279,22.3569,15.8,7.4,22,"葵芳"],
  LCK:["荔枝角","Lai Chi Kok",114.148414,22.337396,15.8,7.4,19,"荔枝角"],
  CSW:["长沙湾","Cheung Sha Wan",114.15616,22.335507,15.8,7.4,18,"長沙灣"],
  SSP:["深水埗","Sham Shui Po",114.162337,22.330726,13.2,6.5,17,"深水埗"],
  JOR:["佐敦","Jordan",114.171745,22.304665,13.2,6.5,4,"佐敦"],
  TST:["尖沙咀","Tsim Sha Tsui",114.172304,22.297219,13.2,6.5,3,"尖沙咀"],
  OCP:["海洋公园","Ocean Park",114.174368,22.248582,7.4,3.7,86,"海洋公園"],
  WCH:["黄竹坑","Wong Chuk Hang",114.167512,22.247864,9.2,4.4,87,"黃竹坑"],
  LET:["利东","Lei Tung",114.155828,22.242195,9.2,4.4,88,"利東"],
  SOH:["海怡半岛","South Horizons",114.148754,22.242842,9.2,4.4,89,"海怡半島"]
 };
 const names={AEL:'机场快线',DRL:'迪士尼线',EAL:'东铁线',ISL:'港岛线',KTL:'观塘线',TML:'屯马线',TCL:'东涌线',TKL:'将军澳线',TWL:'荃湾线',SIL:'南港岛线'};
 const routes=[
  ["AEL","HOK KOW TSY AIR AWE",[3,7,14,4]],
  ["DRL","DIS SUN",[4]],
  ["EAL-LMC","ADM EXC HUH MKK KOT TAW SHT FOT UNI TAP TWO FAN SHS LMC",[2,4,3,3,4,3,3,4,6,3,5,2,8]],
  ["EAL","ADM EXC HUH MKK KOT TAW SHT FOT UNI TAP TWO FAN SHS LOW",[2,4,3,3,4,3,3,4,6,3,5,2,6]],
  ["ISL","KET HKU SYP SHW CEN ADM WAC CAB TIH FOH NOP QUB TAK SWH SKW HFC CHW",[2,2,2,2,2,2,2,2,2,2,3,2,2,2,3,3]],
  ["KTL","WHA HOM YMT MOK PRE SKM KOT LOF WTS DIH CHH KOB NTK KWT LAT YAT TIK",[2,3,2,2,2,2,2,2,2,2,2,3,2,2,2,2]],
  ["TML","WKS MOS HEO TSH SHM CIO STW CKT TAW HIK DIH KAT SUW TKW HOM HUH ETS AUS NAC MEF TWW KSR YUL LOP TIS SIH TUM",[3,3,3,3,3,2,3,2,3,5,2,2,2,2,2,2,3,4,3,4,7,4,2,3,5,3]],
  ["TCL","HOK KOW OLY NAC LAK TSY SUN TUC",[4,2,3,3,3,7,6]],
  ["TKL-TKS","TIK TKO LHP",[3,5]],
  ["TKL","NOP QUB YAT TIK TKO HAH POA",[2,4,2,3,2,3]],
  ["TWL","CEN ADM TST JOR YMT MOK PRE SSP CSW LCK MEF LAK KWF KWH TWH TSW",[2,3,2,2,2,2,2,2,2,2,2,3,2,2,2]],
  ["SIL","ADM OCP WCH LET SOH",[6,2,2,2]]
 ].map(([key,str,t])=>({key:key.split('-')[0],codes:str.split(' '),t}));
 const stations=Object.entries(data).map(([code,[name,en,lon,lat,adult,student,id,trad]])=>({code,name,en,lon,lat,adult,student,id,trad}));
 const xy=k=>data[k].slice(2,4),name=k=>data[k][0],link={CEN:'HOK',HOK:'CEN',TST:'ETS',ETS:'TST'};
 const best={HKU:{minutes:0,legs:[],weight:0}},visited=new Set();
 function add(cur,codes,k,minutes,toward,wait){
  const to=codes.at(-1),prev=best[cur],weight=prev.weight+minutes+wait+(k&&prev.legs.length?2:0);
  if(best[to]&&best[to].weight<=weight)return;
  const leg={line:k?names[k]:'步行',from:name(cur),to:name(to),toward,stops:k?codes.length-1:0,minutes,wait,path:codes.map(xy)};
  best[to]={minutes:prev.minutes+minutes+wait,weight,legs:prev.legs.concat(leg)}
 }
 while(visited.size<stations.length){
  const cur=Object.keys(best).filter(k=>!visited.has(k)).sort((a,b)=>best[a].weight-best[b].weight)[0];
  if(!cur)break;
  visited.add(cur);
  if(link[cur])add(cur,[cur,link[cur]],'',cur==='CEN'||cur==='HOK'?5:8,'',0);
  for(const {key,codes,t} of routes){
   const i=codes.indexOf(cur);if(i<0||key==='AEL'&&cur!=='HOK')continue;
   const wait=cur==='HKU'?6:key==='AEL'?6:key==='DRL'?5:best[cur].legs.at(-1)?.line==='步行'?3:key==='SIL'?6:key==='TWL'&&cur==='CEN'?5:key==='KTL'&&cur==='YMT'?5:4;
   for(const inc of [-1,1]){
    let mins=0;const seq=[cur];
    for(let j=i+inc;j>=0&&j<codes.length;j+=inc){
     mins+=t[Math.min(j,j-inc)];seq.push(codes[j]);
     if(key==='AEL'&&j<3)continue;
     let toward=name(codes[inc>0?codes.length-1:0]);
     if(key==='EAL'&&inc>0&&j<codes.length-1)toward='上水、罗湖或落马洲';
     add(cur,seq,key,mins,toward,wait)
    }
   }
  }
 }
 // Ignore small shoreline artefacts. Long water gaps need another mode, not a walk.
 let land,probe;
 function water(a,b){
  if(typeof atlasData==='undefined'||typeof Path2D==='undefined'||typeof document==='undefined')return false;
  if(!land){
   land=new Path2D();probe=document.createElement('canvas').getContext('2d');
   for(const row of atlasData.land){
    land.moveTo(row[0],row[1]);for(let i=2;i<row.length;i+=2)land.lineTo(row[i],row[i+1]);land.closePath()
   }
  }
  const n=Math.ceil(distance(a,b)/100);let wet=0;
  for(let i=1;i<n;i++){
   const x=(a[0]-114+(b[0]-a[0])*i/n)*1e5,y=(22.5-a[1]-(b[1]-a[1])*i/n)*1e5;
   wet=probe.isPointInPath(land,x,y,'evenodd')?0:wet+1;
   if(wet>=3)return true
  }
  return false
 }
 const distance=(a,b)=>Math.hypot((a[0]-b[0])*102950,(a[1]-b[1])*110800);
 function route(target,title=''){
  if(!Array.isArray(target)||target.length<2||!target.every(Number.isFinite))return null;
  const [lon,lat]=target;title=String(title||'');
  const airportZone=lon>113.899&&lon<113.955&&lat>22.3015&&lat<22.332;
  const inBox=(x1,y1,x2,y2)=>lon>x1&&lon<x2&&lat>y1&&lat<y2;
  const terminal=airportZone&&/^(香港)?(國際|国际)?機場$|^(香港)?(国际|國際)?机场$|^(Hong Kong )?International Airport$|^HKIA$/i.test(title.trim());
  const island=inBox(114.07,22.176,114.152,22.238)||inBox(114.009,22.19,114.05,22.227)||inBox(114.028,22.273,114.058,22.3)||inBox(113.987,22.255,114.02,22.305)||inBox(113.982,22.246,114.008,22.273)||inBox(114.045,22.34,114.07,22.366);
  const peak=inBox(114.13,22.259,114.17,22.276)&&/太平山|山頂|山顶|凌霄閣|凌霄阁|the peak|victoria peak/i.test(title);
  const bigBuddha=inBox(113.888,22.24,113.923,22.274);
  const taiO=inBox(113.847,22.233,113.887,22.274);
  const override=island?'HOK':peak?'CEN':terminal?'AIR':bigBuddha||taiO?'TUC':'';
  const choices=[];
  for(const s of stations){
   const {code}=s,b=best[code];if(!b)continue;
   const end=xy(code),m=distance(end,target),airport=code==='AIR'||code==='AWE',border=code==='LMC'||code==='LOW';
   if(airport!==airportZone||border&&m>560||override&&override!==code)continue;
   const walk=terminal?0:Math.round(m*1.25/10)*10;
   const score=walk+Math.min(490,b.weight*17)+(m<130?-520:0);
   choices.push({code,s,end,m,walk,b,score,airport,border})
  }
  choices.sort((a,b)=>a.score-b.score);
  if(!choices.length)return null;
  let chosen=choices[0],blocked=island||!terminal&&chosen.m<5600&&water(chosen.end,target);
  if(blocked)for(const c of choices.slice(1,6)){
   if(c.m<Math.max(1600,chosen.m+1350)&&!water(c.end,target)){chosen=c;blocked=false;break}
  }
  const {code,s,end,walk,b,airport,border}=chosen;
  const far=peak||blocked||walk>1650;
  const path=[xy('HKU'),...b.legs.flatMap(l=>l.path.slice(1))];
  const notes=[];
  if(airport)notes.push('按同一张八达通在 1 小时内转机场快线的优惠条件计，学生同价。');
  if(terminal)notes.push('只计到机场站，另留前往值机柜台的时间。');
  if(border)notes.push('口岸站只适用于过境旅客，另计通关时间。');
  if(code==='DIS')notes.push('乐园站外仍须步行至入口。');
  if(b.legs.some(l=>l.line==='步行'&&l.from==='尖沙咀'))notes.push('经尖沙咀转尖东须在 30 分钟内用同一张八达通出入闸。');
  if(island)notes.push('从香港站步行至中环码头转渡轮，船费及航程另计。');
  else if(peak)notes.push('从中环站 J2 出口步行至花园道转山顶缆车，车费及行程另计。');
  else if(taiO)notes.push('在东涌站转新大屿山巴士 11 号至大澳，车费及行程另计。');
  else if(bigBuddha)notes.push('东涌站 B 出口步行至昂坪 360 缆车站，缆车费用及行程另计。');
  else if(far)notes.push(blocked?'末段可能跨水域，请核实渡轮或巴士接驳。':'离站较远，请另查巴士、渡轮或的士接驳。');
  return {station:s.name,code,id:s.id,end,adult:s.adult,student:s.student,minutes:b.minutes+(b.legs.length?2:0),walk,far,airport,path,legs:b.legs,note:notes.join(''),blocked};
 }
 return {stations,route}
})();
