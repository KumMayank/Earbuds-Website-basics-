export const COLOR_VARIANTS = {
  'cloud-white': {
    id: 'cloud-white',
    name: 'Cloud White',
    shortName: 'White',
    swatch: '#F3EFE6',
    swatchBorder: '#DCD6CA',
    description: 'Warm matte cream-white acoustic shell with matching satin silicone tips and polished silver contacts.',
    materials: {
      caseOuter: '#F2EDE4',
      caseInner: '#E7E1D6',
      earbudBody: '#F5F1E9',
      siliconeTip: '#FAF8F3',
      metalContacts: '#D6DAE0',
      hingeMetal: '#C9CDD4',
      speakerMesh: '#242528',
      usbRim: '#B9BEC7',
      brandingInk: '#8A867D',
    },
  },
  'mint-green': {
    id: 'mint-green',
    name: 'Mint Green',
    shortName: 'Mint',
    swatch: '#B8DCCB',
    swatchBorder: '#97C4AF',
    description: 'Signature matte mint-green finish paired with soft mint silicone ear tips and silver metallic contacts.',
    materials: {
      caseOuter: '#B8DCCB',
      caseInner: '#A8CEBC',
      earbudBody: '#BFE2D1',
      siliconeTip: '#D8EFE4',
      metalContacts: '#D7DCE2',
      hingeMetal: '#B9C7C1',
      speakerMesh: '#222625',
      usbRim: '#B8C4BE',
      brandingInk: '#547365',
    },
  },
  'midnight-gray': {
    id: 'midnight-gray',
    name: 'Midnight Gray',
    shortName: 'Gray',
    swatch: '#2C2E33',
    swatchBorder: '#1D1E22',
    description: 'Stealth matte dark-gray chassis with charcoal silicone ear tips and brushed gunmetal charging contacts.',
    materials: {
      caseOuter: '#2C2E33',
      caseInner: '#23252A',
      earbudBody: '#32353B',
      siliconeTip: '#1F2024',
      metalContacts: '#8F96A1',
      hingeMetal: '#4C5058',
      speakerMesh: '#151618',
      usbRim: '#6B717A',
      brandingInk: '#8A8F99',
    },
  },
};

export const STUDIO_ENVIRONMENTS = {
  'studio-white': {
    id: 'studio-white',
    name: 'Studio White',
    bg: '#F2F1EC',
    canvasBg: '#EFEFE9',
    floorColor: '#E8E7E0',
    isDark: false,
    swatch: '#F7F7F4',
  },
  'soft-mint': {
    id: 'soft-mint',
    name: 'Soft Mint',
    bg: '#E6F1EC',
    canvasBg: '#E3EFE9',
    floorColor: '#D6E8DF',
    isDark: false,
    swatch: '#B8DCCB',
  },
  'dark-studio': {
    id: 'dark-studio',
    name: 'Dark Studio',
    bg: '#16171A',
    canvasBg: '#16171A',
    floorColor: '#101114',
    isDark: true,
    swatch: '#1E2024',
  },
};

export const PRODUCT_INFO = {
  brand: 'SONIQ',
  name: 'SONIQ Air Pro',
  tagline: 'Sound That Moves With You.',
  headline: 'Pure Sound. Beautifully Designed.',
  description:
    'Experience immersive sound, effortless comfort and elegant design with SONIQ Air Pro wireless earbuds.',
  rating: 4.8,
  reviewCount: 128,
  price: 4999,
  originalPrice: 6999,
  discountLabel: '29% OFF',
  currency: '₹',
  demoNote: 'Pricing, rating, and review counts shown are configurable demo content.',
};

export const PRODUCT_HIGHLIGHTS = [
  {
    id: 'anc',
    title: 'Active Noise Cancellation',
    subtitle: 'Adaptive acoustic isolation',
    description:
      'Dual-microphone feedforward and feedback architecture helps quiet city commutes, flights, and busy workspaces.',
    metric: 'Hybrid ANC',
  },
  {
    id: 'audio',
    title: 'Premium Audio Quality',
    subtitle: 'Balanced studio tuning',
    description:
      'Custom acoustic chamber and precision speaker grille deliver crisp vocals, deep low-end warmth, and spacious clarity.',
    metric: 'Rich Soundstage',
  },
  {
    id: 'battery',
    title: 'Long Battery Life',
    subtitle: 'All-day case reserves',
    description:
      'Engineered to stay ready from morning calls to evening runs with quick USB-C top-ups inside the pocketable pebble case.',
    metric: 'USB-C Fast Top-Up',
  },
  {
    id: 'ergonomics',
    title: 'Comfortable Ergonomic Fit',
    subtitle: 'Contoured acoustic shell',
    description:
      'Lightweight sculpted in-ear geometry paired with soft medical-grade-feel silicone tips reduces ear fatigue.',
    metric: 'Featherweight Fit',
  },
  {
    id: 'bluetooth',
    title: 'Bluetooth Connectivity',
    subtitle: 'Instant lid-open pairing',
    description:
      'Open the magnetic hinge lid to wake the status LED and reconnect seamlessly with low-latency wireless audio.',
    metric: 'Seamless Sync',
  },
  {
    id: 'touch',
    title: 'Touch Controls',
    subtitle: 'Intuitive stem gestures',
    description:
      'Tap or press the contoured stem surface to play, pause, skip tracks, toggle listening modes, or answer calls.',
    metric: 'Tactile Precision',
  },
];

export const PRODUCT_SPECIFICATIONS = [
  {
    label: 'Product Type',
    value: 'True Wireless Stereo (TWS)',
    isDemo: false,
  },
  {
    label: 'Connectivity',
    value: 'Bluetooth Wireless Audio',
    isDemo: false,
  },
  {
    label: 'Driver Size',
    value: '11mm Custom Dynamic Driver (Sample Spec)',
    isDemo: true,
  },
  {
    label: 'Battery Life',
    value: 'Up to 7h earbuds / 28h with case (Sample Spec)',
    isDemo: true,
  },
  {
    label: 'Charging Port',
    value: 'USB-C (Bottom Recessed Port)',
    isDemo: false,
  },
  {
    label: 'Water Resistance',
    value: 'IPX4 Sweat & Splash Resistant (Sample Spec)',
    isDemo: true,
  },
  {
    label: 'Microphone',
    value: 'Built-in Dual Beamforming + Feedback Mics',
    isDemo: false,
  },
  {
    label: 'Charging Case',
    value: 'Included — Magnetic Pebble Case with LED Indicator',
    isDemo: false,
  },
];

export const DESIGN_HOTSPOTS = [
  {
    id: 'silicone-tips',
    title: 'Soft Silicone Ear Tips',
    shortLabel: 'Silicone Tips',
    description:
      'Dual-density contoured silicone flanges form a gentle acoustic seal that isolates ambient noise while staying breathable over long listening sessions.',
    position: [-0.82, 1.38, 0.42],
    cameraPos: [-1.8, 1.8, 2.2],
    cameraTarget: [-0.6, 1.25, 0.25],
    requiresOpen: true,
    requiresRemoved: 'left',
  },
  {
    id: 'speaker-grille',
    title: 'Fine Acoustic Speaker Grille',
    shortLabel: 'Speaker Grille',
    description:
      'Micro-perforated dark metallic acoustic mesh protects the internal transducer while maintaining transparent high-frequency dispersion.',
    position: [0.68, 1.36, 0.35],
    cameraPos: [1.8, 1.75, 2.1],
    cameraTarget: [0.55, 1.22, 0.2],
    requiresOpen: true,
    requiresRemoved: 'right',
  },
  {
    id: 'charging-contacts',
    title: 'Metallic Charging Contacts',
    shortLabel: 'Charging Contacts',
    description:
      'Precision-machined metallic contact pads at the stem base snap onto spring-loaded pogo pins inside the magnetic case wells.',
    position: [-0.66, 0.72, 0.34],
    cameraPos: [-1.5, 0.95, 2.1],
    cameraTarget: [-0.62, 0.85, 0.25],
    requiresOpen: true,
    requiresRemoved: 'left',
  },
  {
    id: 'usb-c-port',
    title: 'Recessed USB-C Port',
    shortLabel: 'USB-C Port',
    description:
      'Flush-mounted metallic USB-C charging bezel on the underside of the case for universal cable compatibility.',
    position: [0, -0.78, 0.0],
    cameraPos: [0.3, -1.75, 1.85],
    cameraTarget: [0, -0.68, 0],
    requiresOpen: false,
    requiresRemoved: null,
  },
  {
    id: 'led-indicator',
    title: 'Front Status LED Indicator',
    shortLabel: 'LED Indicator',
    description:
      'Micro-diffused pill light subtly illuminates beneath the matte shell when opening the lid or docking the earbuds.',
    position: [0, 0.08, 0.64],
    cameraPos: [0.25, 0.3, 2.3],
    cameraTarget: [0, 0.05, 0.4],
    requiresOpen: true,
    requiresRemoved: null,
  },
  {
    id: 'case-hinge',
    title: 'Precision Barrel Hinge',
    shortLabel: 'Case Hinge',
    description:
      'Smooth articulated rear hinge balances weighted resistance for crisp one-handed opening and a clean zero-gap shut.',
    position: [0, 0.22, -0.64],
    cameraPos: [1.3, 0.75, -2.1],
    cameraTarget: [0, 0.22, -0.45],
    requiresOpen: true,
    requiresRemoved: null,
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How do I pair the earbuds?',
    answer:
      'Open the SONIQ Air Pro charging case lid near your phone, tablet, or laptop. The front LED indicator illuminates to signal pairing mode, and SONIQ Air Pro appears in your device Bluetooth settings for instant connection.',
  },
  {
    question: 'How do I charge the case?',
    answer:
      'Plug any standard USB-C cable into the recessed port on the bottom of the charging case. The front LED glows softly to confirm charging status.',
  },
  {
    question: 'Can I use one earbud independently?',
    answer:
      'Yes. Both the left and right SONIQ Air Pro earbuds connect independently, so you can keep one ear open for calls or surroundings while the other stays safely docked in the case.',
  },
  {
    question: 'Are the earbuds water-resistant?',
    answer:
      'Yes—in our configurable demo specification, SONIQ Air Pro is designed with everyday sweat and splash protection suitable for gym sessions and rainy commutes. Avoid full submersion.',
  },
  {
    question: 'How do I change the ear tips?',
    answer:
      'Gently pinch the base of the soft silicone ear tip and pull away from the acoustic nozzle. Align the replacement tip over the oval/circular acoustic rim and press firmly until seated flush.',
  },
  {
    question: 'What is included in the box?',
    answer:
      'Each SONIQ Air Pro demo package includes the left and right wireless earbuds, the pebble charging case, three sizes of matching silicone ear tips (S/M/L), a braided USB-C cable, and a quick-start guide.',
  },
];
