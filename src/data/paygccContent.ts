export interface PaygccFaq {
  question: string;
  answer: string;
}

export const PAYGCC_CLIENTS = [
  {
    name: "Jasmi's",
    src: '/assets/aistudio/image_e72a3fd9.png',
    imgClass: 'h-11 w-auto object-contain rounded-sm',
  },
  {
    name: 'Khalaifat',
    src: '/assets/aistudio/image_dcbf0fdc.png',
    imgClass: 'h-11 w-auto object-contain',
  },
  {
    name: 'Bahrain Duty Free',
    src: '/assets/paygcc/client-bdf.png',
    imgClass: 'h-8 w-auto object-contain',
  },
  {
    name: 'Junaid Perfumes',
    src: '/assets/paygcc/client-junaid.png',
    imgClass: 'h-10 w-auto object-contain',
  },
  {
    name: 'HomeCare',
    src: '/assets/paygcc/client-homecare.png',
    imgClass: 'h-10 w-auto object-contain rounded-sm',
  },
  {
    name: 'BBK',
    src: '/assets/aistudio/image_38ef8950.png',
    imgClass: 'h-11 w-auto object-contain',
  },
  {
    name: 'Audi',
    src: '/assets/aistudio/image_f4e82f5e.png',
    imgClass: 'h-11 w-auto object-contain',
  },
  {
    name: 'gifted',
    src: '/assets/aistudio/image_0466657b.png',
    imgClass: 'h-11 w-auto object-contain',
  },
  {
    name: 'HAZEL Rooftop Lounge',
    src: '/assets/aistudio/image_6dc70c1e.png',
    imgClass: 'h-14 w-auto object-contain',
  },
  {
    name: 'Family Matters Counseling Center',
    src: '/assets/aistudio/image_7810e613.png',
    imgClass: 'h-14 w-auto object-contain',
  },
  {
    name: 'GLOSS Salon & Spa',
    src: '/assets/aistudio/image_724a5f76.png',
    imgClass: 'h-12 w-auto object-contain',
  },
  {
    name: 'SNS Industries',
    src: '/assets/aistudio/image_ebcb803d.png',
    imgClass: 'h-12 w-auto object-contain',
  },
  {
    name: 'thebrow room',
    src: '/assets/aistudio/image_652a60ef.png',
    imgClass: 'h-12 w-auto object-contain',
  },
  {
    name: 'LC Established in 2002',
    src: '/assets/aistudio/image_65661392.png',
    imgClass: 'h-14 w-auto object-contain',
  },
  {
    name: '3kg Fresh Market',
    src: '/assets/aistudio/image_14228061.png',
    imgClass: 'h-12 w-auto object-contain',
  },
  {
    name: 'Fine Foods Gourmet',
    src: '/assets/aistudio/image_e46c9558.png',
    imgClass: 'h-12 w-auto object-contain',
  },
  {
    name: 'Pet Arabia',
    src: '/assets/aistudio/image_2979f6c7.png',
    imgClass: 'h-12 w-auto object-contain',
  },
] as const;

export const PAYGCC_STATS = [
  { value: '75%', label: 'Bahrain & GCC Startups' },
  { value: '6+', label: 'Payment Gateways' },
  { value: '7', label: 'Platform Plugins' },
  { value: '0%', label: 'Percentage Per Sale' },
] as const;

export const PAYMENT_METHOD_GRID = [
  { id: 'visa', label: 'Visa' },
  { id: 'mastercard', label: 'Mastercard' },
  { id: 'amex', label: 'American Express' },
  { id: 'mada', label: 'mada' },
  { id: 'benefit', label: 'BENEFIT' },
  { id: 'knet', label: 'KNET' },
  { id: 'jcb', label: 'JCB' },
  { id: 'visa-debit', label: 'Visa Debit' },
  { id: 'bnpl', label: 'Buy Now Pay Later' },
  { id: 'sms', label: 'SMS & Email Link' },
] as const;

export const SOLUTIONS_FOR_LINKS = [
  'Joomla',
  'Magento',
  'Custom API ERP',
  'Opencart',
  'Wordpress',
  'wooCommerce',
] as const;

export const GATEWAY_SOLUTIONS_LINKS = [
  'Benefit Gateway',
  'Visa',
  'Mastercard',
  'Knet',
  'Mada (Saudi Debit Card)',
  'American Express',
] as const;

export const PAYGCC_FAQS: PaygccFaq[] = [
  {
    question: 'How does Quick & Easy Setup work with my existing website?',
    answer:
      'Our process is virtually seamless, so as not to interrupt the flow of business and ensure that you will not face any disconnections from your customers while migrating your payment system to PAYGCC.',
  },
  {
    question: 'What does "One Time Fees, No more expensive percentage per sale" mean?',
    answer:
      'No need to mess around with multiple contracts or fluctuating fees. We ask you to sign directly with your local bank and we connect your payment gateway directly with your bank account. One contract, one service has it all.',
  },
  {
    question: 'Which payment gateways and cards does PAYGCC support?',
    answer:
      'PAYGCC is integrated with all payment gateways in Bahrain and supports Benefit Gateway, Visa, Visa Debit, Mastercard, Knet, Mada (Saudi Debit Card), American Express, and JCB.',
  },
  {
    question: 'Can I send payment links without an e-commerce store?',
    answer:
      'Yes. PAYGCC is an online invoicing system for businesses to manage their payments by sending links to their clients via SMS & EMAIL—and schools or parents can register and settle fees from anywhere.',
  },
  {
    question: 'Which e-commerce platforms and plugins are supported?',
    answer:
      'PAYGCC provides ready-made integrations for Shopify, WooCommerce, Magento, OpenCart, PrestaShop, Joomla, WordPress, and Custom API ERP systems.',
  },
];

export const PAYGCC_LEGAL = {
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'We ensure that your data remains completely private and secure. Customer card details are transmitted securely directly to acquiring bank payment gateways.',
      'Information submitted through contact forms or newsletter sign-ups is used exclusively by PAYGCC to respond to inquiries and share service updates.',
    ],
  },
  terms: {
    title: 'Terms And Conditions',
    paragraphs: [
      'PAYGCC provides online invoicing and payment gateway integration software connecting merchant websites and invoice links directly to local bank accounts.',
      'Merchants sign directly with their local bank for acquiring settlement terms. One contract, one service connects your gateway directly to your bank account.',
    ],
  },
  refund: {
    title: 'Refund Policy',
    paragraphs: [
      'For questions regarding refunds on transactions processed through a PAYGCC merchant link or checkout, please contact the merchant directly or call our support line on +973 17 404 977.',
    ],
  },
} as const;
