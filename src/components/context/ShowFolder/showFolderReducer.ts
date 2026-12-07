import { Proyect, ShowFolderState } from './';

type ShowFolderActionType =
  | {
    type: 'OPEN_FOLDER', payload: {
      title: string,
      description: string,
      proyects: Proyect[]
    }
  }
  | { type: 'CLOSE_FOLDER' }

export const showFolderReducer = (state: ShowFolderState, action: ShowFolderActionType): ShowFolderState => {
  switch (action.type) {
    case 'OPEN_FOLDER':
      return {
        ...state,
        isOpen: true,
        infoFolder: {
          title: action.payload.title,
          description: action.payload.description
        },
        proyects: action.payload.proyects
      }

    case 'CLOSE_FOLDER':
      return {
        ...state,
        isOpen: false,
      }

    default:
      return state;
  }
}
