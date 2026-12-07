'use client'
import React, { useContext } from 'react';
import { Box } from '@chakra-ui/react';
import Image from 'next/image';
import { AnimatePresence } from 'framer-motion';
import { ShowFolderContext } from '@/components/context/ShowFolder';
import ShowFolder from '@/components/ShowFolder/ShowFolder';
import { DesktopIcons } from '@/components/Desktop/DesktopIcons';
import { MenuBar } from './MenuBar';
import { Dock } from './Dock';

/**
 * Estructura común de todas las páginas: fondo, barra de menú, íconos del escritorio, área de ventanas y Dock.
 * Las páginas solo aportan sus ventanas (children); el escritorio se mantiene igual en todas.
 * La ventana de la carpeta vive acá para poder abrirse desde cualquier página.
 */
export const DesktopShell = ({ children }: { children?: React.ReactNode }) => {
    const { isOpen } = useContext(ShowFolderContext);

    return (
        <Box
            position="relative"
            h="100vh"
            overflow="hidden"
            sx={{ isolation: 'isolate', '@supports (height: 100dvh)': { height: '100dvh' } }}
        >
            {/* Fondo optimizado por Next: priority lo precarga al ser el elemento más grande (LCP) */}
            <Image
                src="/wallpaper.webp"
                alt=""
                fill
                priority
                sizes="100vw"
                style={{ objectFit: 'cover', zIndex: -1 }}
            />
            <MenuBar />

            {/* Área de ventanas: entre la barra de menú y el Dock. Las ventanas no pueden salir de acá. */}
            <Box as="main" position="absolute" top="28px" left={0} right={0} bottom="88px">
                <DesktopIcons />
                {children}
                <AnimatePresence>
                    {isOpen && <ShowFolder key="folder" />}
                </AnimatePresence>
            </Box>

            <Dock />
        </Box>
    );
};
