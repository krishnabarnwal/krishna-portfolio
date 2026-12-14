'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { navigation } from '@/content/portfolio'
import { IconButton } from '@/ui/Actions'

export function setTheme(value:'dark'|'light'|'system'){
  const root=document.documentElement
  if(value==='system') delete root.dataset.theme
  else root.dataset.theme=value
  try {
    if(value==='system') localStorage.removeItem('krishna-theme')
    else localStorage.setItem('krishna-theme',value)
  } catch { /* CSS and in-memory overrides remain usable. */ }
}

function toggleTheme(){
  setTheme(getComputedStyle(document.documentElement).colorScheme==='dark'?'light':'dark')
}

export function Header(){
  const path=usePathname()
  const previous=useRef(path)
  useEffect(()=>{
    const navigated=previous.current!==path
    previous.current=path
    const main=document.querySelector('main')
    if(!main)return
    const motion=matchMedia('(prefers-reduced-motion:no-preference)')
    if(navigated&&motion.matches)main.dataset.arriving=''
    const clear=()=>{delete main.dataset.arriving}
    const finish=(event:AnimationEvent)=>{if(event.animationName==='arrive')clear()}
    main.addEventListener('animationend',finish)
    motion.addEventListener('change',clear)
    return ()=>{
      main.removeEventListener('animationend',finish)
      motion.removeEventListener('change',clear)
      clear()
    }
  },[path])
  const menu=useRef<HTMLDetailsElement>(null)
  const bar=useRef<HTMLElement>(null)
  useEffect(()=>{
    const update=()=>bar.current?.toggleAttribute('data-raised',scrollY>30)
    update()
    const close=(event:Event)=>{
      if(menu.current && !menu.current.contains(event.target as Node)) menu.current.open=false
    }
    const wide=matchMedia('(min-width:768px)')
    const reset=()=>{if(menu.current) menu.current.open=false}
    wide.addEventListener('change',reset)
    window.addEventListener('scroll',update,{passive:true})
    document.addEventListener('pointerdown',close)
    document.addEventListener('focusin',close)
    return ()=>{
      wide.removeEventListener('change',reset)
      window.removeEventListener('scroll',update)
      document.removeEventListener('pointerdown',close)
      document.removeEventListener('focusin',close)
    }
  },[])
  const links=navigation.map(n=><Link prefetch={false} key={n.href} href={n.href}
    aria-current={path===n.href?'page':path.startsWith(n.href+'/')?'location':undefined}
    onClick={()=>{if(menu.current) menu.current.open=false}}>
    {n.title}{n.href==='/contact'&&<ArrowUpRight size={15}/>}
  </Link>)
  return <header className="shell" ref={bar}>
    <Link prefetch={false} href="/" aria-label="Krishna home" className="brand">KRISHNA<span>.</span></Link>
    <nav className="primaryNav" aria-label="Primary">{links}</nav>
    <div className="flex items-center">
      <IconButton label="Toggle color theme" onClick={toggleTheme}>
        <Sun className="sun" size={19}/><Moon className="moon" size={19}/>
      </IconButton>
      <details ref={menu} className="md:hidden" onKeyDown={e=>{
        if(e.key==='Escape' && menu.current){
          menu.current.open=false
          menu.current.querySelector('summary')?.focus()
        }
      }}>
        <summary aria-label="Menu"><Menu size={22}/><X size={22}/></summary>
        <nav className="drawer" aria-label="Mobile">{links}</nav>
      </details>
    </div>
  </header>
}
export function SystemReset(){
  return <button type="button" className="systemReset" onClick={()=>setTheme('system')}>Use system theme</button>
}
