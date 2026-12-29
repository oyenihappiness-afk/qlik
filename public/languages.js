(()=>{
const questions=[
 [
  "How is this different from other book marketing services?",
  "Most book marketing services sell packages: a social media bundle, an advertising template, a generic description rewrite. Those can be useful, but they skip the most important step: understanding your specific situation. I start with deep, data-driven research into your book's market position, competitive landscape, pricing, categories, reviews, and audience pathways. Every recommendation is built on what that research reveals, not on a template I apply to every author. By the time we talk about strategy, I already know your market better than you might expect."
 ],
 [
  "What if my book is out of print or my publisher is inactive?",
  "This is more common than people realize, and it is not the end of the road. I recently analyzed an author whose book was only available as a $71 used copy because his publisher appears dormant. If your publisher is inactive, the first question is whether you can revert your publishing rights. If you can, your book can be republished independently through KDP and IngramSpark at accessible prices and in modern formats. I can guide you through that process and build the marketing strategy for the relaunch."
 ],
 [
  "Do I need a website or social media before working with you?",
  "No. Many authors I work with have no online presence beyond their Amazon listing. Building that infrastructure can be part of our work together if it makes strategic sense for your situation. But I will not push you to create a TikTok account if your readers are not on TikTok. Platform recommendations are always based on where your specific readers actually discover books, not on what is trendy."
 ],
 [
  "What if I've already tried marketing my nonfiction book and it didn't work?",
  "I start by looking at what you tried and where readers may have lost interest. Did the campaign reach the people you wrote the book for? When they landed on the book page, could they quickly tell how it would help them? The answers help me decide what's worth changing. A book about rebuilding confidence might reach readers through a personal development newsletter. A guide to workplace conflict might get more attention from HR professionals looking for resources to share with their teams. Once I understand who your book is for and where they look for help, I can recommend what to try next and how we'll know if it's working."
 ],
 [
  "Will you understand my book's market when you live in a different country?",
  "Yes. For the past few years, I've worked directly with authors, helping them sell their books online, improve how their books are presented, and find better ways to reach readers. I've worked across six book markets, and that experience has taught me to look at the whole path from discovery to purchase. Sometimes the right readers are already seeing the book, but the description gives them little reason to buy. In other cases, the listing does its job and the book needs to reach readers in different places. Before you commit to a campaign, I'll walk you through what I see in your book's market. If I recommend a change to your Kindle price, I'll show you which local titles I compared it with and why they're relevant. If I suggest pitching a newsletter, I'll show you books it has featured and explain why your book would fit. You'll know what I'd do first, why I'd start there, and what we'd measure to see if it's helping."
 ],
 [
  "How long before I see results?",
  "It depends on your book and goals. You get a realistic timeline in your plan and regular progress reports."
 ],
 [
  "Can I connect you with my publisher?",
  "Yes, absolutely. If I reached out to you, it's because I saw a specific opportunity to help your book reach readers that may sit outside your publisher's current marketing plans. I'll explain what I noticed and how the work could fit alongside what your publisher is already doing. If you're concerned about your publishing agreement, we can talk through the proposed work and identify anything you'd like to clarify with your publisher before moving forward. If their approval or involvement is needed, feel free to introduce us. I'm happy to explain what I have in mind and discuss how we could work together."
 ]
]
const faq=btn('Open FAQ'), picker=btn('Translate this site')
const dialog=document.createElement('dialog')
dialog.className='author-faq'
dialog.setAttribute('aria-labelledby','faq-title')
dialog.innerHTML='<header><h2 id="faq-title">Questions authors ask.</h2><button aria-label="Close" autofocus>×</button></header><div class="answers"></div><a href="/contact/" class="eyebrow text-primary">Ask another question</a>'
questions.forEach(([q,a],i)=>{
 const section=document.createElement('details')
 section.name='author-question'
 section.open=i===0
 const title=document.createElement('summary'),copy=document.createElement('p')
 title.textContent=q
 copy.textContent=a
 section.append(title,copy)
 dialog.querySelector('.answers').append(section)
})
document.body.append(dialog)
faq.setAttribute('aria-haspopup','dialog')
faq.onclick=()=>{closePanel();dialog.showModal();dialog.scrollTop=0}
dialog.querySelector('button').onclick=()=>dialog.close()
dialog.onclick=e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}
const names={en:'English',fr:'Français',es:'Español',de:'Deutsch',it:'Italiano',pt:'Português',nl:'Nederlands',pl:'Polski',ja:'日本語'}
const key='qlik-language'
const countryKey='qlik-country-v1'
const byCountry={}
for(const [language,list] of Object.entries({
 en:'US GB IE AU NZ NG GH KE UG ZM ZW ZA IN PK PH SG JM TT BB BS BZ BW NA RW SL GM LR MT FJ PG GG JE IM BM GY AG DM GD KN LC VC VI VG KY',
 fr:'FR MC BJ BF CD CG CI GA GN ML NE SN TG RE GP MQ GF PF NC YT BL MF PM WF HT MG TD CF BI DJ KM',
 es:'ES MX AR BO CL CO CR CU DO EC SV GQ GT HN NI PA PY PE PR UY VE',
 de:'DE AT LI', it:'IT SM VA',pt:'PT BR AO MZ CV GW ST TL',nl:'NL SR AW CW SX BQ',pl:'PL',ja:'JP'
}))for(const country of list.split(' '))byCountry[country]=[language]
Object.assign(byCountry,{CA:['en','fr'],BE:['nl','fr','de'],CH:['de','fr','it'],LU:['fr','de'],CM:['fr','en'],VU:['fr','en'],SC:['en','fr'],MU:['en','fr'],AD:['es','fr']})
const preferences=(navigator.languages?.length?navigator.languages:[navigator.language]).map(l=>l.split('-')[0].toLowerCase()).filter(l=>Object.hasOwn(names,l))
function detect(country){
 const options=byCountry[country]
 if(options)return preferences.find(l=>options.includes(l))||options[0]
 return preferences[0]||'en'
}
function cachedCountry(){
 try{
  const entry=JSON.parse(sessionStorage.getItem(countryKey))
  if(entry&&Date.now()-entry.at<1800000)return entry.country
 }catch{}
}
let saved,country=cachedCountry(),pending
try{saved=localStorage.getItem(key)}catch{}
if(!Object.hasOwn(names,saved))saved=null
let lang=saved||detect(country)
async function locate(){
 if(saved||country||pending)return
 const controller=new AbortController()
 pending=controller
 const timer=setTimeout(()=>controller.abort(),3500)
 try{
  const response=await fetch('https://api.country.is/',{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:controller.signal})
  if(!response.ok)return
  const code=(await response.json()).country
  if(saved||controller.signal.aborted||!/^([A-Z]{2})$/.test(code))return
  country=code
  try{sessionStorage.setItem(countryKey,JSON.stringify({country,at:Date.now()}))}catch{}
  if(lang!==detect(country)){
   lang=detect(country)
   update()
   if(panel?.anchor===picker)for(const b of panel.querySelectorAll('.choices button'))b.setAttribute('aria-pressed',String(lang===b.lang))
  }
 }catch{}finally{
  clearTimeout(timer)
  if(pending===controller)pending=null
 }
}
const dictionary=window.qlTranslations
const records=new WeakMap()
const norm=s=>s.trim().replace(/\s+/g,' ')
const tr=s=>dictionary[lang]?.[norm(s)]||s
window.qlText=tr
function apply(node,attr){
 const value=attr?node.getAttribute(attr):node.data
 if(!value||!value.trim())return
 let row=records.get(node)
 if(!row){row={};records.set(node,row)}
 const prev=row[attr]
 const original=prev?.shown===value?prev.source:value
 const shown=original.replace(/\S[\s\S]*\S|\S/,part=>{
  if(part.startsWith('View larger — '))return tr('View larger ↗').replace('↗','').trim()+' — '+tr(part.slice(14))
  return tr(part)
 })
 row[attr]={source:original,shown}
 if(value!==shown){
  if(attr)node.setAttribute(attr,shown)
  else node.data=shown
 }
}
const attributes=['placeholder','alt','aria-label','title']
function translate(node){
 if(node.nodeType===3){apply(node,'');return}
 if(node.nodeType!==1||node.matches('script,style,svg,textarea,[translate="no"]'))return
 for(const attr of attributes)if(node.hasAttribute(attr))apply(node,attr)
 for(const child of node.childNodes)translate(child)
}
function update(){
 document.documentElement.lang=lang
 translate(document.documentElement)
 document.dispatchEvent(new Event('qlLanguage'))
}
picker.setAttribute('aria-expanded','false')
picker.onclick=e=>{
 e.stopPropagation()
 const open=panel?.anchor===picker
 closePanel()
 if(open)return
 panel=document.createElement('section')
 panel.className='pop languages'
 panel.anchor=picker
 panel.innerHTML='<h3>Choose your language</h3><div class="choices" translate="no"></div><button class="automatic">Automatic</button><small style="line-height:1.4">Automatic language uses your IP address to estimate your country through Country.is. Choose a language to turn this off.</small>'
 const select=code=>{
  try{if(code)localStorage.setItem(key,code);else localStorage.removeItem(key)}catch{}
  saved=code
  if(code){pending?.abort();pending=null}
  lang=code||detect(country)
  if(!code)locate()
  closePanel()
  update()
  picker.focus()
 }
 for(const [code,name] of Object.entries(names)){
  const b=document.createElement('button')
  b.lang=code
  b.textContent=name
  b.setAttribute('aria-pressed',String(lang===code))
  b.onclick=()=>select(code)
  panel.querySelector('.choices').append(b)
 }
 const auto=panel.querySelector('.automatic')
 auto.setAttribute('aria-pressed',String(!saved))
 auto.onclick=()=>select(null)
 document.body.append(panel)
 picker.setAttribute('aria-expanded','true')
 panel.querySelector('.choices [aria-pressed=true]').focus()
}
new MutationObserver(changes=>{
 for(const change of changes){
  if(change.type==='attributes')apply(change.target,change.attributeName)
  else for(const node of change.addedNodes)translate(node)
 }
}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:attributes})
update()
locate()
})()
