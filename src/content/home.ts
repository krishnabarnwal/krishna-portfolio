import {projects,profile} from './portfolio'

type Story={
  slug:string
  field:string
  question:string
  answer:string
  caption:string
  shot?:string
}

const stories:Story[]=[
  {
    slug:'sentinelx-ai',field:'Cybersecurity / AI / Full stack',
    question:'Which device needs attention first?',
    answer:'SentinelX maps discovered assets and their connections, then pairs vulnerability assessments with an AI analyst and security reports. Network scanning runs only in authorized local environments.',
    shot:'sentinel',caption:'Public demo · Simulated network and findings'
  },
  {
    slug:'autora',field:'Autonomous AI / Full stack',
    question:'How does an agent avoid writing the same post twice?',
    answer:'Autora discovers topics and weighs each candidate against past decisions. It generates and publishes a post, then saves the decision in persistent memory for the next cycle.',
    shot:'autora',caption:'Public dashboard · Connection pending at capture'
  },
  {
    slug:'bhumi-raksha',field:'GIS / Disaster response / Full stack',
    question:'When rain changes the risk map, where should help go?',
    answer:'I led BUGS SLAYER and helped develop our SIH26001 entry. We simulated rainfall and mapped landslide risk with an explainable, deterministic weighted score. The command center pairs citizen SOS requests with responders.',
    caption:'Temporary illustration · Terrain and response route'
  },
  {
    slug:'studentos',field:'Productivity / AI / Full stack',
    question:'Can career prep fit around a full class schedule?',
    answer:'I’m building a shared workspace for coursework and career planning. Planned workflows connect the Daily Planner and assignment tracking to CareerOS, AI coaching and résumé matching.',
    caption:'Temporary diagram · Planned StudentOS workflows'
  }
]
export const featured=stories.map(story=>{
  const project=projects.find(p=>p.slug===story.slug)
  if(!project) throw Error('Missing project '+story.slug)
  return {...project,...story}
})
export const domains=[
  ['Full-stack engineering','I build responsive interfaces in React and TypeScript, including this Next.js site. My projects use REST APIs built with Node.js and Express.js or Python and FastAPI.'],
  ['AI & intelligent systems','In Autora, the Gemini API sits inside a decision pipeline. Persistent memory gives the language model context across publishing cycles.'],
  ['Data & infrastructure','I use MongoDB for decision records and PostgreSQL with PostGIS for geographic data. My workflow includes Git, Docker and Vercel deployments. Prisma is part of the StudentOS plan.'],
  ['Cybersecurity & geospatial systems','I use network diagrams to connect authorized scans with vulnerability assessments, and GIS maps to show how rainfall affects risk across terrain.']
] as const
export const milestones=[
  [profile.period,profile.college,profile.degree+' · First-year YGPA '+profile.ygpa+'/10'],
  ['2026','Smart India Hackathon','Team leader and developer, BUGS SLAYER · College-level participation'],
  ['2026','Hackathons','Participant in ViCoDethon and Paytm Build for India AI Hackathon'],
  [profile.internship.start+' start',profile.internship.employer,profile.internship.role+' · '+profile.internship.status],
  ['Campus','Graphic design',profile.communities.join(' / ')]
] as const
export const current={slug:'studentos',title:'StudentOS-AI',note:'I’m working on how students plan their week. Alongside full-stack development, I’m exploring AI systems, cybersecurity and algorithmic problem-solving.'}
