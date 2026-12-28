$('#fullFind').onclick=()=>{if(map.classList.contains('full'))full();window.scrollTo(0,0);finder.open()};
if(window.visualViewport)window.visualViewport.addEventListener('resize',()=>$('#findDrop').style.setProperty('--available',Math.max(150,window.visualViewport.height-116)+'px'));
$('#freeMap').onclick=()=>{
 const o=atlas.spots.find(p=>p.name===(tripTo===1?'后海 · 深圳湾万象城':tripTo===2?'南山站':'福田 COCO Park'));
 openTab(0);atlas.jump(o)
};
realLinks(P.home);panel();size();new ResizeObserver(size).observe(map);
function entry(){
 if(location.hash.startsWith('#q=')){
  let text;try{text=decodeURIComponent(location.hash.slice(3)).slice(0,100)}catch{return}
  if(!text)return;
  const first=finder.find(text)[0];
  if(first)finder.choose(first);else{finder.setName(text);finder.open()}
  return
 }
 const direct={'#cities':'港深全图','#hk':'香港','#sz':'深圳','#hku-area':'新景楼'}[location.hash];
 if(direct){planner.close();if(tab!==0)openTab(0);atlas.jump(direct);return}
 const t={'#rent':2,'#shenzhen':3,'#nearby':1,'#hku':0,'#octopus':3,'#nanshan':3,'#bay':3,'#nanshan-station':3}[location.hash];
 if(t===3&&location.hash!=='#octopus'){tripTo=location.hash==='#shenzhen'?0:location.hash==='#nanshan-station'?2:1;portChoice=location.hash==='#bay'?1:0}
 if(t!=null)openTab(t);
 if(location.hash==='#octopus')octoGuide();
}
entry();window.addEventListener('hashchange',entry);
