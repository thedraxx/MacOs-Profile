import { Box, Grid, GridItem, Text } from '@chakra-ui/react';
import React, { useContext, useRef } from 'react'
import Draggable from 'react-draggable';
import Image from 'next/image';
import { ShowFolderContext } from '../context/ShowFolder';
import { ExternalLink } from "lucide-react";

const TRAFFIC_LIGHTS = ["rgb(245, 6, 6)", "rgb(152, 127, 0)", "rgb(0, 103, 72)"];

const trafficLightStyles = {
    marginTop: "0.5rem",
    marginX: "0.5rem",
    borderRadius: "50%",
    width: "1rem",
    height: "1rem",
};

const ShowFolder = () => {

    const { infoFolder, closeFolder, proyects } = useContext(ShowFolderContext);
    // nodeRef evita el uso de findDOMNode (deprecado) dentro de react-draggable.
    const nodeRef = useRef<HTMLDivElement>(null);

    return (
        <Draggable handle=".drag-handle" cancel=".no-drag" nodeRef={nodeRef}>
            <Box
                ref={nodeRef}
                bg="#2D3748"
                color="white"
                zIndex="100"
                display="flex"
                justifyContent="center"
                position={"absolute"}
                marginTop={300}
                marginLeft={50}
                width={{
                    base: "90%",
                    sm: "80%",
                    md: "70%",
                    lg: "60%",
                    xl: "40%",
                }}
                height={{
                    base: "80%",
                    sm: "75%",
                    md: "70%",
                    lg: "70%",
                    xl: "55%",
                }}
                transition="all ease-in-out"
                borderRadius="10px"
                boxShadow="0px 0px 10px 0px rgba(0, 0, 0, 0.75)"
                transform={"translate(0px, 0px)"}
            >
                {/* 🔥 ÁREA DE DRAG */}
                <Box
                    className="drag-handle" // ← esto es clave para limitar el arrastre
                    display="flex"
                    position={"absolute"}
                    flexDirection={"row"}
                    top={0}
                    left={0}
                    zIndex="100"
                    justifyContent={"space-between"}
                    alignItems="center"
                    width={"100%"}
                    height={"auto"}
                >
                    <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        marginTop={1}
                        marginLeft={1}
                    >
                        {/* Botón rojo: cierra la carpeta. Los otros dos son decorativos. */}
                        <Box
                            as="button"
                            className="no-drag"
                            onClick={closeFolder}
                            aria-label="Cerrar carpeta"
                            cursor="pointer"
                            {...trafficLightStyles}
                            bg={TRAFFIC_LIGHTS[0]}
                        />
                        {TRAFFIC_LIGHTS.slice(1).map((color) => (
                            <Box key={color} {...trafficLightStyles} bg={color} />
                        ))}
                    </Box>

                    <Box
                        display="flex"
                        flexDirection={"row"}
                        justifyContent="center"
                        alignItems="center"
                        marginTop={1}
                    >
                        <Text
                            className="chackraText card "
                            style={{
                                color: "white",
                                fontWeight: "bold",
                                marginTop: "0.2rem",
                                justifyContent: "center",
                                alignItems: "center",
                                textAlign: "center",
                            }}
                        >
                            {infoFolder.title}
                        </Text>
                    </Box>
                    <Box
                        display="flex"
                        flexDirection={"row"}
                        justifyContent="center"
                        alignItems="center"
                    />
                </Box>

                {/* 💼 Contenido no draggable */}
                <Box
                    display="flex"
                    flexDirection="row"
                    justifyContent="center"
                    alignItems="center"
                    marginTop={1}
                    w="95%"
                >
                    {proyects.length > 0 ? (
                        <Box p={2}>
                            <Grid
                                // Props responsivas resueltas por CSS (media queries): sin salto en la hidratación
                                templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }}
                                templateRows="1fr"
                                gap={4}
                                justifyContent="center"
                                alignItems="center"
                                w="100%"
                                h="100%"
                                marginTop={5}
                            >
                                {proyects.map((proyect) => (
                                    <GridItem
                                        key={proyect.url}
                                        rowSpan={1}
                                        colSpan={1}
                                        borderRadius="10px"
                                        display="flex"
                                        padding={2}
                                        justifyContent="center"
                                        alignItems="center"
                                        h="100%"
                                    >
                                        <a
                                            href={proyect.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ textDecoration: "none" }}
                                        >
                                            <Box
                                                cursor="pointer"
                                                display="flex"
                                                flexDirection="column"
                                                justifyContent="center"
                                                alignItems="center"
                                            >
                                                <Image
                                                    src="/firefox.webp"
                                                    alt="Project image"
                                                    width={70}
                                                    height={70}
                                                />
                                                <Text
                                                    marginTop={2}
                                                    fontSize={{
                                                        base: "0.7rem",
                                                        sm: "0.7rem",
                                                        md: "0.8rem",
                                                    }}
                                                    textAlign="center"
                                                    display="flex"
                                                    alignItems="center"
                                                    gap="0.25rem"
                                                >
                                                    {proyect.name}
                                                    <ExternalLink size={12} />
                                                </Text>
                                            </Box>
                                        </a>
                                    </GridItem>
                                ))}
                            </Grid>
                        </Box>
                    ) : (
                        infoFolder.description
                    )}
                </Box>
            </Box>
        </Draggable>


    )
}

export default ShowFolder