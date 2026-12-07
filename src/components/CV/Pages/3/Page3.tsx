'use client'
import React from 'react';
import { Text } from '@chakra-ui/react';
import { Section, paragraphStyles } from '../../Section';

export const Page3 = () => {
    return (
        <Section title="Now">
            <Text {...paragraphStyles}>
                I am currently working at PricewaterhouseCoopers (PwC) Argentina and occasionally take on freelance projects. I&apos;m passionate about continuous learning and enjoy expanding my skills every day.
            </Text>
        </Section>
    )
}
