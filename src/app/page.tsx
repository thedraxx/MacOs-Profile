import Desktop from '@/components/Desktop/Desktop';
import KonamiOverlay from '@/components/KonamiCode/KonamiOverlay';

// Server Component: solo compone las partes interactivas, que son Client Components.
export default function Home() {
  return (
    <>
      <KonamiOverlay />
      <Desktop />
    </>
  )
}
