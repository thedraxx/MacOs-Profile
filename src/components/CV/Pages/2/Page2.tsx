'use client'
import React, { useContext } from 'react';
import { Link, Text } from '@chakra-ui/react';
import { ChangeColorContext } from '@/components/context/ChangeColor';
import { LINKEDIN_URL } from '@/components/database/Folders';
import { Section, paragraphStyles } from '../../Section';

export const Page2 = () => {
    const { colorActive } = useContext(ChangeColorContext)
    return (
        <Section title="Journey">
            <Text {...paragraphStyles}>
                I began working on frontend development in 2020 using vanilla JavaScript. At the same time, I had just started my university studies. During that period, I built landing pages and small applications.
                You can view the full timeline in my...{' '}
                <Link href={LINKEDIN_URL} isExternal color={colorActive} fontWeight="600" textDecoration="underline">
                    LinkedIn
                </Link>
            </Text>
        </Section>
    )
}
