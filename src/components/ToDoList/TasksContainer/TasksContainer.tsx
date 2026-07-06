import styles from "./TasksContainer.module.scss"
import TasksHeader from "./TasksHeader/TasksHeader"
import TasksList from "./TasksList/TasksList"

export default function TasksContainer() {
    return (
        <div className={styles.tasksContainer}>
            <TasksHeader  />
            <TasksList />
        </div>
    )
}