import { useEffect, useRef } from 'react'


export default function UploadWidget({ cloudName, uploadPreset, folder, multiple = false, onUpload, sources = ['local', 'url', 'camera'], buttonLabel = 'Subir foto' }) {
    const widgetRef = useRef(null)


    useEffect(() => {
        if (!window.cloudinary) return
        widgetRef.current = window.cloudinary.createUploadWidget({
            cloudName,
            uploadPreset,
            folder,
            sources,
            multiple,
            maxFiles: multiple ? 20 : 1,
            clientAllowedFormats: ['jpg', 'jpeg', 'png', 'webp'],
            styles: {
                palette: {
                    window: '#0f0f14',
                    sourceBg: '#0f0f14',
                    windowBorder: '#ffffff24',
                    tabIcon: '#ffffff',
                    inactiveTabIcon: '#b9bed1',
                    menuIcons: '#ffffff',
                    textDark: '#ffffff',
                    textLight: '#ffffff',
                    link: '#7aa7ff',
                    action: '#ff6aa9',
                    highlight: '#ff6aa9',
                    border: '#ffffff24',
                    buttons: '#7aa7ff',
                },
            },
        }, (error, result) => {
            if (error) { console.error('Cloudinary error:', error); return }
            if (result && result.event === 'success') {
                const url = result.info.secure_url
                onUpload?.(multiple ? [url] : url, result.info)
            }
        })
    }, [cloudName, uploadPreset, folder, multiple, onUpload, sources])


    function open() {
        if (!widgetRef.current) {
            alert('El widget aún no está listo. Revisa si el script de Cloudinary cargó en index.html.')
            return
        }
        widgetRef.current.open()
    }


    return (
        <button onClick={open} className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-bold shadow-md bg-gradient-to-r from-blue-400 to-indigo-400 text-slate-900 hover:opacity-90">
            ⬆️ {buttonLabel}
        </button>
    )
}