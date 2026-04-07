export default function Footer() {
  return (
    <footer className="py-10 px-6">
      <hr className="section-divider mb-8 max-w-3xl mx-auto" />

      <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center md:items-start gap-0.5">
          <span className="font-serif italic font-black text-lg" style={{ color: '#AE2D80' }}>
            rate my rizz
          </span>
          <span style={{ color: 'rgba(139,69,19,0.4)', fontSize: '0.72rem' }}>
            30 seconds. one score. zero mercy.
          </span>
        </div>

        <div className="flex items-center gap-6" style={{ color: 'rgba(174,45,128,0.4)', fontSize: '0.78rem' }}>
          <a href="#how-it-works" className="hover:opacity-75 transition-opacity">how it works</a>
          <a href="#results" className="hover:opacity-75 transition-opacity">results</a>
          <a href="#faq" className="hover:opacity-75 transition-opacity">faq</a>
          <a href="#waitlist" className="hover:opacity-75 transition-opacity">waitlist</a>
        </div>

        <p style={{ color: 'rgba(139,69,19,0.3)', fontSize: '0.72rem', textAlign: 'center' }}>
          © {new Date().getFullYear()} rate my rizz
        </p>
      </div>
    </footer>
  )
}
