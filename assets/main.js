
// Reveal on scroll
const revealOnScroll = () => {
  const els = document.querySelectorAll('.card')
  const vh = window.innerHeight
  els.forEach(el=>{
    const r = el.getBoundingClientRect()
    if(r.top < vh - 60) el.classList.add('revealed')
  })
}
document.addEventListener('scroll', revealOnScroll)
document.addEventListener('DOMContentLoaded', revealOnScroll)

// Counters
const counters = document.querySelectorAll('[data-count]')
const animateCount = el => {
  const target = +el.dataset.count
  let n = 0
  const step = Math.max(1, Math.floor(target/120))
  const iv = setInterval(()=>{
    n += step
    if(n >= target){ n = target; clearInterval(iv) }
    el.textContent = n
  }, 18)
}
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ animateCount(e.target); obs.unobserve(e.target) } })
})
counters.forEach(c=>obs.observe(c))

// Gallery manifest
const galleryManifest = [
  'assets/gallery/pickleball.jpg',
  'assets/gallery/football.jpg',
  'assets/gallery/box-cricket.jpg',
  'assets/gallery/training.jpg'
]
const galleryEl = document.getElementById('gallery')
if(galleryEl){
  galleryManifest.forEach(src=>{
    const fig = document.createElement('figure')
    const img = document.createElement('img')
    img.src = src; img.alt = 'Gallery'
    fig.appendChild(img); galleryEl.appendChild(fig)
  })
}

// Lightbox
const lightbox = document.getElementById('lightbox')
if(lightbox){
  const lightboxImg = document.querySelector('#lightbox img')
  let current = 0
  const openLb = idx => { current = idx; lightboxImg.src = galleryManifest[current]; lightbox.classList.add('open') }
  const closeLb = () => lightbox.classList.remove('open')
  document.querySelector('.lightbox .close').addEventListener('click', closeLb)
  document.querySelector('.lightbox .prev').addEventListener('click', ()=>{ current = (current - 1 + galleryManifest.length) % galleryManifest.length; lightboxImg.src = galleryManifest[current] })
  document.querySelector('.lightbox .next').addEventListener('click', ()=>{ current = (current + 1) % galleryManifest.length; lightboxImg.src = galleryManifest[current] })
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeLb() })
  galleryEl && galleryEl.addEventListener('click', e=>{
    if(e.target.tagName === 'IMG'){
      const nodes = Array.from(galleryEl.querySelectorAll('img'))
      openLb(nodes.indexOf(e.target))
    }
  })
}

// Mobile menu
const toggle = document.getElementById('menuToggle')
const panel = document.getElementById('mobilePanel')
if(toggle && panel){
  toggle.addEventListener('click', ()=>{
    const open = panel.classList.toggle('open')
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
  })
}
