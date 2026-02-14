import styles from "./TasksHeader.module.scss"
import {useTasks, useTasksDispatch} from "@components/ToDoList/ToDoListContext.jsx";

export default function TasksHeader() {
    const dispatch = useTasksDispatch();
    const { tasksToDisplay, isSearching } = useTasks();

    function deleteTasks() {
        if (isSearching) {
            dispatch({
                type: 'delete_all_found_tasks'
            })
        } else {
            dispatch({
                type: 'delete_all_tasks'
            })
        }
    }

    return (
        <div className={styles.tasksHeaderInner}>
            <h3 className={styles.tasksHeader}>Total Tasks : {tasksToDisplay.length}</h3>
            <button className={styles.deleteButton} onClick={deleteTasks} >Delete All</button>
        </div>
    )
}