'use client'
import React, { useContext } from 'react';
import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { ShowFolderContext } from '../context/ShowFolder';
import { MacWindow } from '../MacOS/MacWindow';

const ShowFolder = () => {
    const { infoFolder, closeFolder, proyects } = useContext(ShowFolderContext);
    const hasProjects = proyects.length > 0;

    return (
        <MacWindow
            title={infoFolder.title}
            onClose={closeFolder}
            width={{ base: 'calc(100% - 16px)', md: '680px' }}
            height={{ base: hasProjects ? '75%' : '50%', md: hasProjects ? '440px' : '300px' }}
        >
            {hasProjects ? (
                <Flex direction="column" minH="100%">
                    <Grid
                        templateColumns={{ base: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(4, 1fr)' }}
                        gap={2}
                        p={5}
                    >
                        {proyects.map((proyect) => (
                            <Flex
                                key={proyect.url}
                                as="a"
                                href={proyect.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                direction="column"
                                align="center"
                                p={3}
                                borderRadius="10px"
                                transition="background .15s"
                                _hover={{ bg: 'rgba(0, 0, 0, 0.06)' }}
                                _focusVisible={{ outline: '2px solid', outlineColor: 'blue.400' }}
                            >
                                <Image src="/mac-folder.webp" alt="" width={64} height={46} />
                                <Text
                                    mt={2}
                                    fontSize="12px"
                                    fontWeight="500"
                                    textAlign="center"
                                    display="flex"
                                    alignItems="center"
                                    gap="4px"
                                >
                                    {proyect.name}
                                    <ExternalLink size={11} />
                                </Text>
                            </Flex>
                        ))}
                    </Grid>
                    {/* Barra de estado, como en el Finder */}
                    <Text mt="auto" py={2} fontSize="11px" color="gray.500" textAlign="center" borderTop="1px solid rgba(0, 0, 0, 0.06)">
                        {proyects.length} items
                    </Text>
                </Flex>
            ) : (
                <Box p={6} fontSize="14px" lineHeight="1.7" color="gray.700">
                    {infoFolder.description}
                </Box>
            )}
        </MacWindow>
    );
};

export default ShowFolder;
