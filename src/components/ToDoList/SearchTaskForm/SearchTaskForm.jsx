import styles from "./SearchTaskForm.module.scss"
import { useTasksDispatch } from "@components/ToDoList/ToDoListContext.jsx";
import {useState} from "react";

export default function SearchTaskForm() {
    const [inputValue, setInputValue] = useState('')
    const dispatch = useTasksDispatch()

    function handleClick() {
        setInputValue('')
        dispatch({
            type: 'cancel_search'
        })
    }

    function onChange(e) {
        setInputValue(e.target.value);
        dispatch({
            type: 'search',
            payload: {searchText : e.target.value}
        })
    }

    return (
        <form className={styles.searchForm} onSubmit={(e) => e.preventDefault()}>
            <input
                type="text"
                value={inputValue}
                placeholder="Search Task"
                onChange={e => onChange(e)}
                className={styles.input}
            />

            <span className={styles.cancelSearchButton} onClick={() => handleClick()}></span>
        </form>
    )
}