const video = document.querySelector('video')
const play = document.querySelector('#play')
const guide = document.querySelector('#guide')
const current = document.querySelector('#current')
const search = document.querySelector('input')
const chapters = [...document.querySelectorAll('[data-at]')]
const groups = [...document.querySelectorAll('.group')]
let active, pending
function seek() {
  if (pending !== undefined && video.readyState) {
    video.currentTime = pending
    pending = undefined
  }
}
video.addEventListener('loadedmetadata',seek)
function start(at) {
  pending = at
  video.controls = true
  play.hidden = true
  seek()
  video.play().catch(error => {
    if (error.name !== 'AbortError') video.controls = true
  })
}
play.onclick = () => start(0)
chapters.forEach(button => button.onclick = () => {
  search.blur()
  start(Number(button.dataset.at))
  video.scrollIntoView({block:'nearest'})
})
video.ontimeupdate = () => {
  const next = chapters.filter(b => Number(b.dataset.at) <= video.currentTime + .02).pop()
  if (!next || active === next) return
  if (active) active.removeAttribute('aria-current')
  active = next
  active.setAttribute('aria-current','true')
  current.textContent = active.firstChild.textContent
}
function expand(group,open) {
  group.querySelector('.more').setAttribute('aria-expanded',open)
  group.querySelector('.items').hidden = !open
}
groups.forEach(group => {
  group.querySelector('.more').onclick = () => expand(group,group.querySelector('.items').hidden)
})
const clean = s => s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]/g,'')
search.oninput = () => {
  const term = clean(search.value)
  groups.forEach(group => {
    const all = clean(group.querySelector('[data-at]').firstChild.textContent).includes(term)
    const items = [...group.querySelectorAll('.items button')]
    items.forEach(b => b.hidden = !all && !clean(b.firstChild.textContent).includes(term))
    group.hidden = !all && items.every(b => b.hidden)
    expand(group,!!term && !group.hidden)
  })
  guide.querySelector('[role=status]').hidden = groups.some(g => !g.hidden)
}
guide.hidden = false
video.controls = false
play.hidden = false
