import {projects} from './portfolio'

export const capabilities=[
  ['Interface engineering','TypeScript, React, Next.js, HTML, CSS, Tailwind CSS, Motion and Three.js','Portfolio 2.0','/'],
  ['APIs and AI agents','JavaScript, Node.js, Express, REST APIs, Gemini, MongoDB and persistent decision memory','Autora','/work/autora'],
  ['Geospatial systems','Python, FastAPI, SQL, PostgreSQL, PostGIS, MapLibre GL JS and Docker Compose','Bhumi-Raksha AI','/work/bhumi-raksha'],
  ['Security visualization','Vite, Zustand, Recharts, Nmap assessment records and NVD data','SentinelX AI','/work/sentinelx-ai'],
  ['In development','Planning a student workspace with Prisma and PostgreSQL','StudentOS-AI','/work/studentos']
] as const

export const practice='I practice data structures and algorithms in C++ and study object-oriented programming, databases, operating systems and computer networks.'
export const workflow='Git, GitHub, Docker, VS Code, WSL2 and Vercel'
const summaries:Record<string,string>={
  'autora':'An editorial agent checks previous decisions before drafting a post with Gemini.',
  'sentinelx-ai':'A network dashboard connects asset records to findings and reports. The public demo uses simulated data.',
  'bhumi-raksha':'A geospatial prototype explains how weighted factors change landslide risk in a rainfall scenario.',
  studentos:'In development. A proposed planner brings coursework and career preparation into one schedule.'
}
export const resumeProjects=projects.map(p=>({...p,detail:summaries[p.slug]}))

export type Artwork={src:`/artwork/${string}`,width:number,height:number,alt:string,caption:string}
export const approvedArt:Artwork[]=[]
