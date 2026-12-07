'use client'
import React, { useContext } from 'react';
import { Box, Text, Button, Grid, GridItem } from '@chakra-ui/react';
import Image from 'next/image';
import ShowFolder from '@/components/ShowFolder/ShowFolder';
import Link from 'next/link';
import TopBar from '@/components/TopBar/TopBar';
import { Proyects } from '@/components/database/Proyects';
import { ShowFolderContext } from '@/components/context/ShowFolder';
import useKonamiCode from '@/hooks/useKonamiCode';
import KonamiCodePage from '@/components/KonamiCode/KonamiCodePage';

export default function Home() {

  const { openFolder, isOpen } = useContext(ShowFolderContext);
  const konamiCode = useKonamiCode();

  return (
    <>
      {
        konamiCode && (
          <Box>
            <KonamiCodePage
              konamiCode={konamiCode}
            />
          </Box>
        )
      }

      <Box
        bg="gray.200"
        h="100vh"
        position="relative"
        sx={{ isolation: 'isolate' }}
      >
        {/* Fondo optimizado por Next: priority lo precarga al ser el elemento más grande (LCP) */}
        <Image
          src="/sonoma.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', zIndex: -1 }}
        />
        <TopBar />
        <Box
          w="100%"
          height={"auto"}
          p={5}
          color="white"
          justifyContent={"row"}
          alignItems={"center"}
          top="0"
          left="0"
          zIndex="100"
          display="flex"
          flex={"row"}
        >
          {
            isOpen && (
              <ShowFolder />
            )
          }

          <Grid
            templateColumns={{
              base: "repeat(1, 1fr)",
              sm: "repeat(1, 1fr)",
              md: "repeat(5, 1fr)",
              lg: "repeat(5, 1fr)",
              xl: "repeat(5, 1fr)",
            }}
            gap={{ base: 6, md: 2 }}
            marginTop={5}
            marginBottom={5}
          >
            <Link
              href="/cv"
            >
              <GridItem
                rowSpan={2}
                colSpan={1}
              >
                <Button
                  bg="rgba(255, 255, 255, 0)"
                  padding={10}
                  color="white"
                  display={"flex"}
                  justifyContent={"center"}
                  alignItems={"center"}
                  flexDirection={"column"}
                  _hover={{
                    background: "rgba(255, 255, 255, 0.699)",
                    color: "black",
                    borderRadius: "10px"
                  }}
                >
                  <Image
                    src="/firefox.webp"
                    alt="Picture of the author"
                    width={55}
                    height={55}
                  />

                  <Text
                    marginTop={2}
                    justifyContent={"center"}
                    alignItems={"center"}
                    fontSize={12}
                    textAlign={"center"}
                  >
                    About
                  </Text>
                </Button>
              </GridItem>
            </Link>
            <GridItem
              rowSpan={2}
              colSpan={1}
            >

              <Button
                bg="rgba(255, 255, 255, 0)"
                padding={10}
                color="white"
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
                flexDirection={"column"}
                _hover={{
                  background: "rgba(255, 255, 255, 0.699)",
                  color: "black",
                  borderRadius: "10px"
                }}
                onClick={() => {
                  window.open("https://github.com/thedraxx", "_blank")
                }}
              >
                <Image
                  src="/github-logo.webp"
                  alt="Picture of the author"
                  width={55}
                  height={55}
                />

                <Text
                  marginTop={2}
                  justifyContent={"center"}
                  alignItems={"center"}
                  fontSize={12}
                  textAlign={"center"}
                >
                  Github
                </Text>
              </Button>

            </GridItem>

            <GridItem
              rowSpan={2}
              colSpan={1}
            >
              <Button
                bg="rgba(255, 255, 255, 0)"
                padding={10}
                color="white"
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
                flexDirection={"column"}
                _hover={{
                  background: "rgba(255, 255, 255, 0.699)",
                  color: "black",
                  borderRadius: "10px"
                }}
                onClick={() => {
                  openFolder("TextEdit", "This is a WIP to share all the links I need, this was made in NextJS, ChakraUI and Typescript.");
                }}
              >
                <Image
                  src="/icontxt.webp"
                  alt="Picture of the author"
                  width={55}
                  height={55}
                />

                <Text
                  marginTop={2}
                  justifyContent={"center"}
                  alignItems={"center"}
                  fontSize={12}
                  textAlign={"center"}
                >
                  Warning
                </Text>
              </Button>
            </GridItem>

            {/*  */}
            <GridItem
              rowSpan={2}
              colSpan={1}
            >
              <Button
                bg="rgba(255, 255, 255, 0)"
                padding={10}
                color="white"
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
                flexDirection={"column"}
                _hover={{
                  background: "rgba(255, 255, 255, 0.699)",
                  color: "black",
                  borderRadius: "10px"
                }}
                onClick={() => {
                  openFolder("Proyects", "All of my projects are here", Proyects);
                }}
              >
                <Image
                  src="/mac-folder.webp"
                  alt="Picture of the author"
                  width={55}
                  height={55}
                  style={{ objectFit: 'contain' }}
                />

                <Text
                  marginTop={2}
                  justifyContent={"center"}
                  alignItems={"center"}
                  fontSize={12}
                  textAlign={"center"}
                >
                  Proyects
                </Text>
              </Button>
            </GridItem>
          </Grid>
        </Box >
      </Box>
    </>
  )
}
