import React from 'react';

export default function RefundPolicyPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <div className="space-y-8">
        <div className="space-y-3">
          <p className="text-sm text-red-900 uppercase tracking-[0.2em]">
            Refund Policy
          </p>
          <h1 className="text-4xl font-semibold text-gray-900">
            14-Day Satisfaction Guarantee
          </h1>
          <p className="text-base text-gray-600">
            How refunds are handled for digital report purchases.
          </p>
          <p className="text-sm text-gray-500">Last Updated: January 2026</p>
        </div>

        <section className="prose prose-slate max-w-none text-gray-700">
          <p>
            This policy is a binding agreement between you and Vehicle Health Analysis.
          </p>

          <h2>Definitions</h2>
          <ul>
            <li><strong>Merchant:</strong> UK based payment processor</li>
            <li><strong>Supplier:</strong> Vehicle Health Analysis</li>
          </ul>

          <h2>Refund Policy</h2>
          <p>
            We offer a 14-day refund window on all purchases. If you are not satisfied, contact support to request a refund.
          </p>

          <h2>Contact</h2>
          <p>
            Email: info@vehiclehealthanalysis.com
          </p>
        </section>
      </div>
    </main>
  );
}

