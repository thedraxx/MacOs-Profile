'use client'
import React, { useContext } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import Image from 'next/image';
import { ChangeColorContext } from '@/components/context/ChangeColor';
import { Section, paragraphStyles } from '../../Section';

export const Page0 = () => {
    const { colorActive } = useContext(ChangeColorContext)
    return (
        <Section>
            <Flex direction={{ base: 'column', md: 'row' }} align={{ base: 'center', md: 'flex-start' }} gap={{ base: 5, md: 8 }}>
                <Box
                    w={{ base: '150px', md: '200px' }}
                    flexShrink={0}
                    borderRadius="28px"
                    overflow="hidden"
                    border="4px solid"
                    borderColor={colorActive}
                    boxShadow="0 12px 30px rgba(0, 0, 0, 0.18)"
                    transition="border-color .2s"
                >
                    <Image
                        src="/autor.webp"
                        alt="Picture of the author"
                        width={600}
                        height={800}
                        sizes="200px"
                        priority
                        style={{ width: "100%", height: "auto", display: "block" }}
                    />
                </Box>
                <Box textAlign={{ base: 'center', md: 'left' }}>
                    <Text as="h1" fontSize={{ base: '3xl', md: '4xl' }} fontWeight="800" color="gray.900" lineHeight="1.1" letterSpacing="-0.02em">
                        Francisco Cerrano
                    </Text>
                    <Text fontSize="lg" fontWeight="600" color={colorActive} mt={2}>
                        FullStack Developer.
                    </Text>
                    <Text {...paragraphStyles} mt={4} textAlign="left">
                        I have experience programming with the React library for frontend development, React Native for mobile applications, and Next.js a framework for server-side rendered and static web applications. Additionally, I have developed using technologies such as C# with Microsoft .NET and Python.
                        I proudly hold both an Electromechanical Technician degree from Escuela Industrial Nrta Sra de la Guardia and a Software Developer Degree from Escuela Superior de Comercio Justo Jose de Urquiza.
                    </Text>
                </Box>
            </Flex>
        </Section>
    )
}
