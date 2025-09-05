export default function Hero({ names = 'Alex & TuNombre', onPlay }) {
    return (
        <header className="mx-auto max-w-6xl px-6 pt-16 pb-10 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-pink-400/90 px-3 py-1 text-sm font-black text-pink-950 shadow">
                🎉 Celebrando 8 meses
            </div>
            <h1 className="text-4xl font-black tracking-tight md:text-6xl">{names}</h1>
            <p className="mx-auto mt-2 max-w-2xl text-[var(--muted)]">Ocho meses de risas, aventuras y mucho amor.</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                    onClick={onPlay}
                    className="rounded-full bg-gradient-to-r from-indigo-300 to-blue-300 px-5 py-2 font-extrabold text-slate-900 shadow hover:opacity-90"
                >
                    ▶️ Reproducir canción
                </button>
                <a href="#galeria" className="rounded-full bg-white/10 px-5 py-2 font-extrabold text-white shadow hover:bg-white/20">
                    📸 Ver galería
                </a>
            </div>
        </header>
    )
}