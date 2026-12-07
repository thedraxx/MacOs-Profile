'use client'
import React, { useContext, useRef } from 'react';
import { Box, Flex } from '@chakra-ui/react';
import { Link } from '@chakra-ui/next-js';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, MotionValue, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ShowFolderContext } from '@/components/context/ShowFolder';
import { GITHUB_URL, NOTES_FOLDER, PROJECTS_FOLDER } from '@/components/database/Folders';

const BASE_SIZE = 50;
const MAX_SIZE = 76;
// Distancia (px) desde el cursor en la que los íconos se agrandan
const RANGE = 140;

interface DockItemDef {
    label: string;
    icon: string;
    active: boolean;
    href?: string;
    externalUrl?: string;
    onClick?: () => void;
}

interface DockItemProps {
    item: DockItemDef;
    mouseX: MotionValue<number>;
}

const DockItem = ({ item, mouseX }: DockItemProps) => {
    const ref = useRef<HTMLDivElement>(null);

    // Efecto "magnificación": el tamaño depende de la distancia horizontal entre el cursor y el centro del ícono.
    const distance = useTransform(mouseX, (x) => {
        const bounds = ref.current?.getBoundingClientRect();
        if (!bounds) return Infinity;
        return x - bounds.left - bounds.width / 2;
    });
    const targetSize = useTransform(distance, [-RANGE, 0, RANGE], [BASE_SIZE, MAX_SIZE, BASE_SIZE]);
    const size = useSpring(targetSize, { mass: 0.1, stiffness: 170, damping: 14 });

    const content = (
        <>
            {/* Etiqueta flotante, como el tooltip del Dock */}
            <Box
                position="absolute"
                bottom="calc(100% + 14px)"
                left="50%"
                transform="translateX(-50%)"
                px="10px"
                py="3px"
                borderRadius="6px"
                bg="rgba(40, 40, 44, 0.85)"
                color="white"
                fontSize="12px"
                whiteSpace="nowrap"
                pointerEvents="none"
                opacity={0}
                transition="opacity .15s"
                _groupHover={{ opacity: 1 }}
                display={{ base: 'none', md: 'block' }}
            >
                {item.label}
            </Box>
            <motion.div ref={ref} style={{ width: size, height: size, position: 'relative' }}>
                <Image src={item.icon} alt="" fill sizes={`${MAX_SIZE * 2}px`} style={{ objectFit: 'contain' }} />
            </motion.div>
            {/* Punto indicador de "app abierta" */}
            <Box w="4px" h="4px" mt="3px" borderRadius="full" bg={item.active ? 'rgba(255, 255, 255, 0.9)' : 'transparent'} />
        </>
    );

    const wrapperStyles = {
        role: 'group',
        position: 'relative' as const,
        display: 'flex',
        flexDirection: 'column' as const,
        alignItems: 'center',
        'aria-label': item.label,
        _focusVisible: { outline: '2px solid', outlineColor: 'blue.300', borderRadius: '12px' },
    };

    if (item.href) {
        return <Link href={item.href} {...wrapperStyles}>{content}</Link>;
    }
    if (item.externalUrl) {
        return <Link href={item.externalUrl} isExternal {...wrapperStyles}>{content}</Link>;
    }
    return <Box as="button" onClick={item.onClick} {...wrapperStyles}>{content}</Box>;
};

export const Dock = () => {
    const mouseX = useMotionValue(Infinity);
    const pathname = usePathname();
    const { isOpen, infoFolder, openFolder } = useContext(ShowFolderContext);

    const items: DockItemDef[] = [
        { label: 'About Me', icon: '/firefox.webp', href: '/cv', active: pathname === '/cv' },
        {
            label: 'Projects',
            icon: '/mac-folder.webp',
            active: isOpen && infoFolder.title === PROJECTS_FOLDER.title,
            onClick: () => openFolder(PROJECTS_FOLDER.title, PROJECTS_FOLDER.description, PROJECTS_FOLDER.proyects),
        },
        {
            label: 'Notes',
            icon: '/icontxt.webp',
            active: isOpen && infoFolder.title === NOTES_FOLDER.title,
            onClick: () => openFolder(NOTES_FOLDER.title, NOTES_FOLDER.description),
        },
        { label: 'GitHub', icon: '/github-logo-light.webp', externalUrl: GITHUB_URL, active: false },
    ];

    return (
        <Flex
            as="nav"
            aria-label="Dock"
            position="absolute"
            bottom="8px"
            left="50%"
            transform="translateX(-50%)"
            h={`${BASE_SIZE + 22}px`}
            px="10px"
            pt="8px"
            gap="10px"
            align="flex-end"
            bg="rgba(255, 255, 255, 0.22)"
            backdropFilter="blur(24px) saturate(180%)"
            border="1px solid rgba(255, 255, 255, 0.35)"
            borderRadius="20px"
            boxShadow="0 10px 40px rgba(0, 0, 0, 0.25)"
            zIndex={40}
            // Solo con mouse: en pantallas táctiles un toque no debe dejar el ícono agrandado
            onPointerMove={(event) => { if (event.pointerType === 'mouse') mouseX.set(event.clientX); }}
            onPointerLeave={() => mouseX.set(Infinity)}
        >
            {items.map((item) => (
                <DockItem key={item.label} item={item} mouseX={mouseX} />
            ))}
        </Flex>
    );
};
