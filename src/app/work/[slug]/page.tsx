import {pageMeta} from '@/lib/meta'
import {notFound} from 'next/navigation'
import {cases} from '@/content/cases'
import {Study} from '@/features/work/Study'
import type {Metadata} from 'next'

type Props={params:Promise<{slug:string}>}
export const generateStaticParams=()=>cases.map(({slug})=>({slug}))
async function lookup({params}:Props){
  const {slug}=await params
  return cases.find(p=>p.slug===slug)??notFound()
}
export async function generateMetadata(props:Props):Promise<Metadata>{
  const p=await lookup(props)
  const path='/work/'+p.slug
  const title=p.name+' — '+p.category
  return pageMeta(path,title,p.summary,p.slug)
}
export default async function Case(props:Props){return <Study item={await lookup(props)}/>}
