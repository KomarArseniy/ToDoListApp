import styles from "./TasksList.module.scss"
import Task from "./Task/Task.jsx"
import {useTasks} from "@components/ToDoList/ToDoListContext.jsx"

export default function TasksList() {

    const { tasksToDisplay } = useTasks();

    return (
            <ul className={styles.tasksList}>
                {tasksToDisplay.map((task) => {
                        return (
                           <Task key={task.id} task={task} />
                        )
                    })
                }
            </ul>
    )
}