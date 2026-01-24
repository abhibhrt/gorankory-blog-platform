'use client'

import { useEffect, useRef } from 'react'
import { useAuthStore } from '@/app/store/useAuthStore'

export default function AuthHydrator() {
    const setUser = useAuthStore((s) => s.setUser)
    const hydrated = useRef(false)

    useEffect(() => {
        if (hydrated.current) return
        hydrated.current = true

        fetch('/api/auth/me', {
            credentials: 'include',
        })
            .then((res) => {
                if (!res.ok) throw new Error('Unauthenticated')
                return res.json()
            })
            .then((data) => {
                setUser({
                    id: data?.user?._id,
                    name: data?.user?.name,
                    email: data?.user?.email,
                    image: data?.user?.image ?? 'https://i.pravatar.cc/150',
                })
            })
            .catch(() => {
                // user not logged in → do nothing
            })
    }, [setUser])

    return null
}