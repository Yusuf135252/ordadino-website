import RevealBlock from './RevealBlock.jsx'
import { pengurusInti, koordinatorDivisi } from '../data/pengurus.js'
import { galeri, brandGridIntro, site } from '../data/konten.js'

export default function BrandGrid() {
  return (
    <section id="struktur" className="bg-surface hairline-b">
      <div className="page-wrap py-16 sm:py-20">
        <RevealBlock className="grid grid-cols-1 md:grid-cols-12 gap-6 md:items-end">
          <div className="md:col-span-7">
            <p className="font-ui text-[11px] font-bold tracking-[0.22em] uppercase text-accent">{brandGridIntro.label}</p>
            <h2 className="mt-4 font-display text-[2.8rem] sm:text-6xl lg:text-7xl text-ink">
              {brandGridIntro.judul}
            </h2>
          </div>
          <p className="md:col-span-5 font-body text-[15px] sm:text-base leading-relaxed text-muted md:pb-2">
            {brandGridIntro.deskripsi}
          </p>
        </RevealBlock>
      </div>

      {/* Pengurus Inti grid - lined */}
      <div className="border-t border-white/12">
        <div className="page-wrap py-6 flex items-center justify-between gap-4">
          <p className="font-ui text-[10px] font-bold tracking-[0.22em] uppercase text-muted">Pengurus Inti (PI)</p>
          <span className="font-ui text-[10px] tracking-[0.16em] uppercase text-muted">{pengurusInti.length} orang</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 border-t border-white/12">
          {pengurusInti.map((p, i) => (
            <div
              key={p.jabatan}
              className={`min-h-[160px] sm:min-h-[190px] p-5 sm:p-6 border-b border-white/12 ${ (i % 2 !== 1) ? 'border-r' : '' } ${(i % 3 !== 2) ? 'lg:border-r' : 'lg:border-r-0'} ${ (i % 2 === 1) ? 'border-r-0 lg:border-r' : '' }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-ui text-[10px] font-bold tracking-[0.16em] uppercase text-muted">{String(i + 1).padStart(2, '0')}</span>
                <span className={`block h-2 w-2 ${p.tone === 'red' ? 'bg-accent' : 'bg-white/30'}`} aria-hidden="true" />
              </div>
              <div className="mt-10 sm:mt-14">
                <p className={`font-display text-[1.8rem] sm:text-[2.2rem] leading-[0.95] uppercase ${p.tone === 'red' ? 'text-accent' : 'text-ink'}`}>
                  {p.nama}
                </p>
                <p className="mt-3 font-ui text-[11px] sm:text-[12px] tracking-[0.06em] text-muted">{p.jabatan}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Koordinator divisi - lined editorial grid, different rhythm */}
      <div className="border-t border-white/12">
        <div className="page-wrap py-6 flex items-center justify-between gap-4">
          <p className="font-ui text-[10px] font-bold tracking-[0.22em] uppercase text-muted">Koordinator Divisi (PH)</p>
          <span className="font-ui text-[10px] tracking-[0.16em] uppercase text-muted">Penggerak harian</span>
        </div>
        <div className="border-t border-white/12">
          {koordinatorDivisi.map((p, i) => {
            const isEmpty = p.kosong || p.nama === 'Belum terisi'
            return (
              <div key={p.jabatan} className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 px-4 md:px-8 py-5 border-b border-white/12 items-start">
                <div className="sm:col-span-2 flex items-center gap-3">
                  <span className="font-ui text-[10px] tracking-[0.14em] text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span className="inline-flex border border-white/20 px-2 py-1 font-ui text-[9px] font-bold tracking-[0.14em] uppercase text-muted">{p.divisi}</span>
                </div>
                <p className="sm:col-span-6 font-body text-[15px] text-[#D6D3CD] leading-snug">{p.jabatan}</p>
                <div className="sm:col-span-4 sm:text-right">
                  <p className={`font-display text-[1.5rem] sm:text-[1.8rem] leading-[0.95] uppercase ${isEmpty ? 'text-muted/50' : 'text-ink'}`}>{p.nama}</p>
                  {isEmpty ? <p className="mt-1 font-ui text-[10px] tracking-[0.06em] text-accent">Posisi terbuka — edit di src/data/pengurus.js</p> : null}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Gallery grid - different rhythm */}
      <div id="galeri" className="border-t border-white/12">
        <div className="page-wrap py-6 flex items-center justify-between gap-4">
          <p className="font-ui text-[10px] font-bold tracking-[0.22em] uppercase text-muted">Galeri Dokumentasi</p>
          <span className="font-ui text-[10px] tracking-[0.16em] uppercase text-muted">{site.nama}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 border-t border-white/12">
          {galeri.map((item, i) => {
            const span = i === 0 ? 'lg:col-span-7' : i === 1 ? 'lg:col-span-5' : i === 2 ? 'lg:col-span-5' : 'lg:col-span-7'
            const ratio = item.span === 'tall' ? 'aspect-[3/4]' : 'aspect-[4/3]'
            return (
              <figure key={item.src} className={`${span} border-b border-white/12 ${i % 2 === 0 ? 'sm:border-r' : 'sm:border-r-0'} lg:border-r border-white/12`}>
                <div className={`media-zoom overflow-hidden ${ratio} bg-bg`}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="900"
                    className="photo-hover h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex items-end justify-between gap-4 px-4 py-4 border-t border-white/12">
                  <span className="font-display text-xl sm:text-2xl uppercase text-ink leading-none">{item.judul}</span>
                  <span className="font-ui text-[10px] tracking-[0.16em] uppercase text-muted">{String(i + 1).padStart(2, '0')}</span>
                </figcaption>
              </figure>
            )
          })}
        </div>
        <div className="page-wrap py-5">
          <p className="font-ui text-[11px] text-muted">
            <span className="text-accent">*</span> Ganti foto di <code className="text-[#D6D3CD]">public/images/</code> dan sesuaikan di <code className="text-[#D6D3CD]">src/data/konten.js</code>.
          </p>
        </div>
      </div>
    </section>
  )
}
