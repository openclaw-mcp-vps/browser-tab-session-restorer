export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Browser Productivity
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Never Lose a Tab Again
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          TabVault continuously backs up your open tabs, form data, and scroll positions — encrypted in the cloud. Restore your entire session after a crash or on any device in seconds.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get TabVault — $12/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Works with Chrome, Firefox, and Edge. Cancel anytime.</p>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "🔄", title: "Auto Backup", desc: "Tabs, forms, and scroll positions saved continuously in real time." },
            { icon: "🔒", title: "End-to-End Encrypted", desc: "Your session data is encrypted before it ever leaves your browser." },
            { icon: "📱", title: "Cross-Device Restore", desc: "Open your session on any device with one click from the dashboard." },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-semibold text-white mb-1">{f.title}</div>
              <div className="text-sm text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-4xl font-bold text-white mb-1">$12<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-[#8b949e] mb-6 text-sm">Everything included, no tiers</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited tab backups",
              "Form & scroll position sync",
              "End-to-end encryption",
              "Cross-device restore",
              "Chrome, Firefox & Edge",
              "Priority support",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does TabVault protect my data?",
              a: "All session data is encrypted client-side using AES-256 before syncing to our servers. We never have access to your plaintext browsing data.",
            },
            {
              q: "Which browsers are supported?",
              a: "TabVault works with Chrome, Firefox, and Edge via a lightweight browser extension. Safari support is on the roadmap.",
            },
            {
              q: "Can I restore sessions on a different computer?",
              a: "Yes. Log in to the TabVault dashboard on any device, select a saved session, and restore all tabs instantly in your browser.",
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} TabVault. All rights reserved.
      </footer>
    </main>
  );
}
