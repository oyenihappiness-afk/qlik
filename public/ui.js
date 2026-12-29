const one=(s,e=document)=>e.querySelector(s),all=s=>[...document.querySelectorAll(s)],btn=s=>one('[aria-label="'+s+'"]')
const theme=()=>document.documentElement.classList.toggle('dark',localStorage.theme==='dark')
theme()
btn('Toggle dark mode').onclick=()=>{localStorage.theme=localStorage.theme==='dark'?'light':'dark';theme()}
let panel
function closePanel(){panel?.remove();panel=null}
document.addEventListener('click',e=>{if(!panel?.contains(e.target))closePanel()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePanel()})
function popup(b,html,position){
 b.onclick=e=>{
 e.stopPropagation()
 let same=panel?.anchor===b
 closePanel()
 if(same)return
 panel=document.createElement('div')
 panel.anchor=b
 panel.className='pop'
 panel.style.cssText=position
 panel.innerHTML=html
 document.body.append(panel)
 }
}
const links=["/portfolio/listopia", "/portfolio/sales-rank", "/portfolio/kindle-optimization", "/portfolio/author-profile", "/portfolio/email-marketing"]
const menu=links.map(p=>'<a href="'+p+'">'+p.split('/').pop().replaceAll('-',' ').replace(/\b\w/g,x=>x.toUpperCase())+'</a>').join('')
popup(one('header button'),'<a href="/portfolio">All portfolios</a>'+menu,'top:62px;left:50%;transform:translateX(-50%)')
popup(btn('Menu'),'<a href="/">Home</a><a href="/services">Services</a><a href="/portfolio">Portfolio</a>'+menu+'<a href="/authors">Our Authors</a><a href="/team">Our Team</a><a href="/contact">Contact</a>','top:60px;right:4%')
popup(btn('Open FAQ'),'<h3>Frequently asked questions</h3>'+[
['What happens at the audit?','We review your retail page and outline the changes we recommend.'],
['Do you guarantee sales?','Sales vary. Each campaign includes weekly evidence of the work.'],
['Do you work with self-published authors?','Yes. We also work with publishers who can update retail metadata.'],
['What do I need to start?','Bring your book links and set aside thirty minutes for the call.'],
['How much does it cost?','We quote each title individually after a free audit.']].map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+'<a class="eyebrow" href="/contact">Book a call →</a>','right:4%;bottom:82px')
popup(btn('Translate this site'),'<h3>Translate this site</h3><p>Use the Translate command in your browser menu to choose a language on this private site.</p>','left:4%;bottom:82px')
function compare(el){
 const cover=el.children[1],bar=el.lastElementChild
 cover.style.width='100%'
 el.tabIndex=0
 el.setAttribute('role','slider')
 el.setAttribute('aria-label','Before and after')
 function set(v){
 v=Math.min(100,Math.max(0,v))
 bar.style.left=v+'%'
 cover.style.clipPath='inset(0 '+(100-v)+'% 0 0)'
 el.setAttribute('aria-valuenow',Math.round(v))
 }
 set(50)
 const move=e=>set(100*(e.clientX-el.getBoundingClientRect().left)/el.clientWidth)
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);move(e)}
 el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))move(e)}
 el.ondragstart=()=>false
 el.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();set(+el.getAttribute('aria-valuenow')+(e.key==='ArrowLeft'?-5:5))}}
}
all('.cursor-ew-resize').forEach(compare)
const reviews=[
['Daisy Styles','Overall rank 418,000 → 2,140. Category #1 in three lists.','Kindle description, search keywords, Listopia placement and launch advertising.','Mothers Love Wartime Midwives'],
['Rick Murcer','Daily units 3 → 61. Monthly reach 4,000 → 310,000.','Category placement, comparable titles, price promotion and a twelve-week social campaign.','Capital Murder'],
['John Ellsworth','Followers 12 → 3,480. Back-catalogue sales +212%.','Author verification, series ordering, a new portrait and a rewritten biography.','The Defendants']]
all('main button').filter(b=>b.textContent.trim()==='Review results').forEach((b,i)=>b.onclick=()=>{
 const [name,result,steps,book]=reviews[i],image=side=>'/assets/'+name.split(' ')[0].toLowerCase()+'-'+side+(i===2?'-v2':'')+'.png'
 const d=document.createElement('dialog')
 d.innerHTML=`<button style="float:right" aria-label="Close">✕</button><div class="eyebrow">Campaign review</div><h2>${name}</h2><div class="relative cursor-ew-resize overflow-hidden"><img class="w-full" src="${image('after')}" alt="After"><div class="absolute inset-0"><img class="w-full h-full" src="${image('before')}" alt="Before"></div><div class="absolute inset-y-0 bg-primary" style="width:3px"><span class="absolute top-1/2 bg-primary text-white">⇄</span></div></div><h3>What we achieved</h3><p>${result}</p><p>${steps}</p><a class="eyebrow" href="https://www.amazon.com/s?k=${encodeURIComponent(name+' '+book)}">View on Amazon</a> · <a class="eyebrow" href="/contact">Start my campaign</a>`
 document.body.append(d);compare(one('.cursor-ew-resize',d));one('button',d).onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()
})
const cal=one('.rdp-root'),form=one('form')
if(cal&&form){
 const today=new Date(new Date().toLocaleString('en-US',{timeZone:'UTC'}));today.setHours(0,0,0,0)
 let selected=new Date(today)
 const work=d=>d.getDay()>0&&d.getDay()<5
 while(!work(selected))selected.setDate(selected.getDate()+1)
 let month=new Date(selected);month.setDate(1)
 function draw(){
 const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
 form.elements.preferred_date.value=iso(selected)
 one('#chosen-day',form).textContent='Requested date · '+selected.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})
 cal.innerHTML='<div class="cal"><button type="button" aria-label="Previous month">‹</button><strong style="grid-column:span 5">'+month.toLocaleString('en-US',{month:'long',year:'numeric'})+'</strong><button type="button" aria-label="Next month">›</button>'+ 'Su Mo Tu We Th Fr Sa'.split(' ').map(s=>'<small>'+s+'</small>').join('')+'</div>'
 const grid=cal.firstChild
 grid.children[0].disabled=month<=today
 for(let i of [0,2])grid.children[i].onclick=()=>{month.setMonth(month.getMonth()+i-1);draw()}
 for(let i=0;i<month.getDay();i++)grid.append(document.createElement('span'))
 for(let i=1;i<=31;i++){
 let d=new Date(month);d.setDate(i);if(d.getMonth()!==month.getMonth())break
 let b=document.createElement('button');b.type='button';b.textContent=i;b.setAttribute('aria-label',d.toDateString());b.setAttribute('aria-pressed',String(+d===+selected));b.disabled=d<today||!work(d);if(+d===+selected)b.className='chosen'
 b.onclick=()=>{selected=d;draw()};grid.append(b)
 }
 }
 draw()
 const submit=one('[type=submit]',form)
 submit.disabled=false

}
const translateButton=btn('Translate this site'),showLanguages=translateButton.onclick
const widget=one('#google_translate_element')
let requested=false
translateButton.onclick=e=>{
 showLanguages(e)
 if(panel?.anchor!==translateButton)return
 panel.append(widget)
 widget.classList.remove('hidden')
 if(!requested){
 requested=true
 window.loadLanguages=()=>new google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false},widget.id)
 const script=document.createElement('script')
 script.src='https://translate.google.com/translate_a/element.js?cb=loadLanguages'
 script.onerror=()=>requested=false
 document.head.append(script)
 }
}

for(const item of all('.case-grid article')){
 const media=item.querySelector('.cursor-ew-resize')||item.querySelector('img')
 const expand=document.createElement('button')
 expand.className='case-expand'
 expand.textContent='View larger ↗'
 expand.setAttribute('aria-label','View larger — '+item.querySelector('h3').textContent)
 media.after(expand)
 expand.onclick=()=>{
  const modal=document.createElement('dialog'),close=document.createElement('button')
  modal.className='case-view'
  modal.setAttribute('aria-label',item.querySelector('h3').textContent)
  close.textContent='Close ×'
  close.onclick=()=>modal.close()
  const copy=media.cloneNode(true)
  modal.append(close,copy)
  document.body.append(modal)
  if(copy.matches('.cursor-ew-resize'))compare(copy)
  modal.onclose=()=>modal.remove()
  modal.showModal()
 }
}
