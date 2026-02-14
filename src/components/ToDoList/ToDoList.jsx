import {useState} from "react";
import {ToDoListProvider} from "./ToDoListContext.jsx"
import styles from './toDoList.module.scss'
import Header from "@components/ToDoList/Header/Header.jsx";
import AddTaskForm from "@components/ToDoList/AddTaskForm/AddTaskForm.jsx";
import SearchTaskForm from "@components/ToDoList/SearchTaskForm/SearchTaskForm.jsx";
import TasksContainer from "@components/ToDoList/TasksContainer/TasksContainer.jsx";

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