import { useState } from 'react'
import { Button } from 'antd'
import { useDispatch } from 'react-redux'
import { addTask } from '../api/apiTasks'

function Input() {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const dispatch = useDispatch()

  const addNewTask = () => {
    if (!value.trim()) {
      setError('Поле не может быть пустым')
      return
    }
    setError('')
    dispatch(addTask({ title: value, description: value }))
    setValue('')
  }

  return (
    <div className="todo-input-wrapper">
      <input
        className="todo-input"
        type="text"
        value={value}
        onChange={(e) => {
          setValue(e.target.value)
          if (error) setError('')
        }}
      />
      {error && <p className="todo-error">{error}</p>}
      <Button onClick={addNewTask}>Добавить</Button>
    </div>
  )
}

export default Input
