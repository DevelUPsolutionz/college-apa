import { ArrowLeft, FileText, Scale, Shield } from 'lucide-react';
import { agencyConfig } from '../data/agencyConfig';

interface LegalPageViewProps {
  activeTab: 'terms' | 'privacy';
  onChangeTab: (tab: 'terms' | 'privacy') => void;
  onBack: () => void;
}

export function LegalPageView({
  activeTab,
  onChangeTab,
  onBack,
}: LegalPageViewProps) {

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-[#0F2239] shadow-xs hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </button>

          {/* Tab Switcher */}
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
            <button
              type="button"
              onClick={() => onChangeTab('terms')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'terms'
                  ? 'bg-gradient-to-r from-[#0B3B96] to-[#1D6BF3] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Terms &amp; Conditions</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('privacy')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'privacy'
                  ? 'bg-gradient-to-r from-[#0B3B96] to-[#0284C7] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              <span>Privacy Policy</span>
            </button>
          </div>
        </div>

        {/* Hero Banner Card */}
        <div
          className={`relative mt-6 overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10 text-white shadow-xl shadow-blue-900/20 ${
            activeTab === 'terms'
              ? 'bg-gradient-to-r from-[#071D49] via-[#0B3B96] to-[#1D6BF3]'
              : 'bg-gradient-to-r from-[#071D49] via-[#0D47A1] to-[#0284C7]'
          }`}
        >
          {/* Subtle Ambient Glow */}
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-300 backdrop-blur-xs">
                <Scale className="h-3.5 w-3.5" />
                <span>Govt. MSME Reg: {agencyConfig.udyamRegistration}</span>
              </span>
              <span className="rounded-full bg-emerald-400/20 border border-emerald-300/30 px-3 py-1 text-xs font-semibold text-emerald-200 backdrop-blur-xs">
                NIC 85500 (Educational Support Services)
              </span>
            </div>

            <h1 className="font-display mt-3 text-2xl font-black sm:text-3xl lg:text-4xl">
              {activeTab === 'terms'
                ? 'Terms and Conditions'
                : 'Privacy & Data Protection Policy'}
            </h1>
            <p className="mt-2 text-xs text-blue-100/90 sm:text-sm">
              Achievers Point Academy / {agencyConfig.legalEntityName} (Operating as{' '}
              {agencyConfig.brandName}) • Version 2.0 • Effective Date: 28 November 2026
            </p>
          </div>
        </div>

        {/* Document Card */}
        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs text-sm leading-relaxed text-slate-700 space-y-6">
          {activeTab === 'terms' ? (
            <>
              {/* Important Notice Banner */}
              <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
                <p className="font-bold text-[#0F2239] text-sm">Important Notice:</p>
                <p className="mt-1.5 text-slate-700 text-xs sm:text-sm leading-relaxed">
                  <strong>Achievers Point Academy / {agencyConfig.legalEntityName}</strong> is an independent educational admission consultancy registered under the Ministry of Micro, Small and Medium Enterprises, Government of India (Udyam Registration Number:{' '}
                  <strong>{agencyConfig.udyamRegistration}</strong>, NIC Code:{' '}
                  <strong>85500 - Educational support services</strong>). We are not a school, college, university, government department, examination authority or admission regulatory body. We do not independently grant admissions, allot seats or guarantee admission outcomes. Our consultancy charges, if any, are separate from institutional fees. Nothing in these Terms is intended to remove or restrict any consumer right that cannot legally be waived.
                </p>
              </div>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  1. Introduction and Acceptance of Terms
                </h2>
                <p>
                  These Terms and Conditions govern the relationship between Achievers Point Academy (&quot;Academy&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;) and any student, parent, guardian or other person using or purchasing our services (&quot;you&quot; or &quot;Client&quot;).
                </p>
                <p>
                  Achievers Point Academy operates under the registered legal entity name{' '}
                  <strong>{agencyConfig.legalEntityName}</strong> (Proprietorship owned and represented by {agencyConfig.chiefAdvisor}), having its registered principal place of business at{' '}
                  <strong>{agencyConfig.address}</strong>.
                </p>
                <p>
                  By accessing our website, submitting an enquiry, submitting an application form, signing a service agreement, accepting a quotation or making a payment after these Terms have been made available, you acknowledge that you have read and accepted the applicable provisions.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  2. Definitions and Interpretation
                </h2>
                <p>
                  &quot;Student&quot; means an individual seeking admission to a school, college, university or other educational institution. &quot;Parent or Guardian&quot; means the student&apos;s parent or legally authorised guardian. &quot;Client&quot; means the person who enters into the service agreement or enquiry. &quot;Institution&quot; means any school, college, university, educational board, examination authority, or counselling authority (such as TNEA, TNAU, TN Medical Selection). &quot;Services&quot; means admission guidance, counselling, application assistance and related advisory services. &quot;Consultancy Fee&quot; means any fee payable to {agencyConfig.legalEntityName} for its services. &quot;Institutional Fees&quot; means fees charged directly by educational institutions or government authorities.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  3. Nature and Scope of Services
                </h2>
                <p>
                  {agencyConfig.legalEntityName} provides educational admission consultancy and related assistance, including educational counselling, course and institution shortlisting, admission guidance, application assistance, document completeness guidance, application tracking, scholarship information, entrance examination guidance and communication support.
                </p>
                <p>
                  Our role is advisory and administrative. We do not control admission decisions, entrance examinations, eligibility requirements, seat allocation, counselling procedures or institutional selection processes. We do not represent ourselves as an official representative of any educational institution unless specifically disclosed in writing.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  4. Eligibility, Minors and Parental Responsibilities
                </h2>
                <p>
                  Our services may be used by students seeking admission to educational institutions in India or abroad, subject to institutional eligibility requirements. Where a student is below 18 years of age, the parent or legally authorised guardian must provide consent, supervise the admission process, approve applications before submission, and remain responsible for contractual decisions.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  5. Student Information, Documents and Responsibilities
                </h2>
                <p>
                  The Client and Student are responsible for providing accurate, complete, genuine and up-to-date information and documents (10th/12th marksheets, identity proof, Transfer Certificate, Community Certificate, Income Certificate, photographs, and entrance results). Our document review is an administrative completeness check and does not constitute official authentication. Original certificates remain the property and responsibility of the Student or Client.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  6. Consultancy Fees and Payment Terms
                </h2>
                <p>
                  Where applicable, any Consultancy Fee, service scope, and payment schedule will be transparently communicated to the Client in Indian Rupees (INR) prior to payment through an official quotation, invoice, or written communication. Payments may be made solely through authorised official channels communicated by {agencyConfig.legalEntityName}, with an official payment receipt issued for every transaction.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  7. Taxes, Institutional Payments &amp; Zero Capitation Policy
                </h2>
                <p>
                  Applicable statutory taxes are charged in accordance with Indian law. Institutional Fees — including application fees, tuition fees, hostel fees, examination fees, counselling fees, and deposits — are entirely separate from any Consultancy Fee. Clients are encouraged to pay Institutional Fees directly through the official payment channels of the respective College, University, or Counselling Authority.
                </p>
                <p className="font-semibold text-[#0F2239]">
                  {agencyConfig.legalEntityName} will not collect, arrange, route or facilitate any illegal capitation fee, prohibited donation, bribe or unauthorised admission payment.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  8. Commencement, Performance and Completion of Services
                </h2>
                <p>
                  Services commence upon confirmation of engagement or submission of the admission file and conclude once agreed deliverables are completed or the specified academic admission cycle ends. Any material change to the agreed scope requires separate written confirmation.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  9. Cancellation and Refund Policy
                </h2>
                <p>
                  The Client may request cancellation by sending a written request to{' '}
                  <strong>{agencyConfig.officialEmail || agencyConfig.email}</strong>. Where cancellation occurs before substantive services are rendered, unearned consultancy fees will be refunded in accordance with fair consumer protection law. Institutional fees paid directly to colleges or government authorities are governed exclusively by their respective refund rules.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  10. Eligibility, Admission Decisions and No Guarantee of Admission
                </h2>
                <p>
                  Admission eligibility, seat availability, merit lists, reservation quotas, cut-off marks, and selection decisions are determined exclusively by the relevant Institution or competent government authority. We do not guarantee admission to any specific college, university, course, or quota. Any eligibility assessment is an advisory opinion based on historical trends.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  11. Scholarships, Education Loans, Placements and Results
                </h2>
                <p>
                  We provide guidance regarding government scholarships (PMSS, 7.5% Govt School Quota, Labour Welfare, First Graduate) and education loans. However, final approvals, fee concessions, placements, and academic results rest solely with government bodies, banks, and institutions.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  12. Institutional Recognition and Regulatory Compliance
                </h2>
                <p>
                  We assist Clients in reviewing public approval statuses (UGC, AICTE, NMC, BCI, NCTE, PCI, DOTE). Clients must independently verify institution recognition and affiliation from official regulator portals prior to paying Institutional Fees.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  13. False Information and Fraudulent Documents
                </h2>
                <p>
                  Clients and Students must never supply forged, altered, or misleading documents. {agencyConfig.legalEntityName} does not create or submit fraudulent records and reserves the right to immediately suspend or terminate services if misrepresentation or unlawful activity is detected.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  14. Delays, Rule Changes and Third-Party Decisions
                </h2>
                <p>
                  Admission schedules, cutoffs, and counselling rules may be modified by universities or government authorities. Clients must monitor official institutional portals and notifications regularly. We are not liable for third-party portal failures or official schedule changes beyond our control.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  15. Intellectual Property and Website Usage
                </h2>
                <p>
                  All original website content, logos, designs, guides, and written materials belong to {agencyConfig.legalEntityName} / {agencyConfig.brandName} and may be used strictly for personal educational purposes. Commercial reproduction or website misuse is prohibited.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  16. Privacy, Personal Data and Confidentiality
                </h2>
                <p>
                  Personal information is collected and processed solely for admission counselling and institutional applications in compliance with the Digital Personal Data Protection Act, 2023. Please review our Privacy Policy tab above for full details.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  17. Suspension, Termination and Withdrawal
                </h2>
                <p>
                  Services may be suspended or terminated upon material breach, non-payment after notice, submission of fraudulent records, or abusive conduct. Clients may request termination in writing at any time.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  18. Limitation of Liability
                </h2>
                <p>
                  To the maximum extent permitted by law, {agencyConfig.legalEntityName} is not responsible for losses resulting from institutional rejections, policy changes, or inaccurate details supplied by the Client. Where permissible, aggregate contractual liability shall not exceed the consultancy fee paid for the specific service.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  19. Force Majeure, Grievances and Legal Jurisdiction
                </h2>
                <p>
                  Neither party shall be liable for delays caused by natural disasters, government restrictions, or systemic portal failures beyond reasonable control. Complaints are acknowledged within 48 hours and resolved within 30 days. These Terms are governed by Indian law, with exclusive jurisdiction vested in the competent courts at{' '}
                  <strong>Kumbakonam, Thanjavur District, Tamil Nadu</strong>.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  20. Amendments &amp; Official Business Contact Details
                </h2>
                <p>
                  We may update these Terms from time to time with an updated effective date. No verbal representation amends these Terms unless confirmed in writing.
                </p>
                <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 text-xs sm:text-sm space-y-1.5">
                  <p>
                    <strong>Business Brand Name:</strong> Achievers Point Academy ({agencyConfig.brandName})
                  </p>
                  <p>
                    <strong>Registered Legal Entity Name:</strong> {agencyConfig.legalEntityName} (Proprietary)
                  </p>
                  <p>
                    <strong>Udyam MSME Registration No.:</strong> {agencyConfig.udyamRegistration} (NIC 85500)
                  </p>
                  <p>
                    <strong>Registered Business Address:</strong> {agencyConfig.address}
                  </p>
                  <p>
                    <strong>Grievance Officer:</strong> {agencyConfig.chiefAdvisor} (Founder &amp; Chief Counsellor)
                  </p>
                  <p>
                    <strong>Official Email:</strong> {agencyConfig.officialEmail || agencyConfig.email} / {agencyConfig.email}
                  </p>
                  <p>
                    <strong>Contact Number:</strong> {agencyConfig.phone}
                  </p>
                  <p>
                    <strong>Working Hours:</strong> {agencyConfig.officeHours}
                  </p>
                </div>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  Privacy &amp; Data Protection Policy
                </h2>
                <p>
                  <strong>
                    {agencyConfig.legalEntityName} (Operating as {agencyConfig.brandName})
                  </strong>{' '}
                  respects your privacy and is committed to safeguarding the personal data of students, parents, and guardians in accordance with the Digital Personal Data Protection Act, 2023.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  1. Information We Collect
                </h2>
                <p>
                  We collect only the details reasonably necessary for educational counselling, merit evaluation, and institutional application assistance:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-slate-600">
                  <li>Student full name, gender, date of birth, and blood group</li>
                  <li>Parent or guardian contact details and residential address</li>
                  <li>10th and 12th standard marks, board, school details, and passing year</li>
                  <li>Community &amp; First Graduate details (strictly for quota and scholarship checks)</li>
                  <li>Preferred Tamil Nadu colleges and degree course choices</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  2. How We Use Student Information
                </h2>
                <ul className="list-disc pl-6 space-y-1 text-slate-600">
                  <li>Evaluating eligibility for TNEA, TNAU, Medical, Law, and Arts &amp; Science admissions</li>
                  <li>Checking eligibility for PMSS, 7.5% Govt School Quota, Labour Welfare &amp; First Graduate aid</li>
                  <li>Preparing and forwarding admission applications to selected colleges with your consent</li>
                  <li>Providing counselling updates via WhatsApp or direct phone consultation</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  3. Zero Data Sale Policy
                </h2>
                <p>
                  We do not sell, rent, lease, or trade student or parent contact information to unauthorized third-party advertisers, spam callers, or commercial telemarketers.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-lg font-black text-[#0F2239]">
                  4. Data Security &amp; Contact
                </h2>
                <p>
                  We maintain reasonable administrative and technical safeguards to protect submitted information. For privacy requests, corrections, or data deletion, contact{' '}
                  <strong>{agencyConfig.officialEmail || agencyConfig.email}</strong> or call{' '}
                  <strong>{agencyConfig.phone}</strong>.
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
