import { Box, HStack } from '@chakra-ui/react'
import React, { useContext } from 'react'
import { ChangeColorContext } from '../context/ChangeColor'

const COLORS = ["#E91E63", "#6495ED", "#673AB7"];

// Selector de color de acento, con el estilo de las preferencias del sistema.
const ChangeColor = () => {
    const { colorActive, handleChangeColor } = useContext(ChangeColorContext)

    return (
        <HStack spacing={2}>
            {COLORS.map((color) => (
                <Box
                    key={color}
                    as="button"
                    w="18px"
                    h="18px"
                    borderRadius="full"
                    bg={color}
                    aria-label={`Cambiar color a ${color}`}
                    aria-pressed={colorActive === color}
                    boxShadow={colorActive === color
                        ? `0 0 0 2px white, 0 0 0 4px ${color}`
                        : 'inset 0 0 0 1px rgba(0, 0, 0, 0.15)'}
                    transition="box-shadow .15s"
                    onClick={() => handleChangeColor(color)}
                />
            ))}
        </HStack>
    )
}

export default ChangeColor
