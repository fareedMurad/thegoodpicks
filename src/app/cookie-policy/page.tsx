export const metadata = { title: "Cookie Policy" };

export default function CookiePolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Cookie Policy</h1>
      <div className="prose prose-sm max-w-none text-gray-700 space-y-6">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">What Are Cookies</h2>
          <p>Cookies are small text files stored on your device when you visit our website. We use cookies to provide essential functionality and improve your experience.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">Cookies We Use</h2>
          <div className="space-y-3">
            {[
              { name: "Essential Cookies", desc: "Required for the website to function. Includes session authentication and affiliate click attribution. Cannot be disabled.", required: true },
              { name: "Analytics Cookies", desc: "Used to understand how visitors use our website (e.g., Google Analytics). Aggregated and anonymized data only.", required: false },
              { name: "Preference Cookies", desc: "Remember your settings and preferences.", required: false },
            ].map((c) => (
              <div key={c.name} className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-gray-900">{c.name}</p>
                  <span className={`badge ${c.required ? "badge-blue" : "badge-green"}`}>{c.required ? "Required" : "Optional"}</span>
                </div>
                <p className="text-sm">{c.desc}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">Affiliate Attribution Cookie</h2>
          <p>When you click an affiliate product link, we store a session cookie to attribute the click to our affiliate account. This is required for affiliate commission tracking and customer reward attribution. This cookie does not contain personal information.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">Managing Cookies</h2>
          <p>You can control cookies through your browser settings. Disabling essential cookies may affect website functionality, including affiliate tracking and reward attribution.</p>
        </section>
      </div>
    </div>
  );
}
