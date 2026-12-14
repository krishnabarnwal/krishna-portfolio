import type {Metadata} from 'next'
import {profile} from '@/content/portfolio'
import {site} from './site'

export function pageMeta(path:string,title:string,description:string,cover='home'):Metadata{
  const full=path==='/'?profile.name+' | '+title:title+' | '+profile.name
  const base={title:{absolute:full},description}
  if(!site)return base
  const url=new URL(path,site)
  const image=path.startsWith('/work/')?'/projects/'+cover+'-og.png':'/share/'+cover+'.jpg'
  const images=[{url:new URL(image,site),width:1200,height:630,alt:full}]
  return {...base,alternates:{canonical:url},
    openGraph:{title:full,description,siteName:profile.name,type:path.startsWith('/work/')?'article':'website',url,images},
    twitter:{card:'summary_large_image',title:full,description,images}}
}

export function identity(origin:URL){
  const person={'@id':new URL('/about#author',origin).href}
  return JSON.stringify({'@context':'https://schema.org','@graph':[
    {...person,'@type':'Person',name:profile.name,description:profile.role,sameAs:Object.values(profile.links),url:new URL('/about',origin)},
    {'@type':'WebSite',name:profile.name,url:origin,author:person}
  ]}).replace(/</g,'\\u003c')
}
