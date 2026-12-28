$('#freeMap').onclick=()=>{
 const o=atlas.spots.find(p=>p.name===(tripTo===1?'后海 · 深圳湾万象城':tripTo===2?'南山站':'福田 COCO Park'));
 openTab(0);atlas.jump(o)
};
realLinks(P.home);panel();size();new ResizeObserver(size).observe(map);
function entry(){
 const direct={'#cities':'港深全图','#hk':'香港','#sz':'深圳','#hku-area':'新景楼'}[location.hash];
 if(direct){if(tab!==0)openTab(0);atlas.jump(direct);return}
 const t={'#rent':2,'#shenzhen':3,'#nearby':1,'#hku':0,'#octopus':3,'#nanshan':3,'#bay':3,'#nanshan-station':3}[location.hash];
 if(t===3&&location.hash!=='#octopus'){tripTo=location.hash==='#shenzhen'?0:location.hash==='#nanshan-station'?2:1;portChoice=location.hash==='#bay'?1:0}
 if(t!=null)openTab(t);
 if(location.hash==='#octopus')octoGuide();
}
entry();window.addEventListener('hashchange',entry);
