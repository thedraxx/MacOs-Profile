import { extendTheme } from "@chakra-ui/react";

// Tipografía del sistema: San Francisco en Apple, Segoe UI en Windows, Roboto en Android.
const SYSTEM_FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

export const GlobalThemeChakra = extendTheme({
    fonts: {
        heading: SYSTEM_FONT,
        body: SYSTEM_FONT,
    },
    styles: {
        global: {
            body: {
                bg: '#1d1d1f',
                WebkitFontSmoothing: 'antialiased',
            },
        },
    },
    components: {
        Button: {
            baseStyle: {
                fontWeight: 'bold',
            },
        },
    },
})
