import { Button } from 'antd'
import { useState, useRef, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { changeTask, completedTask, deletedTask } from '../api/apiTasks'

function Task({ task }) {
  const dispatch = useDispatch()
  const [input, setInput] = useState(true)
  const [newValue, setNewValue] = useState('')
  const [ignoreBlur, setIgnoreBlur] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!input && inputRef.current) {
      inputRef.current.focus()
    }
  }, [input])

  const save = () => {
    if (newValue.trim() && newValue !== task.title) {
      dispatch(changeTask({ id: task.id, title: newValue }))
    }
    setInput(true)
  }

  const cancel = () => {
    setNewValue(task.title)
    setInput(true)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') save()
    if (e.key === 'Escape') cancel()
  }

  const isCompleted = () => {
    dispatch(completedTask({ id: task.id, completed: !task.completed }))
  }

  const deleteOneTask = () => {
    dispatch(deletedTask(task.id))
  }



  return (
    <div className={`todo-item ${task.completed ? 'todo-completed' : ''}`}>
      <div className="todo-text">
        {input ? (
          <>
            {task.title}
            <Button
              onClick={() => {
                setNewValue(task.title)
                setInput(false)
              }}
            >
              Изменить
            </Button>
            <Button onClick={isCompleted}>Выполнено</Button>
            <Button onClick={deleteOneTask}>Удалить</Button>
          </>
        ) : (
          <div className="todo-input-wrapper">
            <input
              className="todo-input"
              ref={inputRef}
              type="text"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              onBlur={() => {
                if (!ignoreBlur) cancel()
              }}
              onKeyDown={handleKeyDown}
            />
            <Button
              onMouseDown={() => setIgnoreBlur(true)}
              onClick={() => {
                save()
                setIgnoreBlur(false)
              }}
            >
              Обновить
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Task
