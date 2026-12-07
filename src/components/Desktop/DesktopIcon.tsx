'use client'
import React from 'react';
import { Box, ButtonProps, Button, Text } from '@chakra-ui/react';
import Image from 'next/image';
import Link from 'next/link';

export interface DesktopIconProps {
    label: string;
    icon: string;
    /** Ruta interna (navega con next/link) */
    href?: string;
    /** URL externa (se abre en una pestaña nueva) */
    externalUrl?: string;
    onClick?: () => void;
}

const buttonStyles: ButtonProps = {
    variant: 'unstyled',
    role: 'group',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    h: 'auto',
    w: '96px',
    py: 2,
    color: 'white',
    fontWeight: 'normal',
    _focusVisible: { outline: '2px solid', outlineColor: 'blue.300', borderRadius: '8px' },
};

// El Button se renderiza directamente como <a> cuando es un enlace,
// así evitamos el HTML inválido <a><button>.
const getLinkProps = ({ href, externalUrl }: DesktopIconProps): ButtonProps => {
    if (href) return { as: Link, href } as ButtonProps;
    if (externalUrl) return { as: 'a', href: externalUrl, target: '_blank', rel: 'noopener noreferrer' } as ButtonProps;
    return {};
};

export const DesktopIcon = (props: DesktopIconProps) => {
    const { label, icon, onClick } = props;

    return (
        <Button {...buttonStyles} {...getLinkProps(props)} onClick={onClick}>
            {/* Recuadro de selección al pasar el mouse, como en el escritorio de macOS */}
            <Box
                p="6px"
                borderRadius="8px"
                transition="background .15s"
                _groupHover={{ bg: 'rgba(0, 0, 0, 0.18)' }}
            >
                <Image src={icon} alt="" width={56} height={56} style={{ objectFit: 'contain' }} />
            </Box>
            <Text
                mt="4px"
                px="6px"
                borderRadius="4px"
                fontSize="12px"
                fontWeight="600"
                textAlign="center"
                textShadow="0 1px 3px rgba(0, 0, 0, 0.6)"
                transition="background .15s"
                _groupHover={{ bg: '#0a64d6', textShadow: 'none' }}
            >
                {label}
            </Text>
        </Button>
    );
};
