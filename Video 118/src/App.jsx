import { useCallback, useMemo, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)
  const [count2, setCount2] = useState(0)
  const [adjective, setAdjective] = useState("good")

  // const getAdjective = () => {
  //   return "another"

  // useCallback() function ko freeze kr deta hai ye function ko bar bar chlne se rokta hai

  // jis tarah useMemo() variable ko memoize krta hai vaise hi useCallback() oure function ko hi memoixe kr deta hai 
  // const getAdjective = () => {
  //   return "another" + count
  // }

  // const getAdjective = useCallback(
  //   () => {
  //     return "another" + count
  //   },
  //   [],
  // )


  // jab tk count change nhi honga tb tk getAdjective() freeze rahega lock rehega
  // useCallback() hoen ke bad bhi getAdjective() har rerender par change ho rha hai  
  const getAdjective = useCallback(
    () => {
      return "another" + count
    },
    [count],
  )


  return (
    <>
      <Navbar adjective={"good "} getAdjective={getAdjective} />
      {/* <Navbar adjective={"good "} /> */}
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
