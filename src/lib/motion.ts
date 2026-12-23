import gsap from 'gsap'

export function fadeIn(targets: gsap.TweenTarget, reduced: boolean) {
  if (reduced) {
    gsap.set(targets, { opacity: 1, y: 0 })
    return
  }
  gsap.fromTo(
    targets,
    { opacity: 0, y: 16 },
    { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: 'power2.out' },
  )
}
