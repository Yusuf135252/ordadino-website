import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import RevealBlock from './RevealBlock.jsx'
import { sambutan } from '../data/konten.js'

export default function FeatureSplit() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40])

  return (
    <section id="sorotan" ref={ref} className="bg-surface hairline-b overflow-hidden">
      <div className="page-wrap py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-5 lg:pt-8">
            <RevealBlock>
              <p className="font-ui text-[11px] font-bold tracking-[0.22em] uppercase text-accent">
                {sambutan.label}
              </p>
              <h2 className="mt-4 font-display text-[3rem] sm:text-6xl lg:text-7xl text-ink">
                SUARA
                <span className="block">DARI RUMAH.</span>
              </h2>
            </RevealBlock>

            <RevealBlock delay={0.08} className="mt-8">
              <div className="border-l border-accent pl-5 sm:pl-6">
                <p className="font-body text-[15px] sm:text-base leading-[1.9] text-[#D6D3CD]">
                  {sambutan.paragraf[0]}
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.12} className="mt-6">
              <div className="space-y-5">
                {sambutan.paragraf.slice(1).map((p, idx) => (
                  <p key={idx} className="font-body text-[15px] sm:text-base leading-[1.9] text-muted">
                    {p}
                  </p>
                ))}
              </div>
            </RevealBlock>

            <RevealBlock delay={0.16} className="mt-8 pt-6 border-t border-white/12">
              <div className="flex items-end justify-between gap-6">
                <div>
                  <p className="font-display text-3xl sm:text-4xl text-accent">{sambutan.penutup}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl text-ink uppercase leading-none">{sambutan.nama}</p>
                  <p className="mt-2 font-ui text-[10px] tracking-[0.18em] uppercase text-muted">{sambutan.jabatan}</p>
                </div>
              </div>
            </RevealBlock>
          </div>

          <div className="lg:col-span-7">
            <RevealBlock className="relative">
              <div className="relative overflow-hidden border border-white/12 bg-bg aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5]">
                <motion.div style={{ y }} className="absolute inset-[-40px]">
                  <img
                    src={sambutan.foto.src}
                    alt={sambutan.foto.alt}
                    className="photo-hover h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                    width="1000"
                    height="1250"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(11,11,12,0.72) 0%, rgba(11,11,12,0.0) 45%)' }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-ui text-[10px] font-bold tracking-[0.2em] uppercase text-muted">Ketua Ordadino</p>
                    <p className="mt-2 font-display text-3xl sm:text-4xl text-ink uppercase leading-none">{sambutan.nama}</p>
                  </div>
                  <img
                    src={`${import.meta.env.BASE_URL}images/logo-ordadino.png`}
                    alt=""
                    aria-hidden="true"
                    className="h-12 w-12 object-contain"
                    loading="lazy"
                    width="48"
                    height="48"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between gap-4 font-ui text-[10px] tracking-[0.18em] uppercase text-muted">
                <span>Ordadino / Nogosari</span>
                <span className="h-px flex-1 bg-white/12" aria-hidden="true" />
                <span>Sejak bareng-bareng</span>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  )
}
