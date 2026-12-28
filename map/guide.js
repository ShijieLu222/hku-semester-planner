'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),clamp=(a,b,c)=>Math.max(b,Math.min(a,c)),money=n=>'HK$'+n.toLocaleString('en-US',{maximumFractionDigits:2});
const icons={
cardInfo:'M2 7Q2 5 4 5H20Q22 5 22 7V17Q22 19 20 19H4Q2 19 2 17ZM2 10H22M6 15H10',
info:'M12 11v5m0-9v.3 M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
nav:'M21 3 3 10l8 3 3 8z',pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
copy:'M8 8h12v13H8zM15 5V3H3v13h2',bed:'M3 5v15m18 0v-8a3 3 0 0 0-3-3h-6v7M3 16h18M9 11a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
map:'M2 5l6-2 8 3 6-2v15l-6 2-8-3-6 2zM8 3v15m8-12v15',air:'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
cube:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10',out:'M6 18 18 6M6 6h12v12',camera:'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
expand:'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5',shrink:'M3 9h6V3m6 0v6h6m0 6h-6v6M9 21v-6H3',
plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M5 5l14 14m0-14L5 19',fit:'M12 2v3m0 14v3M2 12h3m14 0h3M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
ccw:'M4 10a8 8 0 1 1 1 7M3 4v7h7',cw:'M20 10a8 8 0 1 0-1 7m2-13v7h-7',
home:'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',cap:'M2 9 12 4l10 5-10 5zM6 12v5q6 5 12 0v-5m4-3v7',
station:'M12 2v20M5 5v1q0 5 7 5t7-5V5M5 19v-1q0-5 7-5t7 5v1',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',shop:'M4 8h16l1 13H3ZM8 10V7a4 4 0 1 1 8 0v3',
market:'M3 4h18l1 6q-2 4-5 1-3 3-5 0-3 3-5 0-3 3-5-1ZM4 13v8h16v-8m-11 8v-6h6v6',
swim:'M2 17q3 2 5 0 3 2 5 0 3 2 5 0 3 2 5 0M2 21q3 2 5 0 3 2 5 0 3 2 5 0 3 2 5 0M6 15l6-6-2-4H5m7 4 4 6M21 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
sea:'M2 18q2 2 5 0 2 2 5 0 2 2 5 0 2 2 5 0M2 14h20M7 14a5 5 0 1 1 10 0M12 3v2M4 6l2 2m14-2-2 2',
food:'M4 3v6q3 3 6 0V3M7 3v18M19 3q-5 3-4 11h4m0-11v18',plusbox:'M3 4h18v16H3zM8 12h8m-4-4v8',walk:'M14 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M5 12l3-4 4-1 3 5 4 1m-7-6-2 7 5 3 2 5M9 17l-3 5'
};
const ico=name=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[name]+'"/></svg>';
all('[data-i]').forEach(e=>e.outerHTML=ico(e.dataset.i));
const link=(url,txt,cls='')=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'" class="'+cls+'">'+txt+'</a>';
const official='https://3d.map.gov.hk/mapviewer/app/map?lookat=',origin=[22.286387399,114.133401830],webmap='https://www.google.com/maps/',mtr='https://www.mtr.com.hk/archive/en/services/layouts/hku.pdf';
const src={
 home:'https://hk.centanet.com/estate/新景樓/2-OOUOFRJYRO',address:'https://www.rvd.gov.hk/doc/en/urban_201210.pdf#page=572', geo:'https://www.map.gov.hk/gs/api/v1.0.0/locationSearch?q=Sun%20King%20House',exits:'https://www.map.gov.hk/gs/api/v1.0.0/locationSearch?q=HKU%20Station',
 soc:'https://www.socsc.hku.hk/location/location_frame.htm',main:'https://sppoweb.hku.hk/apru2018/venue.html',access:'https://www.estates.hku.hk/campus-information/campus-accessibility/wheelchair-friendly-routes-hku-main-estate',walk:'https://saasweb.hku.hk/workshop/sds2024/accommodation.html',
 market:'https://www.fehd.gov.hk/english/pleasant_environment/tidy_market/market_list_23092026.pdf',sports:'https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?did=1&fid=139',lib:'https://www.hkpl.gov.hk/tc/locations/central-and-western/library/shek-tong-tsui.html',pool:'https://www.lcsd.gov.hk/clpss/tc/webApp/Swimming.do?swpId=2',shop:'https://www.wellcome.com.hk/zh-hant/store_locator',mall:'https://www.saizeriya.com.hk/shop-info/',sea:'https://www.districtcouncils.gov.hk/central/tc_chi/activities/sps_activity_4.html',eat:'https://catering.hku.hk/en/eateries/CCOutletB/',drug:'https://www.discoverhongkong.com/tc/travel-guide/qts/shops-results/shops-details.id2138.万宁.html',hku:'https://www.maps.hku.hk/index.php?lang=zh_hant',street:'https://www.landsd.gov.hk/tc/survey-mapping/mapping/3d-mapping.html',
 hours:'https://www.mtr.com.hk/en/customer/services/service_hours_search.php?query_type=search&station=82',passage:'https://www.mtr.com.hk/archive/corporate/en/press_release/PR-14-108-C.pdf',pet:'https://www.legopet.com.hk/shops'
};
const views={
 home:['22.28649569,114.13340983','新景楼门前 · 皇后大道西'],
 c2:['22.28591562,114.13254139','卑路乍街 C2 口'],
 b2:['22.28563902,114.13506542','山道 B2 口'],
 mall:['22.28561649,114.13241629','西宝城旁 · 卑路乍街'],
 market:['22.28589278,114.13611919','石塘咀市政大厦旁'],
 pool:['22.28593325,114.13184473','游泳池旁 · 坚弥地城海旁'],
 c1:['22.28426277,114.13456925','C1 天桥附近 · 薄扶林道'],
 a2:['22.28337781,114.13663443','A2 附近行人天桥'],
 sea:['22.28799241,114.13510670','海滨入口附近 · 丰物道']
};
const colors={home:'#e35337',station:'#b92b47',cap:'#00675e',book:'#5363a9',shop:'#ac621e',market:'#af651d',swim:'#137ca1',sea:'#187d93',food:'#b76025',plusbox:'#40816c',bed:'#655596'};
const P={};
function add(id,x,y,name,label,icon,group,desc,view,url,addr='',h=0){P[id]={id,x,y,name,label,icon,group,desc,view,url,addr,h,color:colors[icon]}}
add('home',0,0,'新景楼','新景楼','home','路线起点','住宅门牌可搜 580 号。楼下 C 铺的「樂高寵物」可作辨认地标，住宅入口另看门牌。','home',src.address,'皇后大道西 576–584 号',79);
add('c2',-78,54,'香港大学站 C2','C2','station','交通','离起点最近的站口。沿皇后大道西向西走，在卑路乍街左转，进站后往 C1 方向走。','c2',mtr,'卑路乍街 · 西宝城旁');
add('b2',180,83,'香港大学站 B2','B2','station','交通','由新景楼沿门牌递减方向走，经过今旅酒店一带，在山道转右。走闸外通道往 A2。','b2',mtr,'山道 · 今旅酒店附近');
add('c1',119,209,'香港大学站 C1','C1','station','交通','跟随 C1 指示搭升降机到 G 层，过天桥后再搭扶梯或校方升降机进入百周年校园。','c1',src.soc,'薄扶林道 · 百周年校园方向');
add('a2',344,345,'香港大学站 A2','A2','station','交通','按 FB 层，沿天桥前往黄克竞楼与大学街。去本部图书馆，穿过天桥后往左。','a2',src.main,'薄扶林道 · 港大天桥');
add('west',100,281,'港大百周年校园','百周年校园','cap','校园','经 C1 天桥进入校园。逸夫教学楼、赛马会教学楼在这一侧，去教室还要预留上楼时间。','c1',src.soc,'百周年校园 · 天桥入校端');
add('east',318,377,'港大本部 · 黄克竞楼','黄克竞楼','cap','校园','从 A2 天桥接入大学街。往西可去百周年校园，往东可去图书馆和中山广场。','a2',src.access,'大学街 · 黄克竞楼',25);
add('library',446,326,'港大图书馆新翼','港大图书馆','book','校园','从 A2 过天桥，到大学街左转，按 Main Library 指示走。与石塘咀公共图书馆分属两处。','a2',src.main,'港大本部 · Main Library',22);
add('main',454,262,'港大本部大楼','本部大楼','cap','校园','港大的红砖建筑 Main Building，距新景楼直线约 520 米。经 A2 前往，进校后再按校内地图找路。','a2',src.hku,'薄扶林道 · Main Building',18);
add('meng',586,450,'明华综合大楼','明华综合大楼','cap','校园','从新景楼走到 B2 约 3–5 分钟，港大指引由车站至明华约 8–10 分钟。首次去建议预留 20 分钟。','a2',src.walk,'港大本部 · Meng Wah Complex',36);
add('shop',33,7,'惠康 · 石塘咀店','惠康','shop','采买','顺着皇后大道西门牌递减的方向，走过高良大厦就到。买菜、饮品和早餐很方便。','home',src.shop,'皇后大道西 562–566 号地下',12);
add('drug',19,2,'万宁 · 高良大厦','万宁','plusbox','采买','买洗护和日常用品可先看这家。与新景楼相邻，门牌在惠康之前。','home',src.drug,'皇后大道西 572–574 号地下',12);
add('mall',-22,71,'西宝城','西宝城','shop','采买','卑路乍街一侧靠近 C2。商场 3 楼有惠康，1 楼 117 号有萨莉亚，想买菜和吃饭可以一次解决。','mall',src.mall,'卑路乍街 8 号',13);
add('market',281,89,'石塘咀市政大厦','石塘咀市政大厦','market','采买','街市买鲜肉蔬菜，2 楼是熟食中心，3–4 楼有公共图书馆，5–6 楼有体育馆。','market',src.market,'皇后大道西 470 号',24);
add('eat',136,350,'谭仔三哥 · 港大店','谭仔三哥','food','吃饭','赛马会教学楼地面层，适合在百周年校园上课时就近吃米线。假期营业情况看校方餐饮页。','c1',src.eat,'百周年校园 · 赛马会教学楼 G/F',33);
add('pool',-177,12,'坚尼地城游泳池','坚尼地城游泳池','swim','运动','有室内副池和训练池。康文署公告室外池维修至 2027 年 4 月 15 日，出门前再看当天开放场次。','pool',src.pool,'西祥街北 2 号',10);
add('sea',187,-322,'中西区海滨长廊','西区海滨长廊','sea','运动','经丰物道去西区副食品批发市场段，沿海有四个码头。区议会指引从 B2 出口约走 10–15 分钟。地图标西侧，街景在丰物道。','sea',src.sea,'丰物道 8 号附近 · 批发市场段');
const places=[
 ['drug','万宁','洗护、日用品','采买'],['shop','惠康 · 石塘咀店','生鲜、日常补给','采买'],['mall','西宝城','惠康、餐厅和其他商铺','采买'],
 ['mall','萨莉亚 · 西宝城','1 楼 117 号 · 意式简餐','吃饭'],['market','石塘咀街市','生鲜、蔬果及肉类','采买'],['market','石塘咀熟食中心','市政大厦 2 楼 · 家常小炒','吃饭'],
 ['market','石塘咀公共图书馆','3–4 楼 · 自修室、打印服务','自习',src.lib,'与街市同楼。可使用学生自修室，考试季有分时段安排，出发前先查当天开放时间。'],
 ['library','港大图书馆新翼','校内自习 · 经 B2、A2','自习'],
 ['pool','坚尼地城游泳池','室内游泳 · 先查开放场次','运动'],['market','石塘咀体育馆','5–6 楼 · 羽毛球、健身室','运动',src.sports,'市政大厦上层设有羽毛球场地和健身室。使用要求、预约及保养日请看康文署场馆页。'],
 ['sea','西区海滨长廊','散步、看海 · 丰物道方向','运动'],['eat','谭仔三哥 · 港大店','赛马会教学楼 G/F','吃饭'],['c2','香港大学站 C2','去百周年校园','交通'],['b2','香港大学站 B2','去本部、图书馆','交通']
].sort((a,b)=>dist(P[a[0]])-dist(P[b[0]]));
const rents=[
 ['南华大厦',4900,'2027 年 2–5 月，男生三房，小房约 4.65 平方米（50 平方呎）。床、柜、书台、冷气齐全，含网，水电另加 400。','https://www.spacious.hk/zh-cn/香港/148-石塘咀/105089--南华大厦/15027744-flat-d-1-bed'],
 ['屈地大厦',5000,'男生三房一卫，5–8 月暑期转租。家具与杂费未写明。','https://www.wellcee.com/en/rent-apartment/1778679631297751'],
 ['星辉大厦',5800,'西营盘女生中房，三房一卫，6–8 月暑期转租，有电梯、全家具。','https://www.wellcee.com/en/rent-apartment/1779286427646948'],
 ['保德街 21–27 号',6300,'石塘咀女生三房，共用厨卫，无电梯。包网及公区电，房电另计。历史放盘。','https://www.spacious.hk/zh-tw/香港/148-石塘咀/85090--保德街21-27號/14911476-studio-1-bath'],
 ['西营盘正街',6500,'男生三房一卫，1 月起至 8 月。带床、柜、书桌及外窗，已含水电网。','https://www.wellcee.com/en/rent-apartment/1796406245408251']
];
add('nan',141,126,'南华大厦','南华 4,900','bed','比价',rents[0][2],'b2',rents[0][3],'南里 5–9 号',32);
add('wat',313,15,'屈地大厦','屈地 5,000','bed','比价',rents[1][2],'market',rents[1][3],'屈地街 22–44 号',40);
add('pick',0,0,'地图选点','选点','pin','地图','','home','');
P.pick.color='#1f535d';
function dist(p){return Math.round(Math.hypot(p.x,p.y))}
function meters(p){let m=dist(p);return (m<90?Math.round(m/5)*5:Math.round(m/10)*10)+' 米'}
function ll(p){return [(origin[0]-p.y/110745).toFixed(7),(origin[1]+p.x/103063).toFixed(7)].join(',')}
const globe=p=>official+ll(p)+',350c&l=zh-CN',pano=p=>official+views[p.view][0]+'&pano=true&l=zh-CN';
const navigate=p=>p.id==='home'?webmap+'search/?api=1&query='+encodeURIComponent('香港皇后大道西580號新景樓'):webmap+'dir/?api=1&origin='+ll(P.home)+'&destination='+ll(p)+'&travelmode=walking';
$('#navhome').href=webmap+'dir/?api=1&destination='+ll(P.home);
function realLinks(p){
 const three=$('#scene3'),street=$('#scene360');
 if(three.dataset.kind==='sz'){three.innerHTML=ico('cube')+'3D 实景'+ico('out');street.innerHTML=ico('camera')+'街景 360°'+ico('out')}
 three.dataset.kind='hk';
 $('#scene3').href=globe(p);$('#scene360').href=pano(p);
 $('#scene3').title='Open3Dhk · '+p.name; $('#scene360').title='街景 360° · '+views[p.view][1]+'（2023 年）';
}
const R=[
 [[0,0,-33,-14,-53,-19,-58,-17,-64,-2,-74,27,-81,49,-78,49,-78,54],[-78,54,-78,73,-71,100,-62,113,49,250,55,253,119,248,117,218,118,214,119,209],[119,209,118,207,115,218,98,239,97,252,100,281]],
 [[0,0,46,4,97,17,134,26,177,38,179,41,178,44,192,47,186,69,187,73,182,77,180,83],[180,83,177,98,180,102,192,105,229,112,247,166,252,213,257,273,262,272,264,282,347,297,344,320,344,329],[344,329,344,345,343,358,318,357,318,377]]
];
function length(a){let d=0;for(let i=2;i<a.length;i+=2)d+=Math.hypot(a[i]-a[i-2],a[i+1]-a[i-1]);return d}
let tab=0,route=0,filter='全部',selected=null,bill=900,mode=0,roomPrice='';
const small=()=>matchMedia('(max-width:790px)').matches;
const step=(index,id,title,txt)=>'<li><i>'+index+'</i><button data-point="'+id+'">'+title+ico('pin')+'</button><p>'+txt+'</p></li>';
function commute(){
 const east=route===1,d=R[route].reduce((sum,p)=>sum+length(p),0),ent=east?'b2':'c2';
 return '<div class="row"><h2>步行去港大</h2>'+link(src.hku,'港大校内地图 ↗','muted')+'</div>'+
 '<div class="segment"><button data-route="0" class="'+(!east?'on':'')+'"><b>百周年校园</b><small>C2 → C1</small></button><button data-route="1" class="'+(east?'on':'')+'"><b>本部 · 大学街</b><small>B2 → A2</small></button></div>'+
 '<div class="summary"><strong>10–15</strong><b>分钟</b><span class="muted">楼下到'+(east?'黄克竞楼':'百周年校园入口')+' · 步行约 '+Math.round(d/10)*10+' 米</span></div>'+
 '<ol class="steps">'+(east?
 step(1,'b2','走到山道 B2 口 · 约 3–5 分钟','沿皇后大道西往门牌较小的方向走，到今旅酒店一带，右转入山道。')+
 step(2,'a2','跟 A2 指示，升降机按 FB','沿闸外通道走到升降机，选行人天桥层。A1 的 G 层通往薄扶林道。')+
 step(3,'east','过天桥到黄克竞楼','接上大学街后左转，可继续去图书馆或明华综合大楼。'):
 step(1,'c2','走到卑路乍街 C2 口 · 约 2–3 分钟','从新景楼往西走，左转入卑路乍街，在西宝城旁进站。')+
 step(2,'c1','跟 C1 指示，升降机按 G','沿闸外长廊走到 C1 升降机，出电梯后按指示过天桥。')+
 step(3,'west','进入百周年校园','过桥后再搭扶梯或校方升降机上平台，可到逸夫教学楼和赛马会教学楼。'))+'</ol>'+
 '<div class="hint"><strong>不用搭车或过闸。</strong> 已计入站内步行和一般候梯时间。首次上课或早高峰，建议再留 5–10 分钟找教室。</div>'+
 '<div class="go">'+link(navigate(P[ent]),ico('walk')+'导航到 '+ent.toUpperCase()+' 口','action')+link(east?src.main:src.soc,ico('camera')+'港大实拍指引','action light')+'</div>'+
 '<p class="sub">'+link(mtr,'港铁站内图 ↗')+'　'+link(src.hours,'车站开放 05:51–次日 01:20 ↗')+'</p><p class="sub">距离按步行折线估算，不含升降机垂直距离。时间未经实走，校园各楼开放时间另计。</p><button class="openCard inline" data-octo>学生八达通 · 资格、费用和申请入口 ↗</button>';
}
function nearby(){
 return '<h2>从新景楼出发</h2><p class="subtitle">万宁和惠康就在同一排，往东约 300 米是街市、图书馆和体育馆。点地点看导航，距离按直线估算。</p><div class="chips">'+['全部','采买','吃饭','自习','运动','交通'].map(v=>'<button class="'+(filter===v?'on':'')+'" data-filter="'+v+'">'+v+'</button>').join('')+'</div>'+
 places.map(([id,n,desc,g],i)=>{let p=P[id];let ic=g==='自习'?'book':g==='吃饭'?'food':g==='运动'&&id==='market'?'swim':p.icon;return filter==='全部'||filter===g?'<button class="choice" data-place="'+i+'"><i style="--bg:'+colors[ic]+'15;--fg:'+colors[ic]+'">'+ico(ic)+'</i><div><b>'+n+'</b><small>'+desc+'</small></div><span class="meter">约 '+meters(p)+'</span></button>':''}).join('');
}
function compare(){
 return buildingList()+'<h2>合租单间每月要多少？</h2><p class="subtitle">附近两间男生三房单间叫价为 HK$4,900 和 HK$5,000。填写一个单间的月租和整套房的杂费，按三人平均分摊，再与南华大厦的放盘比较。</p>'+
 '<div class="cost"><div class="row"><label for="ask">单间月租（港元）</label><input type="number" id="ask" placeholder="输入租金" min="0" step="any" inputmode="decimal" value="'+roomPrice+'"></div><div class="row"><label for="bill">三人每月杂费合计（港元）</label><input type="number" id="bill" min="0" step="any" inputmode="decimal" value="'+bill+'"></div><div class="row"><span id="share"></span><strong id="allin"></strong></div><p id="diff"></p></div>'+
 '<p class="sub">杂费合计预填的是举例金额。可按月填入水电、煤气、管理费及宽带等自付费用，已含在房租中的项目无需重复计入。</p><div class="rule"></div><div class="row"><h3>三房合租单间</h3><small>港元 / 月 · 挂牌口径</small></div>'+
 rents.map(([n,v,s,u])=>'<div class="bar '+(u?'':'self')+'"><div class="row"><b>'+(u?link(u,n+ico('out')):n)+'</b><b>'+money(v)+'</b></div><div class="barTrack"><div style="width:'+(v/65)+'%"></div></div><small>'+s+'</small></div>').join('')+
 '<div class="hint">南华大厦月租加水电共 HK$5,300。看房时也应核对卧室面积、采光、隔音和租期。</div><p class="sub">截至 2026 年 12 月 28 日查阅。5 个不同房源，含往期及不同租期，费用包含项有差异。仅作叫价参考，不代表成交均价。地图仅标出两个最接近的样本。</p>';
}
function calc(){
 let v=$('#bill');if(!v)return;
 let valid=v.value!==''&&Number.isFinite(v.valueAsNumber)&&v.valueAsNumber>=0;
 if(valid)bill=v.valueAsNumber;
 const price=$('#ask');roomPrice=price.value;
 if(roomPrice===''||!Number.isFinite(price.valueAsNumber)||price.valueAsNumber<0){
 $('#share').textContent='人均每月开支';$('#allin').textContent='—';$('#diff').textContent='填入租金后比较总支出。';return
 }
 const amount=price.valueAsNumber;
 let part=Math.round(bill*100/3)/100,delta=Math.round((amount+part-5300)*100)/100;
 $('#share').textContent=valid?'个人分摊 '+money(part):'输入非负金额';
 $('#allin').textContent=valid?money(amount+part):'—';
 $('#diff').textContent=valid?'每月合计'+(delta===0?'与南华大厦的 HK$5,300 持平。':'比南华大厦的 HK$5,300 '+(delta>0?'高 ':'低 ')+money(Math.abs(delta))+'。'):'填入三人各项费用合计，已含的宽带不重复计算。';
}
const map=$('#map'),canvas=$('#scene'),ctx=canvas.getContext('2d',{alpha:false}),pinlayer=$('#pins');
let W=0,H=0,D=1,cx=115,cy=80,z=1,angle=0,tilt=.58,dirty=false,fitZ=1,anim=0,ca=1,sa=0,ct=1,st=0,boxes=[],snap=true;
const pt=(x,y,h=0)=>[W/2+z*((x-cx)*ca-(y-cy)*sa),H/2+z*(((x-cx)*sa+(y-cy)*ca)*ct-h*st)];
const ground=(x,y)=>{let a=(x-W/2)/z,b=(y-H/2)/z/ct;return [cx+a*ca+b*sa,cy+b*ca-a*sa]};
function shape(a,close=true){let p=new Path2D();p.moveTo(a[0],a[1]);for(let j=2;j<a.length;j+=2)p.lineTo(a[j],a[j+1]);if(close)p.closePath();return p}
const land=shape(G.land), areas=G.area.map(([k,v])=>[k,shape(v)]);
let buildings=G.build.map(([h,k,layer,v])=>{let x=0,y=0;for(let i=0;i<v.length-2;i+=2){x+=v[i];y+=v[i+1]}return {h,k,v,layer,x:x/(v.length/2-1),y:y/(v.length/2-1),p:shape(v)}});
const byRoad=Array.from({length:2},()=>Array.from({length:8},()=>new Path2D()));
G.road.forEach(([k,b,v])=>byRoad[b][k].addPath(shape(v,false)));
const roads=G.streets.map(([n,v])=>[n,v,length(v)]).sort((a,b)=>b[2]-a[2]);
const C=['#dde8da','#c2dfbc','#cce8c9','#95d5df','#ebeae3','#e1ecdc','#fffdf7'];
const air=[];let loaded=false;
function photos(){
 if(loaded)return;loaded=true;
 for(const key of PHOTOS){
 let [ix,iy]=key.split('-').map(Number),f=ix>200000?4:1,a=282.935/f,im=new Image();
 im.onload=redraw;im.src='./map/aerial/'+key+'.png';
 air.push([im,(ix-107090.703457394*f)*a,(iy-57209.065960595*f)*a,a,f])
 }
}
function fill(p,c){ctx.fillStyle=c;ctx.fill(p)}
function stroke(p,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke(p)}
function extrude(){
 let sorted=[];
 for(let b of buildings){
 let [u,v]=pt(b.x,b.y);
 if(u<-170*z||u>W+170*z||v<-140*z||v>H+300*z)continue;
 sorted.push([b.x*sa+b.y*ca,b])
 }
 sorted.sort((a,b)=>a[0]-b[0]);
 for(let [,b] of sorted){
  let {v,h,k,p}=b, ht=Math.max(3,h)*(k===1?1:.93), rise=ht*st/ct,dx=-sa*rise,dy=-ca*rise;
  let wind=0;for(let j=2;j<v.length;j+=2)wind+=v[j-2]*v[j+1]-v[j]*v[j-1];
  let front=[],back=[];for(let j=2;j<v.length;j+=2){
   let x=v[j-2],y=v[j-1],a=v[j],d=v[j+1];
   let vx=(a-x)*ca-(d-y)*sa,vy=(a-x)*sa+(d-y)*ca;
   if(vx*wind>=0)continue;
   let ring=shape([x,y,a,d,a+dx,d+dy,x+dx,y+dy]);(vy*wind>0?back:front).push(ring)
  }
  for(let sides of [back,front])for(let s of sides){fill(s,k===1?(sides===front?'#ee7b51':'#ce442f'):k===2?(sides===front?'#b9cccb':'#9ebaba'):(sides===front?'#d3d8d6':'#aebbc0'));stroke(s,'#43596522',.45/z)}
  ctx.save();ctx.translate(dx,dy);fill(p,k===1?'#ffbd7e':k===2?'#e9f8f0':'#fbfaf4');stroke(p,k===1?'#ca5932':'#96a6a8',.65/z);ctx.restore();
 }
}
function drawBase(){
 ctx.setTransform(D,0,0,D,0,0);ctx.fillStyle=mode===1?'#283b3d':'#b0dce9';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(W/2,H/2);ctx.scale(z,z*ct);ctx.rotate(angle);ctx.translate(-cx,-cy);ctx.lineJoin='round';ctx.lineCap='round';
 if(!atlas.draw()){
 if(mode===1){
  photos();
  for(let [im,x,y,a,f]of air)if(im.complete&&im.naturalWidth&&(f===1||z>1.1))ctx.drawImage(im,x,y,a+.53/z,a+.53/z);
 }else{
  stroke(land,'#c5e7f0',11);stroke(land,'#8ec6d4',2);fill(land,'#f0f1e9');
  ctx.save();ctx.clip(land);for(let [k,p] of areas)fill(p,C[k]);ctx.restore();
  if(mode===0){
   for(let {p,k} of buildings){
    fill(p,k===1?'#fda989':k===2?'#cedfd6':'#dbded9');
    stroke(p,k===1?'#ed6647':k===2?'#bacfc4':'#caced0',k===1?1.7/z:.53/z);
   }
  }
  let widths=[1.5,3.1,4.8,6.2,8.8,9.4,11.7];let q=Math.max(z,.72);
  for(let ix=0;ix<2;ix++){
   let gr=byRoad[ix];
   for(let k=ix?0:1;k<7;k++)stroke(gr[k],ix?'#c5ccca':'#d9d9d0',(widths[k]*q+1.65)/z);
   for(let k=0;k<7;k++)stroke(gr[k],k>=5?'#ffefc4':k===4?'#fffbee':k===0?'#fffefb':'#ffffff',widths[k]*q/z);
   if(z>.88){ctx.setLineDash([3,3]);stroke(gr[7],'#baa275',.8/z);ctx.setLineDash([])}
  }
  if(mode===2)extrude();
 }
 }
 if(planner.active)planner.draw();
 else if(tab===0&&atlas.level()>=15.8){
  const paths=R[route];ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  let w=small()?4.2:5.2;
  for(let v of paths)stroke(shape(v,false),'#ffffffdf',(w+4)/z);
  paths.forEach((v,i)=>{ctx.setLineDash(i===1?[6/z,7/z]:[]);stroke(shape(v,false),'#007b70',w/z)});ctx.setLineDash([]);ctx.restore()
 }
 if(!planner.active&&mode!==2&&atlas.level()>=11.7){
  let a=new Path2D();a.arc(0,0,7/z,0,7);fill(a,'#e25236');stroke(a,'white',2.5/z)
 }
 ctx.restore()
}
function intersects(a,b,g=3){return !(a[0]>b[2]+g||a[2]<b[0]-g||a[1]>b[3]+g||a[3]<b[1]-g)}
function fits(b,p=4){return b[0]>p&&b[2]<W-p&&b[1]>p&&b[3]<H-p&&!boxes.some(q=>intersects(b,q,3))}
let markers={},cLabel='';
for(const p of Object.values(P)){
 let e=document.createElement('button');e.dataset.poi=p.id;e.title=p.name+' · 查看详情';e.setAttribute('aria-label',e.title);
 e.style.setProperty('--color',p.color);e.innerHTML='<span class="dot">'+ico(p.icon)+'</span><span class="lbl">'+p.label+'</span>';pinlayer.append(e);markers[p.id]=e;
}
function showPins(){
 const m=small(),home='home',dest=route?'east':'west',r1=route?'b2':'c2',r2=route?'a2':'c1';
 const list=tab===0?[home,dest,r1,r2,...(route?['library','c2','west','c1']:['b2','east','a2','library']),'pool','market','mall','main','shop','sea','meng','eat','drug']:tab===1?[home,...places.filter(a=>filter==='全部'||a[3]===filter).map(a=>a[0]),...(['全部','交通'].includes(filter)?['c1','a2','west','east']:[])]:[home,'nan','wat','c2','b2','west','east'];
 if(planner.active||atlas.level()<11.7)list.length=0;
 else if(atlas.level()<14.8)list.splice(1);
 else if(atlas.level()<15.8)list.splice(2);
 if(selected)list.unshift(selected);
 const ids=[...new Set(list)];
 const card=$('#card');boxes=[[0,0,m?145:264,m?52:72],[W-(m?205:285),0,W,m?52:72],[W-(m?52:70),H-(m?200:254),W,H],[0,H-26,W,H]];
 boxes.push([0,m?48:62,m?217:268,m?91:120]);
 if(mode===2)boxes.push([0,m?88:112,m?195:226,m?135:181]);
 if(!$('#tileState').hidden)boxes.push([0,H-88,190,H]);
 if(!$('#satcredit').hidden)boxes.push([0,H-72,W,H]);
 if(!card.hidden)boxes.push([0,card.offsetTop-5,card.offsetWidth+25,H]);
 else if(!$('#legend').hidden)boxes.push([0,H-(m?63:99),m?174:218,H]);
 for(let id in markers)if(!ids.includes(id))markers[id].hidden=true;
 ids.forEach((id,i)=>{
  const p=P[id],e=markers[id],major=id==='home'||(tab===0&&id===dest),stat=p.icon==='station',active=id===selected;
  const [x,y]=pt(p.x,p.y,p.h),h=major?(m?31:36):(m?23:26),dy=major?(id==='home'?(m?-19:-21):(m?19:21)):0;
  const b=[x-h/2,y-h/2+dy,x+h/2,y+h/2+dy],force=active||major||tab===0&&(id===r1||id===r2)||tab===2&&i<3;
  if(x < -6||x>W+6||y<0||y>H+3||!force&&!fits(b)){e.hidden=true;return}
  let txt=tab===1&&id==='market'?({运动:'体育馆',自习:'公共图书馆',吃饭:'熟食中心'}[filter]||p.label):p.label;
  if(tab===1&&id==='mall'&&filter==='吃饭')txt='萨莉亚';
  if(active&&cLabel)txt=cLabel;
  let len=Array.from(txt).reduce((k,c)=>k+(/[ -~]/.test(c)?.56:1),0)*(major?(m?12:14):(m?11:12))+(stat?10:13);
  const prefer=id==='east'||id==='c2'||id==='pool'||id==='sea'||id==='mall'||id==='c1'||id==='west'&&route===1||x>W*.73;
  const right=[b[2]+3,b[1],b[2]+len+6,b[3]],left=[b[0]-len-6,b[1],b[0]-3,b[3]];
  const ordered=prefer?[left,right]:[right,left];let label=ordered.find(t=>fits(t));
  if(!label&&force&&x>16&&x<W-16)label=ordered.find(t=>t[0]>0&&t[2]<W&&!boxes.some(q=>intersects(q,t,0)));
  if(!force&&tab===0&&label&&R[route].some(seg=>seg.some((v,j)=>j%2===0&&(()=>{const [a,b]=pt(v,seg[j+1]);return a>=label[0]&&a<=label[2]&&b>=label[1]&&b<=label[3]})())))label=null;
  if(!active&&selected&&boxes.some(q=>intersects(b,q,1))){e.hidden=true;return}
  const reverse=label===left;
  if(!label&&major&&id==='east'&&W<365&&left[0]>0&&x<W-14)label=left;
  if(!label&&!force&&z<.72){e.hidden=true;return}
  e.hidden=false;e.className=(id==='home'?'home':major?'campus':stat?'station':'minor')+(reverse?' rev':'')+(active?' active':'');
  e.lastElementChild.hidden=!label;if(e.lastElementChild.textContent!==txt)e.lastElementChild.textContent=txt;
  e.style.left=(x+(reverse?h/2:-h/2))+'px';e.style.top=(y-(major?17:13))+'px';e.style.transform=reverse?'translateX(-100%)':'none';
  e.style.zIndex=active?35:32-i;
  boxes.push(b);if(label)boxes.push(label)
 })
}
function label(x,y,t,font,color,rot=0,bold=500,halo=3){
 let u=Math.cos(rot),v=Math.sin(rot),a=Math.abs(u),b=Math.abs(v);
 ctx.font=bold+' '+font+'px -apple-system,"PingFang SC",sans-serif';let w=ctx.measureText(t).width+4,h=font+3;
 let r=(w*a+h*b)/2,s=(h*a+w*b)/2,box=[x-r,y-s,x+r,y+s];if(!fits(box))return false;
 boxes.push(box);ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=mode===1?'#fff':color;
 ctx.strokeStyle=mode===1?'#12252bd9':'#ffffffee';ctx.lineWidth=halo;ctx.lineJoin='round';ctx.textAlign='center';ctx.textBaseline='middle';
 if(halo)ctx.strokeText(t,0,0);ctx.fillText(t,0,0);ctx.restore();return true;
}
function labels(){
 if(mode===2)return;
 if(tab===0)for(let v of R[route]){
  for(let j=2;j<v.length;j+=2){
   let [a,b]=pt(v[j-2],v[j-1]),[x,y]=pt(v[j],v[j+1]);
   let count=Math.ceil(Math.hypot(x-a,y-b)/14);
   for(let k=0;k<count;k++){let m=a+k*(x-a)/count,n=b+k*(y-b)/count;if(m>-10&&m<W+10&&n>-10&&n<H+10)boxes.push([m-3,n-3,m+3,n+3])}
  }
 }
 let size=small()?11:12;
 for(let [x,y,n,rot] of [[97,13,'皇后大道西',.24],[286,59,'皇后大道西',.24],[-104,95,'卑路乍街',-1.24],[23,-104,'德辅道西',.21],[218,172,'山道天桥',1.46],[365,245,'薄扶林道',-.82],[235,348,'大学街',.015],[145,-119,'干诺道西',.14]]){
  let [u,v]=pt(x,y); if(!(tab===0&&n==='皇后大道西'&&x===97&&route===1))label(u,v,n,size,'#516572',rot,550,3.8)
 }
 if(z<1.75){
 for(let [x,y,n,col] of [[320,425,'香 港 大 学','#4f8274'],[-295,335,'坚 尼 地 城','#788684'],[390,-37,'石 塘 咀','#738588'],[-257,-155,'维 多 利 亚 港','#4889a0']]){
 let [u,v]=pt(x,y);label(u,v,n,small()?14:17,col,0,640,n.includes('港')&&x<0?0:3)
 }}
 const used=new Set();
 for(let [n,v,len] of roads){
  if(len*z<(n.length+2)*size||used.has(n)||/皇后大道西|卑路乍街|德輔道西|山道天橋|薄扶林道|干諾道西/.test(n))continue;
  let a=v[0],b=v[1],f=v.at(-2),g=v.at(-1);
  if(Math.hypot(a-f,b-g)<len*.93)continue;
  let rot=Math.atan2(g-b,f-a);if(rot>Math.PI/2)rot-=Math.PI;if(rot<-Math.PI/2)rot+=Math.PI;
  let [u,w]=pt((a+f)/2,(b+g)/2);
  if(label(u,w,n,size-1,'#77817e',rot,450))used.add(n)
 }
 if(z>.9){
 let seen=new Set(),limit=Math.min(115,Math.max(20,z*28));
 for(let [x,y,n] of G.names){
 if(seen.has(n)||/新景|石塘咀市政|堅尼地城游泳池|坚尼地城游泳池|黃克競樓|黄克竞楼|^惠康|圖書館新翼|明華綜合|海濱長廊|薄扶林道$|^卑路乍街$|屈地大廈|南華大廈/.test(n))continue;
 let [u,v]=pt(x,y);if(u<0||u>W||v<0||v>H||seen.size>limit)continue;
 if(label(u,v,n,size-1,'#7d8787',0,400,3))seen.add(n)
 }}
}
function draw(){
 dirty=false;if(!W)return;ca=Math.cos(angle);sa=Math.sin(angle);ct=mode===2?Math.cos(tilt):1;st=mode===2?Math.sin(tilt):0;
 drawBase();showPins();if(planner.active)planner.labels();if(atlas.isActive())atlas.labels();else labels();
 let unit=[1,2,5,10,20,30,50,100,200,300,500,1000,2000,5000,10000,20000,50000].filter(x=>x*z<=(small()?60:94)).at(-1)||5;
 $('#scale').textContent=unit>=1000?unit/1000+' km':unit+' m';$('#scale').style.setProperty('--bar',unit*z+'px');$('#north svg').style.transform='rotate('+angle+'rad)';
}
function redraw(){if(!dirty){dirty=true;requestAnimationFrame(draw)}}
function frame(){
 const mini=W<540;
 let start=tab===2?[100,69,706,540]:tab===1?[110,55,920,1010]:route?[172,135,830,798]:[106,83,875,773];
 if(mini)start=tab===2?[115,65,590,560]:tab===1?[100,36,700,1070]:route?[177,W<365?194:158,598,837]:[78,106,611,697];
 if(tab===1){
 const byGroup={'采买':[117,38,596,380],'吃饭':[105,160,595,636],'自习':[225,160,800,653],'运动':[25,-126,850,728],'交通':[95,155,717,620]};
 if(byGroup[filter])start=byGroup[filter];
 }
 const [x,y,dx,dy]=start;return [x,y,Math.min(W/dx,H/dy)*(mode===2?1.04:1)]
}
function setView(x,y,s,quick=false){
 cancelAnimationFrame(anim);const from=[cx,cy,z],t=performance.now();
 const f=now=>{let a=quick||matchMedia('(prefers-reduced-motion:reduce)').matches?1:Math.min(1,(now-t)/320);a=1-Math.pow(1-Math.max(0,a),3);
 const b=s>from[2]?1-(1-a)**2:a;
 cx=from[0]+(x-from[0])*b;cy=from[1]+(y-from[1])*b;z=from[2]*Math.pow(s/from[2],a);
 if(a===1){cx=x;cy=y;z=s}
 redraw();if(a<1)anim=requestAnimationFrame(f)};
 f(t)
}
function reset(quick=false){
 atlas.clear();snap=true;angle=mode===2?.22:0;tilt=.58;
 let [x,y,s]=frame();fitZ=s;setView(x,y,s,quick)
}
function size(){
 let w=map.clientWidth,h=map.clientHeight;if(!w||!h)return;
 W=w;H=h;$('#browse').style.setProperty('--room',Math.max(150,Math.min(425,h-(small()?103:137)))+'px');D=Math.min(devicePixelRatio||1,2.5);canvas.width=Math.round(W*D);canvas.height=Math.round(H*D);if(snap)reset(true);else if(selected&&selected!=='pick')focusPoint(P[selected],true);else redraw()
}
function zoom(f,x=W/2,y=H/2){
 cancelAnimationFrame(anim);snap=false;
 let [u,v]=ground(x,y),s=clamp(z*f,atlas.minScale(),9);cx=u+(cx-u)*z/s;cy=v+(cy-v)*z/s;z=s;guard();redraw()
}
function guard(){
 const [l,t,r,b]=atlas.bounds;
 cx=clamp(cx,l,r);cy=clamp(cy,t,b)
}
function focusPoint(p,quick=false){
 snap=false;
 let sc=mode===2?Math.min(2,Math.min(W,H)/275):Math.max(frame()[2]*1.15,Math.min(2.65,W/240,H/227));
 if(p.id==='pick'&&!quick)sc=Math.max(sc,z);
 if(W<620&&mode===2)sc=Math.min(sc,1.05);
 const at=mode===2?angle:0,cos=mode===2?Math.cos(tilt):1,sin=mode===2?Math.sin(tilt):0;
 const goal=W<620||H<545?Math.max(96,(60+$('#card').offsetTop)/2):H*.42;
 const d=((goal-H/2)/sc+p.h*sin)/cos;
 setView(p.x-d*Math.sin(at),p.y-d*Math.cos(at),sc,quick)
}
function panel(){
 map.hidden=tab===3;$('#regional').hidden=tab!==3;
 document.body.classList.toggle('onTrip',tab===3);
 all('[data-tab]').forEach((e,i)=>{e.classList.toggle('on',i===tab);e.setAttribute('aria-pressed',i===tab)});
 $('#panel').innerHTML=[commute,nearby,compare,tripPanel][tab]();if(tab===3)showTrip();
 if(tab===2){calc();$('#bill').oninput=calc;$('#ask').oninput=calc}
}
function hideCard(resetView=false){
 atlas.clearLink();
 selected=null;cLabel='';$('#card').hidden=true;$('#legend').hidden=tab!==0;realLinks(P.home);
 all('.choice').forEach(e=>e.classList.remove('on'));if(resetView)reset();else redraw()
}
function select(id,index=-1){
 let p=P[id];if(!p)return;let custom=places[index];selected=id;let c=$('#card'),title=custom?custom[1]:p.name;
 cLabel=custom?(custom[1].length>10?p.label:custom[1]):'';let desc=custom&&custom[5]||p.desc;let url=custom&&custom[4]||p.url;
 all('.choice').forEach(e=>e.classList.toggle('on',+e.dataset.place===index));realLinks(p);
 $('#legend').hidden=true;c.hidden=false;
 c.innerHTML='<div class="row"><div class="inline"><i class="placeicon" style="--bg:'+p.color+'14;--fg:'+p.color+'">'+ico(p.icon)+'</i><div><h3>'+title+'</h3><small>'+(id==='home'?'石塘咀':'直线约 '+meters(p))+' · '+p.addr+'</small></div></div><button class="iconbtn" id="dismiss" title="回到总览" aria-label="关闭地点">'+ico('close')+'</button></div><p class="info">' +desc+' '+(url?link(url,'资料 ↗'):'')+'</p><div class="go">'+link(navigate(p),id==='home'?'地图定位 ↗':'步行导航 ↗','action light')+link(globe(p),'3D 实景 ↗','action')+link(pano(p),'街景 360° ↗','action light')+'</div><p class="sub" style="margin-top:6px;font-size:11px">街景取自'+views[p.view][1]+'（2023）</p>';
 if(id!=='home')c.insertAdjacentHTML('beforeend','<button class="action" data-planhere>从新景楼到这里</button>');
 c.scrollTop=0;$('#dismiss').onclick=()=>hideCard(!planner.active);
 if(small()&&!map.classList.contains('full')&&map.getBoundingClientRect().top<-10)map.scrollIntoView({block:'start',behavior:'smooth'});
 focusPoint(p)
}
function openTab(i){
 planner.close();
 atlas.closeMenu();
 const old=tab;tab=i;filter='全部';hideCard();panel();if(i!==3){size();reset()}
 if(!small())$('aside').scrollTop=0;
 else if(i===3||old===3||map.getBoundingClientRect().bottom<5)window.scrollTo({top:0,behavior:'instant'});
}
function changeMode(i){
 mode=i;angle=i===2?.22:0;tilt=.58;
 all('[data-mode]').forEach((e,n)=>{e.classList.toggle('on',n===mode);e.setAttribute('aria-pressed',n===mode)});
 $('#lands').hidden=$('#aircredit').hidden=i!==1;$('#tilter').hidden=i!==2;
 if(selected==='pick'&&atlas.isActive()){hideCard();redraw()}else if(selected)focusPoint(P[selected],true);else if(snap)reset(true);else redraw()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 let d=b.dataset;
 if('tab' in d)openTab(+d.tab);
 if('mode' in d)changeMode(+d.mode);
 if('point'in d)select(d.point);
 if('poi'in d){const ix=tab===1&&filter!=='全部'?places.findIndex(a=>a[0]===d.poi&&a[3]===filter):-1;select(d.poi,ix)}
 if('place'in d)select(places[+d.place][0],+d.place);
 if('route'in d){route=+d.route;hideCard();panel();reset();if(small()&&map.getBoundingClientRect().bottom<150)map.scrollIntoView({behavior:'smooth',block:'center'})}
 if('filter'in d){filter=d.filter;hideCard();panel();reset()}
});
$('#rentJump').onclick=()=>openTab(2);
$('#plus').onclick=()=>zoom(1.75);$('#minus').onclick=()=>zoom(1/1.75);
$('#fit').onclick=()=>{planner.close();hideCard(true)};
$('#north').onclick=()=>{angle=0;tilt=.58;redraw()};
$('#ccw').onclick=()=>{angle-=Math.PI/6;snap=false;redraw()};$('#cw').onclick=()=>{angle+=Math.PI/6;snap=false;redraw()};
function full(){
 let on=map.classList.toggle('full');document.body.style.overflow=on?'hidden':'';
 $('#expand').innerHTML=ico(on?'shrink':'expand');$('#expand').title=on?'退出全屏':'全屏地图';$('#expand').setAttribute('aria-label',$('#expand').title);
 size()
}
$('#expand').onclick=full;
let pointer=new Map(),moved=false;
function local(e){let r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
let tapDelay=0,lastTap=null;
 map.addEventListener('wheel',e=>{
  if(e.target.closest('#browse,#card,#zoneTools,.mapTop,.tools,.tilter'))return;
  e.preventDefault();clearTimeout(tapDelay);lastTap=null;
  if(selected)hideCard();
  const delta=e.deltaY*(e.deltaMode?16:1),f=Math.exp(-clamp(delta*(e.ctrlKey?.023:.004),-.8,.8));
  zoom(f,...local(e))
 },{passive:false});
canvas.onpointerdown=e=>{clearTimeout(tapDelay);cancelAnimationFrame(anim);canvas.setPointerCapture(e.pointerId);if(!pointer.size)moved=false;else moved=true;pointer.set(e.pointerId,local(e))};
function pan(dx,dy){
 let a=dx/z,b=dy/z/ct;cx-=ca*a+sa*b;cy-=ca*b-sa*a;guard();redraw()
}
canvas.onpointermove=e=>{
 if(!pointer.has(e.pointerId))return;
 let old=pointer.get(e.pointerId),q=local(e),dx=q[0]-old[0],dy=q[1]-old[1];if(!moved&&Math.abs(dx)+Math.abs(dy)<2)return;
 moved=true;snap=false;if(selected)hideCard();
 if(pointer.size>=2){
 let pair=Array.from(pointer.entries()).find(v=>v[0]!==e.pointerId)[1],d=Math.hypot(pair[0]-old[0],pair[1]-old[1]);if(d>4)zoom(Math.hypot(pair[0]-q[0],pair[1]-q[1])/d,(pair[0]+old[0])/2,(pair[1]+old[1])/2);
 pan(dx/2,dy/2)
 }else if(mode===2&&e.shiftKey){angle+=dx*.006;tilt=clamp(tilt+dy*.003,.12,.95);redraw()}else pan(dx,dy);
 pointer.set(e.pointerId,q)
};
function probe(e){
 if(atlas.click(...local(e)))return;
 if(mode===2)return;
 let [x,y]=ground(...local(e));
 if(x< -742||x>943||y< -570||y>670)return;
 if(Math.hypot(x,y)<10){select('home');return}
 let p=P.pick;p.x=x;p.y=y;
 let best=Infinity,view='home';
 Object.entries(views).forEach(([name,[loc]])=>{let [lat,lon]=loc.split(',').map(Number),d=Math.hypot((lon-origin[1])*103063-x,(origin[0]-lat)*110745-y);if(d<best){best=d;view=name}});
 let [nx,ny,n]=G.names.reduce((a,b)=>Math.hypot(b[0]-x,b[1]-y)<Math.hypot(a[0]-x,a[1]-y)?b:a);
 let label=Math.hypot(nx-x,ny-y)<24&&n.length<11&&!/[&<>]/.test(n)?n+'附近':'街区选点';
 p.label='选点';p.name=label;p.addr=ll(p).split(',').map(k=>Number(k).toFixed(5)).join(', ');
 p.view=view;p.desc='3D 实景定位在选中坐标。下方街景取自最近的已核实拍摄点，距选点约 '+Math.max(5,Math.round(best/5)*5)+' 米。';
 select('pick')
}
canvas.onpointerup=e=>{
 if(!pointer.has(e.pointerId))return;
 pointer.delete(e.pointerId);if(moved){lastTap=null;return}
 const [x,y]=local(e),now=performance.now();
 if(lastTap&&now-lastTap.at<325&&Math.hypot(lastTap.x-x,lastTap.y-y)<22){
  clearTimeout(tapDelay);lastTap=null;if(selected)hideCard();zoom(2,x,y);return
 }
 if(selected){hideCard();return}
 lastTap={x,y,at:now};
 tapDelay=setTimeout(()=>{if(!pointer.size&&tab!==3)probe(e)},230)
};
canvas.onpointercancel=canvas.onlostpointercapture=e=>pointer.delete(e.pointerId);
canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();snap=false;pan(({ArrowLeft:50,ArrowRight:-50})[e.key]||0,({ArrowUp:50,ArrowDown:-50})[e.key]||0)}if('=+'.includes(e.key))zoom(1.35);if(e.key==='-')zoom(1/1.35);if(e.key==='Home'){planner.close();hideCard(true)}};
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#sources').open){if(selected)hideCard(!planner.active);else if(map.classList.contains('full'))full();else if(planner.active)$('#stopPlan').click()}});
let msg;
$('#copy').onclick=async()=>{let t='香港皇后大道西580號新景樓';try{await navigator.clipboard.writeText(t);t='已复制住宅门牌 · 皇后大道西 580 号'}catch{t='住宅导航地址为 '+t}clearTimeout(msg);$('#toast').textContent=t;$('#toast').hidden=false;msg=setTimeout(()=>$('#toast').hidden=true,2300)};
$('#about').onclick=()=>$('#sources').showModal();$('#closeAbout').onclick=()=>$('#sources').close();
$('#sources').onclick=e=>{const r=e.target.getBoundingClientRect();if(e.target===$('#sources')&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))$('#sources').close()};
const ls=a=>a.map(([k,v])=>link(src[k]||k,v)).join('　');
$('#doc').innerHTML='<h3>地址与导航</h3><p>地政总署楼宇点为 22.286387° N，114.133402° E。 576–584 号覆盖整栋楼，楼上住宅使用 580 号。地图只标楼宇。地铺商户可能随时间变动。</p><p>'+ls([['geo','地政总署楼宇点'],['address','差饷物业估价署门牌'],['home','中原楼宇资料'],['pet','地铺资料']])+'</p>'+
 '<h3>港深地图</h3><p>滚轮、双指或加减号可连续缩放。点击区名或从「选区」跳转，按 Home 回到港大。离线可看港深概览和校园街区。其他地点的道路和楼宇需联网，标注会随比例尺和数据覆盖变化。区界经过简化，仅用于浏览。香港 18 区，深圳 9 个行政区和大鹏新区，范围不含深汕特别合作区。</p><p>'+ls([['https://openfreemap.org/','OpenFreeMap'],['https://www.openmaptiles.org/','© OpenMapTiles'],['https://www.openstreetmap.org/copyright','© OpenStreetMap contributors'],['https://data.gov.hk/en-data/dataset/hk-had-json1-hong-kong-administrative-boundaries','香港民政事务总署'],['https://www.sz.gov.cn/cn/zjsz/gl/content/post_12318787.html','深圳市政府']])+'</p><p>航拍视图在港大使用本地影像，香港其他地区放大后按覆盖调用地政总署影像。广域及深圳使用 EOxCloudless 2024 卫星拼图，分辨率约 10 米，仅供非商业浏览。'+link('https://cloudless.eox.at/license-non-commercial','影像授权及署名')+'。香港境外可打开卫星地图和街道图，实景和街景范围依服务商覆盖。</p>'+
 '<h3>如何查看实景</h3><p>直接点「3D 实景」查看新景楼，也可点街道图、航拍图任意位置后切换到对应的实景。Open3Dhk 会在新标签页中加载，需要联网和 WebGL。等地图飞到对应位置，关闭资料框后可缩放或旋转。高楼遮挡时可换个角度。</p><p>「街景 360°」使用 2023 年拍摄的对应街道点，部分地点共用附近的拍摄点。按 OK 关闭官方说明。服务较慢或加载失败时可改看 3D 实景或航拍。楼前街景可转向南面找门牌。'+link(src.street,'地政总署三维制图')+'</p>'+
 '<h3>距离与路线</h3><p>直线距离按楼宇、入口或设施代表点计算，设施有多个门时会有差异。路线米数按 OpenStreetMap 步道、站内通道与天桥平面折线合计，取整到 10 米。楼内短段及接驳按示意补齐，通勤时间含一般等候，现场跟随车站标志。步行导航以街面为主。</p><p>'+ls([['exits','港铁出入口坐标'],[mtr,'车站平面图'],['passage','闸外通道'],['hours','车站时间'],['soc','港大 C1 路线'],['main','港大 B2 路线'],['walk','港大步行时间参考'],['access','校园无障碍路线']])+'</p>'+
 '<h3>周边与房租</h3><p>'+ls([['shop','惠康'],['drug','万宁'],['mall','萨莉亚'],['market','街市'],['lib','公共图书馆'],['sports','体育馆'],['pool','游泳池'],['sea','海滨长廊'],['eat','港大餐饮']])+'</p><p>查询日期为 2026 年 12 月 28 日。比较器所填金额仅在本页使用，不会上传或保存。外部合租样本可点「租金对比」中的楼名查看原帖，房源有可能过期或调价。</p>'+
 '<h3>地图数据及署名</h3><p>街区路网、海岸和楼宇轮廓 © '+link('https://www.openstreetmap.org/copyright','OpenStreetMap contributors')+'，2026-12-28 提取，按 '+link('https://opendatacommons.org/licenses/odbl/1-0/','ODbL 1.0')+' 使用。立体图用楼层数估算高度，缺失时采用示意高度，未含地形高差。拖动平移，按住 Shift 拖动可旋转。</p><p>航拍及定位数据 © 香港特别行政区政府地政总署及相关权利人。香港特别行政区政府 CSDI Portal · Aerial Photograph from Lands Department · Map from Lands Department. '+link('https://portal.csdi.gov.hk/csdi-webpage/apidoc/ImageryMapAPI','影像地图 API')+' · '+link('https://portal.csdi.gov.hk/csdi-webpage/doc/TNC','使用条款')+'。数据仅供参考，以现场标示及最新公告为准。</p>';
const railLinks=["https://www.mtr.com.hk/ch/customer/jp/index.php?dLabel=%E8%90%BD%E9%A6%AC%E6%B4%B2&dType=HRStation&dValue=78&oLabel=%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8&oType=HRStation&oValue=82","https://www.mtr.com.hk/ch/customer/jp/index.php?dLabel=%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8&dType=HRStation&dValue=82&oLabel=%E8%90%BD%E9%A6%AC%E6%B4%B2&oType=HRStation&oValue=78"],bldLinks=["https://www.spacious.hk/en/hong-kong/148-shek-tong-tsui/108206--sun-king-house-19737bcb-59a6-429f-a23c-9587f407ad4b/15147228-1-bed-1-bath","https://www.spacious.hk/zh-tw/香港/n/148-石塘咀/b/108206--新景樓/過往租盤","https://hk.centanet.com/findproperty/zh-CN/list/rent/新景楼_2-OOUOFRJYRO","https://www.28hse.com/en/estate/detail/sun-king-house-6568"];
const support={
 mtrpage:'https://www.mtr.com.hk/ch/customer/tickets/student_travel_scheme.html',
 octapp:'https://www.octopus.com.hk/sc/consumer/mobile-payment/octopus-on-mobile/student/apply/index.html',
 student:'https://studenteapplication.mtr.com.hk/ch/',
 status:'https://studenteapplication.mtr.com.hk/ch/enquiry',
 uni:'https://www.cedars.hku.hk/ssi/mtrstudenttravel',
 note:'https://www.mtr.com.hk/ch/customer/tickets/student_travel_scheme_Important_Note.html',
 faq:'https://www.mtr.com.hk/ch/customer/tickets/student_travel_scheme_FAQ.html',
 fare:'https://opendata.mtr.com.hk/data/mtr_lines_fares.csv',
 fareSave:'https://www.mtr.com.hk/ch/customer/main/futian-fare-saver.html',
 port:'https://ka.sz.gov.cn/bmfw/katgfw/ftkazt/',
 imm:'https://www.immd.gov.hk/hkt/contactus/control_points.html',
 sz:'https://www.szmc.net/map/',
 szst:'https://www.szmc.net/shentieyunying/yunyingfuwu/zhandianchaxun/?',
 leased:'https://www.28hse.com/en/rent/apartment/property-4016804',
 kmb:'https://www.kmb.hk/news_detail.html?id=1396&year=2026',
 fee:'https://www.am730.com.hk/article/1068212',
 gGate:'https://www.szmc.net/szmc_m/zhaobiaozhaoshang/zhaoshanggonggao/zhaoshangxinxi1/202504/104782.html'
};
function buildingList(){
 return '<div class="bldg"><div class="row"><h2>新景楼还有房吗？</h2><small>2026.12.28</small></div>'+
 '<p class="subtitle">查到 1 条近期出租信息，暂未找到其他可核实的同栋合租单间。</p>'+
 '<div class="listing"><div class="row"><b>1 房 1 卫 · 开放式厨房</b><small>待确认空置</small></div>'+
 '<div class="row"><div><span class="ask">HK$10,500</span><small> / 月</small></div>'+link(bldLinks[0],'看原帖 ↗')+'</div>'+
 '<div>标称约 <b>9.29 平方米</b>（100 平方呎）</div><p class="sub">千居 S15147228 · 12 月 10 日更新。中原列出的原单位面积约 43.76–51.93 平方米（471–559 平方呎）。这条小户型的面积、厨卫是否独用、杂费和起租日，需向放盘人确认。</p></div>'+
 '<p class="sub">'+link(bldLinks[2],'中原同栋出租 ↗')+' 当时显示 0 盘。'+link(bldLinks[3],'28Hse 楼盘页 ↗')+' 可再查更新。不同平台收录范围不同。</p>'+
 '<details><summary>9.29 平方米有多大？</summary><p class="sub">大约相当于 3 米 × 3.1 米的长方形。挂牌面积可能含厨卫，床和衣柜可使用的面积会更小。</p><div class="areaGrid">'+[50,100,471,559].map(n=>'<div><small>'+n+' 平方呎</small><b>'+(n*.09290304).toFixed(2)+' 平方米</b></div>').join('')+'</div><p class="sub">1 平方呎 = 0.09290304 平方米。上述 9.29 平方米来自千居小户型，合租卧室面积需单独核实。</p></details>'+
 '<details open><summary>同栋整套记录 · 均非当前放租</summary>'+
 '<div class="archrow"><span>43.76 平方米 · 两房一卫<small>471 平方呎 · 已过期</small></span><b>HK$21,000</b></div>'+
 '<div class="archrow"><span>51.93 平方米 · 三房一卫<small>559 平方呎 · 已过期</small></span><b>HK$26,000</b></div>'+
 '<div class="archrow"><span>51.93 平方米 · 三房<small>559 平方呎 · 7 月租出</small></span><b>HK$25,000</b></div>'+
 '<p class="sub">以上均为每月金额。前两项来自'+link(bldLinks[1],'千居过往叫价 ↗')+'，同价同户型合并。最后一项为 '+link(support.leased,'28Hse 成交栏 ↗')+' 2026 年 7 月 20 日市场消息。整租面积与房间分配不同，不能简单除以三来估单间租金。</p></details></div><div class="rule"></div>'
}
const octo=document.createElement('dialog');octo.id='octoguide';octo.setAttribute('aria-labelledby','octotitle');document.body.appendChild(octo);
octo.innerHTML='<div class="row"><h2 id="octotitle">学生八达通怎么办？</h2><button class="iconbtn" id="octoclose" aria-label="关闭学生八达通指南">'+ico('close')+'</button></div>'+
 '<div class="doc"><p>这是在有本人姓名、照片的个人八达通上加注「学生身份」。实体卡和符合条件的个人手机八达通都可以。拍卡按程扣费，在适用的港铁路线享学生价。</p>'+
 '<div class="go">'+link(support.student,'港铁网上申请 ↗','action')+link(support.uni,'港大办理说明 ↗','action light')+'</div>'+
 '<h3>先看资格 · 2026/27 学年</h3><p>递交当天满 12 岁、未满 26 岁，已注册并在香港认可院校修读全日制日间课程。一般每学年至少 30 周、每周上课至少 20 小时。港大学生也须符合年龄和课程要求，最终由学校及港铁审核。</p>'+
 '<h3>按手上的卡选择申请类别</h3><div class="octprice"><div><b>无卡或只有普通匿名卡</b><span>HK$90</span>选「新申请 [1]」办附照片的个人实体卡。含按金 $50、行政费 $20、不可退手续费 $20。符合首次申请条件可获 $20 储值回赠。</div>'+
 '<div><b>已有附照片个人卡</b><span>HK$20</span>首次加注选「新申请 [2]」，已有学生身份需延长则选「延续申请」。启用或续期付行政费，适用于合资格的个人手机八达通。</div></div>'+
 '<p>年满 13 岁也可网上新办附照片的个人手机八达通，先查手机是否支持。只有姓名、没有相片的卡也要选「新申请 [1]」。退个人卡时，发卡方可从按金扣除 $10 或另定的卡成本费。</p>'+
 '<h3>拿到港大学生证后，按这三步办</h3>'+
 '<p><b>1　准备资料。</b> 备好学生证、新卡用的证件近照、个人资料及收件地址。若发学生证前就会满 26 岁，可按港大说明在生日之前用本学年在读证明申请。</p>'+
 '<p><b>2　网上提交。</b> 打开'+link(support.student,'港铁申请平台')+'或 MTR Mobile，选上述类别及香港大学，填写学号、课程等信息，上传证明，按提示付款并保留申请编号。已有卡准备好卡号。</p>'+
 '<p><b>3　收到通知后激活。</b> '+link(support.status,'查询进度')+'，按通知用八达通 App 或到指定港铁客务中心启用。拿到新卡还要启用卡和学生身份，生效前先按成人价预算。</p>'+
 '<p>若网上申请打不开，可以从'+link(support.mtrpage,'港铁计划主页')+'进入，或改用 MTR Mobile。</p>'+
 '<p><b>手机办理。</b> 八达通 App 首页 → 快捷功能 → 全部功能 → 服务中心 → 申请港铁学生乘车优惠计划。收到批核邮件后，按指示加卡。'+link(support.octapp,'简中图文指引 ↗')+'</p>'+
 '<p><b>办理时间与续期。</b> 网申按实际通知为准。若用纸表，新实体卡约 4–6 周，已有卡加注约 2–4 周。2026/27 学年大学生身份一般至 2027 年 10 月 31 日，之后逐年续期。提前不再符合资格时，优惠随即失效。</p>'+
 '<h3>从新景楼出发能省多少？</h3><p>步行去港大走闸外通道，费用为零。港大站到中环的成人八达通 HK$5.90、学生 HK$3.20，单程省 HK$2.70。</p>'+
 '<p>港铁条款把往返落马洲、罗湖列为常规学生优惠的例外。按'+link(railLinks[0],'港大站至落马洲的行程查询')+'和'+link(support.fare,'官方票价表 CSV')+'，此路线普通等学生八达通列价 <b>HK$46.70</b>，成人 HK$54.40，差 HK$7.70。不要按全程半价估算，深圳地铁另付人民币，其他交通工具按运营方规定。</p>'+
 '<p>'+link(support.mtrpage,'港铁计划主页 ↗')+'　'+link(support.note,'收费和条款 ↗')+'　'+link(support.faq,'常见问题 ↗')+'　'+link(support.uni,'港大 CEDARS ↗')+'</p></div>';
function octoGuide(){if(!octo.open)octo.showModal();octo.scrollTop=0}
$('#octoclose').onclick=()=>octo.close();
octo.addEventListener('click',e=>{if(e.target===octo){let a=octo.getBoundingClientRect();if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)octo.close()}});
document.addEventListener('click',e=>{if(e.target.closest('[data-octo]'))octoGuide()});
const tripDest=[
 {station:'购物公园',id:'0109',label:'福田',key:'COCO Park',full:'福田星河 COCO Park',ride:[10,11],yuan:2,walk:[5,5],where:'购物公园站 C 口，跟星河 COCO Park 指示走。也可走 G 口。',am:'114.054079,22.533599'},
 {station:'后海',id:'1108',label:'南山 · 后海',key:'深圳湾万象城',full:'深圳湾万象城',ride:[28,26],yuan:5,walk:[5,10],where:'后海站跟深圳湾万象城指示走。去 D 区走 A 口，G 口连廊视现场开放情况使用。',am:'113.943976,22.516005'},
 {station:'南山',id:'1109',label:'南山',key:'南山站',full:'南山站',ride:[30,29],yuan:5,walk:[3,5],where:'终点按南山地铁站地面出口计算。往南山大道南侧可走 B、C 口，去其他地点另加接驳时间。',am:'113.923562,22.524106'}
];
const tripColors=['#1f63aa','#1597bb','#bb304b','#10815e','#ce467b','#7253a4','#7253a4','#1f63aa','#c86621','#008779','#7253a4','#c86621'];
let tripTo=0,tripBack=0,tripStudent=0,tripPeak=false;
const bayRef={
 bus:["https://eebus.gobybus.hk/bus/zh/busResult/?arrstation=-1&arrtype=city&currency=HKD&departstation=-1&deptype=district&input_arrstation=LTE%3D&input_departstation=LTE%3D&lang=zh&location=%E4%B8%AD%E8%A5%BF%E5%8D%80&location2=%E6%B7%B1%E5%9C%B3&sopt=eebus&ticketType=duplex&uid=","https://eebus.gobybus.hk/bus/zh/busResult/?arrstation=-1&arrtype=district&currency=HKD&departstation=-1&deptype=city&input_arrstation=LTE%3D&input_departstation=LTE%3D&lang=zh&location=%E6%B7%B1%E5%9C%B3&location2=%E4%B8%AD%E8%A5%BF%E5%8D%80&sopt=eebus&ticketType=duplex&uid="],
 stop:'https://www.eebus.com/comm/webpage.aspx?id=1769380001',
 schedule:'https://www.kkday.com/zh-tw/product/164008-eternal-east-bus-hongkong-shenzhen-ticket',
 port:'https://ka.sz.gov.cn/bmfw/katgfw/',
 coach:'https://ka.sz.gov.cn/bmfw/kazb/content/post_13117909.html',
 metro:'https://ka.sz.gov.cn/ztzl/yhyshjgzyd/zxzx/content/post_11932038.html',
 line:'https://www.mtrsz.com.cn/frontend/default/src/channel/route_introduction_13line.html',
 citybus:'https://www.citybus.com.hk/concession/tc/scheme/20',
 increase:'https://www.info.gov.hk/gia/general/202612/08/P2026120800381p.htm',
 walk:'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent('香港上環站E4出口')+'&destination='+encodeURIComponent('香港德輔道中211號永安百貨')+'&travelmode=walking',
 returnWalk:'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent('香港上環信德中心')+'&destination='+encodeURIComponent('香港上環站')+'&travelmode=walking'
};
let portChoice=0,busLate=false;
const viaBay=()=>tripTo>0&&portChoice===1;
const bayStop=()=>tripBack?'信德中心':'永安百货';
const timeFmt=v=>v[0]===v[1]?String(v[0]):v.join('–');
const hkm=v=>'HK$'+v.toFixed(2);
function bayPlan(r,port,fromHome){
 const back=!!tripBack,hou=tripTo===1,sz=hou?5:back?15:12,yuan=hou?2:3,hk=tripStudent?3.2:4.9;
 const coach=back?60:65,hold=back?[15,30]:[15,15],late=busLate?30:0;
 const values=[fromHome,[4,4],[4,7],hold.map(x=>x+late),[coach,coach],port,[5,10],[sz,sz],r.walk];
 const duration=[0,1].map(i=>values.reduce((total,v)=>total+v[i],0));
 return {back,hou,sz,yuan,hk,values,duration,budget:n=>hkm((hk+60)*n)+' + ¥'+(n*yuan)}
}
function borderComparison(b,railDur,railCost,railHkd){
 const {hou,back}=b,active=viaBay();
 const card=(i,name,mode,dur,fare)=>'<button class="borderPlan" data-port="'+i+'" aria-pressed="'+(Number(active)===i)+'"><span class="portName">'+name+'<i></i></span><span class="via">'+mode+'</span><strong>'+timeFmt(dur)+' <small>分钟</small></strong><span class="portPrice">'+fare+'</span></button>';
 let hint=busLate?'多等一班大巴约 30 分钟，走福田更快。':back?'赶上大巴时两条路线用时接近。回程留意发车时间。':hou?'到后海用时接近。赶时间选福田，少换乘选深圳湾。':'到南山站走福田稍快。深圳湾需在后海转车。';
 const paid=active?b.budget(2):railCost(2);
 const note=''+(hou?'到后海':'到南山站')+'经深圳湾的地铁段少 '+(tripDest[tripTo].ride[tripBack]-b.sz)+' 分钟，但要在上环接驳大巴。';
 return '<div class="borderHead row"><b>单程比较</b><small>含过关 · 点卡片切换路线</small></div>'+
 '<div class="borderPair">'+card(0,'福田口岸','港铁经金钟',railDur,railCost(1))+card(1,'深圳湾口岸','上环直通巴士',b.duration,b.budget(1))+'</div>'+
 '<div class="verdict"><b>'+hint+'</b><p>走福田少付 '+hkm(b.hk+60-railHkd)+'，走深圳湾少付 ¥'+(5-b.yuan)+'。</p></div>'+
 '<div class="waitrow"><label class="topt"><input id="missed" type="checkbox" '+(busLate?'checked':'')+'>大巴多等一班（+30 分钟）</label></div>'+
 '<div class="chosenLine row"><span>'+(active?'深圳湾':'福田')+'往返</span><b>'+paid+'</b></div>'+
 '<details class="bayHow"><summary>为什么深圳湾离得近，时间却差不多？</summary><p class="sub">'+note+'下面按相同的过关预留比较。两地分别用港币和人民币计价，往返按两张单程票，未算套票、临时折扣。</p>'+
 '<table class="bayTable"><thead><tr><th>分段约需分钟</th><th>福田</th><th>深圳湾</th></tr></thead><tbody>'+
 [['新景楼至港大站','8–13','8–13'],['香港段车程',back?61:62,4+b.values[4][0]],['上环步行与候车','已含换乘',timeFmt([4+b.values[3][0],7+b.values[3][1]])],['过关预留',timeFmt(b.values[5]),timeFmt(b.values[5])],['深圳接驳候车','7–12','5–10'],['深圳地铁',tripDest[tripTo].ride[tripBack],b.sz],['目的地步行',timeFmt(b.values[8]),timeFmt(b.values[8])]].map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+
 '</tbody></table><p class="sub">港铁行程已含金钟换乘。上环步行按 4–7 分钟，另计大巴候车。全程图灰色虚线为另一条路线。大巴按香港平台票价 HK$60，学生八达通只影响港铁段。高峰选项给两边各增加 30 分钟过关预留，路面堵车另计。时间是行程估算，未接入实时路况。</p><p class="sub">'+ls([[railLinks[tripBack],'港铁行程'],[bayRef.bus[tripBack],'永东报价'],[bayRef.schedule,'提前到站说明'],[support.sz,'深圳地铁']])+'</p></details>'
}
function bayDetails(b,r,walkHome){
 const {back,hou,sz,yuan,hk,values}=b;
 const a='113.950231,22.503020,'+encodeURIComponent('深圳湾口岸地铁站'),d=r.am+','+encodeURIComponent(r.full);
 const amap='https://uri.amap.com/navigation?from='+(back?d:a)+'&to='+(back?a:d)+'&mode=bus&policy=0&src=HKUmap&callnative=1';
 const rail='https://www.mtr.com.hk/ch/customer/jp/index.php?oLabel='+encodeURIComponent(back?'上環':'香港大學')+'&oType=HRStation&oValue='+(back?'26':'82')+'&dLabel='+encodeURIComponent(back?'香港大學':'上環')+'&dType=HRStation&dValue='+(back?'82':'26');
 const nav=[link(walkHome,back?'C2 回程 ↗':'步行到 C2 ↗','action light'),link(bayRef.bus[tripBack],'大巴班次 ↗','action light'),link(amap,'高德深圳段 ↗','action')];
 const trip=[
 [back?'香港大学站 → 新景楼':'新景楼 → 香港大学站',back?'从香港大学站 C2 口出，沿卑路乍街走回皇后大道西。':'从西宝城旁 C2 口进站。已预留步行及等车时间。','#66838a'],
 [back?'上环 → 香港大学':'香港大学 → 上环','港岛线往'+(back?'坚尼地城':'柴湾')+'，坐 2 站。'+link(rail,'港铁行程 '+hkm(hk)+' ↗'),tripColors[7]],
 [back?'信德中心 → 上环站':'上环 E4 → 永安百货',back?'在上环信德中心下车，按港铁标志步行进站。'+link(bayRef.returnWalk,'步行导航 ↗'):'沿林士街右转到德辅道中 211 号永安百货正门。注意区分干诺道中的售票门店。'+link(bayRef.walk,'步行导航 ↗'), '#66838a'],
 [back?'永东 → 上环信德中心':'永东 → 深圳湾口岸', (back?'过关出旅检大楼后向右找永东柜台，核对上环方向车位。候车预留 15–30 分钟，车程约 60 分钟。':'上环约每半小时一班，提前 15 分钟到。例车 08:25 开、09:30 到，行车约 65 分钟。')+(busLate?'本次再加 30 分钟。':'')+' 香港平台单买参考 HK$60。',tripColors[8]],
 ['深圳湾口岸 · 两地查验','在同一口岸完成出入境手续。'+(back?'按往香港及跨境巴士指示走，过关后再找回程车。':'下大巴带齐行李，过关后跟地铁 13 号线指示。'),'#a56430'],
 [back?'13 号线 → 旅检楼':'步行进 13 号线','B、C 口与旅检楼相距约百米。已留出站外步行和首段候车时间。',tripColors[9]],
 [back?(hou?'后海 → 深圳湾口岸':'南山 → 后海 → 口岸'):(hou?'深圳湾口岸 → 后海':'口岸 → 后海 → 南山'),(back?(hou?'':'11 号线往红岭南坐 1 站至后海，转 ' )+'13 号线往深圳湾口岸坐 2 站。':'13 号线往李松蓢，经人才公园，2 站到后海。'+(hou?'':'转 11 号线普通车厢往碧头坐 1 站。'))+'普通车厢 ¥'+yuan+'。',tripColors[9]],
 [back?'前往'+r.station+'站':r.full,back?(hou?'从深圳湾万象城按后海站指示进站。':'从南山站地面入口前往 11 号线站台。'):r.where,'#66838a']
 ];
 const times=[...values.slice(0,3),values[3].map(t=>t+values[4][0]),...values.slice(5)];
 if(back){trip.reverse();times.reverse();nav.reverse()}
 return '<div class="go">'+nav.join('')+'</div><ol class="steps">'+trip.map(([n,t,col],i)=>'<li style="--tc:'+col+'"><i>'+(i+1)+'</i><div class="row"><b>'+n+'</b><em>'+timeFmt(times[i])+' 分钟</em></div><p>'+t+'</p></li>').join('')+'</ol>'+
 '<div class="hint"><strong>深圳湾旅检通常 06:30–24:00。</strong> 永东上环出发参考 07:25–20:55。回港班次表有 22:30 与 22:45 两种尾班记录，建议 21:30 前到口岸，以所购车票为准。另查地铁末班。</div>'+
 '<p class="sub">港铁 '+hkm(hk)+'，永东 HK$60，深圳地铁 ¥'+yuan+'。回程若在深圳单买，口岸办另列永东到上环 ¥54，替换香港平台票价即可，切勿重复相加。图中橙色虚线仅示意大巴行驶方向，实际道路由司机按路况选择。</p>'+
 '<details><summary>省钱路线 · 经屯门转 962X 和 B3X</summary><p class="sub">'+(back?'深圳湾乘 B3X 往屯门市中心，到「屯门官立中学」同站转 962X 往铜锣湾，在「港澳码头」下车，步行到上环站返回港大。':'从上环干诺道中「永安中心」乘 962X 往龙门居，在「屯门官立中学」下，步行约 8–12 分钟到屯门乡事会路「屯门市中心」，换 B3X 到深圳湾。早班请先查 962X 开车时间。')+'</p><p class="sub">按 2026 年 12 月同一张八达通 120 分钟内转乘优惠，两程巴士约 HK$24.20，含港铁合计 '+hkm(hk+24.2)+' + ¥'+yuan+'。香港段预留 85–125 分钟，另加过关及深圳段。2027 年 1 月 3 日起巴士调价，请先查新票价。</p><p class="sub">'+ls([[bayRef.citybus,'城巴转乘优惠'],['https://enroutehk.com/route/962X/','962X'],['https://enroutehk.com/route/B3X/','B3X'],[bayRef.increase,'调价公告']])+'</p></details>'+
 '<p class="sub">2026 年 12 月 28 日查阅　'+ls([[bayRef.stop,'永东上车点'],[bayRef.bus[0],'去程票价'],[bayRef.bus[1],'回程票价'],[bayRef.schedule,'时刻及候车'],[bayRef.coach,'口岸办班次'],[bayRef.port,'通关时间'],[bayRef.metro,'旅检接驳'],[support.sz,'深圳地铁'],[bayRef.line,'13 号线'],[support.szst+r.id,'目的地出口']])+'</p>'
}

function tripPanel(){
 return '<div class="troute"><div class="destselect">'+tripDest.map((r,i)=>'<button data-city="'+i+'">'+r.label+'<small>'+r.key+'</small></button>').join('')+'</div>'+
 '<div class="row"><h2 id="rtitle"></h2><div class="dir"><button data-back="0">去程</button><button data-back="1">回程</button></div></div>'+
 '<div class="tripSum" id="tripSum"></div>'+
 '<div class="tselect"><button data-fare="0">成人八达通</button><button data-fare="1">学生八达通</button></div>'+
 '<div class="row"><label class="topt"><input type="checkbox" id="peak" '+(tripPeak?'checked':'')+'>高峰多留 30 分钟</label><button class="octaBtn" data-octo>学生卡怎么办？</button></div>'+
 '<div id="tripLegs"></div></div>'
}
function amapLink(r){
 const a=(tripTo?'114.067847,22.515230,':'114.069176,22.515710,')+encodeURIComponent('福田口岸地铁站'+(tripTo?'10号线':'4号线')),b=r.am+','+encodeURIComponent(r.full);
 return 'https://uri.amap.com/navigation?from='+(tripBack?b:a)+'&to='+(tripBack?a:b)+'&mode=bus&policy=0&src=HKUmap&callnative=1';
}
function updateTrip(){
 const r=tripDest[tripTo],back=!!tripBack,sz=r.ride[tripBack],ns=tripTo>0,rail=back?61:62,hkd=tripStudent?46.7:54.4,along=ns?[7,12]:[5,10],port=tripPeak?[45,60]:[15,30],fromHome=[8,13];
 const range=q=>q[0]===q[1]?q[0]:q.join('–');
 const dur=[0,1].map(j=>fromHome[j]+rail+port[j]+along[j]+sz+r.walk[j]);
 const hk=v=>'HK$'+v.toFixed(2),cost=n=>hk(hkd*n)+' + ¥'+(r.yuan*n);
 const dest=tripTo===0?'COCO Park':tripTo===1?'后海':'南山站';
 $('#rtitle').textContent=back?dest+' → 新景楼':'新景楼 → '+dest;
 const alt=ns?bayPlan(r,port,fromHome):null;
 $('#tripSum').classList.toggle('split',ns);
 $('#tripSum').innerHTML=ns?borderComparison(alt,dur,cost,hkd):'<div class="ttl">'+(tripPeak?'高峰预留':'一般时段')+' · 含步行、候车及过关</div><div class="tTime">约 '+range(dur)+' 分钟 <small>轨道约 '+[48,61,63][tripTo]+' km</small></div>'+
 '<div class="tFare">'+cost(1)+' <small>/ 单程</small></div><div class="treturn">往返 '+cost(2)+'　·　'+(tripStudent?'港铁省 HK$15.40':'¥ 为人民币')+'</div>';
 for(let [key,num] of [['city',tripTo],['back',tripBack],['fare',tripStudent]])all('[data-'+key+']').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset[key]===num)));
 const shade='#66838a',edge='#a56430',gate=ns?'1001':'0401';
 const walkHome=back?webmap+'dir/?api=1&origin='+ll(P.c2)+'&destination='+ll(P.home)+'&travelmode=walking':navigate(P.c2);
 const planHead=ns?'<h3 class="chosenPort" aria-live="polite"><i></i>'+(viaBay()?'深圳湾口岸 · 直通巴士':'福田口岸 · 铁路')+'<small>'+(viaBay()?'按班次预留':'轨道约 '+[48,61,63][tripTo]+' km')+'</small></h3>':'';
 if(viaBay()){$('#tripLegs').innerHTML=planHead+bayDetails(alt,r,walkHome);return}
 const hometown=[back?'香港大学站 → 新景楼':'新景楼 → 香港大学站',range(fromHome),back?'跟 C2 指示出站，沿卑路乍街走回皇后大道西。预留站内步行及楼下路程。':'步行约 2–3 分钟到西宝城旁 C2 口，进闸后去 1 号月台。时间已含站内步行和等车。',shade];
 const hkleg=[back?'落马洲 → 金钟 → 港大':'港大 → 金钟 → 落马洲',rail,back?'东铁线 1 或 2 号月台往金钟，转港岛线 2 号月台往坚尼地城，4 站到香港大学。':'港岛线往柴湾坐 4 站，在金钟转东铁线 7 号月台。看清终点为<b>落马洲</b>，避开罗湖或上水终到车。',tripColors[1]];
 const immigration=[back?'福田口岸 → 落马洲':'落马洲 → 福田口岸',range(port),back?'跟随往香港指示，步行过桥及办理两地手续。预留进站等车时间，留意口岸关闭时间。':'出闸跟福田口岸指示，过步行桥，办完两地出入境手续。目的地是福田口岸联检楼，与福田高铁站不同。',edge];
 const entry=[(ns?'10':'4')+' 号线 · '+(back?'步行至口岸':'进站及候车'),range(along),ns?(back?'从 10 号线福田口岸站 C 口出站，过到联检楼。':'走出联检楼，到西侧对面的 10 号线福田口岸站 C 口进站。'):(back?'在 4 号线福田口岸站下车，跟联检楼指示走。':'联检楼连接 4 号线福田口岸站，跟地铁指示进站。'),tripColors[ns?4:2]];
 const sw=ns?'岗厦北':'会展中心',two=ns?(tripTo===1?4:5):1;
 const szleg=[back?r.station+' → '+sw+' → 口岸':'口岸 → '+sw+' → '+r.station,sz,ns?(back?'11 号线普通车厢往红岭南，坐 '+two+' 站转 10 号线往福田口岸，再坐 3 站。':'10 号线往双拥街坐 3 站，转 11 号线往碧头坐 '+two+' 站，乘普通车厢。'):(back?'1 号线往罗湖坐 1 站，转 4 号线往福田口岸坐 2 站。':'4 号线往牛湖坐 2 站，转 1 号线往机场东坐 1 站。'),tripColors[ns?5:3]];
 const last=[back?'前往'+r.station+'站':r.full,range(r.walk),back?(tripTo===0?'从商场按购物公园站指示，走 C 口等入口。':tripTo===1?'由深圳湾万象城按后海站指示进站。':'从南山站地面入口前往 11 号线站台。'):r.where,shade];
 let items=[hometown,hkleg,immigration,entry,szleg,last];if(back)items.reverse();
 const nav=[link(walkHome,back?'步行返回 ↗':'步行到 C2 ↗','action light'),link(railLinks[tripBack],'港铁行程 ↗','action light'),link(amapLink(r),'高德深圳段 ↗','action')];if(back)nav.reverse();
 $('#tripLegs').innerHTML=planHead+'<div class="go">'+nav.join('')+'</div><ol class="steps">'+items.map(([n,t,d,c],i)=>'<li style="--tc:'+c+'"><i>'+(i+1)+'</i><div class="row"><b>'+n+'</b><em>'+t+' 分钟</em></div><p>'+d+'</p></li>').join('')+'</ol>'+
 '<div class="hint"><strong>福田口岸通常 06:30–22:30 通关。</strong> 回港建议 21:30 前到口岸。节假日排队可能超过预留时间，出发前查看'+link(support.port,'口岸公告 ↗')+'。</div>'+
 '<p class="sub">香港段普通等 '+hk(hkd)+'，深圳地铁普通车厢 ¥'+r.yuan+'。两地分开付费。学生价仅用于已启用学生身份的八达通，往返落马洲按具体区间查价。</p>'+
 (!ns&&!tripStudent?'<p class="sub">回程省钱提示　4 号线福田口岸站出闸前，成人八达通在'+link(support.fareSave,'港铁特惠站')+'拍卡，当日用同一张卡从落马洲进闸可减 HK$3。上方未扣。</p>':'')+
 '<details><summary>想省车费？经元朗转 968 和 B1</summary><p class="sub">此方案只替换香港段，地图仍显示铁路。'+(back?'过关后从落马洲站搭 B1 往天慈，在「元點」下车，走到「形點 I」转 968 往铜锣湾，在「港澳码头」下车，步行到上环站坐港岛线回港大。':'从港大站坐港岛线 2 站到上环，E2 出口步行至德辅道中「永吉街」。坐 968 往元朗西，在「元點」下车，过马路到「形點 I」转 B1 至落马洲站。')+'</p>'+
 '<p class="sub">用同一张八达通在首程上车后 150 分钟内换乘，按现行优惠两程巴士共 HK$27，连港岛线单程约 <b>'+hk(tripStudent?30.2:31.9)+' + ¥'+r.yuan+'</b>。2027 年 1 月 3 日起 968 加至 HK$28.50，若转乘优惠不变，合计约 '+hk(tripStudent?31.7:33.4)+' + ¥'+r.yuan+'。</p>'+
 '<p class="sub">新景楼与落马洲站之间预计 80–130 分钟，含上环接驳和元朗换车。另加本页过关及深圳段时间。塞车会延长行程，晚归建议搭铁路。'+ls([[support.kmb,'九巴转乘'],['https://search.ushb.net/bus/XHT/968','968 站序'],['https://search.ushb.net/bus/KMB/B1','B1 站序'],[support.fee,'新票价']])+'</p></details>'+
 '<details><summary>时间和票价怎么算？</summary><p class="sub">港铁行程指南的 '+rail+' 分钟已含金钟换乘，深圳地铁 '+sz+' 分钟按站间查询取整。其他时间是规划预留，包含两地步行、普通候车和过关。回程的深圳站外接驳预留已包含进站等车时间。高峰选项在过关预留上增加 30 分钟。此页不读取实时班次或排队情况。</p><p class="sub">往返按两次普通车费计算，未计临时折扣。公里数按地图轨道折线长度估算，不含步行。地图依据轨道、站点和局部连线绘制，过关与步行段仅示意。高德可重新规划至目的地，可能推荐不同路线。</p></details>'+
 '<p class="sub">2026 年 12 月 28 日查阅　'+ls([[support.sz,'深圳地铁行程'],[support.szst+gate,'口岸站'],[support.szst+r.id,r.station+'站出口'],[support.imm,'入境处'],[support.fare,'港铁票价表']])+(tripTo===1?'　'+link(support.gGate,'后海连廊'):tripTo===0?'　'+link('https://www.sz.gov.cn/en_szgov/news/infocus/SZCitywalk/Explore/Shopping/content/post_11857115.html','商场指引'):'')+'</p>';
}
function showTrip(){updateTrip();regionFit(0)}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||tab!==3)return;
 if(b.hasAttribute('data-port')){portChoice=+b.dataset.port;updateTrip();regionFit(rScope);$('#tripSum [aria-pressed=true]').focus({preventScroll:true})}
 if(b.hasAttribute('data-city')){tripTo=+b.dataset.city;updateTrip();regionFit(rScope)}
 if(b.hasAttribute('data-back')){tripBack=+b.dataset.back;updateTrip();paintRegion()}
 if(b.hasAttribute('data-fare')){tripStudent=+b.dataset.fare;updateTrip()}
 if(b.hasAttribute('data-scope'))regionFit(+b.dataset.scope);
});
document.addEventListener('change',e=>{if(e.target.id==='missed'){busLate=e.target.checked;updateTrip();$('#missed').focus({preventScroll:true})}if(e.target.id==='peak'){tripPeak=e.target.checked;updateTrip()}});
$('#doc').insertAdjacentHTML('beforeend','<h3>经深圳湾去南山</h3><p>'+ls([[bayRef.stop,'上环站点'],[bayRef.bus[0],'大巴去程'],[bayRef.bus[1],'回程票价'],[bayRef.schedule,'班次'],[bayRef.port,'旅检时间'],[bayRef.metro,'地铁接驳'],[bayRef.coach,'深圳口岸办']])+'</p><h3>新景楼放盘</h3><p>'+ls([[bldLinks[0],'千居近期帖'],[bldLinks[1],'历史租盘'],[bldLinks[2],'中原同栋租盘'],[support.leased,'28Hse 租出记录']])+'</p><h3>港深往返与学生八达通</h3><p>'+ls([[railLinks[0],'去落马洲'],[railLinks[1],'回港大'],[support.fare,'港铁票价 CSV'],[support.sz,'深圳地铁'],[support.port,'福田口岸'],[support.imm,'香港入境处'],[support.uni,'港大学生指南'],[support.note,'港铁申请条款'],[support.student,'线上办理']])+'</p><p>更新至 2026 年 12 月 28 日。线路图采用 OpenStreetMap 海岸线、道路、车站及轨道数据，部分区段以连线补足。香港与深圳分段导航，链接需联网。</p>');



const rc=$('#regionalScene'),rcx=rc.getContext('2d'),rpt=regionalData.pt;
const rPaths=a=>{let d=new Path2D();for(let v of a){d.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)d.lineTo(v[i],v[i+1])}return d};
const rLand=rPaths(regionalData.shore),rRoads=rPaths(regionalData.roads),rMinor=rPaths(regionalData.cities);
const rlines=regionalData.lines.map(x=>rPaths([x[1]]));
const rPointers=new Map();
let rScope=0,rX=0,rY=0,rZ=1,rStd=1,rW=0,rH=0,rD=1;
const rActive=()=>viaBay()?[7,tripBack?11:8,9,...(tripTo===2?[10]:[])]:[0,1,...(tripTo===0?[2,3]:[4,tripTo===1?5:6])];
const rPos=(x,y)=>[(x-rX)*rZ+rW/2,(y-rY)*rZ+rH/2];
const rAt=n=>rPos(...rpt[n]);
const rGate=()=>viaBay()?'深圳湾口岸':tripTo?'口岸10':'口岸4';
function regionFit(sc){
 if(tab!==3||!rc.clientWidth||!rc.clientHeight)return;
 rScope=sc;rW=rc.clientWidth;rH=rc.clientHeight;rD=Math.min(devicePixelRatio,2.5);
 rc.width=rW*rD;rc.height=rH*rD;
 let mob=rW<550||rH<525;
 let [left,top,right,base]=viaBay()?
 (sc===0?[tripTo===1?-6550:-8500,-3280,17000,24600]:sc===1?[13400,22800,16020,24500]:[tripTo===1?-6880:-8470,-3400,-5140,40]):sc===0?[tripTo===0?5000:tripTo===1?-6400:-8500,-4840,22200,24650]:
 sc===1?[13550,21300,18900,24800]:tripTo?[tripTo===1?-6550:-8440,-4970,6970,-1440]:[4930,-4390,6890,-1410];
 if(sc===0&&tripTo){left=-9200;right=22900;top=-5500;base=25300}
 let offx=mob?(sc===2?42:36):85,up=mob?85:112,bt=mob?86:122;
 rZ=rStd=Math.min((rW-2*offx)/(right-left),(rH-up-bt)/(base-top));
 rX=(left+right)/2;rY=(top+base)/2+(bt-up)/(2*rZ);
 all('[data-scope]').forEach((e,i)=>{e.classList.toggle('on',i===sc);e.setAttribute('aria-pressed',i===sc)});
 paintRegion()
}
function paintRegion(){
 if(tab!==3||!rW)return;
 const g=rcx,w=rW,h=rH,mini=w<550||h<525,active=rActive(),gate=rGate(),dest=tripDest[tripTo].station,change=viaBay()?'上环':tripTo?'岗厦北':'会展中心',home='新景楼';
 const compact=rZ<.04,endpoint=tripTo===0?'COCO Park':tripTo===1?'后海 · 万象城':'南山站';
 const front=tripBack?dest:home,end=tripBack?home:dest;
 const L=mini?4.2:5.6;
 g.setTransform(rD,0,0,rD,0,0);
 g.fillStyle='#eaf0ec';g.fillRect(0,0,w,h);
 g.save();g.translate(w/2-rX*rZ,h/2-rY*rZ);g.scale(rZ,rZ);
 g.beginPath();g.rect(-15430,-11800,45400,41090);g.clip();
 g.fillStyle='#bddfeb';g.fillRect(-15500,-12200,46200,43000);
 g.fillStyle='#e7efe7';g.fill(rLand,'evenodd');
 g.lineJoin='round';g.lineCap='round';g.lineWidth=1.05/rZ;g.strokeStyle='#9fc6c7';g.stroke(rLand);
 if(rZ>.012){
  g.globalAlpha=clamp((rZ-.012)*24,.14,1);g.lineWidth=clamp(rZ*12,.85,5)/rZ;g.strokeStyle='#fff';g.stroke(rMinor);
  g.lineWidth=clamp(rZ*6,.26,2.7)/rZ;g.strokeStyle='#d4dfd9';g.stroke(rMinor);g.globalAlpha=1
 }
 g.lineWidth=clamp(15*rZ,1.2,5)/rZ;g.strokeStyle='#ffffffc4';g.stroke(rRoads);
 g.lineWidth=clamp(6*rZ,.32,2.8)/rZ;g.strokeStyle='#cdd7d1';g.stroke(rRoads);
 g.restore();
 let [xlo,ylo]=rPos(-15400,-11800),[xhi,yhi]=rPos(29900,29290);
 const edge=(x,y,X,Y)=>{let a=g.createLinearGradient(x,y,X,Y);a.addColorStop(0,'#eaf0ec');a.addColorStop(1,'#eaf0ec00');g.fillStyle=a;g.fillRect(0,0,w,h)};
 let ed=clamp(3200*rZ,23,105);
 edge(xlo+1,0,xlo+ed,0);edge(xhi-1,0,xhi-ed,0);edge(0,ylo+1,0,ylo+ed);edge(0,yhi-1,0,yhi-ed);
 g.lineWidth=.6;g.strokeStyle='#6c99951b';g.beginPath();
 const pitch=[50,100,250,500,1000,2000,5000,10000,20000,50000].find(a=>a*rZ>70)*rZ;
 let [gx,gy]=rPos(0,0);for(let x=gx%pitch;x<w;x+=pitch){g.moveTo(x,0);g.lineTo(x,h)}for(let y=gy%pitch;y<h;y+=pitch){g.moveTo(0,y);g.lineTo(w,y)}g.stroke();
 const ft=(v,b=580)=>b+' '+v+'px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif';
 let used=[[0,0,mini?229:300,mini?56:71],[w-64,0,w,70],[w-64,h-145,w,h],[0,h-(mini?57:82),Math.min(w-49,mini?264:351),h],[0,h-20,w,h]];
 const hits=(box,more=0)=>used.some(([x,y,X,Y])=>box[2]+more>x&&box[0]-more<X&&box[3]+more>y&&box[1]-more<Y);
 g.save();g.translate(w/2-rX*rZ,h/2-rY*rZ);g.scale(rZ,rZ);g.lineJoin='round';g.lineCap='round';
 if(rScope===0&&tripTo){
  // The other crossing is shown in grey for comparison. Stops and the legend follow the selected route.
  const second=viaBay()?[0,1,4,tripTo===1?5:6]:[7,tripBack?11:8,9,...(tripTo===2?[10]:[])];
  g.strokeStyle='#768f97ba';g.lineWidth=(mini?2.1:3.2)/rZ;g.setLineDash([5/rZ,4/rZ]);for(let i of second)g.stroke(rlines[i]);
  const ids=viaBay()?['落马洲','口岸10']:['旅检楼','深圳湾口岸'];g.stroke(rPaths([ids.flatMap(id=>rpt[id])]));g.setLineDash([])
 }
 for(let pass=0;pass<2;pass++){
  for(let i of active){
   g.setLineDash(pass&&(i===8||i===11)?[9/rZ,6/rZ]:[]);g.strokeStyle=pass?tripColors[i]:'#fff';g.lineWidth=(L+(pass?0:3.6))/rZ;g.stroke(rlines[i])
  }
 }
 g.lineWidth=(L-.7)/rZ;g.strokeStyle='#955328';g.setLineDash([3.4/rZ,5/rZ]);g.stroke(rPaths([[...rpt[home],...rpt['香港大学']],...(viaBay()?[[...rpt['上环'],...rpt[bayStop()]],[...rpt['旅检楼'],...rpt[gate]]]:[[...rpt['落马洲'],...rpt[gate]]])]));g.restore();
 function circle(pt,v,fill,str,line=2){
  let [x,y]=pt;g.beginPath();g.arc(x,y,v,0,2*Math.PI);g.fillStyle=fill;g.fill();if(str){g.lineWidth=line;g.strokeStyle=str;g.stroke()}
 }
 const lead='#00675d',stop='#d3452e';
 const marks=[front,end,gate,'金钟','落马洲',change,'香港大学','上水','沙田','九龙塘','大埔墟','红磡','大学','大围','旺角东','上环','福民4','福民','岗厦','福田','车公庙','红树湾南',...active.flatMap(i=>regionalData.lines[i][0])];
 const shown=new Map(),allpoints=new Set([home,...active.flatMap(i=>regionalData.lines[i][0])]);
 for(let id of marks){
  if(!allpoints.has(id)||shown.has(id))continue;
  const [x,y]=rAt(id);if(x<-10||y<-10||x>w+10||y>h+10)continue;
  const last=id===end,first=id===front,key=last||first,hub=id===gate||id==='金钟'||id===change||id==='落马洲'||id==='香港大学';
  const color=last?stop:first?lead:hub?'#294552':tripColors[active.find(i=>regionalData.lines[i][0].includes(id))];
  if(Array.from(shown.values()).some(a=>Math.hypot(a.x-x,a.y-y)<(hub?10:mini?8:10)))continue;
  if(key)circle([x,y],mini?10:13,color+'36');
  const size=key?mini?6:8:hub?mini?4:5.5:mini?2.2:3;
  circle([x,y],size,key?color:'#fff',key?'#fff':color,key?2.2:1.9);
  shown.set(id,{x,y,key,hub,color,size});
  used.push([x-size-1,y-size-1,x+size+1,y+size+1])
 }
 g.textBaseline='middle';g.textAlign='center';g.lineJoin='round';
 for(let [id,{x,y,key,hub,color,size}] of shown){
  let tag=id==='福民4'?'福民':id===gate?(viaBay()?'深圳湾口岸':'福田口岸'):id===dest?(compact?endpoint:(tripTo===0?'购物公园 · COCO Park':endpoint)):id===home&&compact?'新景楼 · 港大站':id;
  let fs=key?mini?12:14:hub?mini?11.5:14:mini?10.5:12;
  let fat=key||hub;
  if(viaBay()&&compact&&id==='旅检楼')continue;if(viaBay()&&compact&&id===bayStop())continue;
  if(compact&&id===dest&&tripTo===1&&w<380)tag='后海';if(compact&&id==='香港大学')continue;if(id==='福田'&&rZ<.045)continue;
  g.font=ft(fs,key?670:hub?640:560);
  const ww=g.measureText(tag).width+(key?18:hub?12:5),hh=fs+(key?10:hub?8:4),dx=ww/2+size+5,dy=hh/2+size+6;
  const dirs={r:[dx,0],l:[-dx,0],u:[0,-dy],b:[0,dy],bl:[-dx,dy*.74],br:[dx,dy*.74],ur:[dx,-dy*.74],ul:[-dx,-dy*.74]};
  let pref=viaBay()&&id===dest&&compact?['l','u','ur','r','ul','b','bl','br']:viaBay()&&id===gate?['l','r','ul','ur','b','bl','br','u']:viaBay()&&id==='上环'?['r','u','ur','b','br']:id===home?['l','ul','bl','u','b','r']:id===dest?['l','u','b','bl','ul','r','br','ur']:id===gate?['r','br','b','l','ur']:id==='金钟'?['r','br','b','ur']:id==='落马洲'?['l','bl','br','r','b']:id===change?['r','u','ur','l','b']:id==='福民4'?['l','r','bl']:id==='香港大学'?['b','r','br','l']:['红磡','沙田','九龙塘','大学','上水','大埔墟','福民','岗厦'].includes(id)?['r','l','br','ur','u','b']:['u','b','l','r'];
  for(let pos of pref){
   let [u,v]=dirs[pos];u+=x;v+=y;
   if((pos==='u'||pos==='b')&&fat)u=clamp(u,ww/2+7,w-ww/2-7);
   const box=[u-ww/2,v-hh/2,u+ww/2,v+hh/2];
   if(viaBay()&&compact&&id==='人才公园')continue;if(!key&&compact&&!hub&&rZ<.013&&['福民4','福民','会展','岗厦','上环','西营盘','中环'].includes(id))break;
   if(box[0]<5||box[1]<5||box[2]>w-5||box[3]>h-5||hits(box,2))continue;
   used.push(box);
   if(fat){
    g.beginPath();g.roundRect(box[0],box[1],ww,hh,6);g.fillStyle=key?color:'#fffffff2';
    g.shadowColor='#18354924';g.shadowBlur=5;g.shadowOffsetY=2;g.fill();g.shadowBlur=0;g.shadowOffsetY=0
   }else{g.strokeStyle='#ffffffee';g.lineWidth=3;g.strokeText(tag,u,v)}
   g.fillStyle=key?'#fff':fat?'#143d49':'#294955';g.fillText(tag,u,v);
   break
  }
 }
 if(rScope===0&&tripTo){
  const [x,y]=rAt(viaBay()?'口岸10':'深圳湾口岸');
  const name=viaBay()?'福田口岸':'深圳湾口岸';
  g.font=ft(mini?10:12);const len=g.measureText(name).width+8,dy=mini?14:18;
  const tag=[[x,y+dy],[x+len/2+9,y],[x-len/2-9,y],[x,y-dy],[x+len/2,y+dy*1.8],[x-len/2,y+dy*1.8]];
  for(let [u,v] of tag){let box=[u-len/2,v-9,u+len/2,v+9];if(box[0]<2||box[2]>w-2||hits(box))continue;
   circle([x,y],mini?2.8:4,'#8d9f9f','#fff',1.5);g.strokeStyle='#f5faf7';g.lineWidth=3.5;g.strokeText(name,u,v);g.fillStyle='#55727a';g.fillText(name,u,v);used.push(box);break
  }
 }
 const names=[['深 圳',114.107,22.558],['香 港',114.103,22.389],['深 圳 湾',113.990,22.467,1],['大 屿 山',113.954,22.272],['九 龙',114.151,22.331],['香 港 岛',114.16,22.254],['元 朗',114.025,22.445],['荃 湾',114.113,22.37],['屯 门',113.976,22.394],['西 贡',114.263,22.384],['吐 露 港',114.222,22.442,1],['南 山 区',113.946,22.556],['福 田 区',114.036,22.554],['维 多 利 亚 港',114.156,22.295,1],['中 西 区',114.145,22.272],['皇 岗',114.071,22.529],['福 田',114.049,22.527]];
 for(let [name,lon,lat,blue]of names){
  if(!compact&&['香 港','深 圳'].includes(name))continue; if(name==='福 田'&&rZ<.04)continue;
  const [x,y]=rPos((lon-114)*102900,(22.5-lat)*110750);
  let fs=(name==='深 圳'||name==='香 港')?(mini?15:21):mini?11:14;
  g.font=ft(fs,580);let m=g.measureText(name).width/2,t=[x-m,y-fs*.6,x+m,y+fs*.6];
  if(x-m<5||y<14||x+m>w-5||y>h-20||hits(t,5))continue;
  g.fillStyle=blue?'#4a92a8':'#6a857e';g.fillText(name,x,y);used.push(t)
 }
 const legendLabels=['港岛线','东铁线','4 号线','1 号线','10 号线','11 号线','11 号线','港岛线','大巴示意','13 号线','11 号线','大巴示意'];
 let key=active.slice();if(tripBack)key.reverse();
 $('#rkey').innerHTML=key.map(k=>'<span><i style="background:'+tripColors[k]+'"></i>'+legendLabels[k]+'</span>').join('')+(rScope===0&&tripTo&&w>625?'<span><i style="border-top:2px dashed #7d939a;height:0"></i>另一条路线</span>':'');
 const scale=[1,2,5,10,20,50,100,200,500,1000,2000,5000,10000,20000].filter(n=>n*rZ<85).pop()||1;
 $('#rscale').textContent=scale<1000?scale+' m':scale/1000+' km';$('#rscale').style.setProperty('--bar',scale*rZ+'px')
}
function rZoom(f,x=rW/2,y=rH/2){
 const z=clamp(rZ*f,rStd*.83,Math.max(1.8,rStd*4));rX+=(x-rW/2)*(1/rZ-1/z);rY+=(y-rH/2)*(1/rZ-1/z);rZ=z;rPan(0,0)
}
function rPan(dx,dy){rX=clamp(rX-dx/rZ,-11500,25200);rY=clamp(rY-dy/rZ,-7600,26900);paintRegion()}
function rLocal(e){let a=rc.getBoundingClientRect();return[e.clientX-a.left,e.clientY-a.top]}
rc.onpointerdown=e=>{rc.setPointerCapture(e.pointerId);rPointers.set(e.pointerId,rLocal(e))};
rc.onpointercancel=rc.onpointerup=rc.onlostpointercapture=e=>rPointers.delete(e.pointerId);
rc.onpointermove=e=>{
 const p=rPointers.get(e.pointerId);if(!p)return;
 const q=rLocal(e),d=q[0]-p[0],v=q[1]-p[1];rPointers.set(e.pointerId,q);
 if(rPointers.size>1){const a=Array.from(rPointers.entries()).find(a=>a[0]!==e.pointerId)[1],dist=Math.hypot(p[0]-a[0],p[1]-a[1]);if(dist>5)rZoom(Math.hypot(q[0]-a[0],q[1]-a[1])/dist,(a[0]+p[0])/2,(a[1]+p[1])/2);rPan(d/2,v/2)}
 else rPan(d,v)
};
rc.addEventListener('wheel',e=>{e.preventDefault();rZoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-180,180)*.003),...rLocal(e))},{passive:false});
rc.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();rPan(({ArrowLeft:46,ArrowRight:-46})[e.key]||0,({ArrowUp:46,ArrowDown:-46})[e.key]||0)}else if('=+'.includes(e.key))rZoom(1.4);else if(e.key==='-')rZoom(1/1.4);else if(e.key==='Home')regionFit(rScope)};
$('#rf').onclick=()=>regionFit(rScope);$('#rp').onclick=()=>rZoom(1.4);$('#rm').onclick=()=>rZoom(1/1.4);
new ResizeObserver(()=>{if(tab===3&&(rc.clientWidth!==rW||rc.clientHeight!==rH))regionFit(rScope)}).observe(rc);
