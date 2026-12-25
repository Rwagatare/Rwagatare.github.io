import { useEffect, useRef, useState } from 'react';

// When something may move by itself: on screen, in the open tab, and nobody pointing at it or using it.
// `moves` is false for people who asked their device for less motion.
const useAutoplay = (held = false) => {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    const [hovering, setHovering] = useState(false);
    const [focused, setFocused] = useState(false);
    const [tabHidden, setTabHidden] = useState(false);
    const [moves] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    useEffect(() => {
        const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
        io.observe(ref.current);
        const onVis = () => setTabHidden(document.hidden);
        document.addEventListener('visibilitychange', onVis);
        return () => {
            io.disconnect();
            document.removeEventListener('visibilitychange', onVis);
        };
    }, []);

    return {
        ref,
        moves,
        running: moves && inView && !held && !hovering && !focused && !tabHidden,
        pauseOn: {
            onPointerEnter: (e) => e.pointerType === 'mouse' && setHovering(true),
            onPointerLeave: () => setHovering(false),
            onFocus: () => setFocused(true),
            onBlur: (e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false),
        },
    };
};

export default useAutoplay;
