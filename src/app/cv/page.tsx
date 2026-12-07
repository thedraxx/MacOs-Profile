'use client'
import React, { useContext, useState } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, Code2, Mail, Route, User } from 'lucide-react';
import ChangeColor from '@/components/changeColor/ChangeColor';
import { ChangeColorContext } from '@/components/context/ChangeColor';
import { FinalPage, Page0, Page3, Page2, Page1 } from '@/components/CV/Pages';
import { DesktopShell } from '@/components/MacOS/DesktopShell';
import { MacWindow } from '@/components/MacOS/MacWindow';

const SECTIONS = [
    { label: 'Profile', Icon: User, Component: Page0 },
    { label: 'Skills', Icon: Code2, Component: Page1 },
    { label: 'Journey', Icon: Route, Component: Page2 },
    { label: 'Now', Icon: Briefcase, Component: Page3 },
    { label: 'Contact', Icon: Mail, Component: FinalPage },
];

export default function CurriculumVitae() {
    const router = useRouter();
    const { colorActive } = useContext(ChangeColorContext);
    const [active, setActive] = useState(0);
    const CurrentPage = SECTIONS[active].Component;

    return (
        <DesktopShell>
            <MacWindow
                title="About Me — Francisco Cerrano"
                onClose={() => router.push('/')}
                // lg: deja libre la columna de íconos del escritorio (~120px a cada lado)
                width={{ base: 'calc(100% - 16px)', md: 'min(960px, calc(100% - 48px))', lg: 'min(960px, calc(100% - 260px))' }}
                height={{ base: 'calc(100% - 16px)', md: 'min(640px, calc(100% - 32px))' }}
            >
                <Flex h="100%" direction={{ base: 'column', md: 'row' }}>
                    {/* Barra lateral (escritorio) / pestañas horizontales (mobile) */}
                    <Flex
                        as="nav"
                        aria-label="CV sections"
                        direction={{ base: 'row', md: 'column' }}
                        w={{ md: '200px' }}
                        flexShrink={0}
                        p={{ base: 2, md: 3 }}
                        gap={1}
                        bg="rgba(0, 0, 0, 0.035)"
                        borderRight={{ md: '1px solid rgba(0, 0, 0, 0.08)' }}
                        borderBottom={{ base: '1px solid rgba(0, 0, 0, 0.08)', md: 'none' }}
                        overflowX={{ base: 'auto', md: 'visible' }}
                    >
                        <Text display={{ base: 'none', md: 'block' }} fontSize="11px" fontWeight="600" color="gray.500" px={2} mb={1}>
                            About Me
                        </Text>
                        {SECTIONS.map(({ label, Icon }, index) => {
                            const isActive = index === active;
                            return (
                                <Flex
                                    key={label}
                                    as="button"
                                    onClick={() => setActive(index)}
                                    aria-current={isActive ? 'page' : undefined}
                                    align="center"
                                    gap={2}
                                    px={2}
                                    py="6px"
                                    borderRadius="6px"
                                    fontSize="13px"
                                    whiteSpace="nowrap"
                                    flexShrink={0}
                                    bg={isActive ? colorActive : 'transparent'}
                                    color={isActive ? 'white' : 'gray.700'}
                                    transition="background .15s"
                                    _hover={isActive ? undefined : { bg: 'rgba(0, 0, 0, 0.06)' }}
                                    _focusVisible={{ outline: '2px solid', outlineColor: 'blue.400' }}
                                >
                                    <Icon size={15} />
                                    {label}
                                </Flex>
                            );
                        })}
                        <Box mt="auto" px={2} pt={4} display={{ base: 'none', md: 'block' }}>
                            <Text fontSize="11px" fontWeight="600" color="gray.500" mb={2}>
                                Accent Color
                            </Text>
                            <ChangeColor />
                        </Box>
                    </Flex>

                    {/* Contenido de la sección activa */}
                    <Box flex="1" minH={0} overflowY="auto">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.18 }}
                            >
                                <CurrentPage />
                            </motion.div>
                        </AnimatePresence>
                    </Box>
                </Flex>
            </MacWindow>
        </DesktopShell>
    );
}
