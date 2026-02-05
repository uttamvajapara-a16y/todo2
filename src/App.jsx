
import './App.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'

function App() {

  return (
    <>
      <h1 className='bg-gray-500 text-3xl p-4'>Hello , this is for react with redux</h1>
      <AddTodo/>
      <Todos/>
    </>
  )
}

export default App
