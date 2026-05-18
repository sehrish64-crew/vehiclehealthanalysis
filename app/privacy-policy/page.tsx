import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <div className="space-y-8">
        <div className="space-y-3">
          <p className="text-sm text-red-900 uppercase tracking-[0.2em]">
            Privacy Policy
          </p>

          <h1 className="text-4xl font-semibold text-gray-900">
            How We Protect Your Data
          </h1>

          <p className="text-base text-gray-600">
            A clear overview of the information we gather, why we use it, and how it is protected.
          </p>

          <p className="text-sm text-gray-500">Last Updated: 31 March 2026</p>
        </div>

        <section className="prose prose-slate max-w-none text-gray-700">
          <p>
            Vehicle Health Analysis takes your privacy seriously.
            This policy explains the data we collect, how it is used, shared, and secured.
          </p>

          <h2>Key Points</h2>
          <ul>
            <li>We only collect the data needed to deliver our services.</li>
            <li>We never sell your personal information.</li>
          </ul>

          <h2>9. Children&apos;s Privacy Policy</h2>
          <p>
            Our services are not intended for individuals under the age of 18.
            We do not knowingly collect personal information from children.
          </p>

          <h2>6. Your Privacy Rights</h2>
          <p>
            Depending on your location, you may have rights such as access, deletion, and correction of data.
          </p>

          <h2>Contact Us</h2>
          <p>
            Vehicle Health Analysis<br />
            Email: info@vehiclehealthanalysis.com<br />
            Website: https://vehiclehealthanalysis.com
          </p>

          <p>
            This Privacy Policy is effective as of January 1st, 2026.
          </p>
        </section>
      </div>
    </main>
  );
}

