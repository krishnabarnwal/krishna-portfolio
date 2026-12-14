'use client'
import { useId,useRef,useState,type ReactNode } from 'react'
import { motion,useReducedMotion } from 'motion/react'
import { X } from 'lucide-react'
import { Button,IconButton } from './Actions'

export function Toggle({label,active,onChange}:{label:string,active:boolean,onChange:(v:boolean)=>void}){
  return <button type="button" role="switch" aria-checked={active} onClick={()=>onChange(!active)} className="switch">{label}<span/></button>
}
export function Filters({label,items,value,onChange}:{label:string,items:string[],value:string,onChange:(v:string)=>void}){
  return <div className="filters" role="group" aria-label={label}>{items.map(item=>
    <button key={item} type="button" aria-pressed={item===value} onClick={()=>onChange(item)}>{item}</button>
  )}</div>
}
export function Dialog({trigger,title,children}:{trigger:string,title:string,children:ReactNode}){
  const ref=useRef<HTMLDialogElement>(null)
  const id=useId()
  return <><Button variant="outline" aria-haspopup="dialog" onClick={()=>ref.current?.showModal()}>{trigger}</Button>
    <dialog ref={ref} aria-labelledby={id}>
      <div className="flex justify-between items-center gap-4"><h3 id={id}>{title}</h3>
        <IconButton label="Close dialog" onClick={()=>ref.current?.close()}><X size={18}/></IconButton>
      </div>
      {children}
    </dialog></>
}
export function Tooltip({label,tip,children}:{label:string,tip:string,children:ReactNode}){
  const id=useId()
  const [visible,set]=useState(false)
  return <span className="tip" onMouseEnter={()=>set(true)} onMouseLeave={()=>set(false)}>
    <IconButton label={label} aria-describedby={id} onFocus={()=>set(true)} onBlur={()=>set(false)}
      onClick={()=>set(true)} onKeyDown={e=>{if(e.key==='Escape')set(false)}}>{children}</IconButton>
    <span role="tooltip" id={id} hidden={!visible}>{tip}</span>
  </span>
}
export function Reveal({children,order=0}:{children:ReactNode,order?:number}){
  const reduced=useReducedMotion()
  return <motion.div className="reveal" initial={false} whileInView={reduced!==false?undefined:{y:[7,0],opacity:[.85,1]}}
    viewport={{once:true}} transition={{duration:.42,delay:Math.min(order,4)*.045}}>{children}</motion.div>
}
