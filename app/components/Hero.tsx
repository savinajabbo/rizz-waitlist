'use client'

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-28 pb-20">
      <div className="max-w-4xl w-full mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left: copy */}
        <div className="flex flex-col items-start gap-6">
          <h1
            className="font-serif italic font-black leading-[1.1] tracking-wide"
            style={{ fontSize: 'clamp(2.6rem, 6vw, 4rem)', color: '#AE2D80' }}
          >
            find out if you actually have rizz.
          </h1>

          <p
            className="text-base leading-relaxed max-w-sm"
            style={{ color: 'rgba(139,69,19,0.7)' }}
          >
            record 30 seconds. get a random date prompt. let ai analyze your vibe
            and tell you exactly where you stand — with a score, a type, and a
            verdict your group chat deserves.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a href="#waitlist" className="btn-primary px-7 py-3 text-sm font-bold">
              join the waitlist
            </a>
            <a href="#how-it-works" className="btn-ghost px-7 py-3 text-sm">
              see how it works
            </a>
          </div>

          <p style={{ color: 'rgba(139,69,19,0.4)', fontSize: '0.75rem' }}>
            no app download · completely free · launching soon
          </p>
        </div>

        {/* Right: mock phone */}
        <div className="flex justify-center md:justify-end">
          <MockPhoneUI />
        </div>
      </div>
    </section>
  )
}

function MockPhoneUI() {
  return (
    <div className="relative w-[260px] gentle-float">
      {/* Phone shell */}
      <div
        className="rounded-[2.8rem] p-[2px] romantic-glow"
        style={{
          background: 'linear-gradient(160deg, rgba(237,201,163,0.8) 0%, rgba(174,45,128,0.3) 100%)',
        }}
      >
        <div
          className="rounded-[2.6rem] overflow-hidden"
          style={{ background: '#fdf8f0' }}
        >
          {/* Status bar */}
          <div className="flex items-center justify-between px-5 pt-4 pb-1">
            <span style={{ color: 'rgba(174,45,128,0.35)', fontSize: '10px', fontWeight: 500 }}>9:41</span>
            <div
              className="w-16 h-4 rounded-full"
              style={{ background: 'rgba(174,45,128,0.08)', border: '1px solid rgba(174,45,128,0.12)' }}
            />
            <span style={{ color: 'rgba(174,45,128,0.35)', fontSize: '10px' }}>●●●</span>
          </div>

          {/* App title */}
          <div className="text-center px-5 py-2">
            <span
              className="font-serif italic font-black text-xs tracking-wide"
              style={{ color: '#AE2D80' }}
            >
              rate my rizz
            </span>
          </div>

          {/* Score ring */}
          <div className="flex flex-col items-center px-5 pb-2">
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center mb-3"
              style={{
                background: `conic-gradient(#FFD700 0deg, #FFA500 259deg, rgba(237,201,163,0.4) 259deg)`,
                boxShadow: '0 0 0 5px #fdf8f0, 0 0 0 6px rgba(237,201,163,0.5)',
              }}
            >
              <div
                className="w-[74px] h-[74px] rounded-full flex flex-col items-center justify-center"
                style={{ background: '#fdf8f0' }}
              >
                <span
                  className="font-black leading-none"
                  style={{ fontSize: '1.9rem', background: 'linear-gradient(135deg, #FFD700, #FF8C00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                >
                  72
                </span>
                <span style={{ color: 'rgba(174,45,128,0.4)', fontSize: '8px', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 2 }}>
                  rizz score
                </span>
              </div>
            </div>

            {/* Rizz type */}
            <div
              className="px-4 py-1 rounded-full mb-3"
              style={{
                background: 'rgba(255,215,0,0.12)',
                border: '1px solid rgba(255,165,0,0.3)',
              }}
            >
              <span
                className="text-xs font-bold"
                style={{ background: 'linear-gradient(135deg, #FFD700, #FF8C00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                ✦ smooth operator
              </span>
            </div>

            {/* Verdict */}
            <div
              className="w-full rounded-2xl p-3 text-center mb-3"
              style={{
                background: 'rgba(255,255,255,0.7)',
                border: '1px solid rgba(237,201,163,0.5)',
              }}
            >
              <p
                className="text-[10px] italic leading-relaxed"
                style={{ color: 'rgba(139,69,19,0.65)' }}
              >
                "confident eye contact, low vocal fry, that smirk at 0:12 — we see you. not perfect, but dangerous enough."
              </p>
            </div>

            {/* Share button */}
            <button className="w-full py-2 rounded-xl btn-primary text-[11px] font-bold mb-4">
              share my score ↗
            </button>
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <div
        className="absolute -right-4 top-16 px-3 py-1.5 rounded-xl text-xs font-bold"
        style={{
          background: 'rgba(174,45,128,0.9)',
          color: '#fff',
          boxShadow: '0 6px 20px rgba(174,45,128,0.3)',
        }}
      >
        🔥 top 30%
      </div>
    </div>
  )
}
