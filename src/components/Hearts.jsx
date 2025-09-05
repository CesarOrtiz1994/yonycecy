import { useEffect, useRef, useState } from 'react'


export default function Hearts() {
    const [hearts, setHearts] = useState([])
    const idRef = useRef(0)


    function spawnHeart(n = 1) {
        setHearts(prev => {
            const next = [...prev]
            for (let i = 0; i < n; i++) {
                const id = ++idRef.current
                next.push({
                    id,
                    left: Math.random() * 100, // vw
                    duration: 7 + Math.random() * 5, // s
                    opacity: 0.5 + Math.random() * 0.5,
                    size: 14 + Math.floor(Math.random() * 4),
                })
                // auto remove
                setTimeout(() => {
                    setHearts(hs => hs.filter(h => h.id !== id))
                }, 12000)
            }
            return next
        })
    }


    useEffect(() => {
        // iniciales
        spawnHeart(16)
        const t = setInterval(() => spawnHeart(1), 1200)
        function onKey(e) { if (e.key.toLowerCase() === 'l') { spawnHeart(12) } }
        window.addEventListener('keydown', onKey)
        return () => { clearInterval(t); window.removeEventListener('keydown', onKey) }
    }, [])


    return (
        <div className="hearts" aria-hidden>
            {hearts.map(h => (
                <div
                    key={h.id}
                    className="heart"
                    style={{ left: `${h.left}vw`, opacity: h.opacity, width: h.size, height: h.size, animationDuration: `${h.duration}s` }}
                >
                    <span></span>
                    <span></span>
                </div>
            ))}
        </div>
    )
}