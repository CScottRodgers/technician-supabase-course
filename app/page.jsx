'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default function Home() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })
  }, [])

  return (
    <div style={{ padding: 20 }}>
      <h1>Supabase Course App</h1>

      {user ? (
        <>
          <p>Logged in as {user.email}</p>
          <Link href="/topics/topic-1">Go to Topic</Link>
        </>
      ) : (
        <Link href="/auth/sign-in">Sign In</Link>
      )}
    </div>
  )
}