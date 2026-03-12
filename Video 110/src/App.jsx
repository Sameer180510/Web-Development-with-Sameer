import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  // const [showbtn, setshowbtn] = useState(true)
  const [showbtn, setshowbtn] = useState(false)

  const [todos, setTodos] = useState([
    {
      title: "Hey, I am a todo no. 1",
      desc: "I am desc of todo no. 1"
    },
    {
      title: "Hey, I am a todo no. 2",
      desc: "I am desc of todo no. 2"
    },
    {
      title: "Hey, I am a todo no. 3",
      desc: "I am desc of todo no. 3"
    }
  ])

  // const Todo = ({ todo }) => {
  //   return (<>
  //     <div className="m-4 border border-1 border-purple-400">

  //       <div className="todo">{todo.title}</div>
  //       <div className="todo">{todo.desc} </div>
  //     </div>
  //   </>)
  // }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>

      {/* first type of Conditional Rendering */}
      {/* Using Ternary operator like if - else condition */}
      {showbtn ? <button>showbtn is true</button> : "showbtn is false"}

      {/* Second type of Conditional Rendering */}
      {/* alternative */}
      {/* Using it like there is only if condition not else part */}
      {/* {showbtn && <button>showbtn is true</button>} */}

      {/* <Todo></Todo> */}

      {/* Third or type of Conditional Rendering used for list */}
      {/* To render list in react a special technique is used, below it is */}
      {/* Rendering a list using map() */}

      {/* {todos.map(todo => { return <Todo title={todo.title}/> })}
      {todos.map(todo => { return <Todo title={todo.desc}/> })} */}

      {todos.map(todo => {

        // Syntax: key={key.prop} and prop must be unique

        // return <Todo key={todo.title} todo={todo} />
        return <div key={todo.title} className="m-4 border border-1 border-purple-400">

          <div className="todo">{todo.title}</div>
          <div className="todo">{todo.desc} </div>
        </div>
      })}


      <div className="card">
        {/* <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button> */}

        <button onClick={() => setshowbtn(!showbtn)}>
          Toggle showbtn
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
