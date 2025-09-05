import Card from './ui/Card.jsx'
import UploadWidget from './UploadWidget.jsx'


export default function Gallery({ images, setImages, cloudName, uploadPreset, onOpen }) {
    function add(urlOrArr) {
        const urls = Array.isArray(urlOrArr) ? urlOrArr : [urlOrArr]
        setImages(prev => [...urls, ...prev])
    }
    return (
        <section className="mx-auto max-w-6xl px-6" id="galeria">
            <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="text-2xl font-black">Nuestra galería</h2>
                <UploadWidget
                    multiple
                    cloudName={cloudName}
                    uploadPreset={uploadPreset}
                    folder="galeria"
                    onUpload={add}
                    buttonLabel="Subir fotos"
                />
            </div>
            {images.length === 0 ? (
                <Card>
                    <div className="grid h-40 place-items-center text-[var(--muted)]">Aún no hay fotos. ¡Sube algunas! 💞</div>
                </Card>
            ) : (
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                    {images.map((src, i) => (
                        <div key={i} className="overflow-hidden rounded-xl border border-white/10">
                            <img
                                src={src}
                                alt={`Foto ${i + 1}`}
                                className="h-48 w-full cursor-pointer object-cover transition hover:scale-[1.03]"
                                onClick={() => onOpen?.(src)}
                            />
                        </div>
                    ))}
                </div>
            )}
        </section>
    )
}