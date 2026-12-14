import { SystemReset } from './Controls'
import { ActionLink } from '@/ui/Actions'
import { profile } from '@/content/portfolio'
import Link from 'next/link'

export function Socials(){
  return <div className="socials">
    <ActionLink href={profile.links.GitHub}>GitHub</ActionLink>
    <ActionLink href={profile.links.LinkedIn}>LinkedIn</ActionLink>
  </div>
}
export function Footer(){
  return <footer>
    <div><Link href="/" className="brand">KRISHNA<span>.</span></Link><p>© 2026 {profile.name}</p></div>
    <nav aria-label="Footer">
      <ActionLink arrow={false} href="/experience">Experience</ActionLink>
      <ActionLink href="/resume">Résumé</ActionLink>
    </nav>
    <Socials/>
    <div><SystemReset/><a href="#top">Back to top ↑</a></div>
  </footer>
}
