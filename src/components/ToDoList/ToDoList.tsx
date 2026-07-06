import {ToDoListProvider} from "./ToDoListContext"
import styles from './toDoList.module.scss'
import Header from "@components/ToDoList/Header/Header";
import AddTaskForm from "@components/ToDoList/AddTaskForm/AddTaskForm";
import SearchTaskForm from "@components/ToDoList/SearchTaskForm/SearchTaskForm.js";
import TasksContainer from "@components/ToDoList/TasksContainer/TasksContainer.js";

export default function ToDoList() {

    return(
        <ToDoListProvider>
            <div className={styles.toDoListWrapper}>
                <div className={styles.toDoList}>
                    <Header />
                    <AddTaskForm />
                    <SearchTaskForm />
                    <TasksContainer />
                </div>
            </div>
        </ToDoListProvider>
    )
}