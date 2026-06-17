import { useDispatch, useSelector } from 'react-redux'
import { Button } from 'antd'
import { useEffect, useState } from 'react'
import { getTasks } from '../api/apiTasks'
import { selectorTasks } from '../rtk/selectors/selectors'
import Task from './Task'
import { deletedTask } from '../api/apiTasks'

function AllTasks() {
  const dispatch = useDispatch()
  const tasks = useSelector(selectorTasks)
  const [filtered, setFiltered] = useState(
    localStorage.getItem('filter') || 'all'
  )

  useEffect(() => {
    dispatch(getTasks())
  }, [dispatch])

  const filteredTasks = tasks.filter((el) => {
    if (filtered === 'completed') return el.completed
    if (filtered === 'active') return !el.completed
    return true
  })

  const changeFilter = (value) => {
    setFiltered(value)
    localStorage.setItem('filter', value)
  }

  const deleteAllCompleted = () => {
    const delTask = tasks.filter((el) => el.completed)
    Promise.all(delTask.map((el) => dispatch(deletedTask(el.id))))
  }


  return (
    <div className="allTasks">
      <div className="todo-filters">
        <Button onClick={() => changeFilter('all')}>Все</Button>
        <Button onClick={() => changeFilter('active')}>Активные</Button>
        <Button onClick={() => changeFilter('completed')}>Выполненные</Button>
      </div>
      <div className="todo-list">
        {filteredTasks.map((task) => (
          <Task key={task.id} task={task} />
        ))}
      </div>
      <div className="todo-footer">
        <p>Осталось дел:{tasks.filter((task) => !task.completed).length}</p>
        <Button onClick={deleteAllCompleted}>Удалить выполненные</Button>
      </div>
    </div>
  )
}

export default AllTasks
