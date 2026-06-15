import { Button } from 'antd'
import { useState, useRef, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { changeTask, completedTask, deletedTask } from '../api/apiTasks'

function Task({ task }) {
  const dispatch = useDispatch()
  const [input, setInput] = useState(true)
  const [newValue, setNewValue] = useState('')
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

  const changeValue = () => {
    if (newValue) {
      dispatch(changeTask({ id: task.id, title: newValue }))
      setInput((input) => !input)
    }
  }

  const isCompleted = () => {
    dispatch(completedTask({ id: task.id, completed: !task.completed }))
  }

  const deleteOneTask = () => {
    dispatch(deletedTask(task.id))
  }

  return (
    <div
      style={{
        display: 'flex',
        textDecoration: task.completed ? 'line-through' : 'none',
        opacity: task.completed ? 0.5 : 1,
      }}
    >
      {input ? (
        <>
          {task.title}
          <Button onClick={() => setInput((input) => !input)}>Изменить</Button>
        </>
      ) : (
        <div>
          <input
            ref={inputRef}
            type="text"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            onBlur={cancel}
            onKeyDown={handleKeyDown}
          />
          <Button onClick={changeValue}>Обновить</Button>
        </div>
      )}
      <Button onClick={isCompleted}>Выполненно</Button>
      <Button onClick={deleteOneTask}>Удалить</Button>
    </div>
  )
}

export default Task
