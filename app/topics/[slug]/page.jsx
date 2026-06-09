'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Topic({ params }) {
  const { slug } = params
  const [user, setUser] = useState(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })
  }, [])

  async function complete() {
    if (!user) return alert("Login first")

    await supabase.from('progress').upsert({
      user_id: user.id,
      topic_slug: slug,
      completed: true
    })

    alert("Saved ✅")
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>{slug}</h1>
      <button onClick={complete}>Mark Complete</button>
    </div>
  )
}