export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      emoji: '🎲',
      title: 'get a random prompt',
      description:
        "you'll receive a real date or conversation scenario — something like: \u201cyou're at a coffee shop and you just made eye contact with someone cute across the room. go.\u201d no prep. no script. just you.",
    },
    {
      number: '02',
      emoji: '🎥',
      title: 'record 30 seconds',
      description:
        "hit record and respond naturally. the app captures your facial expressions, body language, vocal confidence, and speaking style. no filters. no edits. just vibes.",
    },
    {
      number: '03',
      emoji: '⚡',
      title: 'get your score + verdict',
      description:
        "ai analyzes your rizz and returns a score from 0–100, your personal rizz archetype, and a verdict. brutal, fair, and weirdly accurate. optional transcript included.",
    },
  ]

  return (
    <section id="how-it-works" className="py-20 px-6">
      <hr className="section-divider mb-14 max-w-3xl mx-auto" />

      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="font-serif italic font-black text-4xl md:text-5xl mb-3"
            style={{ color: '#AE2D80' }}
          >
            how it works
          </h2>
          <p style={{ color: 'rgba(139,69,19,0.6)', fontSize: '0.95rem' }}>
            three steps. thirty seconds. one score.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="warm-card warm-card-hover rounded-3xl p-6 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span
                  className="font-black text-5xl leading-none select-none"
                  style={{ color: 'rgba(174,45,128,0.1)' }}
                >
                  {step.number}
                </span>
                <span className="text-2xl">{step.emoji}</span>
              </div>

              <h3
                className="font-serif italic font-bold text-lg"
                style={{ color: '#AE2D80' }}
              >
                {step.title}
              </h3>

              <p style={{ color: 'rgba(139,69,19,0.6)', fontSize: '0.82rem', lineHeight: 1.65 }}>
                {step.description}
              </p>

              <div
                className="mt-auto h-[2px] w-8 rounded-full"
                style={{ background: 'linear-gradient(90deg, #FFD700, #FF8C00)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
