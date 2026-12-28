// Door-to-door journey estimates. All point arrays are [longitude, latitude] in WGS84.
const journeys=(()=>{
 const home=[origin[1],origin[0]],c2=atlas.location(P.c2.x,P.c2.y);
 const xy=p=>[p.lon,p.lat],station=code=>hkRail.stations.find(p=>p.code===code);
 const hku=xy(station('HKU')),distance=(a,b)=>Math.hypot((a[0]-b[0])*102950,(a[1]-b[1])*110820);
 const points=a=>{let r=[];for(let i=0;i<a.length;i+=2)r.push(atlas.location(a[i],a[i+1]));return r};
 const regional=n=>{let r=[],a=regionalData.lines[n][1];for(let i=0;i<a.length;i+=2)r.push([114+a[i]/102900,22.5-a[i+1]/110750]);return r};
 const geo=p=>p[1].toFixed(6)+','+p[0].toFixed(6);
 const google=(p,q,mode='transit')=>webmap+'dir/?api=1&origin='+geo(p)+'&destination='+geo(q)+'&travelmode='+mode;
 // AMap navigation links expect GCJ-02 coordinates.
 function gcj([lon,lat]){
  const x=lon-105,y=lat-35,pi=Math.PI,f=x=>Math.sin(x*pi);
  const a=(20*f(6*x)+20*f(2*x))*2/3;
  const dy=-100+2*x+3*y+.2*y*y+.1*x*y+.2*Math.sqrt(Math.abs(x))+a+(20*f(y)+40*f(y/3)+160*f(y/12)+320*f(y/30))*2/3;
  const dx=300+x+2*y+.1*x*x+.1*x*y+.1*Math.sqrt(Math.abs(x))+a+(20*f(x)+40*f(x/3)+150*f(x/12)+300*f(x/30))*2/3;
  const e=.00669342162296594323,r=6378245,c=1-e*Math.sin(lat*pi/180)**2;
  return [(lon+dx*Math.sqrt(c)*180/(pi*r*Math.cos(lat*pi/180))).toFixed(6),(lat+dy*c**1.5*180/(pi*r*(1-e))).toFixed(6)].join(',')
 }
 function amap(a,b,x,y,mode='bus'){
  const item=(p,n)=>gcj(p)+','+encodeURIComponent(n.replace(/,/g,' '));
  return 'https://uri.amap.com/navigation?from='+item(a,x)+'&to='+item(b,y)+'&mode='+mode+'&policy=0&src=HKUmap&callnative=1'
 }
 const suffix=name=>name.endsWith('站')?name:name+'站';
 const walkColor='#617c81',railColors=['#1469aa','#008475','#8f5298','#c76a25'];
 const measure=m=>m>=1000?(m/1000).toFixed(1)+' 公里':Math.round(m/10)*10+' 米';
 const walkRange=m=>m<15?[0,0]:[Math.max(1,Math.ceil(m/82)),Math.max(2,Math.ceil(m/61))];
 function plan(name){
  const p={name,steps:[],lo:0,hi:0,hk:0,cn:0,notes:[],partial:false};
  p.add=(title,detail,t,coords,color=walkColor,dotted=false)=>{
   if(!Array.isArray(t))t=[t,t];p.lo+=t[0];p.hi+=t[1];
   p.steps.push({title,detail,t,coords,color,dotted})
  };
  return p
 }
 function hkLast(p,from,end,m,detail=''){
  if(m>=20)p.add('步行到目的地',detail||'约 '+measure(m)+'，按可通行的出口和人行道走。',walkRange(m),[from,end],walkColor,true)
 }
 function rideHK(p,r,student){
  if(!r?.legs.length)return;
  p.add('新景楼 → 香港大学站 C2','沿皇后大道西向西，转入卑路乍街。',[2,3],[...points(R[0][0]),hku],walkColor,true);
  r.legs.forEach((l,i)=>{
   const change=l.line==='步行';
   const detail=change?'跟随站内换乘标志步行。':l.line+' · 往'+l.toward+'方向 · '+l.stops+' 站'+(l.wait?'，含约 '+l.wait+' 分钟'+(i?'换乘候车':'进站候车'):'');
   const last=i===r.legs.length-1;
   p.add(l.from+' → '+l.to,detail+(last?'，含出站时间。':''),l.minutes+l.wait+(last?2:0),l.path,change?walkColor:railColors[i%4],change)
  });
  p.hk=student?r.student:r.adult;
  if(r.note&&!r.far)p.notes.push(r.note)
 }
 function hk(dest,student){
  const end=xy(dest),d=distance(home,end),r=hkRail.route(end,dest.name),p=plan('港铁');
  const campus=dest.campus;
  const west=campus==='west'||campus==='c1',east=['east','library','main','meng','a2'].includes(campus)||dest.name==='香港大学';
  if((d<1050||east||west||r?.code==='HKU'&&d<1540)&&!r?.far){
   p.name='步行';p.nav=google(home,end,'walking');
   if(d<20)p.add('已在新景楼附近','目的地与起点重合。',0,[home,end]);
   else if(west||east){
    const i=west?0:1,lines=R[i].slice(0,['c1','a2'].includes(campus)?2:3),pts=lines.flatMap(points);
    const m=lines.reduce((n,a)=>n+length(a),0)+distance(pts.at(-1),end);
    const extra=dest.name==='香港大学'?0:Math.round(Math.max(0,m-655)/75);
    p.add(west?'经 C2 → C1 进百周年校园':'经 B2 → A2 前往港大本部','约 '+measure(m)+'。走香港大学站闸外通道，搭升降机上天桥，无需过闸。',[10+extra,15+extra],pts.concat([end]),'#007d71',true);
    p.nav=google(home,west?c2:atlas.location(P.b2.x,P.b2.y),'walking');p.navText='导航到进站口'
   }else{
    const m=campus==='c2'?Math.round(length(R[0][0])):d*1.3;
    p.add('新景楼 → '+dest.name,'估计步行约 '+measure(m)+'，请按人行道、过街处和升降机指引走。',campus==='c2'?[2,3]:walkRange(m),campus==='c2'?points(R[0][0]):[home,end],'#007d71',true)
   }
   return [p]
  }
  p.nav=google(home,end);
  const s=(r?.far||r?.walk>1050||!r)&&typeof surface!=='undefined'?surface.route(end):null;
  if(s){
   rideHK(p,s.rail,student);p.name=(s.rail?.legs.length?'港铁 + ':'')+s.line;
   p.add((s.rail?.legs.length?s.rail.station+'站':'新景楼')+' → '+s.from,'步行约 '+measure(s.access)+' 前往上车点。',walkRange(s.access),[s.rail?.legs.length?s.rail.end:home,s.start],walkColor,true);
   p.add(s.from+' → '+s.to,s.line+' · HK$'+s.fare.toFixed(2)+'，含候车。',s.minutes,s.points,'#bd642c');
   p.hk+=s.fare;p.notes.push(s.note);hkLast(p,s.end,end,s.walk);
  }else if(r){
   rideHK(p,r,student);
   if(r.far){
    p.partial=true;p.name='仅计至'+r.station+'站';
    p.notes.push(r.note||'终点较远，末段需另查。');
    p.notes.push('未计末段时间与费用，请用导航核实接驳。')
   }else hkLast(p,r.end,end,r.walk)
  }else{p.partial=true;p.name='需核实接驳';p.notes.push('此处没有足够的交通资料，请打开导航查班次。')}
  return [p]
 }
 function shenzhen(dest,student,peak,bay){
  const gate=bay?'深圳湾口岸':'福田口岸',p=plan(gate),end=xy(dest);
  const destRail=szRail.route(gate,...end);
  const {legs,points:track,ride,walk,fare}=destRail,start=track[0],out=track.at(-1);
  const gatePoint=bay?[113.945354,22.506033]:[114.06405,22.51842],near=distance(gatePoint,end)<410;
  const boundary=peak?[45,60]:[15,30],coach=regional(8);
  p.gate=gate;p.bay=bay;p.nav=bay?bayRef.bus[0]:google(home,xy(station('LMC')));
  p.navText=bay?'查直通巴班次':'香港段导航';
  p.amap=amap(start,end,gate+'地铁站',dest.name,near?'walk':'bus');
  p.add('新景楼 → 香港大学站 C2','步行约 2–3 分钟到 C2，另含进站和候车。',[8,13],[...points(R[0][0]),hku],walkColor,true);
  if(bay){
   p.hk=(student?station('SHW').student:station('SHW').adult)+60;
   p.add('香港大学 → 上环','港岛线往柴湾，坐 2 站。',4,regional(7),railColors[0]);
   p.add('上环 E4 → 永安百货','德辅道中 211 号附近，步行 4–7 分钟，提前 15 分钟候车。',[19,22],[xy(station('SHW')),coach[0]],walkColor,true);
   p.add('上环 → 深圳湾口岸','直通巴士 · 按 HK$60 预算。出行前确认班次与上车点。',65,coach,'#b86227',true);
   p.notes.push('按赶上预订巴士计算，错过班次和堵车另加时间。')
  }else{
   p.hk=student?station('LMC').student:station('LMC').adult;
   p.add('香港大学 → 金钟','港岛线往柴湾，坐 4 站。',8,regional(0),railColors[0]);
   p.add('金钟 → 落马洲','转东铁线往落马洲，含换乘候车。请看清列车终点。',54,regional(1),railColors[1]);
  }
  p.add(bay?'深圳湾口岸过关':'落马洲 → 福田口岸',peak?'高峰预留，实际以现场排队为准。':'含步行与两地出入境手续。',boundary,[bay?coach.at(-1):xy(station('LMC')),gatePoint],'#ad7341',true);
  if(near||!legs.length){
   hkLast(p,gatePoint,end,near?distance(gatePoint,end)*1.25:walk);return p
  }
  const ten=!bay&&legs[0].line==='10号线';
  p.add(gate+'进站','步行至'+legs[0].line+'，含安检和候车。',ten?[7,12]:[5,10],[gatePoint,start],walkColor,true);
  for(let i=0;i<legs.length;i++){
   const l=legs[i];
   p.add(l.from+' → '+l.to,l.line+' · 往'+l.via+'方向 · '+l.stops+' 站'+(i?'，含换乘。':'。'),l.minutes,l.points,railColors[(i+2)%4])
  }
  p.cn=fare;
  p.notes.push('深圳地铁约 '+destRail.km+' 公里，普通车厢约 ¥'+fare+'。');
  if(dest.name==='深圳宝安国际机场 T3')p.notes.push('按机场地铁站计算，前往值机柜台另留时间。');
  if(walk>1650){
   const km=destRail.straight*1.4/1000;
   const taxi=Math.ceil(10+Math.max(km-2,0)*2.6+Math.max(0,km-25)*.78+Math.max(0,km-50)*.78);
   p.cn+=taxi;
   p.add(suffix(destRail.station)+' → 目的地','建议换乘出租车，按约 '+km.toFixed(1)+' 公里估算，约 ¥'+taxi+'。',[Math.ceil(km*1.8)+4,Math.ceil(km*3.3)+10],[out,end],'#aa6a2a',true);
   p.notes.push('已计白天打表里程估价，未计等候、路桥、附加费或夜间加价。')
  }else{
   const fixed=distance(end,[114.048977,22.536334])<55?[5,5]:distance(end,[113.939105,22.519029])<65?[5,10]:distance(end,[113.918703,22.527154])<55?[3,5]:null;
   const t=fixed||walkRange(walk).map((m,i)=>m+(i?4:2));
   p.add(suffix(destRail.station)+' → 目的地','出站'+(walk>=45?'后步行约 '+measure(walk):'，跟随地面出口指引')+'。',t,[out,end],walkColor,true)
  }
  return p
 }
 return {plan:(dest,student,peak)=>dest.city==='深圳'?[shenzhen(dest,student,peak,false),shenzhen(dest,student,peak,true)]:hk(dest,student),google,home}
})();
