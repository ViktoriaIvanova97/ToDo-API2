import './App.css'
import { Route, Routes } from 'react-router-dom'
import TodoBlock from './components/TodoBlock'
import Auth from './components/Auth'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Auth />} />
      <Route path="/todo" element={<TodoBlock />} />
    </Routes>
  )
}

export default App
