export default function NavBar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
      style={{
        background: 'rgba(214, 192, 179, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(139,69,19,0.1)',
      }}
    >
      <a href="#" className="font-serif font-black italic text-xl" style={{ color: '#AE2D80' }}>
        rate my rizz
      </a>

      <div className="hidden md:flex items-center gap-8 text-sm" style={{ color: 'rgba(174,45,128,0.55)' }}>
        <a href="#how-it-works" className="hover:text-magenta-500 transition-colors" style={{ color: 'rgba(174,45,128,0.55)' }}>
          how it works
        </a>
        <a href="#results" className="hover:text-magenta-500 transition-colors" style={{ color: 'rgba(174,45,128,0.55)' }}>
          results
        </a>
        <a href="#faq" className="hover:text-magenta-500 transition-colors" style={{ color: 'rgba(174,45,128,0.55)' }}>
          faq
        </a>
      </div>

      <a href="#waitlist" className="btn-primary px-5 py-2 text-sm">
        join waitlist
      </a>
    </nav>
  )
}
