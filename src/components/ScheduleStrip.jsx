import { MapPin } from 'lucide-react'
import RevealBlock from './RevealBlock.jsx'
import { agenda } from '../data/konten.js'

function statusTone(status) {
  if (status === 'Segera') return 'bg-accent text-[#F4F2ED] border-accent'
  return 'bg-transparent text-ink border-white/28'
}

export default function ScheduleStrip() {
  return (
    <section id="agenda" className="bg-bg hairline-b">
      <div className="page-wrap py-16 sm:py-20">
        <RevealBlock className="grid grid-cols-1 md:grid-cols-12 gap-6 md:items-end">
          <div className="md:col-span-7">
            <p className="font-ui text-[11px] font-bold tracking-[0.22em] uppercase text-accent">Agenda / Jadwal</p>
            <h2 className="mt-4 font-display text-[2.8rem] sm:text-6xl lg:text-7xl text-ink">
              IKUT GERAK
              <span className="block text-muted">BARENG-BARENG.</span>
            </h2>
          </div>
          <p className="md:col-span-5 font-body text-[15px] sm:text-base leading-relaxed text-muted md:pb-2">
            Catat tanggalnya, ajak teman, datang bareng. Geser untuk lihat jadwal lainnya.
          </p>
        </RevealBlock>
      </div>

      <div className="hairline-t">
        <div className="schedule-scroll">
          <div className="flex min-w-max">
            {agenda.map((item, i) => (
              <article
                key={item.judul}
                className="group relative flex w-[82vw] min-w-[280px] max-w-[420px] shrink-0 flex-col border-r border-white/12 bg-bg"
              >
                {/* sticky-feel label pinned to edge */}
                <div className="flex items-stretch border-b border-white/12">
                  <div className="flex min-w-[5.5rem] items-center justify-center border-r border-white/12 bg-surface px-4 py-4">
                    <span className="font-display text-2xl sm:text-3xl text-ink leading-none whitespace-nowrap">
                      {item.tanggal.split(' ').slice(0, 2).join(' ')}
                    </span>
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-3 px-4 py-4">
                    <span className="font-ui text-[10px] font-bold tracking-[0.18em] uppercase text-muted">
                      {item.tanggal.split(' ').slice(2).join(' ')}
                    </span>
                    <span className={`inline-flex border px-2.5 py-1 font-ui text-[9px] font-bold tracking-[0.14em] uppercase ${statusTone(item.status)}`}>
                      {item.status}
                    </span>
                  </div>
                </div>

                <div className="media-zoom relative aspect-[4/3] overflow-hidden bg-surface">
                  <img
                    src={item.tone === 'red' ? `${import.meta.env.BASE_URL}images/sumpah-pemuda.jpg` : item.tone === 'teal' ? `${import.meta.env.BASE_URL}images/voli.jpg` : `${import.meta.env.BASE_URL}images/jathilan.jpg`}
                    alt={`Dokumentasi suasana untuk ${item.judul}`}
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="600"
                    className="photo-hover h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" aria-hidden="true" />
                  <div className="absolute left-4 top-4">
                    <span className="font-ui text-[10px] font-bold tracking-[0.16em] uppercase text-ink/90 bg-bg/60 border border-white/12 px-2.5 py-1">
                      {String(i + 1).padStart(2, '0')} / Agenda
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-display text-[1.7rem] sm:text-[2rem] text-ink leading-[0.95]">
                    {item.judul}
                  </h3>
                  <p className="mt-3 font-body text-[14px] leading-relaxed text-muted flex-1">
                    {item.deskripsi}
                  </p>
                  <p className="mt-5 flex items-center gap-2 font-ui text-[11px] tracking-[0.04em] text-muted">
                    <MapPin size={13} className="text-accent shrink-0" aria-hidden="true" />
                    <span>{item.lokasi}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="page-wrap py-4 flex items-center justify-between gap-4">
          <span className="font-ui text-[10px] tracking-[0.18em] uppercase text-muted">Geser ke samping</span>
          <span className="h-px flex-1 bg-white/12" aria-hidden="true" />
          <span className="font-ui text-[10px] tracking-[0.18em] uppercase text-muted">{agenda.length} agenda</span>
        </div>
      </div>
    </section>
  )
}
