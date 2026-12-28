const {useState}=React;
const {Button,Dialog,DialogTitle,DialogContent,DialogActions,ThemeProvider,createTheme}=MaterialUI;
const theme=createTheme({palette:{primary:{main:'#11675c'}},typography:{fontFamily:'"Inter","PingFang SC","Microsoft YaHei",sans-serif'},shape:{borderRadius:10}});
const meta=[
 ['COMP7108A','网络分析','本专业','#19675c','#e0f0ea',[['作业一',30],['作业二',30],['小组项目',40]]],
 ['COMP7310A','智能物联','本专业','#344f83','#e6edfb',[['持续评核',100]]],
 ['STAT8017B','数据挖掘','跨专业选修','#90581c','#f9ebd9',[['作业',30],['课堂笔试',40],['小组项目',30]]],
 ['FITE7414A','金融 AI','AIDT 专修','#754764','#f2e5ee',[['作业',40],['期末笔试',60]]],
 ['STAT7008B','数据编程','跨专业选修','#58662c','#edf0de',[['作业',40],['课程项目',60]]]
];
const weekdays='一二三四五六日';
const fmt=(iso)=>Number(iso.slice(5,7))+'/'+Number(iso.slice(8));
const courses=meta.map(([id,short,category,ink,wash,grades],index)=>({...DATA[id],id,short,category,ink,wash,grades,index}));
const byDate=Object.fromEntries(courses.flatMap(c=>c.dates.map((d,i)=>[d,{course:c,index:i}])));
function color(c){return {'--ink':c.ink,'--wash':c.wash}}
function SemesterCalendar({onSelect}){
 const first=Date.UTC(2027,0,1);
 const last=Date.UTC(2027,4,31);
 const dayMs=86400000;
 const offset=(new Date(first).getUTCDay()+6)%7;
 const totalDays=(last-first)/dayMs+1;
 const cellCount=Math.ceil((offset+totalDays)/7)*7;
 return <div className="semesterPanel">
   <div className="weekdayHead">{Array.from(weekdays,w=><div key={w} className="wd">周{w}</div>)}</div>
   <div className="grid semesterGrid">{Array.from({length:cellCount},(_,pos)=>{
     const stamp=first+(pos-offset)*dayMs;
     if(stamp<first||stamp>last)return <div key={stamp} className="empty" aria-hidden="true"/>;
     const date=new Date(stamp),iso=date.toISOString().slice(0,10);
     const month=date.getUTCMonth()+1, day=date.getUTCDate(), entry=byDate[iso];
     const monthStart=day===1;
     const inAssessment=month===5 && day>=3 && day<=25;
     return <div key={iso} className={'cell '+(inAssessment?'assessmentDay ':'')+(pos%7>4?'weekend ':'')+(monthStart?'monthStart':'')} id={monthStart?'month-'+month:undefined} data-date={iso}>
       <time className="dayNum" dateTime={iso}>{monthStart?<strong>{month}月1日</strong>:pos%7===0?month+'/'+day:day}</time>
       {inAssessment&&<a className="examMark" href="#assessment">{day===3?"考核期开始":day===25?"考核期结束":"考核期"}</a>}
       {entry&&<button className="event" style={color(entry.course)} onClick={()=>onSelect({...entry,date:iso})} aria-label={fmt(iso)+' '+entry.course.title+' 课次详情'}>
         <span className="longName">{entry.course.title}</span><span className="shortName">{entry.course.short}</span>
         <small className="fullTime">{entry.course.time}</small><small className="startTime">19:00</small>
       </button>}
     </div>
   })}</div>
 </div>
}
function Shell(){
 const [detail,setDetail]=useState(null);
 const exportIcs=()=>{const url=URL.createObjectURL(new Blob([ICS],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='2027香港第二学期课表.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)};
 return <ThemeProvider theme={theme}><header><div className="top"><a className="brand" href="#overview"><i aria-hidden="true">▦</i> 我的课表</a><nav><a href="#calendar">学期日历</a><a href="#assessment">考试安排</a><a href="#grading">评分</a><a className="mapLink" href="./map.html"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 5l6-2 8 3 6-2v15l-6 2-8-3-6 2zM8 3v15m8-12v15"/></svg>生活地图</a></nav></div></header>
 <main><section className="hero" id="overview"><div><div className="overline">香港大学 <b> / </b> 2026–27 学年 · 第二学期</div><h1>香港学期课表</h1><div className="heroSub">授课　2027.01.18 — 04.30</div><div className="facts"><strong>5</strong> 门课程 <span/> <strong>30</strong> 学分 <span/> <strong>54</strong> 次课</div></div><a className="dateCard" href="#assessment"><span>学期考核期</span><strong>05.03 — 05.25</strong><small>MSc(CompSc) · 香港时间</small></a></section>
 <section id="calendar" className="section"><div className="sectionHead"><div><h2>学期日历</h2><span className="calMeta">2027 年 1–5 月 · 香港时间 · 选课申请待审批</span></div><Button size="small" variant="outlined" onClick={exportIcs}>下载日历 .ics</Button></div>
 <div className="calendarLayout"><aside className="months" aria-label="跳转月份">{[1,2,3,4,5].map(m=><a key={m} href={'#month-'+m}><b>{String(m).padStart(2,'0')}</b><span>月</span></a>)}</aside><SemesterCalendar onSelect={setDetail}/></div></section>
 <section id="assessment" className="section"><div className="sectionHead"><h2>考试安排</h2><span>核对日期　2026.12.04</span></div>
 <div className="exams"><div className="period"><h3>MSc(CompSc) 考核期</h3><strong>5 月 3 日 — 25 日</strong><p>学院预计在 3 月下旬公布详细考试表。届时可在 HKU Portal → SIS Menu → Timetables → Examination Timetables 查看日期、时间和试场。</p><a href="https://calendar.hku.hk/dates-of-semesters-2026-2027/">港大校历</a> · <a href="https://moodle.hku.hk/mod/forum/discuss.php?d=1082279">学院公告</a> · <a href="https://exam.hku.hk/a1_examinfo.php">考试处</a></div>
 <div className="examList">{[
 ['FITE7414A','期末笔试','60%','具体场次待考试表公布'],
 ['COMP7310A','线下期中考试及展示','分项未公布','具体日期以课程通知为准'],
 ['STAT8017B','课堂笔试','40%','具体课次以课程通知为准']
 ].map(([code,label,weight,note])=><div key={code}><small>{code}</small><strong>{label} · {weight}</strong><span>{note}</span></div>)}</div></div></section>
 <section className="section"><div className="sectionHead"><h2>每周安排</h2><span>香港时间 · 周末无课</span></div><div className="weekCards">{courses.map(c=><article key={c.id} className="weekCard" style={color(c)}><div className="dayLine"><b>周{weekdays[c.index]}</b><small>{c.category}</small></div><span className="code">{c.id}</span><h3>{c.title}</h3><div className="cardTime">{c.time}</div></article>)}</div></section>
 <section id="grading" className="section"><div className="sectionHead"><h2>考核形式与占比</h2><span>各项占课程总成绩的比例</span></div><div className="grades">{courses.map(c=><article className="grade" key={c.id} style={color(c)}><div className="gradeName"><span className="code">{c.id}</span><h3>{c.title}</h3></div><div><div className="labels">{c.grades.map(([s,p])=><span key={s}>{s} <b>{p}%</b></span>)}</div><div className="bar" aria-hidden="true">{c.grades.map(([s,p],i)=><i key={s} style={{width:p+'%',opacity:1-i*.22}}/>)}</div>{c.index===1&&<p>含实验、小测、个人及小组作业。班级页另列线下期中考试和展示，各项占比未公布。</p>}{c.index===4&&<p>大纲未区分个人与小组占比。</p>}</div><a className="source" href={c.url} target="_blank" rel="noreferrer">课程页</a></article>)}</div></section></main>
 <Dialog open={!!detail} onClose={()=>setDetail(null)} fullWidth maxWidth="xs" aria-labelledby="course-dialog-title">{detail&&<><DialogTitle id="course-dialog-title">{detail.course.title}</DialogTitle><DialogContent><div className="detailMeta">{detail.course.id} · {detail.course.category}</div><p>2027 年 {Number(detail.date.slice(5,7))} 月 {Number(detail.date.slice(8))} 日（周{weekdays[detail.course.index]}）</p><b>{detail.course.time} · 香港时间</b><p>第 {detail.index+1} 次课，共 {detail.course.dates.length} 次</p><div className="dialogGrades">{detail.course.grades.map(([label,pct])=><span key={label}>{label} {pct}%</span>)}</div></DialogContent><DialogActions><Button onClick={()=>setDetail(null)}>关闭</Button></DialogActions></>}</Dialog></ThemeProvider>
}
ReactDOM.createRoot(document.getElementById('root')).render(<Shell/>);
