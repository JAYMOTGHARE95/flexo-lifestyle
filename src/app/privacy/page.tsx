import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import PolicyTabs from '@/components/legal/PolicyTabs';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Flexo Lifestyle compliant with India DPDP Act 2023 and IT Act 2000.',
};

export default function PrivacyPolicyPage() {
  const brandName = process.env.NEXT_PUBLIC_BRAND_NAME || 'FLEXO LIFESTYLE';

  return (
    <div className="bg-zinc-950 min-h-screen py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs sm:text-sm text-zinc-300 leading-relaxed">
        <div className="text-center space-y-2 mb-6">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
            Legal Transparency &amp; Data Protection
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            PRIVACY POLICY
          </h1>
          <p className="text-xs text-zinc-400">Last updated: December 1, 2026</p>
        </div>

        <PolicyTabs />

        <div className="p-5 sm:p-6 rounded-2xl bg-gold-400/5 border border-gold-400/20 text-zinc-200">
          <p>
            This policy explains what personal information <strong className="text-white">{brandName}</strong> collects, why we collect it, and how we protect it. It is written to follow India&apos;s <strong className="text-white">Digital Personal Data Protection Act, 2023</strong> and the <strong className="text-white">Information Technology Act, 2000</strong>.
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800 space-y-8">
          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">2.1 Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li><strong className="text-white">Account and order details:</strong> name, email, phone number, delivery and billing address.</li>
              <li><strong className="text-white">Payment details:</strong> handled securely via UPI verification or COD confirmation. We receive only the payment status and a transaction/UTR ID — never your full card number, CVV, or UPI PIN.</li>
              <li><strong className="text-white">Technical data:</strong> IP address, device and browser type, pages visited, and essential session cookies.</li>
              <li><strong className="text-white">Messages:</strong> anything you send us through the contact form, email, or WhatsApp.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">2.2 Why We Use It</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>To process and deliver your orders and send order updates</li>
              <li>To manage your account and provide customer support</li>
              <li>To handle returns, refunds, and complaints</li>
              <li>To send offers or newsletters, only if you have agreed (you can unsubscribe at any time)</li>
              <li>To keep the site secure, stop fraud, and improve our products and website</li>
              <li>To meet legal and tax requirements</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">2.3 Consent</h2>
            <p>
              We collect and use your data only with your consent or for a legitimate purpose allowed by law. You can withdraw consent at any time by writing to us at <a href="mailto:flexolifestyle.co@gmail.com" className="text-gold-400 hover:underline">flexolifestyle.co@gmail.com</a>. Withdrawing consent may mean we can no longer process your orders.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">2.4 Who We Share It With</h2>
            <p>We do not sell your personal data. We share only what is needed with:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>Delivery and courier partners (e.g., Delhivery, India Post, Shiprocket, BlueDart, Xpressbees)</li>
              <li>Payment verification partners and banks</li>
              <li>Hosting, email, and analytics providers who work for us</li>
              <li>Government or legal authorities, when required by law</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">2.5 Cookies</h2>
            <p>
              Cookies and local browser storage are small files stored on your device. We use them to keep you logged in, remember your shopping cart, and understand how the site is used. You can block cookies in your browser settings, though parts of the site (such as cart persistence) may stop working.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">2.6 How Long We Keep Data</h2>
            <p>
              We keep your data only as long as needed for the purposes above or as the law requires (for example, tax and accounting records). After that, we delete or anonymise it.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">2.7 Security</h2>
            <p>
              We use reasonable safeguards such as password protection, HTTPS encryption, and restricted admin access. Because no system is completely immune, please use strong passwords and never share confidential credentials.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">2.8 Your Rights</h2>
            <p>You may ask us to:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>Show you the personal data we hold about you</li>
              <li>Correct or update wrong data</li>
              <li>Delete your data and account</li>
              <li>Withdraw your consent</li>
              <li>Handle a complaint about how we use your data</li>
            </ul>
            <p className="pt-1">
              Write to <a href="mailto:flexolifestyle.co@gmail.com" className="text-gold-400 hover:underline">flexolifestyle.co@gmail.com</a> and we will reply within a reasonable time, normally within 30 days.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">2.9 Children</h2>
            <p>
              This site is not meant for children under 18. We do not knowingly collect data from them. If you think a child has given us personal data, please contact us immediately and we will delete it.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">2.10 Changes</h2>
            <p>
              We may update this Privacy Policy from time to time. The latest version is always published on this page with its &quot;Last updated&quot; date (December 1, 2026).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">2.11 Contact</h2>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1 text-zinc-300">
              <p><strong className="text-white">Business:</strong> Flexo Lifestyle, Nagpur, Maharashtra, India</p>
              <p><strong className="text-white">Email:</strong> <a href="mailto:flexolifestyle.co@gmail.com" className="text-gold-400 hover:underline">flexolifestyle.co@gmail.com</a></p>
              <p><strong className="text-white">Phone / WhatsApp:</strong> <a href="tel:+919579735623" className="text-gold-400 hover:underline">+91 9579735623</a></p>
            </div>
          </section>

          <div className="pt-4 border-t border-zinc-800 flex flex-wrap gap-4 text-xs">
            <Link href="/terms" className="text-gold-400 hover:underline">Read Terms &amp; Conditions &rarr;</Link>
            <Link href="/refund-policy" className="text-gold-400 hover:underline">Read Return &amp; Refund Policy &rarr;</Link>
            <Link href="/shipping" className="text-gold-400 hover:underline">Read Shipping Policy &rarr;</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
