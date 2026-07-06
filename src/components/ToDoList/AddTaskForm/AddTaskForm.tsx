import styles from "./AddTaskForm.module.scss"
import { useTasksDispatch } from "../ToDoListContext"
import {useState} from "react";

export default function AddTaskForm() {
    const [inputValue, setInputValue] = useState('');
    const dispatch = useTasksDispatch();

    function handleSubmit(e : React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (inputValue.trim()) {
            dispatch({
                type: 'ADD',
                payload: inputValue
            });
            setInputValue('');
        }
    }

    return (
        <form className={styles.addForm} onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="New Task Title"
                className={styles.input}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" className={styles.button}>Add</button>
        </form>
    )
}