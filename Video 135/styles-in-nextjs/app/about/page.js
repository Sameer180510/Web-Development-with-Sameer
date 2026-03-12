"use client"
import React from 'react'

const About = () => {
    return (
        <div>

            <div className='container'>

                <h1>This is about me </h1>
                <p>I am Sam D2</p>

                jsx likhege to sirf particular component pr hi apply honga
                lekin kisi library ke css ko override krna hai to it is very helpfull 
                {/* ye run nhi ho rha hai   */}
                {/* <style jsx > {`
                .container{
                    background-color: yellow;
                    color: red;
                    font-size: 20px;
                    }
                    `}
                </style> */}
                global likh denge to pure page bhr apply honga

                <style jsx global> {`
                .container{
                    background-color: yellow;
                    color: red;
                    font-size: 20px;
                    }
                    `}
                </style>
            </div>

            <div className="container">
                This is second div
            </div>
        </div>

    )
}

export default About
