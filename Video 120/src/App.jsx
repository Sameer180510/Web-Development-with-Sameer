import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/navbar'

import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, multiply, incrementByAmount } from './redux/counter/counterSlice'

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <>
      {/* by using props dealing props drilling */}
      {/* <Navbar count={count}/>  */}
      <Navbar />
      <div>
        <button onClick={() => dispatch(decrement())}>-1</button>
        Currently count is {count}
        <button onClick={() => dispatch(increment())}>+1</button>
        <br />
        <button onClick={() => dispatch(incrementByAmount(7))}>Increment By Amount</button>
        <button onClick={() => dispatch(multiply())}>*</button>
      </div>
    </>
  )
}

export default App
