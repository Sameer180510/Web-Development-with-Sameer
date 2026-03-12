import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // const [State name , function name ]= State_updation(initilization)
  const [count, setCount] = useState(2)
  // Hooks in react
  // const [count name ki 1 state banya , setCount name ka function jo count ko update krega]= State_updation(initilization 0 se kiya)

  let a = 18;
  return (
    <>
      <div>The count is {count} </div>

      {/* <div>The count is {a} </div> */} 

      <button onClick={() => { setCount(count ** 2) }}> Update Count </button>

      {/* ye kam nhi krega lala  */}
      {/* <button onClick={() => { a = a + 1 }}> Update Count </button> */}
    </>
  )
}

export default App
