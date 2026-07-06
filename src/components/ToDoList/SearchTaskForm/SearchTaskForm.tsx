import styles from "./SearchTaskForm.module.scss"
import { useTasksDispatch } from "@components/ToDoList/ToDoListContext";
import {useState} from "react";

export default function SearchTaskForm() {
    const [inputValue, setInputValue] = useState('')
    const dispatch = useTasksDispatch()

    function handleClick() {
        setInputValue('')
        dispatch({
            type: 'CANCEL_SEARCH'
        })
    }

    function onChange(e : React.ChangeEvent<HTMLInputElement>) {
        setInputValue(e.target.value);
        dispatch({
            type: 'SEARCH',
            payload: e.target.value
        })
    }

    return (
        <form className={styles.searchForm} onSubmit={(e :React.SubmitEvent<HTMLFormElement>) => e.preventDefault()}>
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