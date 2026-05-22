import React from 'react';

export default function RefundPolicyPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <div className="space-y-8 mt-5">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-[#7F1D1D]">Refund Policy</p>

          <h1 className="mt-2 text-5xl md:text-6xl font-extrabold text-[#7F1D1D] leading-tight">
            Refund Policy
          </h1>

          <p className="mt-2 text-sm text-[#7F1D1D]">Last Updated: 22 May 2026</p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-6 text-gray-700">
            <p className="text-base">Vehiclehealthanalysis provides digital AI reports; services are delivered instantly.</p>
          </div>

          <div className="mt-8 space-y-6">
            <div className="rounded-xl border border-[#f7d6d6] bg-[#fff5f5] p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full flex items-center justify-center bg-white border-2 border-[#7F1D1D] text-[#7F1D1D] font-bold">1</div>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#7F1D1D]">1. Digital Service</h3>
                  <p className="mt-2 text-gray-700">Vehiclehealthanalysis provides digital AI reports, so services are delivered instantly.</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#f7d6d6] bg-[#fff5f5] p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full flex items-center justify-center bg-white border-2 border-[#7F1D1D] text-[#7F1D1D] font-bold">2</div>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#7F1D1D]">2. Refund Eligibility</h3>
                  <p className="mt-2 text-gray-700">Refunds may only be granted if:</p>
                  <ul className="mt-2 list-disc list-inside text-gray-700">
                    <li>Duplicate payment occurred</li>
                    <li>Service was not delivered due to technical error</li>
                    <li>System failure prevented analysis</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#f7d6d6] bg-[#fff5f5] p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full flex items-center justify-center bg-white border-2 border-[#7F1D1D] text-[#7F1D1D] font-bold">3</div>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#7F1D1D]">3. Non-Refundable Cases</h3>
                  <p className="mt-2 text-gray-700">We do not provide refunds for:</p>
                  <ul className="mt-2 list-disc list-inside text-gray-700">
                    <li>Change of mind</li>
                    <li>Dissatisfaction with AI results</li>
                    <li>Incorrect data provided by user</li>
                    <li>Successful delivery of analysis</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#f7d6d6] bg-[#fff5f5] p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full flex items-center justify-center bg-white border-2 border-[#7F1D1D] text-[#7F1D1D] font-bold">4</div>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#7F1D1D]">4. Refund Process</h3>
                  <p className="mt-2 text-gray-700">To request a refund, contact:<br />NEXLIFY LABS LTD Support<br />Email: info@vehiclehealthanalysis</p>
                  <p className="mt-2 text-gray-700">Approved refunds are processed within 5–10 working days.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
