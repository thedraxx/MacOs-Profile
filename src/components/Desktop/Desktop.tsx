'use client'
import React, { useContext } from 'react';
import { Box, Grid } from '@chakra-ui/react';
import Image from 'next/image';
import ShowFolder from '@/components/ShowFolder/ShowFolder';
import TopBar from '@/components/TopBar/TopBar';
import { Proyects } from '@/components/database/Proyects';
import { ShowFolderContext } from '@/components/context/ShowFolder';
import { DesktopIcon } from './DesktopIcon';

export default function Desktop() {

  const { openFolder, isOpen } = useContext(ShowFolderContext);

  return (
    <Box
      bg="gray.200"
      h="100vh"
      position="relative"
      sx={{ isolation: 'isolate' }}
    >
      {/* Fondo optimizado por Next: priority lo precarga al ser el elemento más grande (LCP) */}
      <Image
        src="/sonoma.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        style={{ objectFit: 'cover', zIndex: -1 }}
      />
      <TopBar />
      <Box
        w="100%"
        p={5}
        color="white"
        alignItems="center"
        zIndex="100"
        display="flex"
      >
        {isOpen && <ShowFolder />}

        <Grid
          templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(5, 1fr)" }}
          gap={{ base: 6, md: 2 }}
          marginY={5}
        >
          <DesktopIcon label="About" icon="/firefox.webp" href="/cv" />
          <DesktopIcon label="Github" icon="/github-logo.webp" externalUrl="https://github.com/thedraxx" />
          <DesktopIcon
            label="Warning"
            icon="/icontxt.webp"
            onClick={() => openFolder("TextEdit", "This is a WIP to share all the links I need, this was made in NextJS, ChakraUI and Typescript.")}
          />
          <DesktopIcon
            label="Proyects"
            icon="/mac-folder.webp"
            onClick={() => openFolder("Proyects", "All of my projects are here", Proyects)}
          />
        </Grid>
      </Box>
    </Box>
  )
}
