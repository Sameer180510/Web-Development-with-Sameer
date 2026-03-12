"use client"

import React, { useEffect } from 'react'
import { useParams } from 'next/navigation'
import { useRouter } from 'next/navigation'

const page = () => {
    const params = useParams()

    const router = useRouter()

    useEffect(() => {
        setTimeout(() => {
            router.push('/dashboard')
        }, 2000);
    }, [])

    return (
        <div>
            This is a slug page of <span>{params.slug}</span>
            <button type="button" onClick={() => router.push('/dashboard')}>
                Dashboard
            </button>
        </div>
    )
}

export default page
