'use client'
import React, { useContext } from 'react';
import { Grid } from '@chakra-ui/react';
import { ShowFolderContext } from '@/components/context/ShowFolder';
import { GITHUB_URL, NOTES_FOLDER, PROJECTS_FOLDER } from '@/components/database/Folders';
import { DesktopIcon } from './DesktopIcon';

// Íconos del escritorio. Se renderizan en DesktopShell, así que están en todas las páginas
// y quedan visibles detrás de cualquier ventana abierta.
export const DesktopIcons = () => {
  const { openFolder } = useContext(ShowFolderContext);

  return (
    // Columna vertical a la izquierda: con una ventana centrada queda libre ese costado,
    // así los íconos no quedan tapados.
    <Grid
      templateColumns="1fr"
      gap={{ base: 2, md: 3 }}
      p={{ base: 3, md: 5 }}
      w="fit-content"
    >
      <DesktopIcon label="About" icon="/firefox.webp" href="/cv" />
      <DesktopIcon label="Github" icon="/github-logo-light.webp" externalUrl={GITHUB_URL} />
      <DesktopIcon
        label="Warning"
        icon="/icontxt.webp"
        onClick={() => openFolder(NOTES_FOLDER.title, NOTES_FOLDER.description)}
      />
      <DesktopIcon
        label="Proyects"
        icon="/mac-folder.webp"
        onClick={() => openFolder(PROJECTS_FOLDER.title, PROJECTS_FOLDER.description, PROJECTS_FOLDER.proyects)}
      />
    </Grid>
  )
}
