(() => {
  const hero = document.querySelector('main > section:first-child')
  const next = hero.nextElementSibling
  const photo = hero.querySelector('img')
  const shade = next.firstElementChild
  const lines = next.querySelectorAll('h2,p')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  if (!CSS.supports('clip-path', 'polygon(0 0,100% 0,100% 100%)')) return
  const clamp = n => Math.min(1, Math.max(0, n))
  const smooth = n => (n=clamp(n), n*n*(3-2*n))
  let frame = 0
  function render() {
    frame = 0
    const rect = hero.getBoundingClientRect()
    if (motion.matches || rect.bottom <= 0 || !rect.height) {
      next.style.removeProperty('clip-path')
      next.style.removeProperty('margin-top')
      next.style.removeProperty('border-top')
      shade.style.removeProperty('top')
      photo.style.removeProperty('transform')
      for (const line of lines) for (const prop of ['opacity','filter','translate','mask-image']) line.style.removeProperty(prop)
      return
    }
    const vh = innerHeight
    const progress = clamp((vh - rect.bottom) / vh)
    const height = Math.min(96, vh * .135, rect.width * .14)
    const rise = .24 + .76*smooth((progress-.06)/.27)
    const amplitude = height*rise*(1-smooth((progress-.36)/.5))
    const spread = .13 + .50*smooth((progress-.1)/.55)
    // Extend the existing panel behind the crest without moving the text.
    next.style.marginTop = -height+'px'
    next.style.borderTop = height+'px solid transparent'
    shade.style.top = -height+'px'
    const edge = []
    for (let i=0;i<=100;i++){
      const x = (i/100-.5)/spread
      const y = height-amplitude*Math.exp(-x*x)
      edge.push(i+'% '+y.toFixed(2)+'px')
    }
    next.style.clipPath = 'polygon('+edge.join(',')+',100% 100%,0 100%)'
    photo.style.transform = 'translateY('+Math.max(0,-rect.top)*.18+'px)'
    for (const line of lines) {
      const t = smooth((vh*.94-line.getBoundingClientRect().top)/(.22*vh))
      line.style.opacity = String(t)
      line.style.filter = t===1?'none':'blur('+((1-t)*5)+'px)'
      line.style.maskImage = t===1?'none':'linear-gradient(90deg, black '+(150*t-50)+'%, transparent '+(150*t)+'%)'
    }
  }
  function schedule(){ if (!frame) frame=requestAnimationFrame(render) }
  addEventListener('scroll',schedule,{passive:true})
  addEventListener('resize',schedule)
  addEventListener('pageshow',schedule)
  motion.addEventListener('change',schedule)
  new ResizeObserver(schedule).observe(hero)
  render()
})()
