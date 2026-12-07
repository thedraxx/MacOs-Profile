import { createContext } from 'react';

export type Proyect = {
    name: string;
    url: string;
}

export interface ShowFolderContextProps {
    isOpen: boolean;
    infoFolder: {
        title: string;
        description: string;
    };
    proyects: Proyect[];
    openFolder: (title: string, description: string, proyects?: Proyect[]) => void;
    closeFolder: () => void;
}

export const ShowFolderContext = createContext({} as ShowFolderContextProps);
