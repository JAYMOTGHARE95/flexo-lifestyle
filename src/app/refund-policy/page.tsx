import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { MessageCircle } from 'lucide-react';
import PolicyTabs from '@/components/legal/PolicyTabs';

export const metadata: Metadata = {
  title: 'Return, Refund and Cancellation Policy',
  description: 'Return, Refund, Exchange, and Cancellation Policy for Flexo Lifestyle orders across India.',
};

export default function RefundPolicyPage() {
  const brandName = process.env.NEXT_PUBLIC_BRAND_NAME || 'FLEXO LIFESTYLE';
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919579735623';
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <div className="bg-zinc-950 min-h-screen py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs sm:text-sm text-zinc-300 leading-relaxed">
        <div className="text-center space-y-2 mb-6">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
            Order Protection &amp; Support
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            RETURN, REFUND &amp; CANCELLATION POLICY
          </h1>
          <p className="text-xs text-zinc-400">Last updated: December 1, 2026</p>
        </div>

        <PolicyTabs />

        <div className="p-5 sm:p-6 rounded-2xl bg-gold-400/5 border border-gold-400/20 text-zinc-200">
          <p>
            We want you to be completely satisfied with every purchase from <strong className="text-white">{brandName}</strong>. Please review the cancellation, return, exchange, and refund terms below carefully.
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800 space-y-8">
          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">3.1 Cancellation</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>You can cancel an order <strong className="text-white">before it is shipped</strong> by contacting us via WhatsApp or email with your Order ID. You will receive a full refund for prepaid orders.</li>
              <li>Once the order has been shipped, it cannot be cancelled. You may request a return after delivery as per Section 3.2.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">3.2 Returns and Exchanges</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>Request a return or exchange within <strong className="text-white">7 days of delivery</strong>.</li>
              <li>The product must be unused, unwashed, with all original tags, original packaging, and invoice intact.</li>
              <li>Returns are accepted if the item is damaged, defective, wrong product received, or does not match the description.</li>
              <li>For size or fit issues, we offer one size exchange, subject to stock availability.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">3.3 Items That Cannot Be Returned</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>Innerwear, socks, face masks, personal care/grooming products, and other hygiene products</li>
              <li>Customised or personalised items</li>
              <li>Items on final sale or clearance (where marked as non-returnable on the product page)</li>
              <li>Items damaged due to misuse, improper washing, or negligence after delivery</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">3.4 How to Request a Return</h2>
            <ol className="list-decimal pl-5 space-y-1.5 text-zinc-300">
              <li>Contact us at <a href="mailto:flexolifestyle.co@gmail.com" className="text-gold-400 hover:underline">flexolifestyle.co@gmail.com</a> or Phone / WhatsApp <a href={`https://wa.me/${cleanNumber}`} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">+91 9579735623</a> with your Order Number.</li>
              <li>Send clear photos of the product and, for damage claims, clear photos of the outer package and shipping label as well.</li>
              <li>We will confirm within <strong className="text-white">48 hours</strong> whether the return request is approved.</li>
              <li>Once approved, we will arrange a reverse pickup or share the return parcel instructions.</li>
            </ol>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">3.5 Refunds</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>Refunds are processed after we receive and inspect the returned item at our Nagpur hub.</li>
              <li>Online / UPI payments are refunded to the original payment method within <strong className="text-white">5 to 7 working days</strong> of approval. Bank processing times may vary.</li>
              <li>For Cash on Delivery (COD) orders, we refund via bank transfer or UPI after collecting your payout details.</li>
              <li>Return shipping is <strong className="text-emerald-400">FREE</strong> if the error is ours (damaged, defective, or wrong item sent). Otherwise, the customer pays the standard return shipping charge of <strong className="text-white">₹99</strong>.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">3.6 Damaged in Transit</h2>
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-100">
              <p>
                If your parcel looks opened or damaged at the time of delivery, please record a <strong className="text-white">full 360-degree unboxing video</strong> from opening the outer seal without cuts or pauses, and contact us within <strong className="text-white">48 hours of delivery</strong>. This helps us claim from the courier partner and speed up your refund or replacement.
              </p>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">3.7 Contact for Returns</h2>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-zinc-300">
              <p><strong className="text-white">Email:</strong> <a href="mailto:flexolifestyle.co@gmail.com" className="text-gold-400 hover:underline">flexolifestyle.co@gmail.com</a></p>
              <p><strong className="text-white">Mobile / WhatsApp:</strong> <a href="tel:+919579735623" className="text-gold-400 hover:underline">+91 9579735623</a></p>
              <p><strong className="text-white">Location:</strong> Flexo Lifestyle, Nagpur, Maharashtra, India</p>
              <div className="pt-2">
                <a
                  href={`https://wa.me/${cleanNumber}?text=Hi%20${encodeURIComponent(brandName)}%2C%20I%20need%20help%20with%20a%20return%20or%20refund`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Request Return via WhatsApp Help</span>
                </a>
              </div>
            </div>
          </section>

          <div className="pt-4 border-t border-zinc-800 flex flex-wrap gap-4 text-xs">
            <Link href="/terms" className="text-gold-400 hover:underline">Read Terms &amp; Conditions &rarr;</Link>
            <Link href="/privacy" className="text-gold-400 hover:underline">Read Privacy Policy &rarr;</Link>
            <Link href="/shipping" className="text-gold-400 hover:underline">Read Shipping Policy &rarr;</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
