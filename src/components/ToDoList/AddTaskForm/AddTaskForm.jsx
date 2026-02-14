import styles from "./AddTaskForm.module.scss"
import { useTasksDispatch } from "../ToDoListContext.jsx"
import {useState} from "react";

export default function AddTaskForm() {
    const [inputValue, setInputValue] = useState('');
    const dispatch = useTasksDispatch();

    function handleSubmit(e) {
        e.preventDefault();
        if (inputValue.trim()) {
            dispatch({
                type: 'add',
                payload: {text : inputValue}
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