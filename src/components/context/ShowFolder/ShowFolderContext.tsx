import { createContext } from 'react';

import { Proyect } from '@/components/database/Proyects';

export type { Proyect };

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
