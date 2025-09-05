import React, { useRef, useState, useEffect } from 'react'
import Hero from './components/Hero.jsx'
import Card from './components/ui/Card.jsx'
import Timeline from './components/Timeline.jsx'
import Gallery from './components/Gallery.jsx'
import Lightbox from './components/Lightbox.jsx'
import Hearts from './components/Hearts.jsx'


const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UNSIGNED_PRESET


export default function App() {
  const [songPlaying, setSongPlaying] = useState(false)
  const audioRef = useRef(null)
  const [lightbox, setLightbox] = useState(null)


  // ⬇⬇ Timeline con imágenes estáticas (carpeta /public/timeline)
  const [timeline, setTimeline] = useState([
    { title: '🏁 El inicio', note: 'Ese primer mensaje que cambió todo ✨', img: '/timeline/inicio.jpg' },
    { title: '🍕 Primera cita', note: 'La pizza sabía mejor contigo.', img: '/timeline/primera-cita.jpg' },
    { title: '✈️ Mini aventura', note: 'Nuestro viaje exprés, mil fotos y mil risas.', img: '/timeline/aventura.jpg' },
  ])


  const [images, setImages] = useState([]) // Galería (sí usa Cloudinary)


  // ... resto igual ...


  return (
    <div className="min-h-screen text-[var(--text)] bg-[radial-gradient(1200px_1200px_at_110%_-10%,#1c133a_0%,#0f0f14_55%)]">
      <Hearts />
      <Hero names="César & Tu Novia" onPlay={() => { /* música */ }} />


      <section className="mx-auto mb-8 max-w-6xl px-6">
        <Card>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-black">Nuestra historia (con fotos)</h2>
            <span className="text-sm text-[var(--muted)]">Esta sección ocupa todo el ancho</span>
          </div>
          {/* ⬇⬇ sin cloudName/uploadPreset */}
          <Timeline items={timeline} onOpenLightbox={setLightbox} />
        </Card>
      </section>


      {/* Galería (sigue con Cloudinary) */}
      <Gallery
        images={images}
        setImages={setImages}
        cloudName={CLOUD_NAME}
        uploadPreset={UPLOAD_PRESET}
        onOpen={setLightbox}
      />


      <Lightbox src={lightbox} onClose={() => setLightbox(null)} />
    </div>
  )
}