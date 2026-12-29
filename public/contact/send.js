(() => {
 const form=document.getElementById('audit-request')
 const send=form.querySelector('[type=submit]')
 const status=document.getElementById('form-status')
 const thanks=document.getElementById('thanks')
 thanks.querySelector('button').onclick=()=>thanks.close()
 thanks.onclose=()=>{status.tabIndex=-1;status.focus({preventScroll:true})}
 let busy=false

 form.addEventListener('submit',async event=>{
  event.preventDefault()
  if(busy)return
  if(window.top!==window.self){status.textContent='Open the Contact page outside the editor to send your request.';return}
  const data=Object.fromEntries(new FormData(form))
  if(!data.name.trim()){status.textContent='Please enter your name.';form.elements.namedItem('name').focus();return}
  busy=true
  send.disabled=true
  const draft=()=>{
   const recipient=document.body.dataset.email||'qlikauthors@gmail.com'
   const text=['Name: '+data.name,'Email: '+data.email,'Book: '+data.book,'Message: '+data.message,'Requested date: '+data.preferred_date].join('\n')
   location.href='mailto:'+recipient+'?subject=Book%20audit%20request&body='+encodeURIComponent(text)
  }
  send.textContent='Sending…'
  status.textContent=''
  try{
   const response=await fetch(form.action,{method:'POST',headers:{Accept:'application/json'},body:new URLSearchParams(data)})
   const result=await response.json()
   if(!response.ok||!result.ok)throw new Error(result.error||'Delivery could not be confirmed. Please try again.')
   status.textContent='Request sent. We’ll email you to confirm your date.'
   send.hidden=true
   thanks.showModal()
   form.querySelectorAll('input,textarea,button').forEach(el=>el.disabled=true)
  }catch(error){
   status.textContent='We couldn’t confirm delivery. Please try again or send your request by email.'
   const fallback=document.createElement('button')
   fallback.type='button'
   fallback.textContent='Open a draft in your email app ↗'
   fallback.style.cssText='display:block;margin:12px auto 0;text-decoration:underline'
   fallback.onclick=draft
   status.append(fallback)
   send.disabled=false
   send.textContent='Retry send'
   busy=false
  }
 })
})()
