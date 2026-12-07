"use client"
import { ChangeColorProvider } from '@/components/context/ChangeColor'
import { ShowFolderProvider } from '@/components/context/ShowFolder'
import { GlobalThemeChakra } from '@/theme/Theme'
import { ChakraProvider } from '@chakra-ui/react'
import { CacheProvider } from '@chakra-ui/next-js'
import React from 'react'

const Provider = ({ children }: { children: React.ReactNode }) => {
    return (
        // CacheProvider inyecta los estilos de Emotion en el HTML del servidor (sin parpadeo al cargar)
        <CacheProvider>
            <ChakraProvider theme={GlobalThemeChakra}>
                <ShowFolderProvider>
                    <ChangeColorProvider>
                        {children}
                    </ChangeColorProvider>
                </ShowFolderProvider>
            </ChakraProvider>
        </CacheProvider>

    )
}

export default Provider