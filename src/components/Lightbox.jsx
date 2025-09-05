export default function Lightbox({ src, onClose }) {
    if (!src) return null
    return (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" onClick={onClose}>
            <img src={src} alt="" className="max-h-[85vh] max-w-[95vw] rounded-xl" />
        </div>
    )
}