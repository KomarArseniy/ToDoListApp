import {createContext, useContext, useReducer, type ReactNode, type Dispatch} from "react";
import type {Task, ToDoState, Action} from "./types";

interface TasksContextValue  {
    isSearching: boolean
    tasksToDisplay: Task[];
}


const TasksContext = createContext<TasksContextValue | null>(null);
const TasksDispatchContext = createContext<Dispatch<Action> | null >(null);

export function useTasks() {
    const context = useContext(TasksContext);
    if (!context) {
        throw new Error("useTasks must be used within the context");
    }
    return context;
}

export function useTasksDispatch() {
    const context = useContext(TasksDispatchContext);
    if (!context) {
        throw new Error("useTasksDispatch must be used within the context");
    }
    return context;
}

interface ToDoListProviderProps {
    children : ReactNode
}

export function ToDoListProvider({children} : ToDoListProviderProps) {
    const [state, dispatch] = useReducer(tasksReducer, initialState);

    const tasksToDisplay = state.isSearching ? state.searchTasks : state.tasks;
    const isSearching = state.isSearching;

    return (
        <TasksContext.Provider value={{isSearching, tasksToDisplay}}>
            <TasksDispatchContext.Provider value={dispatch}>
                {children}
            </TasksDispatchContext.Provider>
        </TasksContext.Provider>
    )
}

function tasksReducer(state: ToDoState, action : Action) : ToDoState {

    switch (action.type) {
        case 'ADD' : {
            return {
                ...state,
                tasks: [...state.tasks, {
                    id: Date.now(),
                    text: action.payload,
                    isCompleted: false
                }]
            }
        }
        case 'DELETE' : {
            const id = action.payload;
            return {
                ...state,
                tasks : state.tasks.filter(task => task.id !== id),
                searchTasks : state.isSearching
                    ? state.searchTasks.filter(task => task.id !== id)
                    : state.searchTasks
            }
        }
        case "DELETE_ALL" : {
            return initialState;
        }
        case 'DELETE_ALL_FOUND' : {
            if (!state.isSearching || state.searchTasks.length === 0)
                return state;

            const foundTasksIds = new Set(state.searchTasks.map(task => task.id));

            return {
                ...state,
                tasks : state.tasks.filter(task => !foundTasksIds.has(task.id)),
                searchTasks : []
            }

        }
        case 'TOGGLE' : {
            const  id  = action.payload;

            const updatedTasks = state.tasks.map(task =>
                task.id === id
                    ? {...task, isCompleted : !task.isCompleted}
                    : task
            );

            const updatedSearchTasks = state.isSearching
                ? state.searchTasks.map(task =>
                    task.id === id
                        ? {...task, isCompleted : !task.isCompleted}
                        : task
                  )
                : state.searchTasks
            return {
                ...state,
                tasks : updatedTasks,
                searchTasks : updatedSearchTasks
            }
        }
        case 'SEARCH' : {
            const searchText  = action.payload;
            const trimmedText = searchText.trim();

            if (!trimmedText) {
                return {
                    ...state,
                    isSearching: false,
                    searchTasks: []
                };
            }

            const foundTasks = state.tasks.filter(task =>
                task.text.toLowerCase().includes(trimmedText.toLowerCase())
            )
            return {
                ...state,
                searchTasks : foundTasks,
                isSearching: true
            }
        }
        case 'CANCEL_SEARCH' : {
            return {
                ...state,
                isSearching: false,
                searchTasks: []
            }
        }
        case 'EDIT' : {
            const {id, text } = action.payload;
            const updateTasks  = (tasks: Task[]) : Task[] =>
                tasks.map(task =>
                    task.id === id ? { ...task, text: text } : task
                );


            return {
                ...state,
                tasks : updateTasks(state.tasks),
                searchTasks: state.isSearching
                    ? updateTasks(state.searchTasks)
                    : state.searchTasks
            }
        }
        default : return state;
    }
}

const initialState : ToDoState = {
    tasks : [],
    isSearching : false,
    searchTasks : []
};