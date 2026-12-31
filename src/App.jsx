import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import { ArrowRight, Menu, X, MapPin, MessageCircle, Mail, Phone } from 'lucide-react'
import { site, navLinks } from './data/konten.js'
import HeroBanner from './components/HeroBanner.jsx'
import ScheduleStrip from './components/ScheduleStrip.jsx'
import FeatureSplit from './components/FeatureSplit.jsx'
import VideoShowcase from './components/VideoShowcase.jsx'
import BrandGrid from './components/BrandGrid.jsx'

function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg/88 border-b border-white/12 backdrop-blur-[2px]">
      <nav className="page-wrap flex items-center justify-between gap-4 py-3">
        <a href="#beranda" className="flex items-center gap-3 group" aria-label="Ordadino beranda">
          <span className="flex h-10 w-10 items-center justify-center shrink-0">
            <img src={`${import.meta.env.BASE_URL}images/logo-ordadino.png`} alt="Logo Ordadino" className="h-10 w-10 object-contain" width="40" height="40" loading="eager" decoding="async" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.6rem] tracking-[-0.03em] text-ink group-hover:text-accent transition-colors">ORDADINO</span>
            <span className="font-ui text-[9px] tracking-[0.24em] text-muted uppercase mt-0.5 hidden sm:block">Nogosari</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="font-ui text-[11px] font-semibold tracking-[0.14em] uppercase text-muted hover:text-ink transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#agenda" className="hidden md:inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-ui text-[11px] font-bold tracking-[0.1em] uppercase text-[#F4F2ED] border border-accent hover:bg-[#e23318] transition-colors">
          Lihat Agenda
          <ArrowRight size={14} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-white/20 text-ink hover:border-accent hover:text-accent transition-colors"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div id="menu-mobile" className="md:hidden border-t border-white/12 bg-bg px-4 pb-5 pt-2">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="block py-3 font-ui text-sm font-semibold tracking-[0.1em] uppercase text-muted border-b border-white/10 hover:text-ink" onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#agenda" className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-accent px-5 py-3 font-ui text-sm font-bold tracking-[0.06em] uppercase text-[#F4F2ED] border border-accent" onClick={() => setOpen(false)}>
            Lihat Agenda
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-bg">
      <div className="page-wrap py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center shrink-0">
                <img src={`${import.meta.env.BASE_URL}images/logo-ordadino.png`} alt="Logo Ordadino" className="h-12 w-12 object-contain" loading="lazy" width="48" height="48" />
              </span>
              <div>
                <p className="font-display text-4xl leading-[0.95] text-ink uppercase">ORDADINO</p>
                <p className="mt-1 font-ui text-[10px] tracking-[0.2em] uppercase text-muted">Organisasi Muda-Mudi Nogosari</p>
              </div>
            </div>
            <p className="mt-6 max-w-[30rem] font-body text-[15px] leading-relaxed text-muted">
              {site.tagline}
            </p>
            <p className="mt-6 font-display text-3xl sm:text-4xl text-accent">{site.slogan}</p>
          </div>

          <div className="lg:col-span-3">
            <p className="font-ui text-[10px] font-bold tracking-[0.22em] uppercase text-muted">Navigasi</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="font-body text-[15px] text-[#D6D3CD] hover:text-accent transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-ui text-[10px] font-bold tracking-[0.22em] uppercase text-muted">Kontak & Komunitas</p>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={17} className="text-accent mt-0.5 shrink-0" aria-hidden="true" />
                <span className="font-body text-[15px] text-[#D6D3CD] leading-relaxed">{site.lokasi}</span>
              </li>
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-body text-[15px] text-[#D6D3CD] hover:text-accent transition-colors">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent shrink-0" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>
                  <span>@ordadino (Instagram)</span>
                </a>
              </li>
              <li>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-body text-[15px] text-[#D6D3CD] hover:text-accent transition-colors">
                  <MessageCircle size={17} className="text-accent shrink-0" aria-hidden="true" />
                  <span>WhatsApp Pengurus</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 font-body text-[15px] text-[#D6D3CD] hover:text-accent transition-colors">
                  <Mail size={17} className="text-accent shrink-0" aria-hidden="true" />
                  <span>{site.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/12 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-ui text-[11px] tracking-[0.04em] text-muted">© 2026 {site.nama} — {site.kepanjangan}. {site.slogan}</p>
          <p className="font-ui text-[11px] tracking-[0.04em] text-muted flex items-center gap-2"><Phone size={13} aria-hidden="true" className="text-accent" />Nogosari, Sidokarto, Godean, Sleman</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg text-ink font-body overflow-x-hidden">
        <Nav />
        <main id="main">
          <HeroBanner />
          <ScheduleStrip />
          <FeatureSplit />
          <VideoShowcase />
          <BrandGrid />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
