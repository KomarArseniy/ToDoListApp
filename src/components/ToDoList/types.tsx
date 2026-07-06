export type Task = {
    id : number;
    text : string;
    isCompleted : boolean;
}

export interface ToDoState {
    tasks: Task[],
    isSearching : boolean,
    searchTasks : Task[],
}

export type Action =
    | { type : 'ADD', payload: string }
    | {type : 'DELETE', payload: number}
    | {type : 'DELETE_ALL', }
    | {type : 'DELETE_ALL_FOUND', }
    | {type : 'SEARCH', payload: string}
    | {type : 'CANCEL_SEARCH'}
    | {type : 'TOGGLE', payload: number}
    | {type : 'EDIT', payload: { id: number; text: string } }