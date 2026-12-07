'use client'
import React, { useContext, useEffect, useState } from 'react';
import { Box, Flex, Menu, MenuButton, MenuDivider, MenuItem, MenuList, Text } from '@chakra-ui/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Expand, Shrink } from 'lucide-react';
import { ShowFolderContext } from '@/components/context/ShowFolder';
import { GITHUB_URL, LINKEDIN_URL, NOTES_FOLDER, PROJECTS_FOLDER, SOURCE_URL } from '@/components/database/Folders';

type MenuEntry = { label: string; onClick: () => void } | 'divider';

interface MenuDef {
    id: string;
    trigger: React.ReactNode;
    items: MenuEntry[];
    /** Los menús secundarios se ocultan en mobile para que entre la barra */
    hideOnMobile?: boolean;
}

// El reloj solo se renderiza en el cliente: la hora del servidor no coincidiría con la del visitante.
const useClock = () => {
    const [now, setNow] = useState<Date | null>(null);
    useEffect(() => {
        setNow(new Date());
        const id = setInterval(() => setNow(new Date()), 15_000);
        return () => clearInterval(id);
    }, []);
    return now;
};

const useFullscreen = () => {
    const [isFullscreen, setIsFullscreen] = useState(false);
    useEffect(() => {
        const handleChange = () => setIsFullscreen(document.fullscreenElement !== null);
        document.addEventListener('fullscreenchange', handleChange);
        return () => document.removeEventListener('fullscreenchange', handleChange);
    }, []);
    const toggle = () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
    };
    return { isFullscreen, toggle };
};

const openExternal = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');

const barItemStyles = {
    px: '10px',
    h: '22px',
    borderRadius: '5px',
    fontSize: '13px',
    display: 'flex',
    alignItems: 'center',
    _hover: { bg: 'rgba(255, 255, 255, 0.2)' },
    _active: { bg: 'rgba(255, 255, 255, 0.3)' },
};

export const MenuBar = () => {
    const router = useRouter();
    const { openFolder } = useContext(ShowFolderContext);
    const { isFullscreen, toggle: toggleFullscreen } = useFullscreen();
    const now = useClock();

    const openNotes = () => openFolder(NOTES_FOLDER.title, NOTES_FOLDER.description);
    const openProjects = () => openFolder(PROJECTS_FOLDER.title, PROJECTS_FOLDER.description, PROJECTS_FOLDER.proyects);

    const menus: MenuDef[] = [
        {
            id: 'system',
            trigger: <Image src="/macicon.webp" alt="System menu" width={14} height={14} style={{ filter: 'invert(1)' }} />,
            items: [
                { label: 'About This Portfolio', onClick: openNotes },
                'divider',
                { label: 'View Source on GitHub', onClick: () => openExternal(SOURCE_URL) },
            ],
        },
        {
            id: 'app',
            trigger: <Text fontWeight="700">Francisco</Text>,
            items: [
                { label: 'About Me', onClick: () => router.push('/cv') },
                { label: 'Projects', onClick: openProjects },
            ],
        },
        {
            id: 'go',
            trigger: 'Go',
            hideOnMobile: true,
            items: [
                { label: 'Desktop', onClick: () => router.push('/') },
                { label: 'About Me', onClick: () => router.push('/cv') },
                'divider',
                { label: 'GitHub', onClick: () => openExternal(GITHUB_URL) },
                { label: 'LinkedIn', onClick: () => openExternal(LINKEDIN_URL) },
            ],
        },
        {
            id: 'view',
            trigger: 'View',
            hideOnMobile: true,
            items: [
                { label: isFullscreen ? 'Exit Full Screen' : 'Enter Full Screen', onClick: toggleFullscreen },
            ],
        },
    ];

    return (
        <Flex
            as="header"
            position="absolute"
            top={0}
            left={0}
            right={0}
            h="28px"
            px={2}
            align="center"
            justify="space-between"
            bg="rgba(0, 0, 0, 0.22)"
            backdropFilter="blur(24px) saturate(180%)"
            color="white"
            zIndex={50}
            textShadow="0 1px 2px rgba(0, 0, 0, 0.25)"
        >
            <Flex as="nav" align="center" gap="2px">
                {menus.map((menu) => (
                    <Box key={menu.id} display={menu.hideOnMobile ? { base: 'none', md: 'block' } : 'block'}>
                        <Menu gutter={4} placement="bottom-start">
                            <MenuButton {...barItemStyles} aria-label={menu.id}>
                                {menu.trigger}
                            </MenuButton>
                            <MenuList
                                minW="220px"
                                p="5px"
                                bg="rgba(246, 246, 248, 0.96)"
                                backdropFilter="blur(30px) saturate(180%)"
                                border="0.5px solid rgba(0, 0, 0, 0.15)"
                                borderRadius="10px"
                                boxShadow="0 12px 40px rgba(0, 0, 0, 0.25)"
                                color="gray.800"
                                textShadow="none"
                                zIndex={60}
                            >
                                {menu.items.map((item, index) =>
                                    item === 'divider' ? (
                                        <MenuDivider key={`divider-${index}`} my="4px" borderColor="rgba(0, 0, 0, 0.12)" />
                                    ) : (
                                        <MenuItem
                                            key={item.label}
                                            onClick={item.onClick}
                                            fontSize="13px"
                                            px="10px"
                                            py="4px"
                                            borderRadius="5px"
                                            bg="transparent"
                                            _hover={{ bg: '#0a84ff', color: 'white' }}
                                            _focus={{ bg: '#0a84ff', color: 'white' }}
                                        >
                                            {item.label}
                                        </MenuItem>
                                    )
                                )}
                            </MenuList>
                        </Menu>
                    </Box>
                ))}
            </Flex>

            <Flex align="center" gap="2px" fontSize="13px">
                <Box
                    as="button"
                    {...barItemStyles}
                    onClick={toggleFullscreen}
                    aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
                >
                    {isFullscreen ? <Shrink size={14} /> : <Expand size={14} />}
                </Box>
                {/* min-width reserva el espacio del reloj para que no haya salto al hidratar */}
                <Text px="10px" minW={{ base: '64px', md: '170px' }} textAlign="right" suppressHydrationWarning>
                    {now && (
                        <>
                            <Box as="span" display={{ base: 'none', md: 'inline' }}>
                                {now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}{'  '}
                            </Box>
                            {now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                        </>
                    )}
                </Text>
            </Flex>
        </Flex>
    );
};
