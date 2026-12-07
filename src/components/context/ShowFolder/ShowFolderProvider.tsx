import { useCallback, useMemo, useReducer } from 'react';
import { Proyect, ShowFolderContext, showFolderReducer } from './';

export interface ShowFolderState {
    isOpen: boolean;
    infoFolder: {
        title: string;
        description: string;
    }
    proyects: Proyect[];
}

const ShowFolder_INITIAL_STATE: ShowFolderState = {
    isOpen: false,
    infoFolder: {
        title: '',
        description: ''
    },
    proyects: []
};

interface Props {
    children: React.ReactNode;
}

export const ShowFolderProvider = ({ children }: Props) => {

    const [state, dispatch] = useReducer(showFolderReducer, ShowFolder_INITIAL_STATE)

    // useCallback + useMemo: el value del contexto solo cambia cuando cambia el estado,
    // así los consumidores no se re-renderizan cuando el Provider se re-renderiza por otro motivo.
    const openFolder = useCallback((title: string, description: string, proyects: Proyect[] = []) => {
        dispatch({
            type: 'OPEN_FOLDER',
            payload: { title, description, proyects }
        })
    }, [])

    const closeFolder = useCallback(() => {
        dispatch({ type: 'CLOSE_FOLDER' })
    }, [])

    const value = useMemo(() => ({
        ...state,
        openFolder,
        closeFolder,
    }), [state, openFolder, closeFolder])

    return (
        <ShowFolderContext.Provider value={value}>
            {children}
        </ShowFolderContext.Provider>
    )
}
