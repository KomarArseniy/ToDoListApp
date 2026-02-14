import { useState } from "react";
import { useTasksDispatch } from "@components/ToDoList/ToDoListContext.jsx"
import styles from "./Task.module.scss";

export default function Task({ task }) {
    const dispatch = useTasksDispatch();
    const [isEditing, setIsEditing] = useState(false);
    const [currentTaskText, setCurrentTaskText] = useState('');

    function saveEdit(taskId) {
        if (currentTaskText.trim()) {
            dispatch({
                type: 'edit_task',
                payload: {id : taskId, newText: currentTaskText.trim() }
            });
        } else {
            dispatch({
                type: 'delete_task',
                payload: {id : taskId}
            });
        }
        setIsEditing(false);
    }

    function startEditing() {
        setIsEditing(true);
        setCurrentTaskText(task.text);
    }

    const computedClassName =task.isChecked ? styles.taskInput + ' ' + styles.taskInputChecked : styles.taskInput

    return (
        <li className={styles.listElement}>
            <label className={styles.checkbox}>
                <input
                    type="checkbox"
                    className={styles.checkboxInput}
                    checked={task.isChecked}
                    onChange={() => dispatch({type: "toggle", payload: { id : task.id}})}
                />
            </label>
            {!isEditing ? (
                <>
                    <p className={computedClassName} onClick={() => startEditing()}>{task.text}</p>
                    <span
                        className={styles.taskDeleteButton}
                        onClick={() => dispatch({type: "delete_task", payload: { id : task.id}})
                    }>
                    </span>
                </>
            ) : (
                <>
                    <input
                        onBlur={() => saveEdit(task.id)}
                        onKeyDown = {(e) => {
                                if (e.key === "Enter") {saveEdit(task.id)}
                                else if (e.key === "Escape") { setIsEditing(false) }
                            }
                        }
                        onChange={(e) => setCurrentTaskText(e.target.value)}
                        className={styles.taskInput}
                        autoFocus
                        value={currentTaskText}
                    />
                    <div className={styles.editingButtons}>
                        <button
                            className={styles.editButton}
                            onClick={() => saveEdit(task.id)}
                        >
                            ✓
                        </button>
                        <button
                            className={styles.editButton}
                            onMouseDown={() => setIsEditing(false)}
                        >
                            ✕
                        </button>
                    </div>
                </>
            )}
        </li>
    )
}