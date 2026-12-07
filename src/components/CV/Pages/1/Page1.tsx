'use client'
import React, { useContext } from 'react';
import { Grid, Link, Text } from '@chakra-ui/react';
import { SiAngular, SiPython } from 'react-icons/si'
import { DiMsqlServer } from 'react-icons/di'
import { TbBrandCSharp } from 'react-icons/tb'
import { FaNodeJs, FaReact } from 'react-icons/fa'
import { ChangeColorContext } from '@/components/context/ChangeColor';
import { Section, paragraphStyles } from '../../Section';

const TECHNOLOGIES = [
    { Icon: FaReact, title: 'React.js / React Native', href: 'https://es.react.dev/' },
    { Icon: DiMsqlServer, title: 'SQL Server', href: 'https://learn.microsoft.com/en-us/ssms/download-sql-server-management-studio-ssms', size: 44 },
    { Icon: TbBrandCSharp, title: 'Microsoft .NET', href: 'https://dotnet.microsoft.com/es-es/' },
    { Icon: FaNodeJs, title: 'Node.js', href: 'https://nodejs.org/en' },
    { Icon: SiPython, title: 'Python', href: 'https://www.python.org/' },
    { Icon: SiAngular, title: 'Angular', href: 'https://angular.dev/' },
];

export const Page1 = () => {
    const { colorActive } = useContext(ChangeColorContext)
    return (
        <Section title="Skills">
            <Text {...paragraphStyles}>
                I am currently working as a backend developer, though I also have hands-on experience with frontend technologies.
            </Text>
            <Grid templateColumns={{ base: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' }} gap={3} mt={6}>
                {TECHNOLOGIES.map(({ Icon, title, href, size }) => (
                    <Link
                        key={title}
                        href={href}
                        isExternal
                        display="flex"
                        flexDirection="column"
                        alignItems="center"
                        gap={2}
                        p={4}
                        bg="white"
                        borderRadius="12px"
                        border="1px solid rgba(0, 0, 0, 0.06)"
                        boxShadow="0 1px 2px rgba(0, 0, 0, 0.04)"
                        transition="transform .15s, box-shadow .15s"
                        _hover={{ transform: 'translateY(-2px)', boxShadow: '0 8px 20px rgba(0, 0, 0, 0.08)', textDecoration: 'none' }}
                    >
                        <Icon title={title} size={size ?? 34} color={colorActive} />
                        <Text fontSize="12px" fontWeight="600" color="gray.700" textAlign="center">
                            {title}
                        </Text>
                    </Link>
                ))}
            </Grid>
        </Section>
    )
}
