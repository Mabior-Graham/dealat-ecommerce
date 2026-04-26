import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  const { email, password, full_name, phone } = await req.json()

  const supabase = await createClient()

  // Create auth user
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    return NextResponse.json({ success: false, error: error.message })
  }

  // Insert into users table
  await supabase.from('users').insert({
    id: data.user?.id,
    full_name,
    phone,
    email,
  })

  return NextResponse.json({ success: true })
}