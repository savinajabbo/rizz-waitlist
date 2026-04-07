const useCases = [
  {
    emoji: '🧠',
    title: 'train your confidence',
    description: 'see exactly where your energy drops, where you hesitate, and what you\'re actually communicating — versus what you think you are.',
  },
  {
    emoji: '👁️',
    title: 'see yourself how others see you',
    description: 'get an unfiltered read on your eye contact, vocal tone, facial tension, and expressiveness. brutal. necessary. weirdly addictive.',
  },
  {
    emoji: '💀',
    title: 'roast your friends',
    description: 'send them the link. watch them defend their 38. the most effective group chat activity since the last unhinged meme thread.',
  },
  {
    emoji: '🎬',
    title: 'make content',
    description: 'score reveals are perfect for tiktok and reels. whether you get a 90 or a 12 — the content slaps either way.',
  },
  {
    emoji: '⚖️',
    title: 'settle the debate',
    description: 'who actually has rizz? now you have receipts. the ai does not lie, does not flatter, and cannot be bribed with compliments.',
  },
  {
    emoji: '📈',
    title: 'track your glow-up',
    description: 'retake it over time and watch your score change as your confidence and social awareness improve. progress, quantified.',
  },
]

export default function WhyUseIt() {
  return (
    <section className="py-20 px-6">
      <hr className="section-divider mb-14 max-w-3xl mx-auto" />

      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="font-serif italic font-black text-4xl md:text-5xl mb-3"
            style={{ color: '#AE2D80' }}
          >
            why people can't put it down
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {useCases.map((item) => (
            <div
              key={item.title}
              className="warm-card warm-card-hover rounded-3xl p-5 flex flex-col gap-2"
            >
              <span className="text-2xl">{item.emoji}</span>
              <h3 className="font-serif italic font-bold text-base" style={{ color: '#AE2D80' }}>
                {item.title}
              </h3>
              <p style={{ color: 'rgba(139,69,19,0.6)', fontSize: '0.82rem', lineHeight: 1.65 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
