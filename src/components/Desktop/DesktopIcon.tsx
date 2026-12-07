'use client'
import React from 'react';
import { Button, ButtonProps, GridItem, Text } from '@chakra-ui/react';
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
    bg: "rgba(255, 255, 255, 0)",
    padding: 10,
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    _hover: {
        background: "rgba(255, 255, 255, 0.699)",
        color: "black",
        borderRadius: "10px"
    },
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
        <GridItem rowSpan={2} colSpan={1}>
            <Button {...buttonStyles} {...getLinkProps(props)} onClick={onClick}>
                <Image
                    src={icon}
                    alt=""
                    width={55}
                    height={55}
                    style={{ objectFit: 'contain' }}
                />
                <Text marginTop={2} fontSize={12} textAlign="center">
                    {label}
                </Text>
            </Button>
        </GridItem>
    );
};
