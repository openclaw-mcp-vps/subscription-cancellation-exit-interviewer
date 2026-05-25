export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          For SaaS Founders &amp; Customer Success
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Losing Customers<br />
          <span className="text-[#58a6ff]">Without Knowing Why</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          ExitIQ automatically triggers AI-powered exit interviews when users cancel, analyzes their responses, and surfaces actionable insights to slash churn.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={checkoutUrl}
            className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start for $15/mo
          </a>
          <a
            href="#faq"
            className="inline-block px-8 py-3 rounded-lg border border-[#30363d] text-[#c9d1d9] font-medium text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-[#8b949e]">
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Webhook integrations with Stripe &amp; Paddle</li>
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> AI response analysis</li>
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Retention opportunity alerts</li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$15<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to understand cancellations</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited exit interview surveys',
              'AI-powered response analysis',
              'Stripe, Paddle &amp; Lemon Squeezy webhooks',
              'Retention opportunity dashboard',
              'Weekly churn insight digest',
              'Email &amp; Slack alerts'
            ].map((f, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span dangerouslySetInnerHTML={{ __html: f }} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How does ExitIQ trigger exit interviews?</h3>
            <p className="text-[#8b949e] text-sm">ExitIQ listens to cancellation webhooks from your subscription platform (Stripe, Paddle, or Lemon Squeezy). The moment a user cancels, an automated survey is sent to their email — no manual work required.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">What does the AI analysis actually do?</h3>
            <p className="text-[#8b949e] text-sm">Our AI reads every survey response, categorizes cancellation reasons (pricing, missing features, bugs, etc.), detects sentiment, and flags users who might be saved with a targeted offer or outreach — giving your team a prioritized action list.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Can I customize the survey questions?</h3>
            <p className="text-[#8b949e] text-sm">Yes. You can fully customize survey questions, branding, and follow-up logic from your dashboard. Start with our proven templates or build your own from scratch.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-6 text-center text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} ExitIQ. All rights reserved.
      </footer>
    </main>
  )
}
