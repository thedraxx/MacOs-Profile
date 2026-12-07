'use client'
import React, { useRef, useState } from 'react';
import { Box, BoxProps, Flex, HStack, Text } from '@chakra-ui/react';
import Draggable from 'react-draggable';
import { motion } from 'framer-motion';
import { Maximize2, Minus, X } from 'lucide-react';

interface TrafficLightsProps {
    onClose: () => void;
    onMinimize: () => void;
    onMaximize: () => void;
}

const TrafficLights = ({ onClose, onMinimize, onMaximize }: TrafficLightsProps) => {
    const lights = [
        { color: '#ff5f57', label: 'Close', Icon: X, onClick: onClose },
        { color: '#febc2e', label: 'Minimize', Icon: Minus, onClick: onMinimize },
        { color: '#28c840', label: 'Zoom', Icon: Maximize2, onClick: onMaximize },
    ];

    return (
        // role="group": los íconos aparecen al pasar el mouse sobre cualquiera de los tres, como en macOS
        <HStack spacing="8px" role="group" className="no-drag" position="relative" zIndex={1}>
            {lights.map(({ color, label, Icon, onClick }) => (
                <Box
                    key={label}
                    as="button"
                    aria-label={label}
                    onClick={onClick}
                    w="12px"
                    h="12px"
                    borderRadius="full"
                    bg={color}
                    boxShadow="inset 0 0 0 0.5px rgba(0, 0, 0, 0.2)"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    color="rgba(0, 0, 0, 0.6)"
                    sx={{ '& svg': { opacity: 0, transition: 'opacity .15s' } }}
                    _groupHover={{ '& svg': { opacity: 1 } }}
                    _focusVisible={{ outline: '2px solid', outlineColor: 'blue.400', outlineOffset: '2px' }}
                >
                    <Icon size={8} strokeWidth={3} />
                </Box>
            ))}
        </HStack>
    );
};

type Size = BoxProps['width'];

interface MacWindowProps {
    title: string;
    onClose: () => void;
    children: React.ReactNode;
    width?: Size;
    height?: Size;
}

const FULL = 'calc(100% - 16px)';

export const MacWindow = ({
    title,
    onClose,
    children,
    width = { base: FULL, md: '640px' },
    height = { base: FULL, md: '420px' },
}: MacWindowProps) => {
    // nodeRef evita el uso de findDOMNode (eliminado en React 19) dentro de react-draggable.
    const nodeRef = useRef<HTMLDivElement>(null);
    const [maximized, setMaximized] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const toggleMaximized = () => setMaximized((value) => !value);

    return (
        // Capa que ocupa toda el área de ventanas y centra la ventana con flex.
        // No usamos margin auto: react-draggable resta los márgenes al calcular bounds="parent"
        // y con márgenes automáticos los límites quedaban en 0 (la ventana no se podía mover).
        // pointer-events: none deja clickeables los íconos del escritorio que quedan detrás.
        <Flex position="absolute" inset={0} align="center" justify="center" pointerEvents="none" zIndex={10}>
        <Draggable
            nodeRef={nodeRef as React.RefObject<HTMLElement>}
            handle=".window-titlebar"
            cancel=".no-drag"
            bounds="parent"
            position={maximized ? { x: 0, y: 0 } : position}
            onStop={(_, data) => setPosition({ x: data.x, y: data.y })}
            disabled={maximized}
        >
            <Box
                ref={nodeRef}
                position="relative"
                flexShrink={0}
                pointerEvents="auto"
                width={maximized ? FULL : width}
                height={maximized ? FULL : height}
                transition="width .3s ease, height .3s ease"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: 12 }}
                    transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                    style={{ width: '100%', height: '100%' }}
                >
                    <Flex
                        direction="column"
                        h="100%"
                        bg="rgba(250, 250, 252, 0.86)"
                        backdropFilter="blur(30px) saturate(180%)"
                        borderRadius="12px"
                        overflow="hidden"
                        boxShadow="0 24px 70px rgba(0, 0, 0, 0.35), 0 0 0 0.5px rgba(0, 0, 0, 0.25), inset 0 0 0 0.5px rgba(255, 255, 255, 0.6)"
                        color="gray.800"
                    >
                        <Flex
                            className="window-titlebar"
                            h="40px"
                            flexShrink={0}
                            align="center"
                            px={4}
                            position="relative"
                            cursor={maximized ? 'default' : 'grab'}
                            _active={{ cursor: maximized ? 'default' : 'grabbing' }}
                            borderBottom="1px solid rgba(0, 0, 0, 0.08)"
                            onDoubleClick={toggleMaximized}
                            userSelect="none"
                            // Evita que el navegador use el gesto táctil para hacer scroll en vez de arrastrar
                            sx={{ touchAction: 'none' }}
                        >
                            <TrafficLights onClose={onClose} onMinimize={onClose} onMaximize={toggleMaximized} />
                            <Text
                                position="absolute"
                                left={0}
                                right={0}
                                px="84px"
                                textAlign="center"
                                fontSize="13px"
                                fontWeight="600"
                                color="gray.600"
                                pointerEvents="none"
                                noOfLines={1}
                            >
                                {title}
                            </Text>
                        </Flex>
                        <Box flex="1" minH={0} overflow="auto">
                            {children}
                        </Box>
                    </Flex>
                </motion.div>
            </Box>
        </Draggable>
        </Flex>
    );
};
