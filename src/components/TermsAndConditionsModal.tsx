import { useState } from 'react';
import { FileText, Shield, X, Scale } from 'lucide-react';
import { agencyConfig } from '../data/agencyConfig';

interface TermsAndConditionsModalProps {
  isOpen: boolean;
  initialTab?: 'terms' | 'privacy';
  onClose: () => void;
}

export function TermsAndConditionsModal({
  isOpen,
  initialTab = 'terms',
  onClose,
}: TermsAndConditionsModalProps) {
  const [activeTab, setActiveTab] = useState<'terms' | 'privacy'>(initialTab);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 bg-[#0F2239] px-6 py-5 text-white">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold text-amber-300">
                <Scale className="h-3.5 w-3.5" />
                <span>Govt. MSME Reg: {agencyConfig.udyamRegistration}</span>
              </span>
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                NIC 85500 (Educational Support)
              </span>
            </div>
            <h2 id="legal-modal-title" className="font-display mt-2 text-xl font-black sm:text-2xl">
              {activeTab === 'terms' ? 'Terms and Conditions' : 'Privacy & Data Protection Policy'}
            </h2>
            <p className="mt-0.5 text-xs text-slate-300">
              {agencyConfig.legalEntityName} • Operating as {agencyConfig.brandName}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Legal Modal"
            className="rounded-xl bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-slate-200 bg-[#F8FAFC] px-6">
          <button
            type="button"
            onClick={() => setActiveTab('terms')}
            className={`flex items-center gap-2 border-b-2 py-3 px-4 text-xs font-bold transition-colors ${
              activeTab === 'terms'
                ? 'border-[#1D4ED8] text-[#1D4ED8]'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>Terms and Conditions</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`flex items-center gap-2 border-b-2 py-3 px-4 text-xs font-bold transition-colors ${
              activeTab === 'privacy'
                ? 'border-[#1D4ED8] text-[#1D4ED8]'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Shield className="h-4 w-4" />
            <span>Privacy Policy</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 text-xs leading-relaxed text-slate-700 space-y-6">
          {activeTab === 'terms' ? (
            <>
              {/* Important notice banner */}
              <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4">
                <p className="font-bold text-[#0F2239] text-xs">Important Notice:</p>
                <p className="mt-1 text-slate-700 text-[11px] leading-relaxed">
                  <strong>Achievers Point Academy / APA Educational Services</strong> is an independent educational admission consultancy registered under the Ministry of Micro, Small and Medium Enterprises, Government of India (Udyam Registration Number: <strong>{agencyConfig.udyamRegistration}</strong>, NIC Code: <strong>85500 - Educational support services</strong>). We are not a school, college, university, government examination authority, or regulatory body. We do not independently grant admissions, allot seats, or guarantee admission outcomes. Our consultancy services are purely advisory, and institutional fees are paid directly to colleges.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-black text-[#0F2239]">
                  1. Introduction and Acceptance of Terms
                </h3>
                <p className="mt-1.5">
                  These Terms and Conditions govern the relationship between Achievers Point Academy ("Academy", "we", "us" or "our") and any student, parent, guardian, or person using or purchasing our services ("you" or "Client").
                </p>
                <p className="mt-1.5">
                  Achievers Point Academy operates under the registered legal entity name <strong>{agencyConfig.legalEntityName}</strong> (Proprietorship owned and represented by {agencyConfig.chiefAdvisor}), having its registered place of business at <strong>{agencyConfig.address}</strong>.
                </p>
                <p className="mt-1.5">
                  By accessing our website, submitting an application, or consulting via WhatsApp/call, you acknowledge that you have read and accepted these Terms.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-black text-[#0F2239]">
                  2. Definitions and Scope of Services
                </h3>
                <p className="mt-1.5">
                  <strong>Services:</strong> We provide educational admission guidance, course shortlisting, cutoff analysis, TNEA / TNAU / Medical selection counselling advisory, document preparation assistance, application tracking, and scholarship facilitation.
                </p>
                <p className="mt-1.5">
                  Our role is advisory and administrative. We do not control university admission cutoffs, seat allocations, or institutional selection decisions.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-black text-[#0F2239]">
                  3. Eligibility and Student Responsibilities
                </h3>
                <p className="mt-1.5">
                  The Client and Student are solely responsible for providing accurate, authentic, and complete academic certificates (10th/12th marksheets, Transfer Certificate, Community Certificate, Income Certificate, Aadhar).
                </p>
                <p className="mt-1.5">
                  Where a student is below 18 years of age, the parent or legally authorised guardian must enter into the agreement and oversee application submissions.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-black text-[#0F2239]">
                  4. Fee Transparency &amp; Zero Capitation Fee Policy
                </h3>
                <p className="mt-1.5">
                  Institutional fees (tuition, hostel, university exam fees) are completely separate from any consultancy fee and must be paid directly to the respective college or university official payment counters or accounts.
                </p>
                <p className="mt-1.5 font-semibold text-slate-800">
                  Zero Capitation / Donation: APA Educational Services strictly adheres to fair educational practices. We do not collect, facilitate, or route any illegal capitation fee, donation, or unauthorized payments.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-black text-[#0F2239]">
                  5. No Guarantee of Admission &amp; Third-Party Decisions
                </h3>
                <p className="mt-1.5">
                  Admission outcomes, seat allotments, cutoff marks, and merit lists are determined solely by the respective colleges, Directorate of Technical Education (DOTE), Anna University, or relevant statutory bodies. Any cutoff guidance provided is based on official historical trends and candidate merit, and does not constitute a guaranteed admission result.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-black text-[#0F2239]">
                  6. Scholarships &amp; Quotas
                </h3>
                <p className="mt-1.5">
                  We assist students with verifying eligibility and submitting applications for Government Scholarships (PMSS, 7.5% Government School Quota, First Graduate, Labour Welfare). Approval and disbursement of scholarships rest exclusively with government welfare departments and university committees.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-black text-[#0F2239]">
                  7. Cancellation &amp; Refund Policy
                </h3>
                <p className="mt-1.5">
                  Clients may request cancellation by emailing our official contact email. For services not yet rendered, refunds will be processed in accordance with applicable consumer protection guidelines. Institutional application fees paid to colleges or government portals are governed by the respective institution's refund policies.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-black text-[#0F2239]">
                  8. Legal Jurisdiction &amp; Grievance Redressal
                </h3>
                <p className="mt-1.5">
                  These Terms are governed by the laws of India. Any legal dispute shall be subject to the exclusive jurisdiction of the competent courts in <strong>Kumbakonam, Thanjavur District, Tamil Nadu</strong>.
                </p>
                <div className="mt-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-[11px]">
                  <p className="font-bold text-[#0F2239]">Grievance Officer:</p>
                  <p className="mt-0.5">{agencyConfig.chiefAdvisor} (Founder &amp; Chief Counsellor)</p>
                  <p>Email: {agencyConfig.officialEmail || agencyConfig.email}</p>
                  <p>Phone: {agencyConfig.phone}</p>
                  <p>Address: {agencyConfig.address}</p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <h3 className="font-display text-sm font-black text-[#0F2239]">
                  Privacy &amp; Data Protection Policy
                </h3>
                <p className="mt-1.5">
                  <strong>{agencyConfig.legalEntityName} (Operating as {agencyConfig.brandName})</strong> respects your privacy and is committed to protecting the personal data of students and parents.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-black text-[#0F2239]">
                  1. Information We Collect
                </h3>
                <p className="mt-1.5">
                  We collect information necessary solely for counselling, college selection, and application processing, including:
                </p>
                <ul className="mt-2 list-disc pl-5 space-y-1 text-slate-600">
                  <li>Student full name, gender, date of birth, and blood group</li>
                  <li>Parent/guardian details, contact numbers, and residential address</li>
                  <li>10th and 12th standard marks, school board, and passing year</li>
                  <li>Community details (for government quota/scholarship eligibility checks)</li>
                  <li>Preferred college and degree course selections</li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-sm font-black text-[#0F2239]">
                  2. Purpose of Data Use
                </h3>
                <p className="mt-1.5">
                  Collected information is used exclusively to:
                </p>
                <ul className="mt-2 list-disc pl-5 space-y-1 text-slate-600">
                  <li>Assess eligibility for college programmes and TNEA/TNAU cutoffs</li>
                  <li>Verify eligibility for 7.5% Govt Quota, PMSS, and First Graduate schemes</li>
                  <li>Submit admissions application to target partner institutions with your approval</li>
                  <li>Provide counselling updates via WhatsApp or direct phone consultation</li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-sm font-black text-[#0F2239]">
                  3. Zero Data Sale Policy
                </h3>
                <p className="mt-1.5">
                  We strictly comply with the Digital Personal Data Protection Act, 2023. We do not sell, rent, trade, or share your personal information with third-party advertisers or telemarketers.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-black text-[#0F2239]">
                  4. Data Security
                </h3>
                <p className="mt-1.5">
                  We implement administrative and technical security measures to safeguard student documents and application records against unauthorized access, loss, or disclosure.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200 bg-[#F8FAFC] px-6 py-4">
          <p className="text-[11px] text-slate-500 text-center sm:text-left">
            © {agencyConfig.copyrightYear} {agencyConfig.legalEntityName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto rounded-xl bg-[#0F2239] px-6 py-2 text-xs font-bold text-white hover:bg-[#1A365D] transition-colors"
          >
            I Understand &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
}
