'use client'
import {useState,useSyncExternalStore} from 'react'
import {Printer,Copy,Check} from 'lucide-react'
import {Button} from '@/ui/Actions'
import s from './profile.module.css'

const subscribe=()=>()=>{}
export function Tools({email,print=false}:{email:string,print?:boolean}){
  const ready=useSyncExternalStore(subscribe,()=>true,()=>false)
  const [result,setResult]=useState('')
  async function copy(){
    setResult('')
    try{
      await navigator.clipboard.writeText(email)
      setResult('Email copied.')
    }catch{
      setResult('Copy unavailable. Select the email address to copy it manually.')
    }
  }
  // Reserve the same flex rows until clipboard and print controls are usable.
  if(!ready)return <div className={s.tools} aria-hidden="true">
    {print&&<span style={{height:50,width:166}}/>}
    <span style={{height:50,width:158}}/><span/>
  </div>
  return <div className={s.tools}>
    {print&&<Button onClick={()=>window.print()}><Printer size={17} aria-hidden/>Print résumé</Button>}
    <Button variant="outline" onClick={copy}>{result==='Email copied.'?<Check size={16} aria-hidden/>:<Copy size={16} aria-hidden/>}Copy email</Button>
    <span data-copy={result?result==='Email copied.'?'done':'error':undefined} role="status" aria-live="polite">{result}</span>
  </div>
}
