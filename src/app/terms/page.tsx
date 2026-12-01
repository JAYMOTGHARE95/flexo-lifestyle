import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import PolicyTabs from '@/components/legal/PolicyTabs';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Official Terms and Conditions & Website Disclaimer for Flexo Lifestyle, Nagpur, India.',
};

export default function TermsPage() {
  const brandName = process.env.NEXT_PUBLIC_BRAND_NAME || 'FLEXO LIFESTYLE';

  return (
    <div className="bg-zinc-950 min-h-screen py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs sm:text-sm text-zinc-300 leading-relaxed">
        <div className="text-center space-y-2 mb-6">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
            Legal Agreements &amp; Terms
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            TERMS AND CONDITIONS
          </h1>
          <p className="text-xs text-zinc-400">Last updated: December 1, 2026</p>
        </div>

        <PolicyTabs />

        {/* Acceptance Intro */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gold-400/5 border border-gold-400/20 text-zinc-200 space-y-2">
          <p className="font-medium">
            By accessing, browsing, or buying from this website, you agree to be bound by the following Terms and Conditions. If you do not agree with any part of these terms, please do not use our website.
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800 space-y-8">
          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.1 About Us</h2>
            <p>
              This website is operated by <strong className="text-white">{brandName}</strong> (Owner: Jayesh), Nagpur, Maharashtra, India. Contact: <a href="mailto:flexolifestyle.co@gmail.com" className="text-gold-400 hover:underline">flexolifestyle.co@gmail.com</a> / <a href="tel:+919579735623" className="text-gold-400 hover:underline">+91 9579735623</a>. In these Terms, &quot;we&quot;, &quot;us&quot; and &quot;our&quot; mean Flexo Lifestyle, and &quot;you&quot; means the visitor or customer.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.2 Use of the Site &amp; Eligibility</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>You must be at least 18 years old to use this site and place an order. If you are under 18, you may use the site only with the involvement of a parent or legal guardian.</li>
              <li>The content provided on this website is for general information only and may be subject to change without notice.</li>
              <li>You must provide accurate, current, and complete information when placing an order or contacting us.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.3 Products and Information</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>We strive to display product colours, sizes, and descriptions accurately. However, device screen settings may cause colours to appear slightly different from the physical product.</li>
              <li>Products are offered subject to stock availability. We reserve the right to discontinue or modify any product at any time.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.4 Prices and Payment</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>All prices are listed in Indian Rupees (INR) and include applicable taxes unless stated otherwise.</li>
              <li>We reserve the right to change prices at any time. The price applicable at the time you place your order is the price you pay.</li>
              <li>If a pricing error occurs by mistake, we reserve the right to cancel the order and refund the full amount paid.</li>
              <li><strong className="text-white">Payment Methods:</strong> We accept <strong className="text-white">Instant UPI</strong> (QR / GPay / PhonePe / Paytm / BHIM with 12-digit UTR verification) and <strong className="text-white">Cash on Delivery (COD)</strong> across eligible pincodes. Online UPI transactions are verified via transaction reference/UTR ID; we never store your card numbers, CVV, or UPI PIN.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.5 Orders and Acceptance</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>Placing an order constitutes an offer to purchase. All purchases made through the site are subject to stock availability and confirmation of the order.</li>
              <li>An order is accepted when we verify payment/details and send confirmation via email, SMS, or WhatsApp.</li>
              <li>We reserve the right to refuse or cancel any order at our discretion for reasons including stock shortage, payment/UTR verification failure, suspected fraud, or incomplete/incorrect address. If we cancel a paid order, you will receive a full refund.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.6 User Accounts</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>If you create an account, you are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account.</li>
              <li>Please notify us immediately at <a href="mailto:flexolifestyle.co@gmail.com" className="text-gold-400 hover:underline">flexolifestyle.co@gmail.com</a> if you suspect unauthorized access to your account.</li>
              <li>We reserve the right to suspend or terminate any account that violates these Terms.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.7 Acceptable Use</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>Use the site for any illegal purpose or to cheat or defraud us or other users.</li>
              <li>Attempt to hack, overload, disrupt, or damage the website or its admin panel.</li>
              <li>Copy, scrape, or resell our content or products without prior written permission.</li>
              <li>Post false, abusive, defamatory, or harmful reviews or messages.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.8 Intellectual Property</h2>
            <p>
              All content—including the Flexo Lifestyle name, logo, design, images, graphics, and text—is the property of Flexo Lifestyle or our licensors unless otherwise stated. You may not copy, reproduce, or use them without our written permission, except for personal, non-commercial use. Unauthorized use may lead to legal action.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.9 Limitation of Liability</h2>
            <p>
              To the extent allowed by law, we shall not be held liable for any indirect, incidental, or consequential damages or losses arising from the use of our website or services, or for delays caused by events outside our reasonable control (including courier delays, natural events, strikes, or internet failure). Our total liability for any order is limited to the amount you paid for that order.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.10 Third-Party Links and Services</h2>
            <p>
              The site may link to third-party websites or use third-party services such as payment apps, WhatsApp, and courier partners. We are not responsible for their external content, availability, or privacy policies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.11 Modifications &amp; Changes to These Terms</h2>
            <p>
              We reserve the right to update or change these Terms and Conditions at any time without prior notice. The updated version applies from the date it is posted on this page. Continued use of the site constitutes acceptance of those changes.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.12 Governing Law and Disputes</h2>
            <p>
              These Terms are governed by the laws of India. Courts at <strong className="text-white">Nagpur, Maharashtra</strong> have jurisdiction over any dispute. We encourage you to contact us first so we can resolve the issue directly and amicably.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.13 Grievance Officer &amp; Contact Us</h2>
            <p>
              If you have any questions about these Terms and Conditions, or for complaints under Indian e-commerce and IT rules, please contact our Grievance Officer &amp; Support Team:
            </p>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1 text-zinc-300 mt-2">
              <p><strong className="text-white">Name:</strong> Jayesh (Grievance Officer — Flexo Lifestyle)</p>
              <p><strong className="text-white">Address:</strong> Nagpur, Maharashtra, India</p>
              <p><strong className="text-white">Email:</strong> <a href="mailto:flexolifestyle.co@gmail.com" className="text-gold-400 hover:underline">flexolifestyle.co@gmail.com</a></p>
              <p><strong className="text-white">Phone / WhatsApp:</strong> <a href="tel:+919579735623" className="text-gold-400 hover:underline">+91 9579735623</a></p>
              <p className="text-xs text-zinc-400 pt-1">
                We will acknowledge complaints within 48 hours and aim to resolve them within one month.
              </p>
            </div>
          </section>

          <section className="space-y-2 pt-4 border-t border-zinc-800">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">1.14 Website Disclaimer</h2>
            <p>
              The information on this website is provided in good faith and for general information about our products. We make no promise that the site will always be error-free, uninterrupted, or free of viruses. Product images are for illustration, and the actual product may vary slightly. We are not responsible for losses that come from using the site, except where the law does not allow us to exclude liability.
            </p>
          </section>

          <div className="pt-4 border-t border-zinc-800 flex flex-wrap gap-4 text-xs">
            <Link href="/privacy" className="text-gold-400 hover:underline">Read Privacy Policy &rarr;</Link>
            <Link href="/refund-policy" className="text-gold-400 hover:underline">Read Return &amp; Refund Policy &rarr;</Link>
            <Link href="/shipping" className="text-gold-400 hover:underline">Read Shipping Policy &rarr;</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
