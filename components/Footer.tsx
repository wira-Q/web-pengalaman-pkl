import { Instagram, Linkedin, Github, Twitter } from 'lucide-react'

const socials = [
  { icon: Instagram, href: 'https://instagram.com/...' },
  { icon: Linkedin, href: 'https://linkedin.com/in/...' },
  { icon: Github, href: 'https://github.com/...' },
]

export default function Footer() {
  return (
    <footer className="border-t border-neutral-100 py-10 text-center">
      <div className="flex justify-center gap-6 mb-4">
        {socials.map(({ icon: Icon, href }) => (
          <a key={href} href={href} target="_blank"
            className="text-neutral-400 hover:text-neutral-900 transition-colors">
            <Icon size={20} />
          </a>
        ))}
      </div>
      <p className="text-sm text-neutral-400">PKL © 2025</p>
    </footer>
  )
}