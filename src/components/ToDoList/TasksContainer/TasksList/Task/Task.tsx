import { useState } from "react";
import { useTasksDispatch } from "@components/ToDoList/ToDoListContext"
import styles from "./Task.module.scss";
import type {Task} from '../../../types'

interface TaskProps {
    task: Task
}

export default function Task({ task}: TaskProps) {
    const dispatch = useTasksDispatch();
    const [isEditing, setIsEditing] = useState(false);
    const [currentTaskText, setCurrentTaskText] = useState('');

    function saveEdit(taskId : number ) {
        if (currentTaskText.trim()) {
            dispatch({
                type: 'EDIT',
                payload: {id : taskId, text: currentTaskText.trim() }
            });
        } else {
            dispatch({
                type: 'DELETE',
                payload: taskId
            });
        }
        setIsEditing(false);
    }

    function startEditing() {
        setIsEditing(true);
        setCurrentTaskText(task.text);
    }

    const computedClassName = task.isCompleted ? styles.taskInput + ' ' + styles.taskInputChecked : styles.taskInput

    return (
        <li className={styles.listElement}>
            <label className={styles.checkbox}>
                <input
                    type="checkbox"
                    className={styles.checkboxInput}
                    checked={task.isCompleted}
                    onChange={() => dispatch({type: "TOGGLE", payload:  task.id})}
                />
            </label>
            {!isEditing ? (
                <>
                    <p className={computedClassName} onClick={() => startEditing()}>{task.text}</p>
                    <span
                        className={styles.taskDeleteButton}
                        onClick={() => dispatch({type: "DELETE", payload: task.id})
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