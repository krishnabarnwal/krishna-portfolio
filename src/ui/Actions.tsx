import Link from 'next/link'
import { ArrowUpRight, LoaderCircle } from 'lucide-react'
import type {ButtonHTMLAttributes,ReactNode} from 'react'

type Variant='primary'|'secondary'|'outline'|'text'
type Control=ButtonHTMLAttributes<HTMLButtonElement>
export function Button({variant='primary',loading,children,disabled,className='',...props}:Control & {variant?:Variant,loading?:boolean}){
  return <button type="button" className={'action '+(variant==='outline'?'outlined':variant)+' '+className} disabled={loading||disabled} aria-busy={loading} {...props}>
    {loading && <LoaderCircle size={16} className="spinner"/>}{children}
  </button>
}
export function ActionLink({href,children,variant='text',arrow=true}:{href:string,children:ReactNode,variant?:Variant,arrow?:boolean}){
  const className='action '+(variant==='outline'?'outlined':variant)
  const label=<>{children}{arrow&&<ArrowUpRight size={17}/>}</>
  if(href.startsWith('https://'))return <a href={href} className={className}>{label}</a>
  return <Link prefetch={false} href={href} className={className}>{label}</Link>
}
export function IconButton({label,children,...props}:Control & {label:string}){
  return <button type="button" aria-label={label} className="iconButton" {...props}>{children}</button>
}
export function ContactLink({email}:{email:string}){
  return <a className="contactLink" href={'mailto:'+email}>{email}<ArrowUpRight size={16}/></a>
}
