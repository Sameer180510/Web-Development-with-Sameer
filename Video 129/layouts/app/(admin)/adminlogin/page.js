import React from 'react'

const page = () => {
    return (
        <div>
            Admin LogIn
            <p>Feel free to login as a Admin </p>
        </div>
    )
}

export default page

export async function generateMetadata({ params }) {
    // console.log(params) // Agar ye page dynamic routes hota to params ki jagh bahut kuch dekhne ko milta   
    return {
        title: "Admin LogIn",
        description: "Admin LogIn page ki description"
    }
}