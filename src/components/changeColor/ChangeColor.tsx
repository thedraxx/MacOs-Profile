import { Box, Button } from '@chakra-ui/react'
import React, { useContext } from 'react'
import { ChangeColorContext } from '../context/ChangeColor'

const COLORS = ["#E91E63", "#6495ED", "#673AB7"];

const ChangeColor = () => {

    const { handleChangeColor } = useContext(ChangeColorContext)

    return (
        <Box
            width={"100%"}
            display={"flex"}
            position={"absolute"}
            top={0}
            left={0}
            zIndex={100}
            margin={5}
        >
            {COLORS.map((color) => (
                <Button
                    key={color}
                    colorScheme="teal"
                    variant="outline"
                    size="sm"
                    padding={5}
                    marginLeft={1}
                    backgroundColor={color}
                    aria-label={`Cambiar color a ${color}`}
                    onClick={() => handleChangeColor(color)}
                />
            ))}
        </Box>
    )
}

export default ChangeColor
