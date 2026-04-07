const archetypes = [
  {
    score: 87,
    type: 'smooth operator',
    emoji: '😏',
    verdict: '"confident eye contact, deliberate pauses, a vocal tone that makes ordering coffee sound like a movie scene. genuinely scary."',
    tags: ['eye contact', 'vocal rhythm', 'confident'],
    accent: '#FFD700',
    accentBg: 'rgba(255,215,0,0.1)',
    accentBorder: 'rgba(255,165,0,0.25)',
  },
  {
    score: 44,
    type: 'trying too hard',
    emoji: '😬',
    verdict: '"the energy was giving audition, not conversation. you smiled 23 times in 30 seconds. we see the vision — but dial it back."',
    tags: ['over-smiling', 'nervous filler', 'high tension'],
    accent: '#AE2D80',
    accentBg: 'rgba(174,45,128,0.08)',
    accentBorder: 'rgba(174,45,128,0.2)',
  },
  {
    score: 79,
    type: 'lowkey dangerous',
    emoji: '🔥',
    verdict: '"minimal movement. minimal words. maximum effect. the silence does more than most people\'s whole personality. certified threat."',
    tags: ['calm energy', 'strategic silence', 'magnetic'],
    accent: '#C8399A',
    accentBg: 'rgba(200,57,154,0.08)',
    accentBorder: 'rgba(200,57,154,0.2)',
  },
  {
    score: 31,
    type: 'npc flirt',
    emoji: '🤖',
    verdict: '"you responded. that\'s about it. the prompt asked for a scenario and you said \'yeah that would be cool\' and nodded. buddy. try again. with feeling."',
    tags: ['flat affect', 'low engagement', 'minimal expression'],
    accent: 'rgba(139,69,19,0.6)',
    accentBg: 'rgba(139,69,19,0.06)',
    accentBorder: 'rgba(139,69,19,0.15)',
  },
  {
    score: 61,
    type: 'certified yapper',
    emoji: '🗣️',
    verdict: '"you talked for 30 seconds without breathing and somehow that was charming? chaotic but weirdly effective. 6 out of 10, would not date but would absolutely text back."',
    tags: ['high energy', 'over-explains', 'strangely magnetic'],
    accent: '#FFD700',
    accentBg: 'rgba(255,215,0,0.08)',
    accentBorder: 'rgba(255,165,0,0.2)',
  },
]

export default function ExampleResults() {
  return (
    <section id="results" className="py-20 px-6">
      <hr className="section-divider mb-14 max-w-3xl mx-auto" />

      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="font-serif italic font-black text-4xl md:text-5xl mb-3"
            style={{ color: '#AE2D80' }}
          >
            which one are you?
          </h2>
          <p style={{ color: 'rgba(139,69,19,0.6)', fontSize: '0.95rem' }}>
            five archetypes. no judgement. okay, a little judgement.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {archetypes.map((item) => {
            const deg = (item.score / 100) * 360
            return (
              <div
                key={item.type}
                className="warm-card warm-card-hover rounded-3xl p-5 flex flex-col gap-3"
              >
                {/* Header */}
                <div className="flex items-center gap-4">
                  {/* Score ring */}
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `conic-gradient(${item.accent} 0deg, ${item.accent} ${deg}deg, rgba(237,201,163,0.3) ${deg}deg)`,
                      boxShadow: '0 0 0 4px rgba(253,248,240,1)',
                    }}
                  >
                    <div
                      className="w-[46px] h-[46px] rounded-full flex items-center justify-center"
                      style={{ background: '#fdf8f0' }}
                    >
                      <span className="font-black text-sm" style={{ color: item.accent }}>
                        {item.score}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="text-xl mb-0.5">{item.emoji}</div>
                    <div className="font-serif italic font-bold text-sm" style={{ color: '#AE2D80' }}>
                      {item.type}
                    </div>
                  </div>
                </div>

                {/* Verdict */}
                <p
                  className="italic text-xs leading-relaxed flex-1"
                  style={{ color: 'rgba(139,69,19,0.65)' }}
                >
                  {item.verdict}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{
                        background: item.accentBg,
                        border: `1px solid ${item.accentBorder}`,
                        color: item.accent,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}

          {/* Teaser */}
          <div
            className="warm-card rounded-3xl p-5 flex flex-col items-center justify-center text-center gap-3"
            style={{ border: '1.5px dashed rgba(237,201,163,0.7)' }}
          >
            <span className="text-3xl">🤔</span>
            <p style={{ color: 'rgba(174,45,128,0.6)', fontSize: '0.85rem', lineHeight: 1.6 }}>
              which one are you?
              <br />
              only one way to find out.
            </p>
            <a href="#waitlist" className="btn-primary px-5 py-2 text-sm font-bold">
              find out
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
