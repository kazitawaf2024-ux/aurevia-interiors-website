import type { ReactNode, SVGProps } from 'react'
import type { socialLinks } from '../lib/site'

type SocialName = (typeof socialLinks)[number]['name']

const paths: Record<SocialName, ReactNode> = {
  Facebook: <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8h3.4Z" />,
  Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.2" /></>,
  YouTube: <><path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9Z"/><path d="m9.8 15.5 5.9-3.5-5.9-3.5v7Z" fill="#080808" /></>,
  TikTok: <path d="M19.6 7.2a5.6 5.6 0 0 1-3.4-1.1v8.1a6.1 6.1 0 1 1-5.3-6.1v3.2a2.9 2.9 0 1 0 2.1 2.8V2h3.2c.2 2 1.5 3.6 3.4 4.1v1.1Z" />,
}

export function SocialIcon({ name, ...props }: SVGProps<SVGSVGElement> & { name: SocialName }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" focusable="false" aria-hidden="true" {...props}>{paths[name]}</svg>
}
