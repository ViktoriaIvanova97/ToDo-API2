import { useState } from 'react'
import { Button } from 'antd'
import { useDispatch } from 'react-redux'
import { addTask } from '../api/apiTasks'

function Input() {
  const [value, setValue] = useState('')
  const dispatch = useDispatch()

  const addNewTask = () => {
    dispatch(addTask({ title: value, description: value }))
    setValue('')
  }

  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <Button onClick={addNewTask}>Добавить</Button>
    </div>
  )
}

export default Input
