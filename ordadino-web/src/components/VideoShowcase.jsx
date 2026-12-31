import { useRef, useState, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'
import RevealBlock from './RevealBlock.jsx'
import { showcase } from '../data/konten.js'

function formatTime(t) {
  if (!Number.isFinite(t)) return '0:00'
  const m = Math.floor(t / 60)
  const s = Math.floor(t % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function VideoShowcase() {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onTime = () => {
      setCurrent(v.currentTime)
      setDuration(v.duration || 0)
      setProgress(v.duration ? (v.currentTime / v.duration) * 100 : 0)
    }
    const onEnd = () => setPlaying(false)
    v.addEventListener('timeupdate', onTime)
    v.addEventListener('loadedmetadata', onTime)
    v.addEventListener('ended', onEnd)
    return () => {
      v.removeEventListener('timeupdate', onTime)
      v.removeEventListener('loadedmetadata', onTime)
      v.removeEventListener('ended', onEnd)
    }
  }, [])

  const togglePlay = async () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      await v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  const onSeek = (e) => {
    const v = videoRef.current
    if (!v || !v.duration) return
    const next = (Number(e.target.value) / 100) * v.duration
    v.currentTime = next
    setProgress(Number(e.target.value))
  }

  const toggleMute = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  return (
    <section id="showcase" className="bg-bg hairline-b">
      <div className="page-wrap py-16 sm:py-20">
        <RevealBlock className="grid grid-cols-1 md:grid-cols-12 gap-6 md:items-end">
          <div className="md:col-span-7">
            <p className="font-ui text-[11px] font-bold tracking-[0.22em] uppercase text-accent">{showcase.label}</p>
            <h2 className="mt-4 font-display text-[2.8rem] sm:text-6xl lg:text-7xl text-ink">
              {showcase.judul}
            </h2>
          </div>
          <p className="md:col-span-5 font-body text-[15px] sm:text-base leading-relaxed text-muted md:pb-2">
            {showcase.deskripsi}
          </p>
        </RevealBlock>
      </div>

      <RevealBlock className="border-t border-white/12">
        <div className="relative bg-black">
          <div className="relative aspect-video w-full overflow-hidden">
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              src={showcase.videoSrc}
              poster={showcase.poster}
              muted={muted}
              playsInline
              preload="metadata"
            />
            {/* subtle bottom gradient for controls readability */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg/80 to-transparent" aria-hidden="true" />

            {!playing && (
              <button
                type="button"
                onClick={togglePlay}
                className="absolute inset-0 flex items-center justify-center"
                aria-label="Putar video"
              >
                <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center border border-white/40 bg-bg/35 text-ink hover:border-accent hover:text-accent transition-colors">
                  <Play size={28} fill="currentColor" aria-hidden="true" />
                </span>
              </button>
            )}
          </div>

          <div className="border-t border-white/12 bg-surface px-4 sm:px-6 py-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-ink hover:border-accent hover:text-accent transition-colors shrink-0"
                aria-label={playing ? 'Jeda video' : 'Putar video'}
              >
                {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              </button>

              <div className="flex-1 min-w-0">
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="0.1"
                  value={progress}
                  onChange={onSeek}
                  className="w-full cursor-pointer"
                  aria-label="Posisi video"
                />
              </div>

              <span className="font-ui text-[11px] tracking-[0.04em] text-muted tabular-nums shrink-0">
                {formatTime(current)} / {formatTime(duration)}
              </span>

              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-ink hover:border-accent hover:text-accent transition-colors shrink-0"
                aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
              >
                {muted ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </RevealBlock>
    </section>
  )
}
