'use client'
import { AnimatePresence } from 'framer-motion';
import useKonamiCode from '@/hooks/useKonamiCode';
import KonamiCodePage from './KonamiCodePage';

// Componente aislado: cuando se activa el Konami Code solo se re-renderiza este overlay,
// no el escritorio completo. AnimatePresence permite la animación de salida.
const KonamiOverlay = () => {
    const isActive = useKonamiCode();
    return (
        <AnimatePresence>
            {isActive && <KonamiCodePage key="konami" />}
        </AnimatePresence>
    );
}

export default KonamiOverlay
