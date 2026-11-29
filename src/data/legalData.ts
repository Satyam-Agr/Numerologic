import type { PageMetaOptions } from '@/hooks/usePageMeta';
import type { LegalDocument, LegalDocumentKey } from '@/types';

export const LEGAL_CONTACT = {
  brand: 'NUMEROLOGIC',
  founder: 'Dr. Abhaey A Kripalani (alias Abhhey Kripallani)',
  headOffice:
    '"Kripalani House", Flat C-10, Middleton Apartments, 10th Floor, 3, Sir William Jones Sarani (Middleton Row), Kolkata - 700 071, West Bengal, India',
  primaryEmail: 'abhhey@numerologic.co.in',
  secondaryEmail: 'numerologic@gmail.com',
  numerolines: ['+91 98310 28888', '+91 98308 88888'],
  appointmentPolicy: 'With Prior Appointment Only',
} as const;

export const LEGAL_DOCUMENTS: Record<LegalDocumentKey, LegalDocument> = {
  privacy: {
    key: 'privacy',
    route: '/privacy',
    kicker: 'LEGAL · PRIVACY',
    title: 'Privacy',
    accentWord: 'Policy.',
    summary:
      'Your birth details, floor plans, and personal questions are entrusted to us in confidence. This policy explains what we collect, how we use it, and how we safeguard it.',
    effectiveDateLabel: 'Drafted 29 November 2026 · Pending Client Legal Review',
    lastUpdated: '2026-11-29',
    pendingClientReview: true,
    reviewNotice:
      'The legacy NUMEROLOGIC website did not include a formal Privacy Policy. This document has been newly drafted for NUMEROLOGIC in alignment with Indian data-protection principles (DPDP Act, 2023) and awaits final review and sign-off before publication.',
    sections: [
      {
        id: 'who-we-are',
        heading: '1. Who We Are',
        paragraphs: [
          'This website (www.numerologic.co.in) is operated by NUMEROLOGIC, the numerology, Vaastu Shastra, and baby-naming consultancy led by Dr. Abhaey A Kripalani (alias Abhhey Kripallani), with its Head Office at "Kripalani House", Flat C-10, Middleton Apartments, 10th Floor, 3, Sir William Jones Sarani (Middleton Row), Kolkata - 700 071, West Bengal, India.',
          'Throughout this Privacy Policy, "NUMEROLOGIC", "we", "us", and "our" refer to this consultancy practice.',
        ],
      },
      {
        id: 'information-we-collect',
        heading: '2. Information You Provide',
        paragraphs: [
          'We collect only the personal information you voluntarily submit when requesting a consultation, subscribing to notes, or contacting our offices:',
        ],
        bullets: [
          'Contact details: full name, email address, phone or WhatsApp number, and city or country of residence.',
          'Consultation particulars: date of birth, time and place of birth (where relevant), current or proposed personal, baby, or business names, and preferred appointment dates.',
          'Supporting materials (when voluntarily shared for a reading): residential or commercial floor plans and directional details for Vaastu Shastra.',
          'Newsletter preference: your email address if you choose to subscribe to "Notes from Numerologic".',
        ],
      },
      {
        id: 'how-we-use-information',
        heading: '3. How We Use Your Information',
        paragraphs: [
          'Information you share is used strictly for the purpose for which you provided it:',
        ],
        bullets: [
          'Preparing and delivering your requested Numerology, Vaastu Shastra, Baby Naming, or Allied consultation.',
          'Scheduling, confirming, or rescheduling appointments (all consultations are conducted with prior appointment only).',
          'Responding to direct inquiries and sending occasional editorial notes if you opted into our mailing list.',
          'Issuing consultation receipts and maintaining standard accounting records where applicable.',
        ],
      },
      {
        id: 'confidentiality-and-sharing',
        heading: '4. Confidentiality & Third-Party Sharing',
        paragraphs: [
          'Consultation details, personal questions, birth charts, and property layouts are treated as strictly confidential. We never sell, rent, or trade your personal information to marketers or third parties.',
          'We share limited information only when necessary to operate this website (for example, secure hosting, email delivery, or payment processing if enabled in the future), or when required by applicable Indian law or a lawful court order.',
        ],
      },
      {
        id: 'browser-storage-and-cookies',
        heading: '5. Browser Storage & Cookies',
        paragraphs: [
          'This website is designed to be lightweight and privacy-respecting. It does not run invasive cross-site advertising trackers.',
          'Where form submissions are stored locally in your browser during development or preview (via localStorage), that data remains on your own device until cleared or until a live form backend is connected. Essential technical logs (such as server access logs) may be maintained by our hosting provider for security and reliability.',
        ],
      },
      {
        id: 'data-retention-and-security',
        heading: '6. Data Retention & Security',
        paragraphs: [
          'We retain consultation records only for as long as reasonably necessary to provide follow-up clarity, fulfill your requests, or meet statutory record-keeping obligations. You may ask us to delete your inquiry or unsubscribe from notes at any time.',
          'While we take reasonable administrative and technical precautions to protect information shared electronically, no internet transmission or email exchange can be guaranteed 100% immune from unauthorized interception.',
        ],
      },
      {
        id: 'your-rights',
        heading: '7. Your Rights & Choices',
        paragraphs: [
          "Consistent with India's Digital Personal Data Protection Act, 2023 and general privacy best practices, you may request to:",
        ],
        bullets: [
          'Access a summary of the personal data you have submitted to us.',
          'Correct or update inaccurate personal or contact details.',
          'Withdraw consent for newsletter communications or request erasure of your submitted inquiry details.',
        ],
      },
      {
        id: 'childrens-data',
        heading: "8. Children's & Baby Naming Information",
        paragraphs: [
          "Consultations involving newborns, children's names, or family charts must be requested by a parent or legal guardian. We do not knowingly collect personal information directly from minors without parental or guardian involvement.",
        ],
      },
      {
        id: 'external-links',
        heading: '9. External Links',
        paragraphs: [
          'Our website may link to external resources, including the website of the "MOTHER AND CHILD" special school (www.motherandchildschool.com) or social media profiles. We are not responsible for the privacy practices of external sites and encourage you to review their respective policies.',
        ],
      },
      {
        id: 'updates-and-contact',
        heading: '10. Policy Updates & Contact',
        paragraphs: [
          'We may update this Privacy Policy periodically as our digital services evolve (for example, when online payment gateways or client dashboards are introduced). The "Last Updated" date at the top of this page reflects the most recent revision.',
          'For any privacy request, correction, or deletion inquiry, please write to abhhey@numerologic.co.in or numerologic@gmail.com, or contact our Kolkata Head Office.',
        ],
      },
    ],
  },

  terms: {
    key: 'terms',
    route: '/terms',
    kicker: 'LEGAL · TERMS',
    title: 'Terms of',
    accentWord: 'Service.',
    summary:
      'Clear expectations for using www.numerologic.co.in and booking Numerology, Vaastu Shastra, Baby Naming, or Allied consultations with NUMEROLOGIC.',
    effectiveDateLabel: 'Drafted 29 November 2026 · Pending Client Legal Review',
    lastUpdated: '2026-11-29',
    pendingClientReview: true,
    reviewNotice:
      'The legacy NUMEROLOGIC website did not include formal Terms of Service. This document has been newly drafted for NUMEROLOGIC and awaits final review and sign-off before publication.',
    sections: [
      {
        id: 'acceptance-of-terms',
        heading: '1. Acceptance of Terms',
        paragraphs: [
          'By accessing www.numerologic.co.in or requesting a consultation with NUMEROLOGIC (led by Dr. Abhaey A Kripalani alias Abhhey Kripallani), you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree with any part of these terms, please refrain from using the website or booking a consultation.',
        ],
      },
      {
        id: 'nature-of-consultations',
        heading: '2. Nature of Consultations & Disclaimer',
        paragraphs: [
          'All readings, reports, name suggestions, and Vaastu recommendations provided by NUMEROLOGIC are rooted in traditional Indian (Chaldean) and Western (Pythagorean) Numerology, Vaastu Shastra, and Rashi traditions.',
          'They are offered strictly for personal reflection, perspective, and guidance. Consultations do not constitute—and must never be used as a substitute for—licensed medical, psychiatric, legal, financial, tax, or architectural/structural engineering advice. Every personal, health, legal, or business decision remains solely your own responsibility, and no specific outcome or financial result is guaranteed.',
        ],
      },
      {
        id: 'appointments-and-rescheduling',
        heading: '3. Appointments & Rescheduling',
        paragraphs: [
          'All consultations at NUMEROLOGIC are conducted strictly "With Prior Appointment Only". Submitting a booking inquiry through this website requests a consultation slot and does not guarantee an appointment until confirmed by our office.',
          'If you need to reschedule a confirmed consultation, please contact our office at least 24 hours in advance so we can accommodate another client and arrange a mutually convenient time.',
        ],
      },
      {
        id: 'fees-and-charitable-mission',
        heading: '4. Consultation Fees & Social Mission',
        paragraphs: [
          'Published consultation fees are listed on our Pricing page in INR (for clients in India) and USD (for international clients) and are subject to periodic revision. Applicable fees are always confirmed prior to commencing a paid analysis.',
          'In keeping with NUMEROLOGIC\'s founding pledge, all funds generated from NUMEROLOGIC go toward the welfare of children with multiple disabilities through the residential-cum-day-care special school "MOTHER AND CHILD", run by MOTHER AND CHILD WELFARE AND RESEARCH FOUNDATION INDIA.',
          'Because each analysis involves individualized manual study of names, birth dates, or floor plans, consultation fees are generally non-refundable once analytical work has commenced or a consultation has been delivered, unless explicitly agreed otherwise in writing.',
        ],
      },
      {
        id: 'client-responsibilities',
        heading: '5. Accuracy of Submitted Details',
        paragraphs: [
          'Accurate analysis depends on accurate input. You are responsible for ensuring that dates of birth, spellings, and property layouts submitted for consultation are complete and correct. NUMEROLOGIC is not liable for errors arising from inaccurate or incomplete details provided by the client.',
        ],
      },
      {
        id: 'intellectual-property',
        heading: '6. Intellectual Property',
        paragraphs: [
          'All content published on www.numerologic.co.in—including text, editorial guides, brand emblems, visual layouts, and personalized consultation reports—is the intellectual property of NUMEROLOGIC unless otherwise attributed.',
          'You may read and print pages or your personal report for private, non-commercial use. Reproducing, republishing, scraping, or commercially redistributing website copy, brand assets, or reports without prior written permission is prohibited.',
        ],
      },
      {
        id: 'acceptable-use',
        heading: '7. Acceptable Use of This Website',
        paragraphs: ['When using this website, you agree not to:'],
        bullets: [
          'Submit false, misleading, or unauthorized personal details on behalf of another person without their consent.',
          'Attempt to disrupt, probe, scrape, or interfere with the security or availability of the website or its forms.',
          "Misrepresent NUMEROLOGIC's name, founder credentials, or consultation guidance as endorsement of any third-party product or scheme.",
        ],
      },
      {
        id: 'limitation-of-liability',
        heading: '8. Limitation of Liability',
        paragraphs: [
          'To the fullest extent permitted by applicable law, NUMEROLOGIC, its founder, and its associates shall not be liable for any indirect, incidental, consequential, or special loss or damage arising from your use of this website or reliance on any consultation, article, or recommendation.',
        ],
      },
      {
        id: 'governing-law',
        heading: '9. Governing Law & Jurisdiction',
        paragraphs: [
          'These Terms of Service are governed by and construed in accordance with the laws of India. Any dispute arising out of or relating to this website or our consultations shall be subject to the exclusive jurisdiction of the competent courts in Kolkata, West Bengal, India.',
        ],
      },
      {
        id: 'changes-and-contact',
        heading: '10. Changes to These Terms & Contact',
        paragraphs: [
          'We may revise these Terms of Service from time to time. Continued use of the website after updates are posted constitutes acceptance of the revised terms.',
          'Questions regarding these Terms may be directed to abhhey@numerologic.co.in or our Head Office at "Kripalani House", Flat C-10, Middleton Apartments, 10th Floor, 3, Sir William Jones Sarani (Middleton Row), Kolkata - 700 071, West Bengal, India.',
        ],
      },
    ],
  },
};

export const LEGAL_SEO: Record<LegalDocumentKey, PageMetaOptions> = {
  privacy: {
    title: 'Privacy Policy — NUMEROLOGIC by Abhhey Kripallani',
    description:
      'How NUMEROLOGIC collects, uses, and protects personal details submitted for Numerology, Vaastu Shastra, and Baby Naming consultations.',
    canonicalPath: '/privacy',
    ogType: 'website',
  },
  terms: {
    title: 'Terms of Service — NUMEROLOGIC by Abhhey Kripallani',
    description:
      'Terms of Service, consultation disclaimer, appointment policy, fees, and intellectual property terms for NUMEROLOGIC (www.numerologic.co.in).',
    canonicalPath: '/terms',
    ogType: 'website',
  },
};
