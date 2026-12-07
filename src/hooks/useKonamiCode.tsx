'use client';

import { useCallback, useEffect, useRef, useState } from "react";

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
    const [isActive, setIsActive] = useState(false);
    // El progreso vive en un ref: avanzar en la secuencia no provoca re-renders.
    const progress = useRef(0);
    const timeoutId = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    const dismiss = useCallback(() => {
        clearTimeout(timeoutId.current);
        setIsActive(false);
    }, []);

    // Detecta la secuencia mientras el easter egg está oculto
    useEffect(() => {
        if (isActive) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.code === KONAMI_CODE[progress.current]) {
                progress.current += 1;
            } else {
                // Si falla, la tecla actual puede ser el inicio de una nueva secuencia.
                progress.current = event.code === KONAMI_CODE[0] ? 1 : 0;
            }

            if (progress.current === KONAMI_CODE.length) {
                progress.current = 0;
                setIsActive(true);
                timeoutId.current = setTimeout(() => setIsActive(false), ACTIVE_DURATION_MS);
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isActive]);

    // Mientras está visible, cualquier tecla, clic o toque lo cierra.
    // Se registra después de activarse, así la "A" que completa el código no lo cierra al instante.
    useEffect(() => {
        if (!isActive) return;
        window.addEventListener('keydown', dismiss);
        window.addEventListener('pointerdown', dismiss);
        return () => {
            window.removeEventListener('keydown', dismiss);
            window.removeEventListener('pointerdown', dismiss);
        };
    }, [isActive, dismiss]);

    useEffect(() => () => clearTimeout(timeoutId.current), []);

    return isActive;
}

export default useKonamiCode
