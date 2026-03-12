import React from 'react'
// import { Link } from 'react-router-dom'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <div>
            {/* agar hum anker tag ka use kare to page bar bar reload hota hai */}

            {/* <nav>
                <a href="/"><li>Home</li></a>
                <a href="/about"><li>About</li></a>
                <a href="/contact"><li>Contact</li></a>
                <a href="/login"><li>Log In</li></a>
            </nav> */}

            {/* isiliye hum react router ka use krte hai by using Link tag
            so we have to replace all anker tag with just "Link" tag  and all href with "to"*/}
            {/* <nav>
                <Link to="/"><li>Home</li></Link>
                <Link to="/about"><li>About</li></Link>
                <Link to="/contact"><li>Contact</li></Link>
                <Link to="/login"><li>Log In</li></Link>
            </nav> */}

            {/* lekin agar ab hum chahte hai ki jo bhi link mera active hai vo kuch color me aaye so uske liye hum import krege NavLink ko instead of just link  */}
            <nav>
                <NavLink className={(e) => { return e.isActive?"red":" " }} to="/"><li>Home</li></NavLink>
                <NavLink className={(e) => { return e.isActive?"red":" " }} to="/about"><li>About</li></NavLink>
                <NavLink className={(e) => { return e.isActive?"red":" " }} to="/contact"><li>Contact</li></NavLink>
                <NavLink className={(e) => { return e.isActive?"red":" " }} to="/login"><li>Log In</li></NavLink>
            </nav>
        </div>
    )
}

export default Navbar
