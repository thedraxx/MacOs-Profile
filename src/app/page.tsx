import { DesktopShell } from '@/components/MacOS/DesktopShell';
import KonamiOverlay from '@/components/KonamiCode/KonamiOverlay';

// Server Component: el escritorio sin ventanas abiertas (los íconos viven en DesktopShell).
export default function Home() {
  return (
    <>
      <KonamiOverlay />
      <DesktopShell />
    </>
  )
}
