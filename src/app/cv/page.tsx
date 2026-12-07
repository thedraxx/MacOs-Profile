'use client'
import React, { useState } from 'react';
import { Box, Stack } from '@chakra-ui/react';
import ChangeColor from '@/components/changeColor/ChangeColor';
import { FinalPage, Page0, Page3, Page2, Page1 } from '@/components/CV/Pages';
import { GoBack } from '@/components/CV/GoBack';
import { ButtonPrevNext } from '@/components/CV/Button';

const PAGES = [Page0, Page1, Page2, Page3, FinalPage];
const LAST_PAGE = PAGES.length - 1;

export default function CurriculumVitae() {
    const [page, setPage] = useState(0)

    const handlePage = (newPage: number) => {
        setPage(Math.min(Math.max(newPage, 0), LAST_PAGE))
    }

    const CurrentPage = PAGES[page];

    return (
        <Stack direction={"column"}>
            <Box
                width={"100%"}
                height={800}
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
            >
                <ChangeColor />
                <GoBack />
                <CurrentPage />
            </Box>
            <ButtonPrevNext Page={page} lastPage={LAST_PAGE} handlePage={handlePage} />
        </Stack>
    )
}
