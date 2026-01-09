import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import FunctionComponent from './core-concepts/FunctionComponent'
import UseReducerEx from './Hooks/UseReducreEx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
    <UseReducerEx />
    </div>

  )
}

export default App
