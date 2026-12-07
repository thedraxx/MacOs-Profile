import { useReducer } from 'react';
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

    const openFolder = (title: string, description: string, proyects: Proyect[] = []) => {
        dispatch({
            type: 'OPEN_FOLDER',
            payload: { title, description, proyects }
        })
    }

    const closeFolder = () => {
        dispatch({ type: 'CLOSE_FOLDER' })
    }

    return (
        <ShowFolderContext.Provider value={{
            ...state,
            openFolder,
            closeFolder,
        }}>
            {children}
        </ShowFolderContext.Provider>
    )
}
