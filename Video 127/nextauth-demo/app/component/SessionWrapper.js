// jaha par bhi 'SessionProvider' use hota hai usko client component bnana pdta hai
"use client"

import { SessionProvider } from "next-auth/react"

const SessionWrapper = ({children}) => {
  return (
    <SessionProvider>
        {children}
    </SessionProvider>
  )
}

export default SessionWrapper
