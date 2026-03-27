import { GithubIcon, LinkedInIcon, MailIcon } from './ui/Icons'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} Luis J Palomo Fleming</p>
        <div className="flex items-center gap-4">
          <a href="https://github.com/luisjpf" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            <GithubIcon size={16} />
          </a>
          <a href="https://linkedin.com/in/luis-palomo-f" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            <LinkedInIcon size={16} />
          </a>
          <a href="mailto:luis@luisj.me" className="hover:text-white transition-colors">
            <MailIcon size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
