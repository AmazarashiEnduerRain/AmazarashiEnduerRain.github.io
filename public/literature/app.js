'use strict'
const $=sel=>document.querySelector(sel)
const main=$('main'), dialog=$('dialog'), input=$('.find input')
const icons={
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 save:'<path d="M5 3.5Q5 2.5 6 2.5H18Q19 2.5 19 3.5V21.5L12 17 5 21.5Z"/>',
 left:'<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
 right:'<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
 close:'<path d="M5 5l14 14m0-14L5 19"/>',
 book:'<path d="M12 6C9 4 6 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15"/>',
 down:'<path d="m5 9 7 7 7-7"/>'
}
function ico(k,size=22){return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`}
$('.tools button').innerHTML=ico('search',25)
$('.tools a').innerHTML=ico('save',24)
$('.find span').innerHTML=ico('search')
$('.find button').innerHTML=ico('close')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const boom='拉美文学爆炸', infra='现实以下运动', beat='垮掉的一代'
const rooms={
 [infra]:{path:'infra',kind:'文学运动',lang:'es',title:'Infrarrealismo',line:'在墨西哥城，波拉尼奥与马里奥·圣地亚哥把咖啡馆变成了诗歌工坊。'},
 [beat]:{path:'beat',kind:'文学运动',lang:'en',title:'The Beat Generation',line:'从纽约到旧金山，凯鲁亚克写下沿途的交谈，金斯堡在画廊里读起长诗。'},
 [boom]:{path:'boom',kind:'文学事件',lang:'es',title:'El boom latinoamericano',line:'从布宜诺斯艾利斯到巴塞罗那，一代作家的书稿越过了大西洋。'}
}
const specials=Object.keys(rooms)
const aliases={[boom]:['拉丁美洲文学爆炸','文学爆炸','Latin American Boom'],[infra]:['现实以下主义','现实以下主义运动','下现实主义','Infrarealism'],[beat]:['垮掉一代','垮掉派','Beatniks'],'极简主义':['简约主义','minimalism'],'意识流':['stream of consciousness']}
for(const [g,r] of Object.entries(rooms))aliases[g].push(r.title,'专题展',r.kind+'特展')
const matchGroup=(g,q)=>[g,...(aliases[g]||[])].some(name=>normal(name).includes(normal(q)))
const pages={exhibitions:'文学运动与事件 · 专题展',home:'展厅',books:'馆藏作品',authors:'作家长廊',schools:'文学流派',about:'馆藏说明与资料来源',saved:'我的收藏',search:'搜索馆藏'}
for(const [g,r] of Object.entries(rooms))pages[r.path]=g+' · '+r.kind+'特展'
const url=(page,opt={})=>{
 const q=new URLSearchParams(Object.entries(opt).filter(([k,v])=>v!=null&&v!=='')).toString()
 return '#'+page+(q?'?'+q:'')
}
const more=(to,label='查看全部')=>`<a class="more" href="${to}">${label}${ico('right',16)}</a>`
const header=(name,after='')=>`<div class="section-heading"><h2>${name}</h2><span class="orn"></span>${after}</div>`
const slides=[
 ['魔幻现实主义','在马孔多，一场雨下了四年十一个月零两天。','人们谈起奇迹，就像谈起昨天的天气。'],
 ['现代主义','都柏林的一天，可以写成一部史诗。','一口浸过茶的点心，唤醒了整座贡布雷。'],
 ['后现代主义','一本书可以从第七十三章读起。','读者每翻一页，都在改写故事的走向。'],
 ['意识流','窗外的灯塔亮了一瞬。','在这一瞬里，思绪已经越过了许多年。'],
 ['极简主义','两杯啤酒，一趟迟迟未到的列车。','他们谈起远处的群山，绕开了眼前的事。']
]

const priorities={
 魔幻现实主义:['百年孤独','族长的秋天','佩德罗·巴拉莫','幽灵之家','人间王国','饥饿之路','宠儿','梦游之地'],
 现代主义:['尤利西斯','追忆似水年华','到灯塔去','变形记','喧哗与骚动','达洛维夫人','芬尼根的守灵夜'],
 后现代主义:['芬尼根的守灵夜','万有引力之虹','如果在冬夜，一个旅人','跳房子','虚构集','玫瑰的名字'],
 现实主义:['战争与和平','安娜·卡列尼娜','包法利夫人','呐喊','高老头','罪与罚','老人与海'],
 浪漫主义:['巴黎圣母院','唐璜','少年维特之烦恼','西风颂'],
 意识流:['喧哗与骚动','达洛维夫人','尤利西斯','追忆似水年华','到灯塔去','我弥留之际'],
 极简主义:['当我们谈论爱情时我们在谈论什么','白象似的群山','大教堂','一个干净明亮的地方','杀手','大双心河'],
 [boom]:['百年孤独','跳房子','城市与狗','阿尔特米奥·克罗斯之死','我，至高无上者'],
 [beat]:['在路上','嚎叫','达摩流浪者','卡迪什'],
 [infra]:['再一次，放弃一切','重塑爱情','一个马克思门徒给一个海德格尔狂热者的忠告','现实以下主义宣言']
}
const faceFiles={
 '福克纳':'faulkner','陀思妥耶夫斯基':'dostoevsky','普鲁斯特':'proust','波拉尼奥':'bolano','略萨':'vargas-llosa','科塔萨尔':'cortazar',
 '博尔赫斯':'borges','加缪':'camus','川端康成':'kawabata','品钦':'pynchon','富恩特斯':'fuentes','宫泽贤治':'miyazawa'
}
const gallery=['马尔克斯','伍尔夫','卡夫卡','鲁迅','乔伊斯','托尔斯泰',...Object.keys(faceFiles)]
const cardLabels={'陀思妥耶夫斯基':'陀思妥耶夫斯基','略萨':'巴尔加斯·略萨','博尔赫斯':'博尔赫斯'}
const jackets=['百年孤独','尤利西斯','追忆似水年华','变形记','到灯塔去','老人与海']
const latinNames=['Cien años de soledad','Ulysses','À la recherche du temps perdu','Die Verwandlung','To the Lighthouse','The Old Man and the Sea']
const groups=[
 ['思潮与流派','魔幻现实主义 现代主义 后现代主义 浪漫主义 现实主义 意识流 古典主义 批判现实主义 自然主义 心理现实主义 象征主义 唯美主义 超现实主义 表现主义 存在主义 荒诞主义 荒诞派戏剧 叙事剧 新现实主义 新小说派 先锋文学 极简主义 女性主义文学 后殖民文学 黑色幽默 超验主义 阿克梅派 迷惘的一代 自白派'],
 ['文学运动与地方流派','现实以下运动 垮掉的一代 拉美现代主义 哈莱姆文艺复兴 孟加拉文艺复兴 古文运动 婉约派 豪放派 京派文学 海派文学 寻根文学 朦胧诗 新感觉派 无赖派 余裕派 旅美派 新思潮派 新派武侠'],
 ['时代与传统','古希腊文学 中世纪文学 文艺复兴 物语文学 乡土文学 非裔美国文学 抵抗文学 西部文学 南方哥特 哥特文学 志怪文学 见证文学'],
 ['体裁与类型','幻想文学 反乌托邦文学 历史小说 科幻文学 推理文学 儿童文学 寓言文学 自传体文学 非虚构文学']
]
const order=groups.flatMap(g=>g[1].split(' '))
const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\p{M}\p{P}\p{Z}\s]/gu,'')
const authors=[],books=[],byId=new Map(),schools=Object.create(null)
const uniq=arr=>[...new Set(arr)]
const countries=uniq(shelves.map(a=>a[2])).sort((a,b)=>a.localeCompare(b,'zh-CN'))
const regionList=['亚洲','欧洲','非洲','北美洲','南美洲','大洋洲']

for(const [name,original,country,years,description,g,works,region] of shelves){
 const rank=gallery.findIndex(n=>name.endsWith(n))
 const a={name,original,country,years,description,region,rank,short:rank===0?'加西亚·马尔克斯':name,genres:g.split('/'),id:'a:'+name,link:url('author',{id:name}),idx:normal(name+original),works:[]}
 if(original==='Allen Ginsberg')a.idx+=normal('艾伦·金斯伯格 金斯伯格 金斯保')
 if(name==='宫泽贤治')a.idx+=normal('宮澤賢治 Kenji Miyazawa Miyazawa Kenji')
 authors.push(a)
 byId.set(a.id,a)
 works.forEach((item,index)=>{
  const [title,style,year='',intro='']=item.split('|')
  const b={name:title,a,index,year,intro,genres:(style||g).split('/'),id:'b:'+name+'/'+title,link:url('book',{a:name,id:title}),idx:normal(title)}
  if(otherTitles[title]){
   b.original=otherTitles[title].split('|')[0]
   b.idx+=normal(otherTitles[title])
  }
  books.push(b)
  a.works.push(b)
  byId.set(b.id,b)
  for(const tag of b.genres)(schools[tag]??={works:[],writers:new Set()}).works.push(b)
 })
 for(const tag of a.genres)(schools[tag]??={works:[],writers:new Set()}).writers.add(a)
}
for(const [writer,collections] of Object.entries(anthologies)){
 for(const [title,contents] of Object.entries(collections)){
  const root=byId.get('b:'+writer+'/'+title)
  root.parts=contents.split(' ').map(part=>byId.get('b:'+writer+'/'+part))
  root.parts.forEach(part=>part.parent=root)
 }
}
const authorCards=gallery.map((_,i)=>authors.find(a=>a.rank===i)).filter(Boolean)
const featured=jackets.map(t=>books.find(b=>b.name===t&&(t!=='变形记'||b.a.name.endsWith('卡夫卡')))).filter(Boolean)
const genreNames=uniq([...order,...Object.keys(schools)]).filter(k=>schools[k])
const coverIndex=b=>featured.indexOf(b)
const genreLink=g=>specials.includes(g)?'#'+rooms[g].path:url('school',{id:g})
const relatedTags=new Map()
function associate(writer,title,category,role,includeWriter=true){
 const work=byId.get('b:'+writer+'/'+title)
 for(const item of (includeWriter?[work,work.a]:[work])){
  if(!relatedTags.has(item))relatedTags.set(item,new Map())
  relatedTags.get(item).set(category,role)
 }
 schools[category].writers.add(work.a)
}
associate('阿莱霍·卡彭铁尔','人间王国',boom,'先声')
associate('胡安·鲁尔福','佩德罗·巴拉莫',boom,'先声')
associate('罗贝托·波拉尼奥','荒野侦探',boom,'回响')
associate('罗贝托·波拉尼奥','荒野侦探',infra,'回望',false)
const allTags=x=>uniq([...x.genres,...(relatedTags.get(x)?.keys()||[])])
const bookByTitle=title=>books.find(b=>b.name===title)
const keyGroups=['意识流','极简主义',...specials]

for(const g of genreNames){
 const s=schools[g], priority=priorities[g]||[]
 const score=b=>priority.includes(b.name)?priority.indexOf(b.name):100+(b.intro?0:1000)+b.index
 s.works.sort((a,b)=>score(a)-score(b))
 s.writers=uniq([...s.writers,...s.works.map(b=>b.a)])
 s.preview=s.works.slice(0,2)
 if(keyGroups.includes(g))s.writers=uniq([...s.works.slice(0,4).map(b=>b.a),...s.writers])
}

let saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem('gallery-list')||'[]').filter(id=>byId.has(id)))}catch{}
function saveButton(item,long=false){
 const on=saved.has(item.id)
 return `<button type="button" data-save="${esc(item.id)}" class="save ${long?'long':''}" aria-label="${on?'取消收藏':'收藏'}${esc(item.name)}" aria-pressed="${on}">${ico('save',long?19:20)}${long?(on?'已收藏':'收藏'):''}</button>`
}
function linkTags(tags){return tags.map(g=>`<a href="${genreLink(g)}">${g}</a>`).join('<span class="sep">、</span>')}
function itemLinks(item){
 const text=linkTags(item.genres)
 if(!relatedTags.has(item))return text
 return text+[...relatedTags.get(item)].map(([g,role])=>`<span class="sep">、</span><a href="${genreLink(g)}">${g}（${role}）</a>`).join('')
}
function countryLink(a){return `<a href="${url('authors',{country:a.country})}">${a.country}</a>`}
function portrait(a,decorative=false){
 const slug=faceFiles[gallery[a.rank]]
 const label=decorative?'':a.name+(slug==='pynchon'?'青年时期':'')+'肖像插画'
 const art=slug?`<img class="picture" width="414" height="414" decoding="async" src="art/faces/${slug}.webp" alt="${label}">`:
 `<span class="picture pos${a.rank}" ${decorative?'aria-hidden="true"':`role="img" aria-label="${label}"`}></span>`
 return `<span class="portrait">${art}</span>`
}
function authorCard(a){
 const name=cardLabels[gallery[a.rank]]||a.short
 return `<a class="author-card" href="${a.link}" aria-label="${a.name}，${a.country}，${a.years}">${portrait(a)}
 <h3>${name}</h3><div class="caption">${a.country}<span>·</span>${a.years}</div></a>`
}
function paint(i){return `<div class="landscape scene${i>2?i-2:i}${i>2?' late':''}" aria-hidden="true"></div>`}
function cover(b){
 const k=coverIndex(b),size=b.name.length
 const color=['#663725','#344844','#5d444a','#39405a','#765331','#314856','#673c34'][b.name.charCodeAt(0)%7]
 return `<div class="cover ${k<0?'cloth':'jacket pos'+k}" style="--cloth:${color}" aria-hidden="true"><span style="--sz:${Math.min(14,77/size)}cqw">${b.name}</span><em>${k<0?b.a.short:latinNames[k]}</em>${k<0?'<div class="frame"></div><img width="49" height="46" alt="" src="mark.svg">':''}</div>`
}
function schoolCards(names){
 return `<div class="school-grid">${names.map(g=>`<div class="school-card"><h3><a href="${genreLink(g)}">${g}${ico('right',17)}</a></h3><div>${schools[g].preview.map(b=>`<a href="${b.link}">《${b.name}》</a>`).join('')}</div></div>`).join('')}</div>`
}
let slide=0
function hero(){
 const [g,line1,line2]=slides[slide]
 return `<div class="art">${paint(slide)}</div><div class="wrap feature-inner"><div class="feature-text">
 <div class="eyebrow"><i></i>流派特展</div><h1>${g}</h1><p>${line1}<br>${line2}</p>
 <a class="primary" href="${genreLink(g)}">探索流派</a></div>
 <div class="controls"><button aria-label="上一场特展" data-slide="${(slide+slides.length-1)%slides.length}">${ico('left',17)}</button>
 <div class="dots">${slides.map(([s],i)=>`<button aria-label="${s}" data-slide="${i}" aria-pressed="${i===slide}"></button>`).join('')}</div>
 <button aria-label="下一场特展" data-slide="${(slide+1)%slides.length}">${ico('right',17)}</button></div></div>`
}
function home(){
 return `<section class="feature" aria-label="流派特展" aria-roledescription="轮播" aria-live="polite">${hero()}</section>
 <div class="wrap halls">
 <section id="portraits">${header('作家长廊',more('#authors','全部作家'))}
 <div class="gallery face-gallery">${authorCards.map(authorCard).join('')}</div></section>
 <section>${header('专题展',more('#exhibitions','文学运动与事件'))}${posterRow(specials)}</section>
 <section>${header('馆藏名作',more('#books','全部作品'))}<div class="gallery bookcase">${featured.map(b=>`<a class="book-card" aria-label="${b.name}，${b.a.name}" href="${b.link}">${cover(b)}<div class="caption">${b.a.short}</div></a>`).join('')}</div></section>
 <section>${header('文学流派',more('#schools','全部流派'))}${schoolCards([...slides.map(s=>s[0]),'浪漫主义','现实主义','象征主义','超现实主义'])}</section></div>`
}
const back=(to,name)=>`<a class="back" href="${to}">${ico('left',16)}${name}</a>`
function schoolsPage(){
 return `<div class="wrap page"><h1>文学流派</h1>
 <div class="posters" aria-label="流派特展">${slides.map(([g],i)=>`<a href="${genreLink(g)}"><div class="art">${paint(i)}</div><h2>${g}</h2></a>`).join('')}</div>
 ${groups.map(([title,list])=>`<section>${header(title)}${schoolCards(list.split(' ').filter(g=>schools[g]))}</section>`).join('')}</div>`
}
function authorRow(a){
 return `<div class="entry author-row"><div class="entry-name">${a.rank>=0?`<a class="with-face" href="${a.link}">${portrait(a,true)}<span>${a.name}<small>${a.original}</small></span></a>`:`<a href="${a.link}">${a.name}</a><small>${a.original}</small>`}</div>
 <div class="detail-cell">${countryLink(a)}<small>${a.years}</small></div>
 <div class="detail-cell styles">${itemLinks(a)}</div><a class="count" href="${a.link}">${a.works.length} 部</a>${saveButton(a)}</div>`
}
function bookRow(b,mode=''){
 return `<div class="entry book-row ${mode}"><div class="entry-name"><a href="${b.link}">${b.name}</a></div>
 ${mode==='own'?'':`<a class="detail-cell" href="${b.a.link}">${b.a.short}</a>`}
 <div class="year">${b.year||'—'}</div><div class="detail-cell styles">${itemLinks(b)}</div>${saveButton(b)}</div>`
}
function rows(items,mode=''){
 return `<div class="rows">${items.map(x=>x.a?bookRow(x,mode):authorRow(x)).join('')}</div>`
}
const noResults=(to,text='没有符合条件的馆藏')=>`<div class="empty"><p>${text}</p>${to?more(to,'清除筛选'):''}</div>`
let state={}
function pageList(items,mode='',size=24){
 let total=Math.ceil(items.length/size),page=Math.min(total,Math.max(1,Number.parseInt(state.opts.p)||1))
 const goto=p=>url(state.page,{...state.opts,p})
 const shown=Array.from({length:total},(_,i)=>i+1).filter(i=>i===1||i===total||Math.abs(page-i)<=1||page<3&&i<=4||page>total-2&&i>total-4)
 const links=shown.map((i,j)=>`${i-shown[j-1]>1?'<span>…</span>':''}<a href="${goto(i)}" ${i===page?'aria-current="page"':''}>${i}</a>`).join('')
 return rows(items.slice((page-1)*size,page*size),mode)+(total>1?`<div class="pagination">${page>1?`<a href="${goto(page-1)}" aria-label="上一页">${ico('left',17)}</a>`:''}${links}${page<total?`<a href="${goto(page+1)}" aria-label="下一页">${ico('right',17)}</a>`:''}</div>`:'')
}

const pickers=new Map()
function choose(key,label,values){
 pickers.set(key,{label,values})
 const value=values.includes(state.opts[key])?state.opts[key]:''
 return `<div class="select"><button type="button" class="picker ${value?'chosen':''}" data-pick="${key}" aria-haspopup="dialog" aria-expanded="false" aria-controls="choices-${key}" aria-label="${label}${value?'，'+value:''}"><span>${value||label}</span>${ico('down',16)}</button>
 <div class="pick-panel" id="choices-${key}" role="dialog" aria-label="${label}" popover="auto"></div></div>`
}
const tick='<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m2 8 4 4 8-9"/></svg>'
function menuMarkup(key,q=''){
 const {values,label}=pickers.get(key)
 const match=v=>!q||normal(v).includes(normal(q))||key==='genre'&&matchGroup(v,q)
 const option=v=>{
  const selected=(state.opts[key]||'')===v
  return `<button type="button" class="option" data-value="${esc(v)}" aria-pressed="${selected}"><span>${esc(v||label)}</span>${selected?tick:''}</button>`
 }
 const section=(title,list)=>{
  const visible=list.filter(match)
  return visible.length?`<div class="option-group"><h4>${title}</h4><div>${visible.map(option).join('')}</div></div>`:''
 }
 let content
 if(key==='genre'){
  content=section('文学事件',[boom])+groups.map(([g,names])=>section(g,names.split(' ').filter(v=>values.includes(v)))).join('')
 }else if(key==='country'){
  content=regionList.map(r=>section(r,values.filter(v=>authors.some(a=>a.country===v&&a.region===r)))).join('')
 }else content=values.map(option).join('')
 return (q?'':option(''))+(content||'<p class="no-match">未找到匹配选项</p>')
}
let openPicker=null
function arrangePicker(){
 if(!openPicker)return
 const {node,btn}=openPicker
 if(window.innerWidth<=690){node.style.cssText='';return}
 const rect=btn.getBoundingClientRect()
 const width=document.documentElement.clientWidth
 const height=window.innerHeight
 if(rect.bottom<0||rect.top>height){node.hidePopover();return}
 const above=height-rect.bottom<265&&rect.top>height/2
 const room=(above?rect.top:height-rect.bottom)-26
 node.style.maxHeight=Math.max(100,Math.min(room,540))+'px'
 const w=node.offsetWidth
 const left=Math.min(width-w-15,Math.max(15,rect.right-w+12))
 node.style.left=left+'px'
 node.style.top=(above?rect.top-node.offsetHeight-10:rect.bottom+10)+'px'
 node.style.setProperty('--pin',Math.max(16,Math.min(w-16,rect.left+rect.width/2-left))+'px')
 node.classList.toggle('above',above)
}
function dismissPicker(restore=true){
 if(!openPicker)return
 const {btn,node}=openPicker
 node.hidePopover()
 if(restore)btn.focus({preventScroll:true})
 btn.setAttribute('aria-expanded','false')
 openPicker=null
}
let pressedPicker=null
document.addEventListener('pointerdown',e=>{pressedPicker=openPicker?.btn===e.target.closest('[data-pick]')?openPicker?.btn:null})
document.addEventListener('focusin',e=>{
 if(openPicker&&!openPicker.node.contains(e.target)&&e.target!==openPicker.btn)dismissPicker(false)
})
function showPicker(btn){
 if(openPicker?.btn===btn||pressedPicker===btn){pressedPicker=null;dismissPicker();return}
 if(openPicker)dismissPicker(false)
 const key=btn.dataset.pick, node=$('#choices-'+key)
 const large=key==='genre'||key==='country'
 node.className='pick-panel '+(large?'wide':'compact')
 node.innerHTML=`<div class="pick-head">${large?`<label>${ico('search',19)}<input class="narrow" type="search" autocomplete="off" maxlength="48" placeholder="${key==='country'?'查找国家和地区':'查找流派、运动或事件'}" aria-label="查找选项"></label>`:`<span>${key==='sort'?'排序方式':'大洲'}</span>`}<button type="button" data-dismiss aria-label="收起菜单">${ico('close',18)}</button></div><div class="pick-list">${menuMarkup(key)}</div>`
 const list=node.querySelector('.pick-list')
 const search=node.querySelector('.narrow')
 openPicker={btn,node,key}
 node.ontoggle=()=>{
  if(!node.matches(':popover-open')){
   btn.setAttribute('aria-expanded','false')
   if(openPicker?.node===node)openPicker=null
  }
 }
 node.showPopover({source:btn})
 btn.setAttribute('aria-expanded','true')
 arrangePicker()
 const active=list.querySelector('[aria-pressed="true"]')||list.querySelector('button')
 if(search){
  search.oninput=()=>{
   list.innerHTML=menuMarkup(key,search.value.trim())
   list.scrollTop=0
   arrangePicker()
  }
 }
 if(search&&innerWidth>690)search.focus({preventScroll:true})
 else active.focus({preventScroll:true})
 list.scrollTop=Math.max(0,active.getBoundingClientRect().top-list.getBoundingClientRect().top+list.scrollTop-list.clientHeight/2)
 node.onkeydown=e=>{
  if(e.isComposing)return
  const options=Array.from(list.querySelectorAll('button'))
  const i=options.indexOf(e.target)
  if(e.key==='Escape'){
   e.preventDefault()
   dismissPicker()
  }else if(e.key==='Enter'&&e.target===search){
   e.preventDefault()
   options[0]?.click()
  }else if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
   if(e.target===search&&!['ArrowDown','ArrowUp'].includes(e.key))return
   e.preventDefault()
   if(!options.length)return
   const coords=options.map(el=>el.getBoundingClientRect())
   let next=i
   if(e.key==='Home')next=0
   else if(e.key==='End')next=options.length-1
   else if(i<0)next=e.key==='ArrowDown'?0:options.length-1
   else if(e.key==='ArrowRight'||e.key==='ArrowLeft')next=i+(e.key==='ArrowRight'?1:-1)
   else{
    const dir=e.key==='ArrowDown'?1:-1
    let distance=Infinity
    coords.forEach((r,j)=>{
     const dy=(r.top-coords[i].top)*dir
     if(dy<4)return
     const score=dy*10+Math.abs(r.left-coords[i].left)
     if(score<distance){distance=score;next=j}
    })
    if(next===i&&dir<0&&search){search.focus();return}
   }
   options[(next+options.length)%options.length].focus()
  }
 }
 node.onclick=e=>{
  if(e.target.closest('[data-dismiss]')){dismissPicker();return}
  const opt=e.target.closest('[data-value]')
  if(!opt)return
  const val=opt.dataset.value
  dismissPicker()
  if(val===(state.opts[key]||''))return
  const next={[key]:val}
  if(key==='region')next.country=null
  filter(next)
 }
}
window.addEventListener('resize',arrangePicker)
window.addEventListener('scroll',arrangePicker,{passive:true})
function yearNum(s){let n=(s||'').match(/[0-9]+/);return n?(s.includes('前')?-1:1)*(s.includes('世纪')?(Number(n[0])-.5)*100:Number(n[0])):10000}
const pins=uniq([...authorCards,...featured.map(b=>b.a),...['博尔赫斯','川端康成','张爱玲','阿契贝','泰戈尔','陀思妥耶夫斯基','莫里森','莎士比亚','加缪','余华','奥斯丁','夏目漱石'].map(s=>authors.find(a=>a.name.endsWith(s))).filter(Boolean)])
const catalogAuthors=uniq([...pins,...authors])
const starters=uniq([...featured,...slides.flatMap(([g])=>schools[g].preview),...pins.map(a=>a.works[0])])
const catalogBooks=uniq([...starters,...books.toSorted((a,b)=>a.index-b.index)])
function browse(isBook){
 const {page,opts}=state, {region,country,genre,sort,q}=opts
 const arr=isBook?catalogBooks:catalogAuthors
 const cList=region?countries.filter(c=>authors.some(a=>a.country===c&&a.region===region)):countries
 let items=arr.filter(item=>{
  const a=item.a||item
  return (!region||a.region===region)&&(!country||a.country===country)&&(!genre||(isBook?allTags(item).includes(genre):schools[genre]?.writers.includes(a)))&&(!q||matches(item,q))
 })
 const byTime=isBook?'按作品年代':'按出生年代', byName=isBook?'按作品名称':'按作家姓名'
 if(sort===byTime)items.sort((a,b)=>yearNum(isBook?a.year:a.years)-yearNum(isBook?b.year:b.years))
 if(sort===byName)items.sort((a,b)=>a.name.localeCompare(b.name,'zh-CN'))
 if(!sort&&genre&&schools[genre]){
  const list=isBook?schools[genre].works:schools[genre].writers
  const ranks=new Map(list.map((item,i)=>[item,i]))
  items.sort((a,b)=>(ranks.get(a)??9999)-(ranks.get(b)??9999))
 }
 const unit=isBook?'项作品':'位作家'
 return `<div class="wrap page"><div class="page-title"><h1>${pages[page]}</h1><span>${items.length.toLocaleString('zh-CN')} ${unit}</span></div>
 <div class="filters"><form class="inner-search" role="search"><button aria-label="查找">${ico('search',20)}</button><input type="search" name="q" maxlength="100" placeholder="${isBook?'检索作品或作家':'检索作家'}" aria-label="检索馆藏" value="${esc(q||'')}"></form>
 ${choose('region','全部大洲',regionList)}${choose('country','全部国家和地区',cList)}${choose('genre','全部分类',genreNames)}${choose('sort','推荐排序',[byTime,byName])}
 ${region||country||genre||q||sort?`<a class="reset" href="#${page}">重置</a>`:''}</div>
 ${schools[genre]?`<div class="related">${more(genreLink(genre),'走进'+genre)}</div>`:''}
 ${items.length?pageList(items):noResults('#'+page)}</div>`
}
function highlights(items){
 return `<div class="highlights n${items.length}">${items.map(b=>`<article><div class="paired"><h3><a href="${b.link}">${b.name}</a></h3>${saveButton(b)}</div>
 <div class="caption"><a href="${b.a.link}">${b.a.short}</a>${b.year?`<span>·</span>${b.year}`:''}</div>
 ${b.intro?`<p>${b.intro}</p>`:''}</article>`).join('')}</div>`
}
function poster(g,expanded=false){
 const r=rooms[g]
 return `<a href="${genreLink(g)}" class="print ink-${r.path}" aria-label="${g}，${r.kind}特展"><div class="print-body">
 <div class="print-art" aria-hidden="true"></div><div class="print-type"><span class="eyebrow"><i></i>${r.kind}</span>
 <strong>${g}</strong>${expanded?`<i lang="${r.lang}">${r.title}</i>`:''}</div></div>${expanded?`<p>${r.line}</p>`:''}</a>`
}
function posterRow(names){
 return `<div class="print-row size-${names.length}">${names.map(g=>poster(g)).join('')}</div>`
}
function exhibitions(){
 return `<div class="wrap page programmes"><h1>文学运动与事件</h1>
 <div class="programme-wall">${poster(infra,true)}${poster(beat,true)}
 <a class="boom-poster" href="#boom"><div class="event-copy"><div class="eyebrow"><i></i>文学事件</div>
 <h2>拉美文学爆炸</h2><i lang="es">${rooms[boom].title}</i>
 <p>从布宜诺斯艾利斯到巴塞罗那，<br>一代作家的书稿越过了大西洋。</p></div></a></div></div>`
}
function roomTrail(kind){
 return `<div class="room-trail"><a href="#exhibitions">专题展</a>${ico('right',15)}<span>${kind}</span></div>`
}
function adjoining(g){
 return `<section>${header('更多专题展',more('#exhibitions','全部专题展'))}${posterRow(specials.filter(k=>k!==g))}</section>`
}
function historyList(stops){
 return stops.map(([year,city,title,desc,name])=>`<li><time>${year}</time><div><div class="location">${city}</div><h3>${title}</h3><p>${name?desc.replace('《'+name+'》',`<a href="${bookByTitle(name).link}">《${name}》</a>`):desc}</p></div></li>`).join('')
}
const journeys={
 [infra]:{
  intro:'在墨西哥城，波拉尼奥和马里奥·圣地亚哥把写诗的地方搬到了街上。他们在咖啡馆传阅诗稿，也闯进名家的朗诵会，向台上的人喝倒彩。',
  heading:'墨西哥城的诗人',aside:'从公园的湖畔到甘地书店，<br>三年间，一群诗人有了自己的刊物。',
  stops:[
   ['1975','查普尔特佩克公园','湖边的聚会','一群年轻人在湖畔之家和市中心的咖啡馆碰面。波拉尼奥、马里奥·圣地亚哥和朋友们互读新诗，争论诗人该怎样生活。'],
   ['1976','甘地书店','把宣言读给人听','三月，诗人们在书店举办了一系列朗诵会。波拉尼奥和何塞·比森特·阿纳亚分别读出自己的宣言，现实以下运动走到公众面前。'],
   ['1977','《现实以下通讯》创刊号','两种声音印在一起','翻开这期杂志，可以读到波拉尼奥的《再一次，放弃一切》，也能读到马里奥·圣地亚哥那首标题里同时出现马克思和海德格尔的长诗。','再一次，放弃一切']
  ]
 },
 [beat]:{
  intro:'一卷近三十七米长的打字纸，一间挤满听众的画廊。凯鲁亚克的小说沿着公路向前奔去，金斯堡的诗行一直伸展到一口气的尽头。',
  heading:'纸卷与朗诵台',aside:'在书店的架子上相遇之前，<br>一部小说和一首诗各自走了很远。',
  stops:[
   ['1951','纽约','一卷打字纸','四月，凯鲁亚克把一段段纸接成长卷，送进打字机。二十天里，他写下《在路上》的一版初稿，通篇几乎不分段。','在路上'],
   ['1955','旧金山 · 六画廊','台下的凯鲁亚克','十月七日晚，金斯堡第一次向公众朗读《嚎叫》的第一部分。台下有人随着诗句的节奏喝彩，那是凯鲁亚克。','嚎叫'],
   ['1956','旧金山 · 城市之光','一本口袋诗集','听过朗诵的出版人劳伦斯·费林盖蒂向金斯堡发电报索稿。次年，《嚎叫及其他诗篇》作为“口袋诗人”丛书的第四册出版。','嚎叫及其他诗篇'],
   ['1957','纽约 · 维京出版社','长卷变成一本书','经过六年的改写和等待，《在路上》终于在九月出版。人们翻开书，跟着萨尔奔向西部，去找那位总在赶路的朋友迪安。','在路上']
  ]
 }
}
function movementShow(g){
 const r=rooms[g],j=journeys[g],s=schools[g]
 const writers=s.writers.slice(0,2)
 const focus=writers.map(a=>`<div class="voice"><a class="voice-name" href="${a.link}"><h3>${a.name}</h3><i>${a.original}</i></a>
 <div class="highlights">${s.works.filter(b=>b.a===a).slice(0,2).map(b=>`<article>
 <div class="paired"><h3><a href="${b.link}">${b.name}</a></h3><time>${b.year}</time>${saveButton(b)}</div>
 <p>${b.intro}</p></article>`).join('')}</div></div>`).join('')
 const coda=g===infra?`<section class="retrospect">${header('小说中的回望')}<p>二十多年后，波拉尼奥在<a href="${bookByTitle('荒野侦探').link}">《荒野侦探》</a>里虚构了一个名叫“本能现实主义”的诗派。马里奥·圣地亚哥的身影，留在了那位四处漂泊的诗人乌利塞斯·利马身上。</p></section>`:
 `<section>${header('更多作品',more(url('books',{genre:g}),'全部 '+s.works.length+' 项'))}${rows(s.works.slice(4,10))}</section>`
 return `<article class="event"><header class="movement-hero ink-${r.path}">
 <div class="print-art" aria-hidden="true"></div><div class="wrap"><div class="event-copy">${roomTrail(r.kind)}
 <h1>${g}</h1><i lang="${r.lang}">${r.title}</i><p>${j.intro}</p></div></div></header>
 <div class="wrap page"><section>${header('作家与作品',more(url('books',{genre:g}),'相关书目'))}<div class="voices">${focus}</div></section>
 <section class="event-history"><div>${header(j.heading)}<p>${j.aside}</p></div><ol>${historyList(j.stops)}</ol></section>
 ${coda}${adjoining(g)}</div></article>`
}
function eventPage(){
 const stops=[
  ['1960','巴塞罗那','经纪人的书桌','卡门·巴尔塞尔斯独立开办文学经纪业务。后来，马尔克斯、科塔萨尔、富恩特斯和巴尔加斯·略萨都把自己的作品交给她代理。'],
  ['1962','巴塞罗那','一部书稿获奖','秘鲁作家巴尔加斯·略萨凭《城市与狗》的书稿赢得简明丛书奖。次年，塞克斯·巴拉尔出版社把这所利马军校的故事带到西班牙读者面前。','城市与狗'],
  ['1963','布宜诺斯艾利斯','从第七十三章读起','南美出版社推出科塔萨尔的《跳房子》。小说开头有一张阅读顺序表，让读者自己决定怎样在巴黎和布宜诺斯艾利斯之间往返。','跳房子'],
  ['1967','墨西哥城与布宜诺斯艾利斯','马孔多诞生在纸上','马尔克斯在墨西哥城写完《百年孤独》，书稿寄往阿根廷。布恩迪亚家族七代人的故事，由南美出版社在布宜诺斯艾利斯印成了书。','百年孤独'],
  ['1970','纽约','另一个语种里的马孔多','格雷戈里·拉巴萨翻译的《百年孤独》由哈珀与罗出版公司出版。在英语世界，读者也开始辨认布恩迪亚家一再重现的名字。','百年孤独']
 ]
 const timeline=historyList(stops)
 const voices=[
 ['先声','人间王国','卡彭铁尔把海地革命写进小说。他在序言里提出“神奇现实”，从美洲历史本身寻找让人惊异的事。'],
 ['先声','佩德罗·巴拉莫','鲁尔福让亡者在科马拉村里交谈。不同年代的低语在同一条街上响起，打乱了小说的时间。'],
 ['回响','荒野侦探','波拉尼奥把目光投向文学爆炸之后的一代人。两位年轻诗人的行踪，散落在几十个人的证词里。']
 ]
 const related=voices.map(([period,t,desc])=>{
  const b=bookByTitle(t)
  return `<article><div class="location">${period}　${b.year}</div><h3><a href="${b.link}">${t}</a></h3><a class="caption" href="${b.a.link}">${b.a.short}</a><p>${desc}</p></article>`
 }).join('')
 const s=schools[boom]
 return `<article class="event"><header class="boom-poster"><div class="wrap"><div class="event-copy">${roomTrail('文学事件')}<h1>拉美文学爆炸</h1><i lang="es">El boom latinoamericano</i><p>二十世纪六七十年代，拉美小说风靡大西洋两岸。循着几份书稿的旅程，看看作家、出版人和译者如何促成这场文学盛事。</p></div></div></header>
 <div class="wrap page">
 <section>${header('代表作品',more(url('books',{genre:boom}),'相关书目'))}${highlights(s.works.slice(0,4))}</section>
 <section class="event-history"><div>${header('出版足迹')}<p>文学奖、出版与翻译，<br>让这些小说与远方的读者相遇。</p></div><ol>${timeline}</ol></section>
 <section>${header('先声与回响')}<div class="highlights echoes">${related}</div></section>
 <section>${header('相关作家',more(url('authors',{genre:boom}),'查看全部'))}${writersList(s.writers)}</section>
 ${adjoining(boom)}</div></article>`
}
function writersList(writers){
 return `<div class="names">${writers.map(a=>`<a href="${a.link}">${a.short}</a>`).join('')}</div>`
}
function school(g){
 if(g===boom)return eventPage()
 if(g===infra||g===beat)return movementShow(g)
 const s=schools[g],n=slides.findIndex(x=>x[0]===g)
 if(!s)return missing()
 const count=g==='意识流'?4:g==='极简主义'?2:3
 const select=s.works.slice(0,count),rest=s.works.slice(count)
 const focus=uniq(select.map(b=>b.a))
 const extras=s.writers.filter(a=>!focus.includes(a))
 return `<div class="wrap page">${back('#schools','文学流派')}<div class="movement ${n>=0?'illustrated':''}">${n>=0?`<div class="art">${paint(n)}</div>`:''}<div>${n>=0?'<div class="eyebrow"><i></i>流派特展</div>':''}<h1>${g}</h1><p>${essays[g]||''}</p></div></div>
 ${select.length?`<section>${header('代表作品')}${highlights(select)}</section>`:''}
 ${keyGroups.includes(g)?`<section>${header('代表作家',extras.length?more(url('authors',{genre:g}),'全部相关作家'):'')}<div class="spotlight">${focus.map(a=>`<a href="${a.link}"><h3>${a.short}</h3><i>${a.original}</i><p>${a.description}</p></a>`).join('')}</div></section>`:
 `<section>${header('相关作家',s.writers.length>12?more(url('authors',{genre:g}),'全部 '+s.writers.length+' 位'):'')}${writersList(s.writers.slice(0,12))}</section>`}
 ${rest.length?`<section>${header('更多作品',more(url('books',{genre:g}),'全部 '+s.works.length+' 项'))}${rows(rest.slice(0,8))}</section>`:''}
 </div>`
}
function author(a){
 if(!a)return missing()
 const cross=uniq(a.works.flatMap(b=>b.genres)).filter(g=>!a.genres.includes(g))
 const works=state.opts.sort?[...a.works].sort((x,y)=>yearNum(x.year)-yearNum(y.year)):a.works
 return `<div class="wrap page">${back('#authors','作家长廊')}
 <article class="profile ${a.rank<0?'type-profile':''}">${a.rank>=0?portrait(a):''}
 <div><div class="meta">${countryLink(a)}<span>·</span>${a.years}</div>
 <h1>${a.name}</h1><i class="original">${a.original}</i><p>${a.description}</p><div class="paired"><div class="genres">${itemLinks(a)}</div>${saveButton(a,true)}</div></div></article>
 <section>${header(`馆藏作品 <small>${a.works.length}</small>`,choose('sort','代表作优先',['按作品年代']))}${rows(works,'own')}</section>
 ${cross.length?`<section>${header('作品涉及的其他类别')}<div class="names">${cross.map(g=>`<a href="${genreLink(g)}">${g}</a>`).join('')}</div></section>`:''}</div>`
}
function book(b){
 if(!b)return missing()
 const a=b.a,g=b.genres[0],other=a.works.filter(w=>w!==b&&w!==b.parent&&!b.parts?.includes(w)).slice(0,5)
 const related=schools[g].works.filter(w=>w.a!==a&&w.intro).slice(0,3)
 return `<div class="wrap page">${back('#books','馆藏作品')}
 <article class="profile single">${cover(b)}
 <div><div class="meta">${countryLink(a)}${b.year?`<span>·</span>${b.year}`:''}</div><h1>${b.name}</h1><a class="by" href="${a.link}">${a.name}</a>
 ${b.original?`<div class="original"><i>${b.original}</i></div>`:''}
 ${b.parent?`<div class="parent-link">收录于 <a href="${b.parent.link}">《${b.parent.name}》</a></div>`:''}
 <p>${b.intro||b.parent?.intro||a.description}</p>
 <div class="paired"><div class="genres">${itemLinks(b)}</div>${saveButton(b,true)}</div></div></article>
 ${b.parts?`<section>${header(b.name==='追忆似水年华'?'分卷目录':a.original==='Allen Ginsberg'?'选收篇目':'收录篇目')}${rows(b.parts,'own')}</section>`:''}
 ${other.length?`<section>${header('同一作家的作品',more(a.link,'作家书目'))}${rows(other,'own')}</section>`:''}
 ${related.length?`<section>${header(g,more(genreLink(g),'浏览分类'))}${highlights(related)}</section>`:''}</div>`
}
function collection(){
 const all=[...saved].reverse().map(id=>byId.get(id)).filter(Boolean)
 const works=all.filter(x=>x.a),writers=all.filter(x=>!x.a)
 return `<div class="wrap page"><h1>我的收藏</h1>${!all.length?`<div class="empty">${ico('save',38)}<p>点选书签，把喜欢的作家与作品留在这里。</p><a class="primary" href="#books">浏览作品</a></div>`:
 `${writers.length?`<section>${header('作家')}${rows(writers)}</section>`:''}${works.length?`<section>${header('作品')}${rows(works)}</section>`:''}`}<p class="footnote">收藏保存在此浏览器中。</p></div>`
}
function about(){
 return `<div class="wrap page about">${back('#home','展厅')}<h1>馆藏说明与资料来源</h1><p>这里收录 ${countries.length} 个国家和地区的 ${authors.length} 位作家、${books.length.toLocaleString('zh-CN')} 条作品书目。单篇、分卷和作品集可分别立目，部分作品附有导读。书目仍有缺漏，未收入作品全文。</p>
 <p>作家按主要文学活动或文化关联选取一处归档。文学运动与文学事件合设专题展，拉美文学爆炸的相关书目包括先声与后续影响。流派允许交叉归类，代表作按阅读线索选取。作品的归类有时沿用作家的主要流派，流派页也收录以个别作品与此相关的作家。</p>
 <p>年代可指首刊、初版、首演或推定的创作时期。作品名称优先使用通行中译，部分未见通行中译的书名采用直译。特展画面、作家肖像与封面插图由人工智能生成。肖像为艺术演绎，书封为本馆设计。</p>
 <section>${header('参考资料')}${Object.entries(sources).map(([label,items])=>`<details><summary>${label}${ico('down',18)}</summary>${items.map(([label,link])=>`<a href="${esc(link)}" rel="noopener noreferrer" target="_blank">${esc(label)}</a>`).join('')}</details>`).join('')}</section></div>`
}

function matches(x,q){
 const a=x.a||x
 const tags=allTags(x)
 const fields=[x.idx,a.idx,a.country,a.region,...tags,...tags.flatMap(g=>(aliases[g]||[]).map(normal))]
 return q.split(/\s+/).map(normal).every(part=>fields.some(field=>field.includes(part)))
}
function results(q){
 const phrase=normal(q)
 const gs=genreNames.filter(g=>matchGroup(g,phrase)||specials.includes(g)&&(
   ['文学运动与事件','运动与事件'].includes(phrase)||phrase.length>=2&&schools[g].writers.some(a=>a.idx.includes(phrase))||
   schools[g].works.some(b=>normal(b.name)===phrase||b.original&&normal(b.original)===phrase)
 )).sort((a,b)=>Number(b===phrase)-Number(a===phrase))
 const aa=catalogAuthors.filter(a=>matches(a,q))
 const bb=catalogBooks.filter(b=>matches(b,q))
 const rank=v=>v.idx===phrase?0:v.idx.includes(phrase)?1:2
 return [gs,aa,bb.sort((a,b)=>rank(a)-rank(b))]
}
function suggest(){
 const q=input.value.trim(), result=$('#results')
 const [gs,aa,bb]=q?results(q):[slides.map(s=>s[0]),[authorCards[0],authorCards[1],authorCards[4]],[featured[0],featured[4],featured[1]]]
 const section=(name,content,cls='')=>content?`<div class="suggestions ${cls}"><h3>${name}</h3>${content}</div>`:''
 const portraitIcon=a=>a.rank>=0?portrait(a,true):`<span class="small-seal">${a.name[0]}</span>`
 const slimBook=b=>coverIndex(b)>=0?`<div class="small-cover pos${coverIndex(b)}"></div>`:`<span class="small-volume v${b.name.charCodeAt(0)%4}">${ico('book',19)}</span>`
 const piece=(item,meta,preview)=>`<a class="suggest-row" href="${item.link}">${preview}<span class="result-name"><b>${esc(item.name)}</b><small>${esc(meta)}</small></span></a>`
 const artists=section('作家',aa.slice(0,3).map(a=>piece(a,a.country+'　'+a.years,portraitIcon(a))).join(''))
 const works=section('作品',bb.slice(0,q?4:3).map(b=>piece(b,b.a.short,slimBook(b))).join(''))
 const pair=artists||works?`<div class="result-pair ${artists&&works?'':'only'}">${artists}${works}</div>`:''
 let collections
 if(!q){
  collections=section('流派特展',`<div class="exhibit-thumbs">${gs.map((g,i)=>`<a href="${genreLink(g)}"><div class="art">${paint(i)}</div><span>${g}</span></a>`).join('')}</div>`,'suggest-art')
 }else{
  const shows=gs.filter(g=>specials.includes(g))
  collections=shows.length?section('专题展',posterRow(shows),'suggest-shows'):''
  const groupsFound=gs.filter(g=>!specials.includes(g)).slice(0,5)
  if(groupsFound.length)collections+=section('流派与文学运动',`<div class="match-groups">${groupsFound.map(g=>`<a href="${genreLink(g)}">${g}</a>`).join('')}</div>`)
 }
 result.innerHTML=gs.length+aa.length+bb.length?collections+pair+(q?more(url('search',{q}),'查看全部结果'):''):`<div class="no-match">${ico('book',32)}没有找到相关条目，试试更短的名称。</div>`
 result.scrollTop=0
}
function searchPage(q=''){
 const [gs,aa,bb]=results(q)
 const shows=gs.filter(g=>specials.includes(g)),groupsFound=gs.filter(g=>!specials.includes(g))
 return `<div class="wrap page"><div class="page-title"><h1>“${esc(q)}”</h1><button class="more" data-action="search">重新搜索 ${ico('search',18)}</button></div>
 ${shows.length?`<section>${header('专题展',more('#exhibitions','全部专题展'))}${posterRow(shows)}</section>`:''}
 ${groupsFound.length?`<section>${header('流派与文学运动')}${schoolCards(groupsFound)}</section>`:''}
 ${aa.length?`<section>${header('作家',aa.length>4?more(url('authors',{q}),'全部 '+aa.length+' 位'):'')}${rows(aa.slice(0,4))}</section>`:''}
 ${bb.length?`<section>${header('作品',more(url('books',{q}),'全部 '+bb.length+' 项'))}${rows(bb.slice(0,12))}</section>`:''}
 ${!gs.length&&!aa.length&&!bb.length?noResults('#home','未找到相关条目'):''}</div>`
}
function missing(){return `<div class="wrap page empty"><p>未找到这一条目</p><a class="primary" href="#home">返回展厅</a></div>`}
let timer
function notify(text){
 clearTimeout(timer)
 $('#toast').textContent=text
 $('#toast').classList.add('active')
 timer=setTimeout(()=>$('#toast').classList.remove('active'),1800)
}
function render(){
 const [path,query]=location.hash.slice(1).split('?')
 const page=path==='portraits'?'home':path||'home',opts=Object.fromEntries(new URLSearchParams(query))
 state={page,opts}
 const routes={home,exhibitions,boom:eventPage,infra:()=>movementShow(infra),beat:()=>movementShow(beat),authors:()=>browse(false),books:()=>browse(true),schools:schoolsPage,author:()=>author(byId.get('a:'+opts.id)),book:()=>book(byId.get('b:'+opts.a+'/'+opts.id)),school:()=>school(opts.id),saved:collection,about,search:()=>searchPage(opts.q)}
 const tab=specials.some(g=>rooms[g].path===page||page==='school'&&opts.id===g)?'exhibitions':({author:'authors',book:'books',school:'schools'})[page]||page
 document.querySelectorAll('.mast a').forEach(a=>{if(a.hash==='#'+tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 document.title=(page==='home'?'':(pages[page]||opts.id||'展厅')+' · ')+'世界文学陈列馆'
 main.innerHTML=Object.hasOwn(routes,page)?routes[page]():missing()
}
const positions=new Map()
let previous=location.hash
history.scrollRestoration='manual'
function navigate(){
 dismissPicker(false)
 if(dialog.open)dialog.close()
 positions.set(previous,scrollY)
 previous=location.hash
 render()
 if(previous==='#portraits'&&!positions.has(previous))$('#portraits').scrollIntoView()
 else window.scrollTo(0,positions.get(previous)||0)
 main.focus({preventScroll:true})
}
window.addEventListener('hashchange',navigate)
function filter(next){
 location.hash=url(state.page,{...state.opts,p:null,...next})
}
function toSlide(i){
 slide=i
 const element=$('.feature')
 element.innerHTML=hero()
}
function showSearch(){
 dismissPicker(false)
 input.value=state.page==='search'?state.opts.q||'':''
 suggest()
 dialog.showModal()
 input.focus()
 input.select()
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a')
 if(link&&link.hash){
  if(dialog.open)dialog.close()
  if(link.hash===location.hash){window.scrollTo(0,0);return}
  positions.delete(link.hash)
 }
 const target=e.target.closest('button')
 if(!target)return
 if(target.dataset.pick)showPicker(target)
 if(target.dataset.action==='search')showSearch()
 if(target.dataset.action==='close')dialog.close()
 if(target.dataset.slide!=null){
  const other=[...document.querySelectorAll('.controls button')].indexOf(target)
  toSlide(+target.dataset.slide)
  if(!e.detail)document.querySelectorAll('.controls button')[other].focus({preventScroll:true})
 }
 if(target.dataset.save){
  const id=target.dataset.save,add=!saved.has(id)
  if(add)saved.add(id);else saved.delete(id)
  let message=add?'已加入收藏':'已取消收藏'
  try{localStorage.setItem('gallery-list',JSON.stringify([...saved]))}catch{message='本次收藏只在当前页面有效'}
  if(state.page==='saved')render()
  else{
   const tpl=document.createElement('template')
   tpl.innerHTML=saveButton(byId.get(id),target.classList.contains('long'))
   const btn=tpl.content.firstElementChild
   target.replaceWith(btn)
   if(!e.detail)btn.focus({preventScroll:true})
  }
  notify(message)
 }
})
document.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.matches('.find')){
  if(input.value.trim()){
   dialog.close()
   location.hash=url('search',{q:input.value.trim()})
  }
 }else if(e.target.matches('.inner-search'))filter({q:e.target.elements.q.value.trim()})
})
document.addEventListener('search',e=>{if(e.target.name==='q'&&!e.target.value&&state.opts.q)filter({q:null})},true)
input.addEventListener('input',suggest)
dialog.addEventListener('keydown',e=>{
 if(e.isComposing||!['ArrowDown','ArrowUp'].includes(e.key))return
 e.preventDefault()
 const all=[input,...dialog.querySelectorAll('#results a')]
 const i=all.indexOf(document.activeElement)
 all[(i+all.length+(e.key==='ArrowDown'?1:-1))%all.length].focus()
})
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}})
document.addEventListener('keydown',e=>{
 if(openPicker)return
 if(!dialog.open&&e.target.tagName!=='INPUT'&&(e.key==='/'||(e.key==='k'&&(e.metaKey||e.ctrlKey)))){
  e.preventDefault()
  showSearch()
 }
 if(!dialog.open&&state.page==='home'&&['ArrowRight','ArrowLeft'].includes(e.key))toSlide((slide+slides.length+(e.key==='ArrowRight'?1:-1))%slides.length)
})
let touch
main.addEventListener('touchstart',e=>{touch=e.target.closest('.feature')?e.touches[0]:null},{passive:true})
main.addEventListener('touchend',e=>{
 if(!touch)return
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
 if(Math.abs(dx)>50&&Math.abs(dy)<Math.abs(dx)/2)toSlide((slide+slides.length+(dx>0?-1:1))%slides.length)
 touch=null
},{passive:true})
render()
if(location.hash==='#portraits'){
 window.addEventListener('load',()=>{
  if(location.hash==='#portraits')$('#portraits').scrollIntoView({block:'start'})
 },{once:true})
}
