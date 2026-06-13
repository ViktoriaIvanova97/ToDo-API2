import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { getTasks } from '../api/apiTasks'
import { selectorTasks } from '../rtk/selectors/selectors'

function AllTasks() {
  const dispatch = useDispatch()
  const tasks = useSelector(selectorTasks)

  useEffect(() => {
    dispatch(getTasks())
  }, [dispatch])

  console.log(tasks)

  return (
    <div>
      {tasks.map((el) => (
        <li key={el.id}>{el.title}</li>
      ))}
    </div>
  )
}

export default AllTasks
