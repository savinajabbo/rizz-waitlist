import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { email } = await req.json()

    if (!email) {
      return NextResponse.json({ error: 'email required' }, { status: 400 })
    }

    const res = await fetch('https://app.loops.so/api/v1/contacts/create', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.LOOPS_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        source: 'waitlist',
        userGroup: 'waitlist',
        mailingLists: {
          // Add your Loops mailing list ID here once created
          // cm_waitlist: true,
        },
      }),
    })

    if (!res.ok) {
      const body = await res.text()
      console.error('Loops error:', body)
      // Don't fail the whole signup if Loops has an issue — payment already went through
      return NextResponse.json({ ok: true, loops: 'error' })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Waitlist error:', err)
    return NextResponse.json({ ok: true, loops: 'error' }) // payment succeeded, don't block user
  }
}
