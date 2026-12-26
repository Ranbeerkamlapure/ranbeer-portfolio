import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile } from '../../data/content'
import PixelDesk from '../PixelDesk'

const year = new Date().getFullYear()

function ContactEmail() {
  const email = useRef(null)
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (!status) return
    const timer = window.setTimeout(() => setStatus(''), status === 'copied' ? 2200 : 5000)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      // Some preview windows and non-HTTPS hosts block clipboard access.
      if (!email.current) return
      window.getSelection()?.selectAllChildren(email.current)
      setStatus('manual')
    }
  }

  return (
    <div className="contact-email">
      <a ref={email} href={`mailto:${profile.email}`}>{profile.email}</a>
      <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
        {status === 'copied' ? <Check size={19} aria-hidden /> : <Copy size={18} aria-hidden />}
      </button>
      <span role="status" className="absolute inset-x-0 top-full mt-1 text-center text-xs text-ice">
        {status === 'copied' && 'Email copied'}
        {status === 'manual' && 'Copy the highlighted address manually.'}
      </span>
    </div>
  )
}

export default function Contact() {
  return (
    <section id="contact" data-section aria-labelledby="contact-title" className="section-pad bg-void">
      <div className="contact-closing mx-auto max-w-6xl">
        <div className="flex flex-1 flex-col items-center justify-center py-20 text-center">
          <h2 id="contact-title" data-split-title>Let's build something.</h2>
          <ContactEmail />
          <div className="mt-9 flex flex-wrap justify-center gap-x-6 sm:gap-x-10">
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact-link">
              GitHub <ArrowUpRight size={15} aria-hidden />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-link">
              LinkedIn <ArrowUpRight size={15} aria-hidden />
            </a>
            <a href="/Ranbeer_Kamlapure_Resume.pdf" download="Ranbeer_Kamlapure_Resume.pdf" className="contact-link">
              Resume <ArrowDown size={15} aria-hidden />
            </a>
          </div>
        </div>

        <footer className="contact-footer">
          <PixelDesk />
          <div className="contact-meta">
            <p>© {year} {profile.name}</p>
            <p>{profile.location}</p>
            <a href="#signal" className="contact-link">
              Back to top <ArrowUp size={15} aria-hidden />
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
