'use strict'
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const tr=(en,cn)=>zh?cn:en
const copy=(q,text)=>$(q).textContent=text
let zh=false, slide=0, view=0, example=0
const localize=all('[data-zh]').map(el=>[el,el.textContent])
const menu=open=>{
  $('#nav').classList.toggle('open',open)
  $('#menu').setAttribute('aria-expanded',open)
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const links=all('nav a')
function track(){
  $('header').classList.toggle('solid',scrollY>20)
  const active=links.filter(a=>$(a.hash).getBoundingClientRect().top<145).pop()
  links.forEach(a=>a.classList.toggle('active',a===active))
}
window.addEventListener('scroll',track,{passive:true})
track()

const slides=[
 ['benchboard-wide.jpg','#hardware',['See the signal.','Find the fault.','LinkGuard helps AI data center teams decide where to check first when a fiber link degrades.','Explore hardware'],['看见光的变化。','找准排查方向。','LinkGuard 脉联卫士对比光纤两端的读数，帮助 AI 数据中心运维团队判断故障发生后先查哪里。','探索电路设计']],
 ['tap-wide.jpg','#experiments',['One percent.','At what cost?','Does the extra reading justify the signal loss? See how we set up the optical bench.','Visit the bench'],['分出百分之一。','代价是多少？','分光器可以提供独立的测量通道。新增的光损耗是否值得，还需要通过实验回答。','查看实验记录']],
 ['fiber-wide.jpg','#science',['One fiber.','Two readings.','A weaker signal at the receiver could start at the transmitter. Compare both ends.','Compare signals'],['一条光纤。','两端读数。','接收功率下降，原因可能出在发射端。把两端数据放在一起，再决定先检查哪一处。','对比双端信号']]
]
function renderSlide(){
 const [file,href,en,cn]=slides[slide]
 const [first,last,body,button]=tr(en,cn)
 const img=$('.heroimg')
 if(!img.src.endsWith(file)){
  const next=new Image()
  next.className='heroimg'
  next.alt=''
  next.onload=()=>{if(slides[slide][0]===file)img.replaceWith(next)}
  next.src='assets/'+file
 }
 copy('#line1',first);copy('#line2',last);copy('#deck',body);copy('#explore span',button)
 $('#explore').href=href;copy('#idx','0'+(slide+1))
}
$('#next').onclick=()=>{slide=(slide+1)%3;renderSlide()}
$('#prev').onclick=()=>{slide=(slide+2)%3;renderSlide()}

const views=[
 ['assembly-wide.jpg','photo','AxonGuard · Assembled prototype','AxonGuard · 原型板实拍',[
 [25,44,'ESP32-S3 controller','The metal shield carries the module ID. The controller collects the board’s sensor readings.','ESP32-S3 主控','金属屏蔽罩印有模块型号，主控负责汇集板上传感读数。'],
 [57,24,'Analog front ends','Four similar amplifier circuits sit beside their resistors and capacitors.','模拟前端','四组相似的放大电路分布在板上，每一组都配有电阻与电容。'],
 [70,44,'Signal routing','Traces from the four channels converge near the central chip. Follow them in the PCB layout.','信号走线','四组电路的走线向中央芯片汇集，可以切换到布线图追踪路径。'],
 [34,77,'Power section','The regulator and nearby capacitors sit next to the controller.','电源区域','稳压器及周边电容靠近主控模块。']]],
 ['routing.png','layout','AxonGuard · PCB routing design','AxonGuard · PCB 布线设计',[
 [23,42,'Controller footprint','The pad labels around U2 identify the pins that connect the controller to the rest of the board.','主控封装','U2 周边的焊盘标签标出主控与其他电路连接的引脚。'],
 [55,23,'Repeated channels','U5, U4, U1 and U3 each have their own group of resistors and capacitors.','重复通道','U5、U4、U1、U3 分别对应一组独立的阻容元件。'],
 [72,51,'Central footprint','The red and blue routing layers show how traces reach U7.','中央封装','红蓝两层走线展示了信号到达 U7 的路径。'],
 [23,10,'Programming pads','The top edge exposes TXD0, RXD0, EN and GPIO0 alongside power and ground.','调试焊盘','上沿引出 TXD0、RXD0、EN、GPIO0、电源与地。']]],
 ['schematic.jpg','diagram','AxonGuard · Schematic excerpt from the original film','AxonGuard · 往届视频原理图节选',[
 [19,27,'Data acquisition','The upper-left block connects the controller to the sensing circuits.','数据采集','左上区域展示主控与测量电路的连接。'],
 [53,26,'Signal labels','The center block maps connections between circuit sections.','网络标记','中间区域标记不同电路模块之间的连接。'],
 [49,79,'Amplifier channels','The lower row shows the repeated analog input stages from the original schematic.','放大通道','下排展示原电路图中重复的模拟输入级。']]],
 ['blue.png','layout','AxonGuard · 3D design render','AxonGuard · 三维设计渲染图',[
 [22,36,'Module placement','The controller antenna extends beyond the edge of the board.','主控位置','主控天线伸出电路板边缘。'],
 [82,24,'Component layout','Compare these four component clusters with the soldered board in the photos.','元件布局','可对照实拍照片，查看这四组元件在实物板上的位置。'],
 [57,8,'Design review','Blue shows the CAD model. The assembled prototype uses a green solder mask.','设计对照','蓝色为设计模型，实际打样板使用绿色阻焊层。']]]
]
function board(){
 const [filename,cls,en,cn,items]=views[view]
 all('.tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',view===i))
 $('#pcb').src='assets/'+filename
 $('#original').href=view===0?'assets/assembly.jpg':$('#pcb').src
 $('#pcb').alt=tr(en,cn);copy('#legend',tr(en,cn))
 $('#board').className=cls
 all('.pin').forEach(p=>p.remove());$('#parts').replaceChildren()
 items.forEach(([x,y,title,desc,name,detail],i)=>{
  const part=document.createElement('button'),pin=document.createElement('button')
  pin.style.left=x+'%';pin.style.top=y+'%';pin.className='pin';pin.textContent=i+1
  pin.setAttribute('aria-label',tr(title,name));part.className='part'
  part.innerHTML='<i>'+(i+1)+'</i><span><strong>'+tr(title,name)+'</strong><span>'+tr(desc,detail)+'</span></span>'
  function focus(){
   all('.part,.pin').forEach(el=>el.classList.toggle('selected',el===pin||el===part))
   copy('#legend',(i+1)+' / '+tr(title,name))
  }
  pin.onclick=part.onclick=focus
  $('#board').append(pin);$('#parts').append(part)
 })
}
all('.tabs button').forEach((b,i)=>b.onclick=()=>{view=i;board()})
function zoom(src,title){
 $('#zoom img').src=src;$('#zoom img').alt=title;$('#full').href=src
 copy('#zoom b',title);$('#zoom').showModal()
}
$('.expand').onclick=$('#pcb').onclick=()=>zoom($('#pcb').src,$('#pcb').alt)
const photos=[['benchboard','Assembled board','焊接完成的电路板'],['solder','Component close-up','焊点与元件特写'],['fiber','Fiber connections','光纤与电路连接'],['tap','99% / 1% splitter labels','99% / 1% 分光标记']]
function gallery(){
 $('#photos').replaceChildren()
 photos.forEach(([key,en,cn])=>{
  const b=document.createElement('button')
  b.innerHTML='<img loading="lazy" alt="" src="assets/'+key+'-web.jpg"><span>'+tr(en,cn)+' ↗</span>'
  b.onclick=()=>zoom('assets/'+key+'.jpg',tr(en,cn))
  $('#photos').append(b)
 })
}
const bench=$('#bench'),film=$('#film video')
$('.film').onclick=()=>{bench.pause();$('#film').showModal();film.play().catch(()=>{})}
$('#film').onclose=()=>film.pause()
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d)d.close()}
})
const chapters=[[0,3,'Board and fiber setup','连接光纤和采集板'],[4.6,6,'Applying heat','施加热扰动'],[7.55,11,'Handling the fiber','手动扰动光纤']]
function highlight(){
 const i=chapters.findLastIndex(c=>c[0]<=bench.currentTime)
 all('.chapters button').forEach((el,n)=>el.setAttribute('aria-current',i===n))
}
function renderChapters(){
 $('.chapters').replaceChildren()
 chapters.forEach(([t,image,en,cn])=>{
  const el=document.createElement('button')
  el.innerHTML='<img alt="" loading="lazy" src="assets/bench'+image+'.jpg"><b>'+tr(en,cn)+'</b><time>00:0'+Math.round(t)+'</time><i><svg><use href="#play"/></svg></i>'
  el.onclick=()=>{bench.currentTime=t;bench.play().catch(()=>{});highlight()}
  $('.chapters').append(el)
 })
 highlight()
}
$('#playbench').onclick=()=>bench.play().catch(()=>{})
bench.onplay=()=>$('#playbench').hidden=true
bench.onended=()=>$('#playbench').hidden=false
bench.ontimeupdate=highlight
function analyze(){
 all('.switch button').forEach((b,i)=>b.setAttribute('aria-pressed',example===i))
 const reading=[-0.1,-0.9,null][example]
 copy('#tx',reading===null?tr('Time mismatch','时间错位'):('−'+Math.abs(reading)+' dB'))
 $('.meter i').style.width=(reading===null?0:Math.abs(reading)*100)+'%'
 const change=(reading+0.9).toFixed(1)
 copy('#delta',reading===null?tr('Pause diagnosis','暂缓判断'):tr('Extra path loss · ','新增路径损耗 · ')+change+' dB')
 copy('#answer',[
 tr('Check the fiber and connectors first if this difference exceeds measurement uncertainty.','若发射与接收变化的差值超过测量不确定度，先查光纤和连接器。'),
 tr('Both ends dropped equally. Check the transmitter before replacing the fiber.','两端同步下降，路径损耗没有明显增加。先检查发射端。'),
 tr('The readings refer to different moments. Synchronize the clocks and measure again.','两端读数来自不同时刻。先同步时钟，再重新测量。')][example])
}
all('.switch button').forEach((b,i)=>b.onclick=()=>{example=i;analyze()})
function translate(){
 document.documentElement.lang=zh?'zh-CN':'en'
 document.title=tr('LinkGuard — Optical link diagnostics for AI data centers','LinkGuard 脉联卫士 — AI 数据中心光链路诊断')
 localize.forEach(([el,en])=>el.textContent=tr(en,el.dataset.zh))
 copy('#lang span',tr('中文','EN'));$('#lang').setAttribute('aria-label',tr('Switch to Chinese','切换到英文'))
 renderSlide();board();gallery();renderChapters();analyze();track()
}
$('#lang').onclick=()=>{const section=all("main>section").findLast(s=>s.getBoundingClientRect().top<=110);const offset=section?.getBoundingClientRect().top;zh=!zh;translate();if(section)window.scrollBy({top:section.getBoundingClientRect().top-offset,behavior:"instant"})}
$('#inquiry').onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(e.target)
 const lines=[tr('LinkGuard | Pilot inquiry','LinkGuard 脉联卫士 | 试点申请书'),'']
 all('form label').forEach(label=>{lines.push(label.querySelector('span').textContent,data.get(label.querySelector('input,textarea').name).trim(),'')})
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\n')],{type:'text/plain;charset=utf-8'}))
 a.download='LinkGuard-Pilot.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 copy('form p',tr('Inquiry prepared for download. Share the file directly with the team.','试点申请书已生成，下载后请自行转交团队。'))
}
translate()
