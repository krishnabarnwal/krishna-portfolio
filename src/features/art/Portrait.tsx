'use client'
import {useEffect,useRef,useState} from 'react'
import Image from 'next/image'
import s from './Portrait.module.css'

import {createSceneLayer} from './SceneGate'
const SceneLayer=createSceneLayer(()=>import('./OrbitScene'))

const points=[[82,314],[142,261],[122,368],[570,145],[600,211],[646,179]] as const
const terrain=Array.from({length:36},(_,i)=>{
  const t=i/35
  return 'M 13 '+(350+202*t)+' C 16 '+(221+235*t)+' 119 '+(273+249*t)+' 171 '+(134+270*t)+
    ' S 425 '+(40+330*t)+' 505 '+(98+312*t)+' S 666 '+(113+337*t)+' 676 '+(314+208*t)
})

// Compound paths keep the same curves. Mobile omits the interleaved set.
const ridges=terrain.filter((_,i)=>i%6===0).join(' ')
const slopes=terrain.filter((_,i)=>i%2===0&&i%6!==0).join(' ')
const detail=terrain.filter((_,i)=>i%2===1).join(' ')

export default function Portrait(){
  const root=useRef<HTMLDivElement>(null)
  const [enhance,setEnhance]=useState(false)
  useEffect(()=>{
    const el=root.current
    const hero=el?.closest('section')
    if(!el||!hero||!('IntersectionObserver' in window))return
    const query=matchMedia('(min-width:1024px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
    let inView=false,active=false,frame=0,x=0,y=0,tx=0,ty=0,last=0
    const clamp=(v:number)=>Math.max(-1,Math.min(v,1))
    function draw(now:number){
      frame=0
      const mix=1-Math.exp(-Math.min(40,now-last)/95)
      last=now
      x+=(tx-x)*mix
      y+=(ty-y)*mix
      const moving=Math.abs(tx-x)+Math.abs(ty-y)>.002
      if(!moving){x=tx;y=ty}
      el!.style.setProperty('--px',x.toFixed(4))
      el!.style.setProperty('--py',y.toFixed(4))
      el!.dispatchEvent(new Event("depth"))
      if(moving) frame=requestAnimationFrame(draw)
    }
    function target(a:number,b:number){
      if(!active||a===tx&&b===ty)return
      tx=a;ty=b
      if(!frame){last=performance.now();frame=requestAnimationFrame(draw)}
    }
    const move=(e:PointerEvent)=>{
      if(!active||e.pointerType!=='mouse')return
      target(clamp(2*e.clientX/innerWidth-1),clamp(2*e.clientY/innerHeight-1))
    }
    const center=()=>target(0,0)
    let delay=0
    const nav=navigator as Navigator & {connection?:{saveData?:boolean},deviceMemory?:number}
    const sync=()=>{
      const eligible=query.matches&&inView&&!document.hidden
      if(eligible===active)return
      active=eligible
      if(active){
        hero.addEventListener('pointermove',move)
        hero.addEventListener('pointerleave',center)
      }else{
        hero.removeEventListener('pointermove',move)
        hero.removeEventListener('pointerleave',center)
      }
      el.dataset.active=String(active)
      clearTimeout(delay)
      if(active && !nav.connection?.saveData && (nav.deviceMemory??8)>=4 && window.WebGL2RenderingContext){
        delay=window.setTimeout(()=>{setEnhance(true);el.dispatchEvent(new Event('depth'))},850)
      }else setEnhance(false)
      if(!active){
        cancelAnimationFrame(frame)
        frame=x=y=tx=ty=0
        el.style.removeProperty('--px')
        el.style.removeProperty('--py')
      }
    }
    const observer=new IntersectionObserver(([entry])=>{inView=!!entry?.isIntersecting;sync()})
    observer.observe(el)
    query.addEventListener('change',sync)
    document.addEventListener('visibilitychange',sync)
    return ()=>{
      clearTimeout(delay)
      observer.disconnect()
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove',move)
      hero.removeEventListener('pointerleave',center)
      query.removeEventListener('change',sync)
      document.removeEventListener('visibilitychange',sync)
    }
  },[])
  return <div ref={root} className={s.stage} data-portrait="" data-active="false">
    <svg className={s.terrain} viewBox="0 0 700 650" aria-hidden="true" fill="none" stroke="currentColor">
      <path d={slopes} opacity=".44" strokeWidth=".8"/>
      <path className={s.detail} d={detail} opacity=".44" strokeWidth=".8"/>
      <path d={ridges} opacity=".88" strokeWidth="1.3"/>
    </svg>
    <svg className={s.orbit} viewBox="0 0 700 650" aria-hidden="true" fill="none">
      <g transform="rotate(-24 350 325)" stroke="var(--accent)">
        <ellipse cx="350" cy="325" rx="356" ry="121"/>
        <ellipse cx="350" cy="325" rx="365" ry="129" opacity=".46" strokeDasharray="1 6"/>
        <ellipse className={s.signal} cx="350" cy="325" rx="356" ry="121" pathLength="100" stroke="var(--blue)" strokeDasharray=".1 43 .1 56.8" strokeWidth="7" strokeLinecap="round"/>
      </g>
      <path stroke="var(--blue)" opacity=".7" d="M82 314L142 261 122 368Z M570 145L600 211 646 179Z"/>
      {points.map(([cx,cy])=><g key={cx}>
        <circle cx={cx} cy={cy} r="10" fill="var(--blue)" opacity=".16"/>
        <circle cx={cx} cy={cy} r="3.5" fill="var(--blue)" stroke="var(--ink)"/>
      </g>)}
    </svg>
    {enhance&&<SceneLayer/>}
    <picture>
      <source media="(max-width: 520px)" srcSet="/portraits/phone.webp"/>
      <Image className={s.face} alt="Krishna Kumar Barnwal smiling, with his arms folded" src="/portraits/hero.webp" width={720} height={941} unoptimized loading="eager" fetchPriority="high"/>
    </picture>
  </div>
}
