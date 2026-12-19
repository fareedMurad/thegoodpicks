export const metadata = { title: "Privacy Policy", description: "TheGoodPicks Privacy Policy — how we collect, use, and protect your data." };

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: January 2025</p>
      <div className="prose prose-sm max-w-none text-gray-700 space-y-6">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">1. Introduction</h2>
          <p>TheGoodPicks ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">2. Information We Collect</h2>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Account information:</strong> Email address, name, and password (hashed) when you register.</li>
            <li><strong>Usage data:</strong> Pages visited, products viewed, affiliate links clicked, and session identifiers.</li>
            <li><strong>Marketing preferences:</strong> Email and SMS subscription choices, consent timestamps, and subscription sources.</li>
            <li><strong>Reward activity:</strong> Conversion events and reward balances associated with your account.</li>
            <li><strong>Technical data:</strong> Browser type, device information, and hashed IP addresses (we do not store raw IP addresses).</li>
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">3. How We Use Your Information</h2>
          <ul className="list-disc ml-6 space-y-2">
            <li>To provide and improve our services.</li>
            <li>To track affiliate click attribution and reward eligibility.</li>
            <li>To send marketing communications you have explicitly opted into.</li>
            <li>To comply with legal obligations.</li>
            <li>To prevent fraud and abuse.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">4. Cookies</h2>
          <p>We use essential cookies for session management and affiliate attribution. We may use analytics cookies to understand usage patterns. See our <a href="/cookie-policy" className="text-brand-600 underline">Cookie Policy</a> for details.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">5. Third-Party Sharing</h2>
          <p>We do not sell your personal data. We share data with:</p>
          <ul className="list-disc ml-6 space-y-1">
            <li>Affiliate networks (anonymized click/conversion data for commission attribution).</li>
            <li>Email service providers (subscriber data for authorized campaigns only).</li>
            <li>Analytics providers (aggregated usage data).</li>
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">6. Your Rights</h2>
          <p>You may request access to, correction of, or deletion of your personal data at any time by contacting us at <a href="mailto:privacy@thegoodpicks.com" className="text-brand-600 underline">privacy@thegoodpicks.com</a>. You may unsubscribe from marketing communications at any time.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">7. CAN-SPAM Compliance</h2>
          <p>All marketing emails we send comply with the CAN-SPAM Act. We clearly identify commercial emails, honor opt-out requests promptly, and include our physical address in commercial emails.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">8. Contact</h2>
          <p>Questions about this policy? Email <a href="mailto:privacy@thegoodpicks.com" className="text-brand-600 underline">privacy@thegoodpicks.com</a>.</p>
        </section>
      </div>
    </div>
  );
}
