import React from 'react'
import Script from 'next/script'

const contact = () => {
  return (
    <div>
        <script>
            {`alert("Welcome to contact page");`}
        </script>
      I am a Contact
    </div>
  )
}

export default contact

export const metadata = {
    title: "Contact Facebook  - Connect with the world",
    description: "This is page where you can contact Facebook and we can connect with the world using facebook",
  };