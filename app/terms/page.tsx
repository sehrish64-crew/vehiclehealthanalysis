import React from 'react';

export default function TermsPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <div className="space-y-8">
        <div className="space-y-3">
          <p className="text-sm text-red-900 uppercase tracking-[0.2em]">
            Terms &amp; Conditions
          </p>

          <h1 className="text-4xl font-semibold text-gray-900">
            Terms &amp; Conditions for Vehicle Health Analysis
          </h1>

          <p className="text-base text-gray-600">
            The rules that govern your access to our vehicle health analysis services.
          </p>

          <p className="text-sm text-gray-500">Last Updated: March 31st, 2026</p>
        </div>

        <section className="prose prose-slate max-w-none text-gray-700">
          <p>
            Using Vehicle Health Analysis means you agree to these terms and conditions.
          </p>

          <h2>1. Acceptance of Terms</h2>
          <p>By using our services, you agree to these terms.</p>

          <h2>2. About Vehicle Health Analysis</h2>
          <p>
            We provide AI-generated vehicle condition reports and assessment summaries.
          </p>

          <h2>4. User Responsibilities</h2>
          <ul>
            <li>Provide accurate information</li>
            <li>Use services legally</li>
            <li>Do not resell reports without permission</li>
          </ul>

          <h2>5. Report Accuracy Disclaimer</h2>
          <p>
            Report findings are based on available data and may not be perfectly accurate in every case.
          </p>

          <h2>18. Contact Information</h2>
          <p>
            Vehicle Health Analysis<br />
            Email: info@vehiclehealthanalysis.com<br />
            Website: https://vehiclehealthanalysis.com
          </p>
        </section>
      </div>
    </main>
  );
}

