import {chromium} from 'playwright'
import {mkdirSync,readFileSync} from 'node:fs'
import {profile} from '../src/content/portfolio.ts'

const browser=await chromium.launch()
try{
const page=await browser.newPage({viewport:{width:1200,height:630}})
const data=(file,mime)=>'data:'+mime+';base64,'+readFileSync(file).toString('base64')
const font=data('node_modules/next/dist/next-devtools/server/font/geist-latin.woff2','font/woff2')
mkdirSync('public/share',{recursive:true})
for(const [key,label,title,subtitle,photo] of [
 ['home','PORTFOLIO / 02','Krishna Kumar<br>Barnwal','Full-Stack Developer<br>AI & Intelligent Systems','share.jpg'],
 ['about','ABOUT / 01','Curiosity<br>drives me.',profile.name,'about.webp'],
 ['work','WORK / 04','Selected<br>engineering<br>projects',profile.name,'../projects/sentinel-demo.jpg'],
 ['lab','LAB / 06','Engineering<br>Lab','Six interactive experiments']
]){
const visual=photo?'<img src="'+data('public/portraits/'+photo,photo.endsWith('.jpg')?'image/jpeg':'image/webp')+'">':''
const orbits=Array.from({length:42},(_,i)=>'<ellipse cx="880" cy="320" rx="290" ry="'+(105+i*2)+'" transform="rotate('+(-65+i*2)+' 880 320)" />').join('')
await page.setContent(`<style>
@font-face{font-family:G;src:url(${font})}
body{background:#08090f;color:white;margin:0;font:500 29px G}
img,svg{position:absolute;right:0;height:630px}
img{mask-image:linear-gradient(to right,transparent,#000 32%)}
.work img{right:-420px;transform:rotate(-8deg);border:2px solid #9581cc;border-radius:25px;top:70px;height:545px}
main{position:relative;padding:58px 65px;height:514px;display:flex;flex-direction:column;justify-content:space-between}
header{display:flex;gap:55px;align-items:center;font-weight:750;letter-spacing:-1px}
small{font:22px monospace;color:#c4b5fd}
h1{margin:0;font:610 83px/.99 G;letter-spacing:-.055em}
footer{color:#d4d1eb}</style><body class="${key}"><svg width="1200" fill="none" stroke="#a68bfa" stroke-opacity=".64">${orbits}</svg>${visual}<main><header>KRISHNA. <small>${label}</small></header><h1>${title}</h1><footer>${subtitle}</footer></main>`)
await page.evaluate(()=>document.fonts.ready)
await page.screenshot({path:'public/share/'+key+'.jpg',quality:91})
}
}finally{await browser.close()}
