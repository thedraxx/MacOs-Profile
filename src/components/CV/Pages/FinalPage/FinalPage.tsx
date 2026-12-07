'use client'
import React, { useContext } from 'react';
import { Flex, Link, Text } from '@chakra-ui/react';
import { AiFillLinkedin, AiFillGithub, AiOutlineMail } from 'react-icons/ai';
import { ChangeColorContext } from '@/components/context/ChangeColor';
import { GITHUB_URL, LINKEDIN_URL } from '@/components/database/Folders';
import { Section, paragraphStyles } from '../../Section';

const CONTACTS = [
    { Icon: AiFillLinkedin, label: 'Linkedin', href: LINKEDIN_URL, external: true },
    { Icon: AiFillGithub, label: 'Github', href: GITHUB_URL, external: true },
    { Icon: AiOutlineMail, label: 'Email', href: 'mailto:frankdevarg@gmail.com?subject=Subject&body=Body%20goes%20here', external: false },
];

export const FinalPage = () => {
    const { colorActive } = useContext(ChangeColorContext)
    return (
        <Section title="Contact">
            <Text {...paragraphStyles}>
                Now you know a lot about me, let me know something about you at
            </Text>
            <Flex gap={3} mt={5} wrap="wrap">
                {CONTACTS.map(({ Icon, label, href, external }) => (
                    <Link
                        key={label}
                        href={href}
                        isExternal={external}
                        display="flex"
                        alignItems="center"
                        gap={2}
                        px={4}
                        py={3}
                        bg={colorActive}
                        color="white"
                        borderRadius="10px"
                        fontWeight="600"
                        fontSize="14px"
                        transition="transform .15s, filter .15s"
                        _hover={{ transform: 'translateY(-2px)', filter: 'brightness(1.08)', textDecoration: 'none' }}
                    >
                        <Icon size={22} />
                        {label}
                    </Link>
                ))}
            </Flex>
            <Text {...paragraphStyles} mt={6}>
                See you soon! 👋
            </Text>
        </Section>
    )
}
