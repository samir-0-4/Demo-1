/**
 * Central Institute Configuration
 * -----------------------------------------------------------------------------
 * Replace values in this file to customize the website for a real coaching
 * institute client. All brand identity, contact numbers, WhatsApp settings,
 * address details, and demo disclosures flow from this single source.
 */

export const instituteConfig = {
  demoMode: {
    enabled: true,
    bannerLabel: 'Sales Demonstration Site',
    disclosureShort:
      'EduPrime Academy is a fictional demonstration brand. All metrics, faculty profiles, student results, testimonials, and contact details are illustrative sample data.',
    disclosureBanner:
      'Live Website Demo — EduPrime Academy is a fictional coaching brand showcasing layout, copy structure, and conversion flows. All figures, profiles, and results are illustrative only.',
  },

  brand: {
    name: 'EduPrime Academy',
    shortName: 'EduPrime',
    tagline: 'Structured Academic Mentorship',
    establishedLabel: 'Illustrative Academic Showcase',
    copyrightHolder: 'EduPrime Academy (Fictional Demo Brand)',
  },

  contact: {
    // Replace with client's verified phone number before launch
    phoneDisplay: '+91 98765 00000',
    phoneHref: 'tel:+919876500000',
    // Replace with client's WhatsApp Business number (country code + digits only, no '+')
    whatsappNumber: '919876500000',
    whatsappDisplay: '+91 98765 00000',
    whatsappDefaultMessage:
      'Hello, I am exploring an admission enquiry on the EduPrime Academy demo website. Please share sample batch details.',
    // Replace with client's verified admissions email
    email: 'admissions@eduprime-demo.example',
    // Replace with client's real campus address
    address: {
      line1: '42 Knowledge Park Road, Demo Academic Enclave',
      line2: 'Shivajinagar, Pune, Maharashtra 411005',
      fictionalNote: 'Fictional Demo Business Address — Replace for Client Launch',
    },
    counsellingHours: 'Monday to Saturday, 9:00 AM – 7:30 PM IST (Illustrative)',
  },

  navigation: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Courses', href: '#courses', id: 'courses' },
    { label: 'Faculty', href: '#faculty', id: 'faculty' },
    { label: 'Results', href: '#results', id: 'results' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],

  hero: {
    eyebrow: 'Fictional Demo Showcase · JEE, NEET & Board Coaching',
    headline: 'Build Your Future With The Right Guidance.',
    supportingText:
      'Structured classroom coaching led by experienced subject mentors, disciplined weekly testing, and personalised doubt-clearing designed to help students build genuine conceptual mastery.',
    primaryCta: {
      label: 'Explore Courses',
      target: '#courses',
    },
    secondaryCta: {
      label: 'Enquire Now',
      target: '#contact',
    },
    // Strictly practice-oriented indicators (no fabricated accreditations or awards)
    trustIndicators: [
      'Small-Batch Classroom Focus',
      'Weekly Diagnostic Tests',
      'Dedicated Doubt-Solving Clinics',
    ],
  },

  // Social media placeholders — replace href values and set isPlaceholder: false for client sites
  socialLinks: [
    {
      name: 'YouTube',
      handle: '@eduprime-demo',
      href: '#contact',
      isPlaceholder: true,
    },
    {
      name: 'Instagram',
      handle: '@eduprime.demo',
      href: '#contact',
      isPlaceholder: true,
    },
    {
      name: 'LinkedIn',
      handle: 'EduPrime Academy Demo',
      href: '#contact',
      isPlaceholder: true,
    },
  ],

  enquiryForm: {
    preferredContactTimes: [
      'Morning (9:00 AM – 12:00 PM)',
      'Afternoon (12:00 PM – 4:00 PM)',
      'Evening (4:00 PM – 7:30 PM)',
    ],
    // Set to true only after connecting a real API endpoint, Formspree, or email webhook
    backendConnected: false,
  },
};

/**
 * Generates a configured WhatsApp Click-to-Chat URL using the central phone number.
 */
export function buildWhatsAppUrl(customMessage) {
  const digits = instituteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const message = customMessage || instituteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
