'use client'
import Image from 'next/image'
import {useRef,useState} from 'react'
import {Maximize2,X} from 'lucide-react'
import type {Capture} from '@/content/cases'
import s from './work.module.css'

export function Gallery({shots,name}:{shots:Capture[],name:string}){
  const dialog=useRef<HTMLDialogElement>(null)
  const [index,setIndex]=useState(0)
  const current=shots[index]!
  return <div className={s.gallery}>
    {shots.map((shot,i)=><figure key={shot.file}>
      <a className={s.enlarge} href={'/projects/'+shot.file} aria-label={'Enlarge '+shot.alt} onClick={e=>{
        if(!dialog.current?.showModal||e.ctrlKey||e.metaKey||e.shiftKey)return
        e.preventDefault()
        setIndex(i)
        dialog.current.showModal()
      }}>
        <Image src={'/projects/'+shot.file} width={shot.file.endsWith('webp')?1010:1280} height={shot.file.endsWith('webp')?554:720}
          alt={shot.alt} sizes={i?'(max-width:760px) 90vw, 45vw':'(max-width:1024px) 90vw, 980px'} loading={i?'lazy':'eager'}/>
        <Maximize2 size={40} aria-hidden/>
      </a>
      <figcaption>{shot.caption}</figcaption>
    </figure>)}
    <dialog ref={dialog} aria-label={name+' screenshot viewer'} className={s.viewer} onKeyDown={e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault()
        setIndex(v=>(v+(e.key==='ArrowRight'?1:-1)+shots.length)%shots.length)
      }
    }}>
      <div><span aria-live="polite">{name} · {index+1} / {shots.length}</span><button aria-label="Close viewer" onClick={()=>dialog.current?.close()}><X/></button></div>
      <section className={s.pan} key={index} aria-label="Screenshot detail" tabIndex={0}><Image unoptimized src={'/projects/'+current.file} width={current.file.endsWith('webp')?1010:1280} height={current.file.endsWith('webp')?554:720} alt={current.alt}/></section>
      <p aria-live="polite">{current.caption}</p>
      {shots.length>1&&<div><button onClick={()=>setIndex((index+shots.length-1)%shots.length)}>Previous image</button>
      <button onClick={()=>setIndex((index+1)%shots.length)}>Next image</button></div>}
    </dialog>
  </div>
}
