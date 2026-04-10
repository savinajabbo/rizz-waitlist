'use client'

import { useState } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

type Step = 'email' | 'payment' | 'success'

export default function SignupCard() {
  const [step, setStep] = useState<Step>('email')
  const [email, setEmail] = useState('')
  const [clientSecret, setClientSecret] = useState('')
  const [emailError, setEmailError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('valid email required')
      return
    }
    setEmailError('')
    setLoading(true)
    try {
      const res = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setClientSecret(data.clientSecret)
      setStep('payment')
    } catch {
      setEmailError('something went wrong. try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-sm flex flex-col items-center gap-7">

      {/* Logo */}
      <div className="text-center">
        <h1
          className="font-serif italic font-black"
          style={{ fontSize: '2.2rem', color: '#AE2D80', lineHeight: 1.1 }}
        >
          rate my rizz
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'rgba(139,69,19,0.6)' }}>
          talk like you’re on a date. get your rizz scored by AI.
        </p>
      </div>

      {/* Card */}
      <div
        className="w-full rounded-3xl p-7 flex flex-col gap-5"
        style={{
          background: 'rgba(255,255,255,0.65)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(237,201,163,0.65)',
          boxShadow: '0 12px 40px rgba(139,69,19,0.12), inset 0 1px 0 rgba(255,255,255,0.6)',
        }}
      >
        {step === 'success' ? (
          <SuccessState email={email} />
        ) : step === 'payment' && clientSecret ? (
          <Elements
            stripe={stripePromise}
            options={{
              clientSecret,
              appearance: {
                theme: 'stripe',
                variables: {
                  colorPrimary: '#AE2D80',
                  colorBackground: 'rgba(255,255,255,0.9)',
                  colorText: '#AE2D80',
                  colorDanger: '#AE2D80',
                  fontFamily: 'Inter, sans-serif',
                  borderRadius: '12px',
                  fontSizeBase: '14px',
                },
                rules: {
                  '.Input': {
                    border: '1px solid rgba(237,201,163,0.6)',
                    boxShadow: 'none',
                    color: '#AE2D80',
                  },
                  '.Input:focus': {
                    border: '1px solid rgba(174,45,128,0.4)',
                    boxShadow: '0 0 0 2px rgba(174,45,128,0.1)',
                  },
                  '.Label': {
                    color: 'rgba(174,45,128,0.6)',
                    textTransform: 'lowercase',
                    fontSize: '12px',
                    fontWeight: '600',
                    letterSpacing: '0.05em',
                  },
                },
              },
            }}
          >
            <PaymentForm email={email} onSuccess={() => setStep('success')} />
          </Elements>
        ) : (
          // Step 1: Email
          <form onSubmit={handleEmailSubmit} noValidate className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <p className="font-serif italic font-bold text-sm" style={{ color: '#AE2D80' }}>
                exclusive early access
              </p>
              <span
                className="px-3 py-1 rounded-full text-xs font-bold"
                style={{ background: 'linear-gradient(135deg,#FFD700,#FF8C00)', color: '#3d1a00' }}
              >
                $5 one-time
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <label
                className="text-xs font-semibold tracking-wide"
                style={{ color: 'rgba(174,45,128,0.6)', textTransform: 'lowercase' }}
              >
                email
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                disabled={loading}
                onChange={e => { setEmail(e.target.value); setEmailError('') }}
                style={fieldStyle(!!emailError)}
              />
              {emailError && (
                <span className="text-xs" style={{ color: 'rgba(174,45,128,0.7)' }}>
                  {emailError}
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 font-bold text-sm mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Spinner /> one sec...
                </span>
              ) : (
                'continue →'
              )}
            </button>

            <p className="text-center" style={{ color: 'rgba(139,69,19,0.38)', fontSize: '0.68rem' }}>
              🔒 secure payment · refundable if we don't launch
            </p>
          </form>
        )}
      </div>

      <p style={{ color: 'rgba(139,69,19,0.35)', fontSize: '0.7rem', textAlign: 'center' }}>
        app launching soon
      </p>
    </div>
  )
}

// Step 2: Stripe PaymentElement form
function PaymentForm({ email, onSuccess }: { email: string; onSuccess: () => void }) {
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!stripe || !elements) return
    setLoading(true)
    setError('')

    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.href,
        payment_method_data: {
          billing_details: { email },
        },
      },
      redirect: 'if_required',
    })

    if (stripeError) {
      setError(stripeError.message ?? 'payment failed. try again.')
      setLoading(false)
      return
    }

    if (paymentIntent?.status === 'succeeded') {
      // Add to Loops waitlist
      await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      onSuccess()
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="font-serif italic font-bold text-sm" style={{ color: '#AE2D80' }}>
          payment
        </p>
        <span
          className="px-3 py-1 rounded-full text-xs font-bold"
          style={{ background: 'linear-gradient(135deg,#FFD700,#FF8C00)', color: '#3d1a00' }}
        >
          $5 one-time
        </span>
      </div>

      <p className="text-xs" style={{ color: 'rgba(139,69,19,0.5)' }}>
        securing spot for <span style={{ color: '#AE2D80', fontWeight: 600 }}>{email}</span>
      </p>

      <PaymentElement
        options={{
          layout: 'tabs',
          fields: { billingDetails: { email: 'never' } },
        }}
      />

      {error && (
        <p className="text-xs" style={{ color: 'rgba(174,45,128,0.8)' }}>{error}</p>
      )}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="btn-primary w-full py-3.5 font-bold text-sm mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <Spinner /> securing your spot...
          </span>
        ) : (
          'pay $5 · secure my spot'
        )}
      </button>

      <p className="text-center" style={{ color: 'rgba(139,69,19,0.38)', fontSize: '0.68rem' }}>
        🔒 secure payment · refundable if we don't launch
      </p>
    </form>
  )
}

function fieldStyle(hasError: boolean): React.CSSProperties {
  return {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '12px',
    fontSize: '0.875rem',
    outline: 'none',
    background: 'rgba(255,255,255,0.7)',
    border: `1px solid ${hasError ? 'rgba(174,45,128,0.5)' : 'rgba(237,201,163,0.6)'}`,
    color: '#AE2D80',
    fontFamily: 'Inter, sans-serif',
    transition: 'border 0.15s, box-shadow 0.15s',
  }
}

function Spinner() {
  return (
    <span
      style={{
        display: 'inline-block',
        width: 14,
        height: 14,
        border: '2px solid currentColor',
        borderTopColor: 'transparent',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
      }}
    />
  )
}

function SuccessState({ email }: { email: string }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center py-2">
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold"
        style={{ background: 'linear-gradient(135deg,#FFD700,#FF8C00)', color: '#3d1a00' }}
      >
        ✓
      </div>
      <div>
        <h2 className="font-serif italic font-black text-xl mb-1" style={{ color: '#AE2D80' }}>
          you're in.
        </h2>
        <p style={{ color: 'rgba(139,69,19,0.6)', fontSize: '0.82rem', lineHeight: 1.6 }}>
          confirmation going to{' '}
          <span style={{ color: '#AE2D80', fontWeight: 600 }}>{email}</span>.
          <br />
          we'll hit you when we launch.
        </p>
      </div>
      <p style={{ color: 'rgba(139,69,19,0.38)', fontSize: '0.72rem' }}>
        share the link — referrals move you up the list.
      </p>
    </div>
  )
}
