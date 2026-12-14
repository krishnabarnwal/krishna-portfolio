import { notFound } from 'next/navigation'
import { Gallery } from './Gallery'
export const metadata={title:'Design system',robots:{index:false,follow:false}}
export default function DesignSystem(){
  if(process.env.NODE_ENV!=='development') notFound()
  return <Gallery/>
}
