'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'what is rate my rizz?',
    a: 'rate my rizz is an ai-powered app that scores your charisma, confidence, and vibe in real time. you get a random conversation or date prompt, record a 30-second selfie video response, and the app analyzes your facial expressions, body language, vocal tone, and speaking style — then gives you a score from 0–100, a rizz archetype, and a brutally honest verdict.',
  },
  {
    q: 'is this serious or just for fun?',
    a: 'both, honestly. the ai analysis is real — it uses computer vision and audio processing to evaluate genuine signals of confidence and expressiveness. but the verdicts and archetypes are written to be funny and shareable. think of it as a mirror that roasts you.',
  },
  {
    q: 'do i need dating experience to use this?',
    a: 'absolutely not. rate my rizz is for anyone who wants to see how they come across — whether you\'re working on your confidence, curious about your social energy, roasting your friends, or just procrastinating.',
  },
  {
    q: 'when is it launching?',
    a: "we're in active development and targeting a beta launch soon. waitlist members get first access before it opens to the public. join and you'll be the first to know.",
  },
  {
    q: 'will there be an iphone app?',
    a: 'yes — an ios app is on the roadmap. the web version launches first since it works on any device with a camera and requires no download. ios follows shortly after.',
  },
  {
    q: 'is my video private?',
    a: 'yes. your video is analyzed in real time and is not stored long-term or shared publicly without your explicit consent. your awkward 30 seconds are between you and the ai.',
  },
  {
    q: 'what does the ai actually analyze?',
    a: 'the ai looks at facial expressions (smile intensity, eye contact, tension), vocal delivery (confidence, pacing, filler words), head movement, expressiveness, and overall energy — then combines these signals into your score, type, and verdict.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 px-6">
      <hr className="section-divider mb-14 max-w-2xl mx-auto" />

      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h2
            className="font-serif italic font-black text-4xl md:text-5xl"
            style={{ color: '#AE2D80' }}
          >
            faq
          </h2>
        </div>

        <div className="flex flex-col">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`faq-item py-4 cursor-pointer ${open === i ? 'open' : ''}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div className="flex items-center justify-between gap-4">
                <h3
                  className="text-sm font-medium"
                  style={{ color: 'rgba(174,45,128,0.8)' }}
                >
                  {faq.q}
                </h3>
                <span
                  className="flex-shrink-0 text-lg transition-transform duration-200"
                  style={{
                    color: 'rgba(174,45,128,0.4)',
                    transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)',
                  }}
                >
                  +
                </span>
              </div>

              {open === i && (
                <p
                  className="text-xs leading-relaxed mt-2.5 pr-8 italic"
                  style={{ color: 'rgba(139,69,19,0.6)' }}
                >
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#waitlist" className="btn-ghost px-6 py-2.5 text-sm">
            join the waitlist →
          </a>
        </div>
      </div>
    </section>
  )
}
