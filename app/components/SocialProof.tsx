export default function SocialProof() {
  const stats = [
    { value: '2,400+', label: 'on the waitlist' },
    { value: '30s', label: 'to get your score' },
    { value: '5 types', label: 'of rizz revealed' },
    { value: '0 mercy', label: 'in the verdict' },
  ]

  return (
    <section className="py-16 px-6">
      <hr className="section-divider mb-14 max-w-3xl mx-auto" />

      <div className="max-w-3xl mx-auto flex flex-col items-center gap-10">

        <div className="text-center flex flex-col gap-2">
          <p
            className="font-serif italic text-xl leading-relaxed"
            style={{ color: 'rgba(174,45,128,0.8)' }}
          >
            "the app that tells you if you actually have rizz."
          </p>
          <p style={{ color: 'rgba(139,69,19,0.5)', fontSize: '0.85rem' }}>
            built for group chats, dares, dates, and ego checks.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="warm-card warm-card-hover rounded-2xl px-4 py-5 flex flex-col items-center text-center"
            >
              <span
                className="font-black text-2xl leading-none mb-1"
                style={{ background: 'linear-gradient(135deg, #FFD700, #FF8C00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                {value}
              </span>
              <span style={{ color: 'rgba(139,69,19,0.5)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        <div
          className="w-full rounded-2xl px-6 py-3.5 flex flex-wrap items-center justify-center gap-2 text-sm text-center"
          style={{
            background: 'rgba(255,255,255,0.4)',
            border: '1px solid rgba(237,201,163,0.5)',
            color: 'rgba(139,69,19,0.6)',
          }}
        >
          be one of the first to find out where you actually rank.&nbsp;
          <a href="#waitlist" style={{ color: '#AE2D80', fontWeight: 600 }}>
            join now →
          </a>
        </div>
      </div>
    </section>
  )
}
