'use client'
import { Box, Image, Text } from '@chakra-ui/react'
import React from 'react'

interface Props {
    konamiCode: boolean
}

const KonamiCodePage = ({ konamiCode }: Props) => {
    const marioGIF = '/mario.gif'
    return (
        <Box
            position={"fixed"}
            inset={0}
            display={"flex"}
            flexDirection={"column"}
            justifyContent={"center"}
            alignItems={"center"}
            w={"100%"}
            h={"100%"}
            zIndex={1000}
            bg={"rgba(0,0,0,0.8)"}
            transition={"all 0.5s ease"}
            pointerEvents={konamiCode ? "none" : "all"}
        >
            {/* El GIF local tiene fondo blanco: se muestra como una tarjeta redondeada */}
            <Image
                w={{ base: "70%", md: "auto" }}
                maxW="360px"
                borderRadius="24px"
                boxShadow="0 24px 70px rgba(0, 0, 0, 0.5)"
                src={marioGIF}
                alt="Mario"
                sx={{ imageRendering: "pixelated" }}
            />
        </Box>
    )
}

export default KonamiCodePage