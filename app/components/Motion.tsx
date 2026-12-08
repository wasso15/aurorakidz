'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/** A critically damped spring (no overshoot), as a CSS easing. Same curve as --ressort in globals.css. */
const spring = 'linear(0, .009, .035, .078 4%, .214 8%, .42 13%, .59 18%, .73 24%, .84 31%, .915 39%, .96 49%, .985 62%, .997 80%, 1)'

// what arrives as one block; the cells of a grid follow each other
const blocks = [
  'main h2', 'main .entete', 'main .cartes > *', 'main .bento > *', 'main .programmes > *', 'main .etapes > *', 'main .chiffres > *',
  'main .session', 'main .don', 'main .formulaire', 'main .bande', 'main .faq > *', 'main .fiche-article',
  '.m-mosaique > *', '.m-jours', '.m-short', '.m-don-col > .fd', '.m-garanties', '.m-materiel li', '.m-choix ol', '.page-mission details', '.m-appel .m-cta',
].join(',')

/**
 * Blocks below the first screen rise into place, once, as they come into view. Nothing is hidden without
 * script, in print, for a reader who prefers less motion, or inside a block that already moves by itself.
 */
export function Motion() {
  const pathname = usePathname()
  // the phone's floating button is only there when no other way to give is on the screen
  useEffect(() => {
    const button = document.querySelector('.m-flottant')
    if (!button) return
    const shown = new Set<Element>()
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) { if (e.isIntersecting) shown.add(e.target); else shown.delete(e.target) }
      button.classList.toggle('efface', shown.size > 0)
    })
    for (const el of document.querySelectorAll('.m-hero, #give, .m-pied')) watch.observe(el)
    return () => watch.disconnect()
  }, [pathname])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const waiting = new Set<HTMLElement>()
    const show = (el: HTMLElement, delay = 0, animate = true) => {
      if (!waiting.delete(el)) return
      observer.unobserve(el)
      el.style.opacity = ''
      if (animate) el.animate([{ opacity: 0, translate: '0 18px' }, { opacity: 1, translate: '0 0' }], { duration: 620, delay, easing: spring, fill: 'backwards' })
    }
    // everything above the line counts as seen, so a jump down the page leaves nothing behind
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => show(e.target as HTMLElement, Math.min(i, 5) * 45))
    }, { rootMargin: '100000px 100000px -6% 100000px' })
    for (const el of document.querySelectorAll<HTMLElement>(blocks)) {
      if (el.parentElement?.closest(blocks) || el.style.opacity || !el.getClientRects().length || el.getBoundingClientRect().top < innerHeight) continue
      if (el.parentElement && /auto|scroll|hidden|clip/.test(getComputedStyle(el.parentElement).overflowX) && el.parentElement.scrollWidth > el.parentElement.clientWidth + 1) continue
      el.style.opacity = '0'
      waiting.add(el)
      observer.observe(el)
    }
    const all = () => { for (const el of [...waiting]) show(el, 0, false) }
    // the keyboard never lands on something that cannot be seen
    const focus = (e: FocusEvent) => { for (const el of [...waiting]) if (el.contains(e.target as Node)) show(el, 0, false) }
    addEventListener('beforeprint', all)
    document.addEventListener('focusin', focus)
    return () => { all(); observer.disconnect(); removeEventListener('beforeprint', all); document.removeEventListener('focusin', focus) }
  }, [pathname])
  return null
}
