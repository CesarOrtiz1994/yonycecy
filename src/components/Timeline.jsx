import Card from './ui/Card.jsx'


export default function Timeline({ items, onOpenLightbox }) {
    return (
        <section className="relative" id="timeline">
            {/* Línea central vertical (solo desktop) */}
            <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-pink-400/60 via-white/25 to-transparent md:block" />


            <div className="space-y-10">
                {items.map((it, idx) => {
                    const left = idx % 2 === 0
                    return (
                        <div key={idx} className="relative grid grid-cols-1 gap-5 md:grid-cols-2">
                            {/* Nodo en la línea central */}
                            <div className="absolute left-1/2 top-6 hidden -translate-x-1/2 md:block">
                                <span className="inline-block h-4 w-4 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 shadow-[0_0_0_6px_rgba(255,106,169,0.25)]" />
                            </div>


                            {/* Fila alternada: izquierda o derecha */}
                            {left ? (
                                <>
                                    <div className="md:pr-10">
                                        <TimelineCard item={it} onOpenLightbox={onOpenLightbox} align="left" />
                                    </div>
                                    <div />
                                    {/* Conector del nodo al card (lado izquierdo) */}
                                    <div className="pointer-events-none absolute right-1/2 top-8 hidden h-0.5 w-10 bg-white/30 md:block" />
                                </>
                            ) : (
                                <>
                                    <div />
                                    <div className="md:pl-10">
                                        <TimelineCard item={it} onOpenLightbox={onOpenLightbox} align="right" />
                                    </div>
                                    {/* Conector del nodo al card (lado derecho) */}
                                    <div className="pointer-events-none absolute left-1/2 top-8 hidden h-0.5 w-10 bg-white/30 md:block" />
                                </>
                            )}
                        </div>
                    )
                })}
            </div>
        </section>
    )
}


function TimelineCard({ item, onOpenLightbox, align }) {
    const { title, note, img } = item
    return (
        <Card className="transition-transform duration-300 hover:-translate-y-0.5">
            <div className="flex flex-col gap-3">
                <div className={`text-xs uppercase tracking-widest text-pink-300/80 ${align === 'right' ? 'text-right md:text-left' : ''}`}>
                    {align === 'left' ? 'Capítulo' : 'Recuerdo'}
                </div>
                <div className="text-xl font-extrabold">{title}</div>
                <p className="m-0 text-[15px] leading-relaxed text-white/80">{note}</p>
                <div className="overflow-hidden rounded-xl border border-white/10">
                    {img ? (
                        <img
                            src={img}
                            className="h-72 w-full cursor-pointer object-cover transition-transform duration-500 hover:scale-[1.03]"
                            alt={title}
                            onClick={() => onOpenLightbox?.(img)}
                        />
                    ) : (
                        <div className="grid h-72 place-items-center bg-white/5 text-slate-400">Sin imagen</div>
                    )}
                </div>
            </div>
        </Card>
    )
}