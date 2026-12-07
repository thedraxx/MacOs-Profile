'use client'
import useKonamiCode from '@/hooks/useKonamiCode';
import KonamiCodePage from './KonamiCodePage';

// Componente aislado: cuando se activa el Konami Code solo se re-renderiza este overlay,
// no el escritorio completo.
const KonamiOverlay = () => {
    const konamiCode = useKonamiCode();
    if (!konamiCode) return null;
    return <KonamiCodePage konamiCode={konamiCode} />;
}

export default KonamiOverlay
