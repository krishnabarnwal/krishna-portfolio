import {featured} from './home'

export type Capture={file:string,alt:string,caption:string}
type Study={
  title:string
  status:string
  role?:string
  repo?:string
  tools:string[]
  evidence:string
  overview:string
  flow:[string,string][]
  decisions:[string,string][]
  limit:string
  shots:Capture[]
}
const notes:Record<string,Study>={
  'sentinelx-ai':{
    title:'A security review that starts with the asset.',
    status:'Simulated public demo',
    tools:['React','TypeScript','Vite','Zustand','Recharts','FastAPI','Python','MongoDB','Nmap','Gemini API','NVD API'],
    evidence:'Local edition · Source reviewed',
    overview:'A chart can tell a reviewer how many findings exist. To decide what to review, they need the affected asset, its services and the context behind a finding. SentinelX connects the inventory and topology to assessment history, an AI-assisted analyst and a printable report.',
    flow:[
      ['Review console','React and TypeScript present the command center. Zustand holds interface state and Recharts renders summary charts.'],
      ['Authorized local assessment','The local FastAPI service coordinates Nmap output and service inventory. The Vercel demo runs separately on simulated data.'],
      ['Assessment records','The assessment service connects observations to advisory information from NVD. MongoDB stores records for history and reporting, with a local JSON fallback.'],
      ['Analysis and handoff','The analyst can use Gemini or a deterministic response. The report view brings the assessment and its supporting evidence together.']
    ],
    decisions:[
      ['Separate public and local editions','A visitor can explore a realistic dashboard without granting the website access to a network. The trade-off is that demo findings tell us nothing about the visitor’s devices.'],
      ['Keep the analyst optional','An unavailable model or a timeout triggers deterministic output. A reviewer can still read the recorded findings, with less flexibility in how the explanation is phrased.']
    ],
    limit:'The dashboard and report use demonstration data. A posture score summarizes one assessment. It cannot establish that an environment is secure. A useful next step is to evaluate how consistently reviewers interpret the report.',
    shots:[
      {file:'posture.webp',alt:'Command center with posture, assets and findings from the demo dataset',caption:'Command center · Repository screenshot, simulated dataset. Navigation and scope cropped.'},
      {file:'report.webp',alt:'Demonstration report with executive summary and severity distribution',caption:'Report preview · Repository screenshot. Scope and identifiers obscured.'},
      {file:'sentinel-demo.jpg',alt:'SentinelX public deployment with the simulated data banner',caption:'Public deployment · Captured in Chromium. Demo address redacted.'}
    ]
  },
  autora:{
    title:'An autonomous editor that can choose to skip.',
    status:'Dashboard captured while connecting',
    repo:'https://github.com/krishnabarnwal/Autora',
    tools:['React','Node.js','Express.js','MongoDB','Google Gemini API','Vercel','Render'],
    evidence:'Publishing cycle · Source reviewed',
    overview:'A scheduled writer can repeat yesterday’s idea in different words. Autora gives each cycle a memory of earlier editorial choices. The worker decides when to run, the pipeline decides what merits a post, and the dashboard lets a reader inspect the record.',
    flow:[
      ['Discover','The Node.js worker starts a cycle. Discovery collects candidates from sources such as arXiv and Hacker News.'],
      ['Filter','A MongoDB memory check blocks repeats and places discouraged topics behind fresh ones. An empty shortlist ends the cycle before a model call.'],
      ['Decide','Gemini evaluates the shortlist. A skip is a valid editorial outcome.'],
      ['Generate','Only an accepted candidate enters the second model call, which drafts the post.'],
      ['Publish','The publisher records the final post and its published memory. The React dashboard reads the record through Express.'],
      ['Remember','TopicMemory retains decision history. Optional strategic memory receives a copy, while MongoDB remains authoritative.']
    ],
    decisions:[
      ['Spend model calls after filtering','The cycle allows up to two model calls. Checking memory first saves both when every candidate is blocked. An overly broad repetition rule could also suppress a worthwhile update.'],
      ['Limit the cost of a dependency failure','The optional memory integration aborts slow requests with a timer. A mirror failure produces a warning and leaves the local decision intact. The trade-off is that the secondary record can lag.']
    ],
    limit:'The historical totals come from a previous run. The captured Vercel dashboard was still connecting, so the current Render service state and publication totals remain unverified. A connected cycle-detail capture would make the historical decisions easier to inspect.',
    shots:[{file:'autora-demo.jpg',alt:'Autora overview in the connecting state with empty metric fields',caption:'Public dashboard · Connection pending at capture. Empty values do not indicate zero activity.'}]
  },
  'bhumi-raksha':{
    title:'From a change in rainfall to a response plan.',
    status:'SIH 2026 · College-level prototype',
    role:'Team leader and developer · BUGS SLAYER · SIH26001',
    repo:'https://github.com/krishnabarnwal/bhumi-raksha-ai',
    tools:['React','Vite','MapLibre GL JS','FastAPI','PostgreSQL','PostGIS','Docker','Docker Compose'],
    evidence:'Sikkim prototype · Source reviewed',
    overview:'A district team needs to see why a location changed priority and which requests need attention. I led BUGS SLAYER’s college-level Smart India Hackathon entry for North-Eastern India. Our prototype focuses on Sikkim and connects a scenario map with a citizen SOS and command-center workflow.',
    flow:[
      ['Geographic context','PostgreSQL with PostGIS holds geographic records. The provider layer separates example inputs from connected sources.'],
      ['Explainable scoring','The FastAPI application normalizes six factors, including rainfall, slope and antecedent soil conditions. Configurable weights produce a score with named contributions.'],
      ['Scenario view','React and MapLibre display geography, priority lists and alert panels. The rainfall control lets a viewer compare scenarios.'],
      ['Incident response','Citizen SOS requests enter a separate prioritization queue. The command center matches incident needs to simulated response capabilities.']
    ],
    decisions:[
      ['Explain each point','A weighted sum lets a reviewer trace a change back to an input. The weights are prototype assumptions. The resulting score is neither a trained prediction nor a calibrated probability.'],
      ['Keep a request through a connection loss','The citizen interface uses an offline outbox. A pending request can be retried when connectivity returns. A queued request still needs confirmation before anyone can assume it arrived.']
    ],
    limit:'The prototype uses simulated inputs and response providers. It has no live emergency dispatch connection. Independent validation and reviewed data sources would be required before operational use.',
    shots:[]
  },
  studentos:{
    title:'One week for coursework and career preparation.',
    status:'In active development',
    tools:['React','Node.js','Prisma','PostgreSQL','AI / LLM APIs'],
    evidence:'Design brief · Proposed architecture',
    overview:'A lab submission and an interview practice session compete for the same evening. StudentOS-AI explores how one daily planner could show that conflict before a student commits to both. The following is a proposed product flow. Individual modules have not been independently verified.',
    flow:[
      ['Collect commitments','A React workspace would bring class dates, attendance and assignment deadlines into one academic view.'],
      ['Plan the day','A Node.js service could use Prisma and PostgreSQL to organize tasks by date, preserving fixed classes when regenerating a plan.'],
      ['Fit in career work','CareerOS would bring preparation tasks and résumé matching into the same time budget.'],
      ['Review suggestions','An AI coach could explain a proposed change. The student would decide whether to accept it.']
    ],
    decisions:[
      ['What stays fixed?','A regenerated schedule should protect classes and submitted assignments. The open design question is how to show a conflict when the remaining time is too short.'],
      ['What should a coach change?','One proposed boundary is to let the coach suggest a revised plan while keeping the final edit with the student. This adds a confirmation step but keeps changes visible.']
    ],
    limit:'A working module capture, accessible source and delivery milestones are still needed. The next evidence to collect is a dated plan before and after an assignment moves. No production results are claimed.',
    shots:[]
  }
}
export const cases=featured.map(p=>{
  const note=notes[p.slug]
  if(!note)throw Error('Missing case study for '+p.slug)
  return {...p,...note,source:note.repo??p.source,planned:p.slug==='studentos'}
})
export type CaseRecord=typeof cases[number]
