import type {ReactNode} from 'react'
import Image from 'next/image'
import type {Project} from '@/content/portfolio'

type Slot={children:ReactNode}
export function Eyebrow({children}:Slot){return <p className="label">{children}</p>}
export function SectionHeading({title,aside}:{title:string,aside?:ReactNode}){
  return <div className="sectionHead"><h2>{title}</h2>{aside}</div>
}
export function Editorial({children}:Slot){return <div className="copy">{children}</div>}
export function Divider(){return <hr className="divider"/>}
export function Status({children}:Slot){return <span className="status">{children}</span>}
export function Tags({items}:{items:string[]}){
  return <ul className="tags" aria-label="Technologies">{items.map(item=><li key={item}>{item}</li>)}</ul>
}
export function Stat({value,label}:{value:string,label:string}){
  return <dl className="stat"><dt>{label}</dt><dd>{value}</dd></dl>
}
export function TimelineItem({children}:Slot){return <li className="timeline">{children}</li>}
export function ImageFrame({image,children,caption}:{image?:Project['image'],children?:ReactNode,caption:string}){
  return <figure className="frame"><div>{image?<Image {...image} alt={image.alt} sizes="(max-width: 1280px) 92vw, 1200px"/>:children}</div><figcaption>{caption}</figcaption></figure>
}
export function Bento({children}:Slot){return <div className="bento">{children}</div>}
export function Skeleton(){return <div className="skeleton" role="status"><span className="sr-only">Loading</span></div>}
export function EmptyState({children}:Slot){return <p className="empty">{children}</p>}
export function ErrorState({children}:Slot){return <div className="fault" role="alert">{children}</div>}
