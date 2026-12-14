export const profile = {
  name: 'Krishna Kumar Barnwal',
  role: 'Full-Stack Developer | AI & Intelligent Systems',
  target:'Software Development Engineer Intern (SDE Intern)',
  city: 'Ghaziabad, India',
  college:'ABES Engineering College',
  degree:'B.Tech in Computer Science and Engineering',
  period:'2025–2029',
  ygpa:'9.05',
  semesters:['8.96','9.13'],
  school:['Class XII · 78.6%','Class X · 82.8%'],
  internship:{role:'Full Stack Web Development Intern',employer:'Codomax Digital Solutions',start:'September 2026',status:'Completed'},
  communities:['ACES · Graphic Design Team'],
  leadership:'Team leader and developer, BUGS SLAYER',
  events:[
    ['Smart India Hackathon 2026','College-level participation · SIH26001','bhumi-raksha'],
    ['ViCoDethon 2026','Participated','autora'],
    ['Paytm Build for India AI Hackathon','Participated',''],
    ['OSCode Decode SIH 2026','Participated',''],
    ['HackSynergy','Participated · 24-hour national hackathon · E-Cell IPEC',''],
    ['Adobe University Hackathon','Participated · Adobe',''],
    ['Hack The Matrix','Participated · Vibe coding hackathon · E-Cell IPEC',''],
    ['EXORA 2.0: Unveil The Build','Participated · ABES Engineering College','']
  ],
  courses:'JavaScript and Python · LinkedIn Learning · 2026',
  leetCode:{date:'13 December 2026',solved:40},
  codeChef:{date:'13 December 2026',solved:174,rating:1304},
  email: 'krishnaaaaa005@gmail.com',
  links: {
    GitHub:'https://github.com/krishnabarnwal',
    LinkedIn:'https://www.linkedin.com/in/krishna-kumar-barnwal/',
    LeetCode:'https://leetcode.com/u/krishnabarnwal/',
    CodeChef:'https://www.codechef.com/users/krishnabarnwal'
  }
}

export const experience=[profile.internship.role+' at '+profile.internship.employer,profile.leadership,...profile.communities]
export type Project = {
  slug:string
  name:string
  category:string
  summary:string
  status:string
  stack:string[]
  demo?: {href:string, label:string}
  source?:string
  image?: {src:`/${string}`, alt:string, width:number, height:number}
}
export const projects: Project[] = [
  {
    slug:'sentinelx-ai', name:'SentinelX AI', category:'Cybersecurity',
    status:'Simulated public demo',
    summary:'Review assets, network topology and security findings in one place. The public demo uses simulated data. Actual scanning is limited to authorized local environments.',
    stack:['React','TypeScript','FastAPI','MongoDB','Nmap','Gemini API','NVD API'],
    demo:{href:'https://sentinelx-ai-beige.vercel.app/',label:'Open simulated demo'},
    source:'https://github.com/krishnabarnwal/SENTINELX-AI'
  },
  {
    slug:'bhumi-raksha',name:'Bhumi-Raksha AI',category:'Geospatial systems',
    status:'SIH 2026 · College level',
    summary:'I led BUGS SLAYER for SIH26001. Our map uses deterministic weighted scoring to explore rainfall scenarios and landslide risk. The command center helps prioritize incidents and match responders to their needs.',
    stack:['React','MapLibre GL JS','FastAPI','PostgreSQL','PostGIS','Docker']
  },
  {
    slug:'autora',name:'Autora',category:'AI agents',status:'Autonomous creator',
    summary:'Autora discovers topics, evaluates candidates and decides what to publish. It generates content and keeps a record of past decisions for later cycles.',
    stack:['React','Node.js','Express.js','MongoDB','Gemini API'],
    demo:{href:'https://autora-chi.vercel.app/',label:'Open demo'}
  },
  {
    slug:'studentos',name:'StudentOS-AI',category:'Education',status:'In active development',
    summary:'I’m building a workspace for planning classes, tracking assignments and preparing for a career. The planned tools include an AI coach and résumé matching.',
    stack:['React','Node.js','PostgreSQL','Prisma','LLM APIs']
  }
]
export const navigation = [
  {href:'/work',title:'Work'}, {href:'/about',title:'About'},
  {href:'/lab',title:'Lab'}, {href:'/contact',title:'Contact'}
]
export const routes = ['/',...navigation.map(item=>item.href),'/resume','/experience',...projects.map(p=>'/work/'+p.slug)]
