export const metadata = { title: "Terms & Conditions", description: "TheGoodPicks Terms and Conditions of Use." };

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms &amp; Conditions</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: January 2025</p>
      <div className="prose prose-sm max-w-none text-gray-700 space-y-6">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">1. Acceptance of Terms</h2>
          <p>By accessing or using TheGoodPicks, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our website.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">2. Nature of Our Service</h2>
          <p>TheGoodPicks is a shopping discovery, affiliate marketing, and customer rewards platform. We do not sell products directly, process payments, hold inventory, or manage shipping. All purchases are completed on the merchant&apos;s own website. We earn affiliate commissions from qualifying purchases.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">3. Affiliate Links</h2>
          <p>Product links on our website are affiliate tracking links. When you click a link and make a qualifying purchase, we may earn a commission. This does not affect the price you pay. See our <a href="/affiliate-disclosure" className="text-brand-600 underline">Affiliate Disclosure</a> for details.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">4. Accuracy of Information</h2>
          <p>Product prices, discounts, and availability are sourced from affiliate product feeds and are subject to change without notice. We strive for accuracy but cannot guarantee that all information is current. Always verify the final price at the merchant&apos;s checkout before purchasing.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">5. Customer Rewards Program</h2>
          <p>Participation in the rewards program is subject to our <a href="/rewards-terms" className="text-brand-600 underline">Rewards Terms</a>. Rewards are not guaranteed and may be reversed. Pending rewards are not confirmed revenue.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">6. User Accounts</h2>
          <p>You are responsible for maintaining the security of your account and password. You must not share your account with others or use the platform in any way that violates these terms or applicable law.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">7. Limitation of Liability</h2>
          <p>TheGoodPicks is not liable for any damages arising from your use of our website or the merchant websites we link to. We are not responsible for merchant policies, pricing errors, or fulfillment issues.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">8. Governing Law</h2>
          <p>These terms are governed by the laws of the United States.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">9. Contact</h2>
          <p>Questions? Email <a href="mailto:legal@thegoodpicks.com" className="text-brand-600 underline">legal@thegoodpicks.com</a>.</p>
        </section>
      </div>
    </div>
  );
}
