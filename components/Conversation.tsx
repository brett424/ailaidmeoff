export default function Conversation() {
  return (
    <section
      id="conversation"
      className="relative bg-gradient-to-br from-gold/15 via-cream to-gold/10 py-20 lg:py-28 border-y border-gold/20"
      aria-labelledby="conversation-heading"
    >
      {/* Legacy anchor: keeps old #assessment bookmarks landing on this section */}
      <span id="assessment" className="absolute top-0" aria-hidden="true" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2
          id="conversation-heading"
          className="text-navy text-3xl sm:text-4xl lg:text-5xl font-black mb-6 text-balance"
        >
          You don&rsquo;t have to figure this out alone.
        </h2>
        <div className="w-12 h-0.5 bg-gold mx-auto mb-8" aria-hidden="true" />
        <p className="text-navy/80 text-lg sm:text-xl leading-relaxed mb-10 text-balance">
          Losing a job can leave you questioning what comes next. Let&rsquo;s spend 30 minutes
          talking about what you&rsquo;re facing, what matters most to you, and what your next
          step might look like.
        </p>
        <a
          href="https://calendly.com/brett-flourishinmidlife/ai-laid-me-off"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-10 py-4 bg-gold text-navy font-bold text-base rounded-md hover:bg-gold/90 active:scale-95 transition-all duration-200 shadow-lg shadow-gold/20"
        >
          Schedule a free 30-minute conversation
        </a>
      </div>
    </section>
  )
}
