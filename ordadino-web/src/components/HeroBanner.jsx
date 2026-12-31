import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight } from 'lucide-react'
import { site, hero } from '../data/konten.js'

const ease = [0.22, 1, 0.36, 1]

export default function HeroBanner() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)

  // subtle "active visual" cycle to showcase the hero zoom treatment
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setActive((v) => (v + 1) % 2), 6000)
    return () => clearInterval(id)
  }, [reduce])

  return (
    <section id="beranda" className="relative min-h-svh bg-bg overflow-hidden hairline-b">
      <div className="absolute inset-0">
        <motion.img
          key={active}
          src={hero.foto.src}
          alt={hero.foto.alt}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: 'grayscale(100%) contrast(1.08) brightness(0.62)' }}
          initial={reduce ? { scale: 1, opacity: 1 } : { scale: 1.06, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: reduce ? 0 : 6, ease: 'easeOut' }}
          width="1600"
          height="1200"
          fetchPriority="high"
          decoding="async"
        />
        {/* dark gradient only at bottom for legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(11,11,12,0.96) 0%, rgba(11,11,12,0.72) 28%, rgba(11,11,12,0.18) 58%, rgba(11,11,12,0.08) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 page-wrap min-h-svh flex flex-col justify-end pt-28 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease, delay: 0.05 }}
              className="flex items-center gap-4 font-ui text-[11px] sm:text-[12px] font-semibold tracking-[0.24em] uppercase text-muted"
            >
              <span className="inline-block h-px w-10 bg-accent" aria-hidden="true" />
              <span>{hero.kicker}</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease, delay: 0.12 }}
              className="mt-5 font-display text-[4.2rem] sm:text-[6.5rem] md:text-[8rem] lg:text-[9.5rem] xl:text-[11rem] text-ink"
            >
              <span className="block">ORDADINO</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease, delay: 0.2 }}
              className="mt-6 flex flex-col sm:flex-row sm:items-end gap-6 sm:gap-10"
            >
              <p className="max-w-[34rem] font-body text-base sm:text-lg leading-relaxed text-[#D6D3CD]">
                {hero.subjudul}
              </p>
              <p className="font-display text-[1.8rem] sm:text-[2.4rem] text-accent shrink-0">
                {site.slogan}
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease, delay: 0.28 }}
            className="lg:col-span-4 lg:justify-self-end w-full lg:max-w-[22rem]"
          >
            <div className="border border-white/12 bg-bg/55 p-5 sm:p-6">
              <p className="font-ui text-[10px] font-bold tracking-[0.22em] uppercase text-muted">
                {hero.acaraTerdekat.label}
              </p>
              <p className="mt-3 font-display text-2xl sm:text-3xl text-ink leading-[0.95]">
                {hero.acaraTerdekat.judul}
              </p>
              <div className="mt-4 space-y-1 font-ui text-[12px] tracking-[0.04em] text-[#D6D3CD]">
                <p>{hero.acaraTerdekat.tanggal}</p>
                <p className="text-muted">{hero.acaraTerdekat.tempat}</p>
              </div>
              <a
                href={hero.ctaUtama.href}
                className="mt-6 inline-flex items-center gap-3 bg-accent px-6 py-3.5 font-ui text-[12px] font-bold tracking-[0.12em] uppercase text-[#F4F2ED] border border-accent hover:bg-[#e23318] transition-colors"
              >
                {hero.ctaUtama.label}
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, ease, delay: 0.4 }}
          className="mt-10 pt-5 border-t border-white/12 flex items-center justify-between gap-4"
        >
          <p className="font-ui text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-muted">
            Nogosari, Sidokarto, Godean, Sleman
          </p>
          <div className="flex items-center gap-2" aria-label="Indikator visual">
            {[0, 1].map((i) => (
              <span
                key={i}
                className={`block h-[2px] transition-all duration-300 ${i === active ? 'w-8 bg-accent' : 'w-4 bg-white/30'}`}
                aria-hidden="true"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
