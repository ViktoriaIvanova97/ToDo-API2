import Input from './InputTask'
import AllTasks from './AllTasks'

function TodoBlock() {
  return (
    <div className='todo-container'>
       <h1 className="todo-title">ToDo List</h1>
      <Input />
      <AllTasks />
    </div>
  )
}

export default TodoBlock
