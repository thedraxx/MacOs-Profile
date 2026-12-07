'use client'
import React from 'react';
import { Box, Text } from '@chakra-ui/react';

interface SectionProps {
    title?: string;
    children: React.ReactNode;
}

// Contenedor común de las secciones del CV dentro de la ventana.
export const Section = ({ title, children }: SectionProps) => (
    <Box p={{ base: 5, md: 8 }} maxW="720px">
        {title && (
            <Text as="h2" fontSize={{ base: '2xl', md: '3xl' }} fontWeight="700" color="gray.900" mb={4} letterSpacing="-0.02em">
                {title}
            </Text>
        )}
        {children}
    </Box>
);

export const paragraphStyles = {
    fontSize: '15px',
    lineHeight: '1.75',
    color: 'gray.700',
};
