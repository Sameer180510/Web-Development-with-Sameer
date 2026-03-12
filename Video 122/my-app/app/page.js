// next.js me code jo hai vo default server side par run hota hai 
// is vajah se isme useState, useEffect jaise hooks kam nhi krte 
// aur agr hume apne code ko client side par run karana hai to "use client"  ka use karege 
// jab code server side par chlta hai to client ko back-end functionality nhi dikhti jo ki bahut kam ki chiz hai
// due to this hum data ko hide bhi kar skte hai from client 

// "use client"  // component ko client side par chalayega

// import { useState, useEffect } from "react";

import fs from "fs/promises"

// Agar man lo hume Navabar me useState use karna hai to hum Navbar me "use client" kar ke useState use kar ke Navbar ko page.js me embed kr skte hai
import Navbar from "@/components/Navbar"

export default function Home() {
  // const [count, setCount] = useState(0)
  console.log("I am Sam D2")

  let a = fs.readFile(".gitignore")
  a.then(e => { console.log(e.toString()) })
  return (
    <div>
      <Navbar/>
      I am a component
      {/* {count} */}
      <br />
      {/* <button onClick={() => { setCount(count + 1) }} >Click me</button> */}
    </div>
  );
}
