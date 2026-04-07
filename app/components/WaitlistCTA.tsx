'use client'

import { useState } from 'react'

export default function WaitlistCTA() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  function validateEmail(value: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErrorMsg('')

    if (!validateEmail(email)) {
      setErrorMsg('drop a real email — we promise not to spam.')
      return
    }

    setStatus('loading')

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) throw new Error('request failed')
      setStatus('success')
    } catch {
      setErrorMsg('something went wrong. try again.')
      setStatus('idle')
    }
  }

  return (
    <section id="waitlist" className="py-24 px-6">
      <hr className="section-divider mb-16 max-w-2xl mx-auto" />

      <div className="max-w-xl mx-auto text-center flex flex-col items-center gap-7">

        <h2
          className="font-serif italic font-black leading-tight"
          style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#AE2D80' }}
        >
          your rizz score is waiting.
        </h2>

        <p style={{ color: 'rgba(139,69,19,0.65)', lineHeight: 1.7, fontSize: '0.95rem', maxWidth: '380px' }}>
          join the waitlist for early access and first dibs when we launch.
          referrals move you up the list.{' '}
          <span style={{ color: 'rgba(139,69,19,0.85)', fontWeight: 600 }}>no spam. just your score.</span>
        </p>

        {status === 'success' ? (
          <SuccessState email={email} />
        ) : (
          <form
            onSubmit={handleSubmit}
            className="w-full flex flex-col sm:flex-row gap-2.5"
            noValidate
          >
            <div className="flex-1 flex flex-col gap-1.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                disabled={status === 'loading'}
                className="w-full px-5 py-3.5 rounded-2xl text-sm outline-none transition-all"
                style={{
                  background: 'rgba(255,255,255,0.7)',
                  border: errorMsg
                    ? '1px solid rgba(174,45,128,0.5)'
                    : '1px solid rgba(237,201,163,0.6)',
                  color: '#AE2D80',
                  fontFamily: 'Inter, sans-serif',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.border = '1px solid rgba(174,45,128,0.5)'
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(174,45,128,0.07)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.border = errorMsg
                    ? '1px solid rgba(174,45,128,0.5)'
                    : '1px solid rgba(237,201,163,0.6)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
              {errorMsg && (
                <p className="text-left pl-1 text-xs" style={{ color: '#AE2D80', opacity: 0.7 }}>
                  {errorMsg}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-primary px-6 py-3.5 text-sm font-bold whitespace-nowrap flex-shrink-0 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <>
                  <span
                    className="inline-block w-3.5 h-3.5 rounded-full border-2 border-current border-t-transparent"
                    style={{ animation: 'spin 0.7s linear infinite' }}
                  />
                  locking you in...
                </>
              ) : (
                'secure my spot'
              )}
            </button>
          </form>
        )}

        <p style={{ color: 'rgba(139,69,19,0.35)', fontSize: '0.72rem' }}>
          no credit card · no app download · early access members get priority features
        </p>

        {/* Referral teaser */}
        <div
          className="w-full rounded-2xl px-5 py-4 flex items-start gap-3 text-left"
          style={{
            background: 'rgba(255,255,255,0.5)',
            border: '1px solid rgba(237,201,163,0.5)',
          }}
        >
          <span className="text-xl flex-shrink-0 mt-0.5">🔗</span>
          <div>
            <p className="text-sm font-semibold mb-0.5" style={{ color: '#AE2D80' }}>
              refer friends, move up the list
            </p>
            <p style={{ color: 'rgba(139,69,19,0.55)', fontSize: '0.78rem', lineHeight: 1.6 }}>
              referral links are coming at launch. each friend you bring in moves
              you closer to the front. share early.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  )
}

function SuccessState({ email }: { email: string }) {
  return (
    <div
      className="w-full rounded-3xl p-8 flex flex-col items-center gap-4 text-center"
      style={{
        background: 'rgba(255,255,255,0.65)',
        border: '1px solid rgba(237,201,163,0.6)',
      }}
    >
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold"
        style={{
          background: 'linear-gradient(135deg, #FFD700, #FF8C00)',
          color: '#3d1a00',
        }}
      >
        ✓
      </div>
      <div>
        <h3 className="font-serif italic font-black text-2xl mb-1" style={{ color: '#AE2D80' }}>
          you're on the list.
        </h3>
        <p style={{ color: 'rgba(139,69,19,0.6)', fontSize: '0.85rem', lineHeight: 1.6 }}>
          confirmation headed to{' '}
          <span style={{ color: '#AE2D80', fontWeight: 600 }}>{email}</span>.{' '}
          we'll hit you when the doors open.
        </p>
      </div>
      <p style={{ color: 'rgba(139,69,19,0.4)', fontSize: '0.75rem', maxWidth: '260px' }}>
        in the meantime — send the link to a friend who thinks they have rizz.
      </p>
    </div>
  )
}
