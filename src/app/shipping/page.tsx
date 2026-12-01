import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Truck, ShieldCheck, Clock, MessageCircle } from 'lucide-react';
import PolicyTabs from '@/components/legal/PolicyTabs';

export const metadata: Metadata = {
  title: 'Shipping and Delivery Policy',
  description: 'Shipping rates, pan-India courier partners, dispatch timelines, and parcel inspection guidelines for Flexo Lifestyle.',
};

export default function ShippingPage() {
  const brandName = process.env.NEXT_PUBLIC_BRAND_NAME || 'FLEXO LIFESTYLE';
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919579735623';
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <div className="bg-zinc-950 min-h-screen py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs sm:text-sm text-zinc-300 leading-relaxed">
        <div className="text-center space-y-2 mb-6">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
            Customer Assurance &amp; Logistics
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            SHIPPING &amp; DELIVERY POLICY
          </h1>
          <p className="text-xs text-zinc-400">Last updated: December 1, 2026</p>
        </div>

        <PolicyTabs />

        {/* 4 Feature Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center">
            <Truck className="w-6 h-6 text-gold-400 mx-auto mb-2" />
            <span className="font-bold text-xs text-white block">Free Shipping</span>
            <span className="text-[11px] text-zinc-400">Orders above ₹999</span>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center">
            <Clock className="w-6 h-6 text-gold-400 mx-auto mb-2" />
            <span className="font-bold text-xs text-white block">1–3 Working Days</span>
            <span className="text-[11px] text-zinc-400">Dispatch processing</span>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center">
            <MessageCircle className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
            <span className="font-bold text-xs text-white block">WhatsApp Help</span>
            <span className="text-[11px] text-zinc-400">Live order tracking</span>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center">
            <ShieldCheck className="w-6 h-6 text-gold-400 mx-auto mb-2" />
            <span className="font-bold text-xs text-white block">Cash on Delivery</span>
            <span className="text-[11px] text-zinc-400">Zero extra COD fee</span>
          </div>
        </div>

        {/* Policy Content */}
        <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800 space-y-8">
          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">4.1 Where We Deliver</h2>
            <p>
              We deliver across India to all pin codes served by our courier partners (<strong className="text-white">Delhivery, India Post, Shiprocket, BlueDart, and Xpressbees</strong>). Enter your 6-digit pin code on the product page or at checkout to check if delivery is available in your area. We do not ship outside India at the moment.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">4.2 Processing &amp; Delivery Time</h2>
            <p>
              Orders are packed and handed to the courier within <strong className="text-white">1 to 3 working days</strong> after payment is confirmed (or after order confirmation for Cash on Delivery). Orders placed on Sundays and public holidays are processed on the next working day.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-zinc-400 pt-1">
              <li>Metro Cities (Nagpur, Mumbai, Pune, Delhi NCR, Bengaluru, Chennai, Hyderabad, Kolkata): 2 to 4 Business Days</li>
              <li>Tier 2 &amp; Tier 3 Cities: 3 to 6 Business Days</li>
              <li>Remote &amp; Northeast Regions: 5 to 8 Business Days</li>
            </ul>
            <p className="text-xs text-zinc-400 pt-1">
              These are estimates, not guarantees. Delays can happen due to weather, festivals, strikes, or courier operational issues.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">4.3 Shipping Charges</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li><strong className="text-emerald-400">FREE Shipping</strong> on all orders above <strong className="text-white">₹999</strong>.</li>
              <li><strong className="text-white">₹99 flat shipping charge</strong> on orders below ₹999.</li>
              <li><strong className="text-white">Cash on Delivery (COD) fee:</strong> ₹0 (No extra COD fee).</li>
            </ul>
            <p className="text-xs text-zinc-400">
              The exact shipping charge and payable total are shown clearly at checkout before you confirm your order.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">4.4 Order Tracking</h2>
            <p>
              Once your order is shipped, we send the tracking link by email, SMS, or WhatsApp. You can also check live status anytime on our{' '}
              <Link href="/track-order" className="text-gold-400 hover:underline font-semibold">
                Track Order
              </Link>{' '}
              page.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">4.5 Delivery Attempts &amp; Wrong Address</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>The courier usually tries delivery <strong className="text-white">2 to 3 times</strong>. If all attempts fail, the parcel returns to us.</li>
              <li>Please provide a complete address, correct 6-digit pin code, and a working phone number. We are not responsible for failed delivery due to wrong or incomplete details.</li>
              <li>If a parcel comes back to us due to incorrect details or non-acceptance, we can re-ship it after you pay the shipping charge again, or refund the order amount minus shipping.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-white">4.6 Checking Your Parcel</h2>
            <p>
              Please inspect the outer package carefully before accepting it. If it looks opened, damaged, or tampered with, inform the delivery person and contact us within <strong className="text-white">48 hours</strong> with a full 360-degree unboxing video at <a href="mailto:flexolifestyle.co@gmail.com" className="text-gold-400 hover:underline">flexolifestyle.co@gmail.com</a> or WhatsApp <strong className="text-white">+91 9579735623</strong>. See our{' '}
              <Link href="/refund-policy" className="text-gold-400 hover:underline font-semibold">
                Return, Refund &amp; Cancellation Policy
              </Link>{' '}
              for next steps.
            </p>
            <div className="pt-3">
              <a
                href={`https://wa.me/${cleanNumber}?text=Hi%20${encodeURIComponent(brandName)}%2C%20I%20have%20a%20question%20about%20shipping`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-600 hover:text-white transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Contact WhatsApp Help</span>
              </a>
            </div>
          </section>

          <div className="pt-4 border-t border-zinc-800 flex flex-wrap gap-4 text-xs">
            <Link href="/terms" className="text-gold-400 hover:underline">Read Terms &amp; Conditions &rarr;</Link>
            <Link href="/privacy" className="text-gold-400 hover:underline">Read Privacy Policy &rarr;</Link>
            <Link href="/refund-policy" className="text-gold-400 hover:underline">Read Return &amp; Refund Policy &rarr;</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
