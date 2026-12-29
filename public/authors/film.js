(() => {
  const video = document.getElementById('authors-film')
  const button = video.nextElementSibling
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  function reflect() {
    button.textContent = video.paused ? '▶' : 'Ⅱ'
    button.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video')
  }
  function play() {
    video.play().catch(reflect)
  }
  function preference() {
    video.autoplay = !motion.matches
    if (motion.matches) video.pause()
    else play()
    reflect()
  }
  button.hidden = false
  button.addEventListener('click', () => video.paused ? play() : video.pause())
  video.addEventListener('play', reflect)
  video.addEventListener('pause', reflect)
  motion.addEventListener('change', preference)
  preference()
})()
