'use client'
import React, { useContext } from 'react';
import { Grid } from '@chakra-ui/react';
import { ShowFolderContext } from '@/components/context/ShowFolder';
import { GITHUB_URL, NOTES_FOLDER, PROJECTS_FOLDER } from '@/components/database/Folders';
import { DesktopShell } from '@/components/MacOS/DesktopShell';
import { DesktopIcon } from './DesktopIcon';

export default function Desktop() {
  const { openFolder } = useContext(ShowFolderContext);

  return (
    <DesktopShell>
      <Grid
        templateColumns={{ base: '1fr', md: 'repeat(5, auto)' }}
        justifyContent="start"
        gap={{ base: 2, md: 4 }}
        p={{ base: 3, md: 5 }}
        w="fit-content"
      >
        <DesktopIcon label="About" icon="/firefox.webp" href="/cv" />
        <DesktopIcon label="Github" icon="/github-logo.webp" externalUrl={GITHUB_URL} />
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
    </DesktopShell>
  )
}
