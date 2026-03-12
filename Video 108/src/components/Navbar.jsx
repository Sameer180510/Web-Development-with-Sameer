import React, { useEffect } from 'react'

const Navbar = ({ color }) => {
  // useEffect(() => {
  //   alert("Color was changed")
  // }, [color])

  // Case 1: Run on every render
  useEffect(() => {
    alert("Hey, I will run on every render")
  })

  // Case 2: Run only on first render
  useEffect(() => {
    alert("Hey, welcome to my page, This is the first render")
  }, [])

  // Case 3: Run only when certain values change
  useEffect(() => {
    alert("Hey, I am running because color was changed")
  }, [color])

  // Example of cleanup function
  useEffect(() => {
    alert("Hey, welcome to my page, This is the first render of App.jsx")

    return () => { 
      alert("Component was unmounted")
     }
  }, [])

  return (
    <div>
      I am a Navbar of {color} color 😊
    </div>
  )
}

export default Navbar
