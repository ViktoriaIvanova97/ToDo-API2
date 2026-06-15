import Input from './InputTask'
import AllTasks from './AllTasks'

function TodoBlock() {
  return (
    <div className='todoBlock'>
      <h2>TODO</h2>
      <Input />
      <AllTasks />
    </div>
  )
}

export default TodoBlock
