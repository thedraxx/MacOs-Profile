'use client'
import { Box, Image, Text } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import React from 'react'

// GIF original del portfolio: fondo transparente y animado
const MARIO_GIF = 'https://media.tenor.com/q0qduzwIc7cAAAAi/mario-8bit.gif'

const KonamiCodePage = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ position: 'fixed', inset: 0, zIndex: 1000 }}
        >
            <Box
                w="100%"
                h="100%"
                display="flex"
                flexDirection="column"
                justifyContent="center"
                alignItems="center"
                bg="rgba(0, 0, 0, 0.8)"
                backdropFilter="blur(6px)"
                cursor="pointer"
            >
                <motion.div
                    initial={{ scale: 0.6, y: 40 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                >
                    <Image
                        src={MARIO_GIF}
                        alt="Mario"
                        w={{ base: '70vw', md: 'auto' }}
                        maxW="320px"
                        filter="drop-shadow(0 20px 40px rgba(0, 0, 0, 0.5))"
                    />
                </motion.div>
                <Text mt={6} fontSize="13px" color="whiteAlpha.700">
                    Press any key or tap to close
                </Text>
            </Box>
        </motion.div>
    )
}

export default KonamiCodePage
