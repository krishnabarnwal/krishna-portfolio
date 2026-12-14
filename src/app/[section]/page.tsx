import {pageMeta} from '@/lib/meta'
import {notFound} from 'next/navigation'
import {About,Experience,Contact,Resume} from '@/features/profile/Pages'

const sections=[
  {slug:'about',title:'About',description:'Meet Krishna through the engineering and visual decisions behind his projects.',body:<About/>},
  {slug:'experience',title:'Experience',description:'Education, full-stack internship, college communities and hackathons.',body:<Experience/>},
  {slug:'resume',title:'Résumé',description:'Software Development Engineer Intern candidate studying at ABES Engineering College. Print the one-page summary of projects, skills and experience.',body:<Resume/>},
  {slug:'contact',title:'Contact',description:'Reach Krishna by email and explore his professional and coding profiles.',body:<Contact/>},
]
type Props={params:Promise<{section:string}>}
export const generateStaticParams=()=>sections.map(s=>({section:s.slug}))
async function findSection({params}:Props){
  const {section}=await params
  return sections.find(s=>s.slug===section) ?? notFound()
}
export async function generateMetadata(props:Props){
  const {title,description,slug}=await findSection(props)
  return pageMeta('/'+slug,title,description,slug==='about'?'about':'home')
}
export default async function Section(props:Props){return (await findSection(props)).body}
