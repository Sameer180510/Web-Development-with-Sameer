import React, { useContext } from 'react'
import { counterContext } from '../context/context'

const Component1 = () => {
    // const counter = useContext(counterContext)
    const value = useContext(counterContext)
    return (
        <div>
            Component
            <br />
            {value.count}
        </div>
    )
}

export default Component1
