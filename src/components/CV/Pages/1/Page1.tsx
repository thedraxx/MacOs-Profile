'use client'
import React, { useContext } from 'react';
import { Box, Link, Text } from '@chakra-ui/react';
import { SiPostgresql } from 'react-icons/si'
import { DiMsqlServer } from 'react-icons/di'
import { TbBrandCSharp } from 'react-icons/tb'
import { FaNodeJs, FaReact } from 'react-icons/fa'
import { ChangeColorContext } from '@/components/context/ChangeColor';

const TECHNOLOGIES = [
    { Icon: FaReact, title: 'React.js / React Native', href: 'https://es.react.dev/' },
    { Icon: DiMsqlServer, title: 'SQL Server', href: 'https://learn.microsoft.com/en-us/ssms/download-sql-server-management-studio-ssms', size: '70px' },
    { Icon: SiPostgresql, title: 'PostgreSQL', href: 'https://www.postgresql.org/' },
    { Icon: TbBrandCSharp, title: 'Microsoft .NET', href: 'https://dotnet.microsoft.com/es-es/' },
    { Icon: FaNodeJs, title: 'Node.js', href: 'https://nodejs.org/en' },
];

const iconStyle: React.CSSProperties = {
    marginLeft: "10px",
    marginRight: "10px",
    marginTop: "10px",
    color: "white",
    cursor: "pointer",
};

export const Page1 = () => {
    const { colorActive } = useContext(ChangeColorContext)
    return (
        <Box
            marginTop={200}
            marginBottom={200}
            justifyContent="center"
            alignItems="center"
            display="flex"
            flexDirection="column"
            backgroundColor={colorActive}
            paddingTop={200}
            paddingBottom={200}
            width="100%"
        >
            <Text
                fontSize="xl"
                textAlign="center"
                color="black"
                justifyContent="center"
                alignItems="center"
                marginLeft="20px"
                marginRight="20px"
                textColor="white"
                marginBottom={5}
            >
                I am currently working as a backend developer, though I also have hands-on experience with frontend technologies.
            </Text>
            <Box
                w={{
                    base: "100%",
                    sm: "100%",
                    md: "50%",
                    lg: "50%",
                    xl: "50%",
                }}
                justifyContent="center"
                alignItems="center"
                display="flex"
                flexDirection="column"
            >

                <Box
                    justifyContent="center"
                    alignItems="center"
                    display="flex"
                    flexDirection="row"
                >
                    {TECHNOLOGIES.map(({ Icon, title, href, size }) => (
                        <Link key={title} href={href}>
                            <Icon
                                title={title}
                                style={{ ...iconStyle, fontSize: size ?? "50px" }}
                            />
                        </Link>
                    ))}
                </Box>
            </Box>
        </Box>
    )
}
