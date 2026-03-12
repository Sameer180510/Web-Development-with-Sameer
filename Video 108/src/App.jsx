import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'

// initially when we load page it shows alert two time due to StrictMode 
// StrictMode runs the code 2 times in development not in production
// First time for cheking and second time in real

function App() {
  const [count, setCount] = useState(0)

  const [first, setFirst] = useState(0)

  const [color, setcolor] = useState(0)

  // Case 1: Run on every render
  // useEffect(() => {
  //   alert("Hey, I will run on every render")
  // })

  // Case 2: Run only on first render
  // Used when we want only one time a event should happen like our app is loading
  // useEffect(() => {
  //   alert("Hey, welcome to my page, This is the first render")
  // }, [])

  // Case 3: Run only when certain values change
  // useEffect(() => {
  //   alert("Hey, I am running because color was changed")
  // }, [color])

  // Used when there is some changes occur in a state or prop (case 3)
  useEffect(() => {
    alert("Count was changed")
    setcolor(color + 1)
  }, [count])

  // useEffect(() => {
  //   alert("First was changed")
  // }, [first])




  return (
    <>
      {/* <Navbar color={"red " + "Yellow" + color} /> */}
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
