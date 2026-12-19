export const metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {[
          { label: "General Inquiries", email: "info@thegoodpicks.com" },
          { label: "Privacy Requests", email: "privacy@thegoodpicks.com" },
          { label: "Rewards Support", email: "rewards@thegoodpicks.com" },
          { label: "Legal", email: "legal@thegoodpicks.com" },
        ].map((c) => (
          <div key={c.label} className="card p-5">
            <p className="font-semibold text-gray-900 mb-1">{c.label}</p>
            <a href={`mailto:${c.email}`} className="text-brand-600 hover:underline text-sm">{c.email}</a>
          </div>
        ))}
      </div>
      <div className="card p-6">
        <h2 className="font-bold text-gray-900 mb-4">Send a Message</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input type="text" className="input-field" placeholder="Your name" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" className="input-field" placeholder="your@email.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <input type="text" className="input-field" placeholder="How can we help?" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea rows={5} className="input-field resize-none" placeholder="Your message..."></textarea>
          </div>
          <button type="submit" className="btn-primary w-full justify-center">Send Message</button>
        </form>
      </div>
    </div>
  );
}
