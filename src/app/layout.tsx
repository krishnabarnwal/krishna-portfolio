import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { Header } from '@/features/shell/Controls'
import { Footer } from '@/features/shell/Footer'
import { profile } from '@/content/portfolio'
import {identity} from '@/lib/meta'
import { site } from '@/lib/site'

const display=localFont({src:'../../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2',variable:'--display',weight:'100 900'})
const mono=localFont({src:'../../node_modules/next/dist/next-devtools/server/font/geist-mono-latin.woff2',variable:'--mono',weight:'100 900'})

export const metadata: Metadata = {
  metadataBase: site,
  title:{default:profile.name+' | '+profile.role,template:'%s | '+profile.name},
  description:'Full-stack projects by Krishna Kumar Barnwal spanning cybersecurity, geospatial systems and AI agents.',
  openGraph:{type:'website',siteName:profile.name,...(site?{images:[{url:'/portraits/share.jpg',width:1200,height:630,alt:profile.name}]}:{})},
  robots:{index:!!site,follow:!!site}
}

// Constant parser-time bootstrap. Never interpolate user input or storage contents into HTML.
const boot = `<script>try{const t=localStorage.getItem('krishna-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch{}<\/script>`

export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en" className={display.variable+' '+mono.variable} suppressHydrationWarning>
    <body id="top">
      <div hidden dangerouslySetInnerHTML={{__html:boot}}/>
      <a className="skip" href="#main">Skip to content</a>
      {site&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:identity(site)}}/>}
      <Header/>
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer/>
    </body>
  </html>
}
