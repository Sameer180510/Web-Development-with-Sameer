import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const handleclick = () => {
    alert("Hey! I am clicked")
  }

  const handleMouseOver = () => {
    alert("Hey! I am a mouse over")
  }

  // const [name, setName] = useState("Sameer")

  // const [form, setForm] = useState({ email: "", phone: "" })

  // Empty useState: What if useState input is empty like below then an error will occour and to counter it we will use ? like form?.email, form?.phone

  const [form, setForm] = useState({})

  const handleChange = (e) => {
    // setName(e.target.value )
    setForm({ ...form, [e.target.name]: e.target.value })
    console.log(form)

  }
  return (
    <>
      <div className="button">
        <button onClick={handleclick}>Click me</button>
      </div>

      {/* <div className="red" onMouseOver={handleMouseOver}>
        I am a red div
      </div> */}

      {/*  <input type="text" value={name} onChange={handleChange} /> */}

      {/*  What if useState input is empty like below then an error will occour and to counter it we will use  form.phone ? form.phone : ""   and form.email ? form.email : "" */}
      <input type="text" name='email' value={form.email ? form.email : ""} onChange={handleChange} />
      <input type="text" name='phone' value={form.phone ? form.phone : ""} onChange={handleChange} />
    </>
  )
}

export default App
