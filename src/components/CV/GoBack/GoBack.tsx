'use client'
import { Button } from '@chakra-ui/react'
import React from 'react'
import Link from 'next/link'

// El Button se renderiza como <a> (next/link): evita el HTML inválido <a><button>.
export const GoBack = () => {
    return (
        <Button
            as={Link}
            href="/"
            colorScheme="teal"
            variant="outline"
            size="sm"
            padding={5}
            position="absolute"
            top={0}
            right={0}
            zIndex={100}
            margin={5}
        >
            Go Back
        </Button>
    )
}
