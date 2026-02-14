import {createContext, useContext, useReducer} from "react";

const TasksContext = createContext(null);
const TasksDispatchContext = createContext(null);

export function useTasks() {
    return useContext(TasksContext);
}

export function useTasksDispatch() {
    return useContext(TasksDispatchContext);
}

export function ToDoListProvider({children}) {
    const [state, dispatch] = useReducer(tasksReducer, initialState);

    const tasksToDisplay = state.isSearching ? state.searchTasks : state.tasks;

    return (
        <TasksContext.Provider value={{...state, tasksToDisplay}}>
            <TasksDispatchContext.Provider value={dispatch}>
                {children}
            </TasksDispatchContext.Provider>
        </TasksContext.Provider>
    )
}

function tasksReducer(state, action) {

    switch (action.type) {
        case 'add' : {
            return {
                ...state,
                tasks: [...state.tasks, {
                    id: Date.now(),
                    text: action.payload.text,
                    isChecked: false
                }]
            }
        }
        case 'delete_task' : {
            const { id } = action.payload;
            return {
                ...state,
                tasks : state.tasks.filter(task => task.id !== id),
                searchTasks : state.isSearching
                    ? state.searchTasks.filter(task => task.id !== id)
                    : state.searchTasks
            }
        }
        case "delete_all_tasks" : {
            return initialState;
        }
        case 'delete_all_found_tasks' : {
            if (!state.isSearching || state.searchTasks.length === 0)
                return state;

            const foundTasksIds = new Set(state.searchTasks.map(task => task.id));

            return {
                ...state,
                tasks : state.tasks.filter(task => !foundTasksIds.has(task.id)),
                searchTasks : []
            }

        }
        case 'toggle' : {
            const { id } = action.payload;

            const updatedTasks = state.tasks.map(task =>
                task.id === id
                    ? {...task, isChecked : !task.isChecked}
                    : task
            );

            const updatedSearchTasks = state.isSearching
                ? state.searchTasks.map(task =>
                    task.id === id
                        ? {...task, isChecked : !task.isChecked}
                        : task
                  )
                : state.searchTasks
            return {
                ...state,
                tasks : updatedTasks,
                searchTasks : updatedSearchTasks
            }
        }
        case 'search' : {
            const { searchText } = action.payload;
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
        case 'cancel_search' : {
            return {
                ...state,
                isSearching: false,
                searchTasks: []
            }
        }
        case 'edit_task' : {
            const {id, newText } = action.payload;
            const updateTaskText = (tasks) =>
                tasks.map(task =>
                    task.id === id ? { ...task, text: newText } : task
                );


            return {
                ...state,
                tasks : updateTaskText(state.tasks),
                searchTasks: state.isSearching
                    ? updateTaskText(state.searchTasks)
                    : state.searchTasks
            }
        }
        default : return state;
    }
}

const initialState = {
    tasks : [],
    isSearching : false,
    searchTasks :[]
};