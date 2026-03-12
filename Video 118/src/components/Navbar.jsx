import React from 'react'

// Jab naye props honge tab rerender ho jao vrna kuch mt kro
// jab props change tb hi ye rerender honga due to memo

import { memo } from 'react'


// const Navbar = ({ adjective }) => {
const Navbar = ({ adjective, getAdjective }) => {
    console.log("Navabar is rendered")
    return (
        <div>
            I am a {adjective}Navbar
            {/* <button onClick={() => { getAdjective() }}>Change me</button> */}
            <button onClick={() => { getAdjective() }}>{getAdjective()}</button>
        </div>
    )
}

// export default Navbar
export default memo(Navbar)
