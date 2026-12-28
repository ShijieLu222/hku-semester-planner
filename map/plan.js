const planner=(()=>{
 const wrap=$('#journey'),tools=$('#planTools');
 const escape=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const coord=p=>atlas.project(...p),destLL=()=>[dest.lon,dest.lat];
 const time=(a,b)=>a===b?a:a+'–'+b;
 const duration=p=>p.steps.length?time(p.lo,p.hi)+' 分钟':'待核实';
 const cost=p=>p.steps.length?'HK$'+p.hk.toFixed(2)+(p.gate?' + ¥'+p.cn:''):'费用待核实';
 const summary=p=>p.partial?'仅部分行程 · '+p.name:p.gate?'单程估算 · 港币 + 人民币':'单程估算 · '+p.name;
 let dest=null,choices=[],ix=0,student=false,peak=false,fullTrip=false,oldTab=0,activeStep=-1;
 const paint=()=>{
  const p=choices[ix],sz=!!p.gate;
  const opt=(v,str)=>'<button type="button" data-ticket="'+v+'" aria-pressed="'+(+student===v)+'">'+str+'</button>';
  const compare=sz?'<div class="compareGates">'+choices.map((q,n)=>'<button data-choice="'+n+'" aria-pressed="'+(n===ix)+'"><b>'+q.gate+'</b><span>'+duration(q)+'</span><small>'+cost(q)+'</small></button>').join('')+'</div>':'';
  wrap.innerHTML='<div class="journeyHead"><div><small>'+ico('pin')+' 从新景楼出发　·　'+escape(dest.city)+' '+escape(dest.area)+'</small><h2>'+escape(dest.name)+'</h2></div><button id="stopPlan" aria-label="返回生活地图" class="iconbtn">'+ico('close')+'</button></div>'+
   '<div class="journeyHero"><small>'+escape(summary(p))+'</small><div><strong>'+duration(p)+'</strong> <b>'+cost(p)+'</b></div></div>'+
   (p.name==='步行'?'':'<div class="ticketRow"><div>'+opt(0,'成人')+opt(1,'学生八达通')+'</div>'+(sz?'<label><input type="checkbox" id="rush" '+(peak?'checked':'')+'>高峰过关</label>':'<small>港铁票种</small>')+'</div>')+
   compare+
   '<div class="journeyActions"><button class="action" data-fitplan="all">'+ico('map')+'看全程</button>'+link(p.nav,escape(p.navText||'打开导航')+' ↗','action light')+(sz?link(p.amap,'深圳段 ↗','action light'):'')+'</div>'+
   '<div class="jrow"><h3>分段路线</h3><small>点选查看地图</small></div>'+
   '<ol class="instructions">'+p.steps.map((s,i)=>'<li style="--leg:'+s.color+'"><button data-leg="'+i+'" aria-pressed="'+(i===activeStep)+'"><em>'+(i+1)+'</em><span><b>'+escape(s.title)+'</b><small>'+escape(s.detail)+'</small></span><time>'+time(...s.t)+' 分</time></button></li>').join('')+'</ol>'+
   '<div class="routeFine">'+p.notes.map(n=>'<p>'+escape(n)+'</p>').join('')+
   '<p>路线按站点连线示意，虚线表示步行、过关或道路接驳。时间和费用为估算。请在出发前核对班次和票价，跨境时另请核对通关时间。</p>'+
   (dest.kind==='地区中心'||dest.kind==='街道'?'<p>按所选地区或道路的代表点计算。可点地图改选具体门牌。</p>':'')+
   '<div class="row"><button id="returnGuide">返回生活地图</button><button id="method">估算依据 ↗</button></div></div>';
  redraw()
 };
 function showMap(){
  if(small()&&!map.classList.contains('full')&&map.getBoundingClientRect().top<0)map.scrollIntoView({block:'start',behavior:'instant'})
 }
 function look(which,scroll=true){
  if(!dest)return;
  hideCard();atlas.closeMenu();atlas.clear();snap=false;angle=0;tilt=.58;
  const p=choices[ix];
  fullTrip=which==='all';
  activeStep=typeof which==='number'?which:-1;
  all('[data-leg]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.leg===activeStep)));
  if(scroll)showMap();
  if(which==='end'){
   const s=W<520 ? .78 : 1.1,[x,y]=coord(destLL());setView(x,y-15/s,s)
  }else{
   const pts=(fullTrip?[journeys.home,...p.steps.flatMap(s=>s.coords),destLL()]:p.steps[which].coords).map(coord);
   const xx=pts.map(t=>t[0]),yy=pts.map(t=>t[1]),xl=Math.min(...xx),xr=Math.max(...xx),yt=Math.min(...yy),yb=Math.max(...yy);
   const top=small()?130:164,bottom=small()?85:103,w=Math.max(160,W-(small()?126:214));
   const z1=clamp(Math.min(w/(xr-xl||1),Math.max(105,H-top-bottom)/(yb-yt||1)),atlas.minScale(),1.8);
   setView((xl+xr)/2+6/z1,(yt+yb)/2-(top-bottom)/2/z1,z1)
  }
  tools.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.fitplan===which)))
 }
 function close(clear=true){
  if(!dest)return;
  dest=null;activeStep=-1;choices=[];wrap.hidden=tools.hidden=true;document.body.classList.remove('planning');
  if(clear)finder.setName('');
  redraw()
 }
 function back(){
  const t=oldTab;close();openTab(t);if(small())window.scrollTo(0,0)
 }
 function recalc(auto=false){
  choices=journeys.plan(dest,student,peak);
  if(auto)ix=choices.length===2&&choices[1].lo+choices[1].hi<choices[0].lo+choices[0].hi?1:0;
  paint()
 }
 function choose(place){
  if(!place.city)return;
  if(!dest){oldTab=tab;student=!!tripStudent;peak=!!tripPeak}
  if(map.classList.contains('full'))full();
  if(tab===3)openTab(0);
  finder.setName(place.name);hideCard();atlas.clear();dest=place;activeStep=-1;
  document.body.classList.add('planning');wrap.hidden=tools.hidden=false;
  recalc(true);$('aside').scrollTop=0;if(small())window.scrollTo(0,0);look('end',false);
 }
 function change(i){ix=i;activeStep=-1;paint();look('all',true)}
 function clicked(e){
  const b=e.target.closest('button');if(!b)return;
  if(b.id==='stopPlan'||b.id==='returnGuide'){back();return}
  if(b.id==='method'){$('#sources').showModal();$('#routeBasis').scrollIntoView({block:'start'});return}
  if('ticket' in b.dataset){student=!!+b.dataset.ticket;tripStudent=+student;recalc()}
  if('choice' in b.dataset)change(+b.dataset.choice);
  if('fitplan' in b.dataset)look(b.dataset.fitplan);
  if('leg' in b.dataset)look(+b.dataset.leg)
 }
 wrap.onclick=tools.onclick=clicked;
 wrap.onchange=e=>{if(e.target.id==='rush'){tripPeak=peak=e.target.checked;recalc()}};
 $('#card').addEventListener('click',e=>{
  if(!e.target.closest('[data-planhere]')||!selected)return;
  const p=P[selected],name=$('#card h3')?.textContent||p.name;
  const a=finder.make(name,...atlas.location(p.x,p.y),'','选点');
  if(p.id!=='pick')a.campus=p.id;
  if(!a.city){const c=$('#card .info');if(c)c.textContent='当前选点不在港深可规划范围内。请改选陆上的地点。';return}
  choose(a)
 });
 function draw(){
  if(!dest)return;
  const p=choices[ix],w=small()?4:5;
  ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  for(const [i,l] of p.steps.entries()){
   if(l.coords.length<2)continue;
   const line=new Path2D();
   l.coords.forEach((o,j)=>{const t=coord(o);j?line.lineTo(...t):line.moveTo(...t)});
   ctx.globalAlpha=activeStep!==-1&&i!==activeStep ? .42 : 1;
   ctx.setLineDash([]);stroke(line,'#ffffffde',(w+3.6)/z);
   if(l.dotted)ctx.setLineDash([6/z,6/z]);stroke(line,l.color,w/z)
  }
  ctx.restore()
 }
 function labels(){
  if(!dest)return;
  if($('#card').hidden)boxes.push([0,H-91,small()?180:227,H]);
  const p=choices[ix];ctx.save();
  function spot(point,t,col,large){
   const [x,y]=pt(...coord(point));
   if(x<0||x>W||y<0||y>H)return;
   ctx.fillStyle=col;ctx.lineWidth=large?3:2;ctx.strokeStyle='white';ctx.beginPath();ctx.arc(x,y,large?7.5:4.5,0,Math.PI*2);ctx.fill();ctx.stroke();
   if(!large)return;
   t=t.length>16?t.substr(0,15)+'…':t;
   ctx.font='640 '+(small()?12:13)+'px -apple-system,"PingFang SC",sans-serif';
   const w=Math.ceil(ctx.measureText(t).width)+18,mid=clamp(x-w/2,5,W-w-5);
   const options=[[mid,y-46],[mid,y+15],[x+15,y-14],[x-w-15,y-14]];
   const anchor=options.find(([a,b])=>fits([a,b,a+w,b+27],0));
   boxes.push([x-10,y-10,x+10,y+10]);
   if(!anchor)return;
   const [left,top]=anchor,b=[left,top,left+w,top+27];
   ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(left,top,w,27,7);ctx.fill();
   ctx.fillStyle='white';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,left+w/2,top+13.5);boxes.push(b)
  }
  for(const s of p.steps)if(s.coords.length)spot(s.coords[0],'',s.color,false);
  spot(destLL(),dest.name,'#006a61',true);
  if(Math.hypot(...coord(destLL()))*z>33)spot(journeys.home,'新景楼','#d94e31',true);
  ctx.restore()
 }
 $('#doc').insertAdjacentHTML('beforeend','<h3 id="routeBasis">地点搜索与出行估算</h3><p>本地地名和线路坐标取自 © OpenStreetMap contributors（ODbL 1.0，2026-12-28），部分景点取入口或车站。输入联想在本机完成。点联网查找或无本地结果时提交查询，可能会将关键词发给香港地址搜寻服务及 Photon。坐标使用 WGS84。</p><p>香港段采用港铁公开八达通票价及估计车程。港铁较远时，按运输署 2026-12-21 数据估算工作日日间直达或转一程的巴士、渡轮等，候车通常取班距的一半。学生选项只调整适用的港铁票价。步行按直线距离加绕行余量，再按每分钟 61–82 米折算。</p><p>跨境按福田铁路或上环直通巴，普通通关预留 15–30 分钟，高峰 45–60 分钟。深圳地铁依据线路里程估算普通车厢票价，出租车按日间起步价及里程估算。可选路线未涵盖所有交通方式，路况、班次与排队时间均非实时。</p><p>'+ls([['https://www.openstreetmap.org/copyright','OpenStreetMap'],['https://github.com/komoot/photon','Photon'],['https://www.als.gov.hk/','香港地址搜寻'],['https://data.gov.hk/sc-data/dataset/mtr-data-routes-fares-barrier-free-facilities','港铁车费'],['https://data.gov.hk/sc-data/dataset/hk-td-tis_11-pt-headway-en','香港运输署班次'],['https://www.szmc.net/shentieyunying/yunyingfuwu/chengchezhiyin/','深圳地铁'],['https://www.sz.gov.cn/ztfw/jtly/wyc_184756/ggjtcx/czccx/','深圳出租车']])+'</p>');
 return {get active(){return !!dest},choose,close,draw,labels}
})();
