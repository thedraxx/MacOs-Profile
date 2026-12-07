'use client';

import { useEffect, useRef, useState } from "react";

const KONAMI_CODE = [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'KeyB',
    'KeyA'
]

const ACTIVE_DURATION_MS = 7000;

const useKonamiCode = () => {
    const [isKonamiCodeActivated, setIsKonamiCodeActivated] = useState(false);
    // El progreso vive en un ref: avanzar en la secuencia no provoca re-renders.
    const progress = useRef(0);

    useEffect(() => {
        let timeoutId: ReturnType<typeof setTimeout> | undefined;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.code === KONAMI_CODE[progress.current]) {
                progress.current += 1;
            } else {
                // Si falla, la tecla actual puede ser el inicio de una nueva secuencia.
                progress.current = event.code === KONAMI_CODE[0] ? 1 : 0;
            }

            if (progress.current === KONAMI_CODE.length) {
                progress.current = 0;
                setIsKonamiCodeActivated(true);
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => setIsKonamiCodeActivated(false), ACTIVE_DURATION_MS);
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            clearTimeout(timeoutId);
        };
    }, []);

    return isKonamiCodeActivated;
}

export default useKonamiCode
