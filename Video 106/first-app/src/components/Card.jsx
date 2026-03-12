import React from 'react'
import "./Card.css"

const Card = (props) => {
    return (
        <div className='card' style={{overflow:"hidden"}}>
            {/* styele {{}} 2 curly bracket use honge */}
            {/* style {} mtlb hai ki mai JavaScript use kr rha hu */}
            {/* style {{}} mtlb mai JavaScript ke object ko bna rha hu */}

            {/* <h1>Title of the card</h1> */}
            {/* <p>Description of the card</p> */}


            {/* Using props now */}
            <img src="https://th.bing.com/th/id/OIP.5fuBrjl9lMSZuE3198yG8AHaDq?w=285&h=173&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Coding Image" width={410} style={{ border: "10px solid blue" }} />
            <h1>{props.title}</h1>
            <p>{props.description}</p>
        </div>
    )
}

export default Card
