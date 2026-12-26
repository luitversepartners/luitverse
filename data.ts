export const whatsappMessage = 'Hello Luitverse Partners! I visited your website and would like to discuss your services.';

export const whatsappContacts = [
  { label: '+91 84748 94473', href: `https://wa.me/918474894473?text=${encodeURIComponent(whatsappMessage)}` },
  { label: '+91 81359 96208', href: `https://wa.me/918135996208?text=${encodeURIComponent(whatsappMessage)}` },
];

export const portfolioItems = [
  {
    name: 'JUHAAL GHAR ETHNIC RESORT',
    category: 'Hospitality, Restaurant and Tourism',
    filter: 'Hospitality',
    label: 'Portfolio project',
    image: 'https://images.pexels.com/photos/8146200/pexels-photo-8146200.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A warm, place-led identity for a destination where culture, cuisine and stay come together.',
  },
  {
    name: 'JATRA RENTAL SERVICE',
    category: 'Car Rental and Mobility',
    filter: 'Mobility',
    label: 'Portfolio project',
    image: 'https://images.pexels.com/photos/10401195/pexels-photo-10401195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A clear, confident digital presence built around movement, access and everyday convenience.',
  },
  {
    name: 'GEARUP SELF DRIVE',
    category: 'Self-Drive Car Rental',
    filter: 'Mobility',
    label: 'Portfolio project',
    image: 'https://images.pexels.com/photos/23748852/pexels-photo-23748852.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A sharper visual direction for an experience that gives people the freedom to take the wheel.',
  },
  {
    name: 'AALekhya CONSTRUCTIONS',
    category: 'Construction, Architecture and Infrastructure',
    filter: 'Built world',
    label: 'Portfolio project',
    image: 'https://images.pexels.com/photos/37363168/pexels-photo-37363168.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A composed brand language that gives technical expertise a more human, memorable point of view.',
  },
  {
    name: 'ARKA RECRUITMENTS',
    category: 'Recruitment and Professional Services',
    filter: 'Services',
    label: 'Portfolio project',
    image: 'https://images.pexels.com/photos/41008926/pexels-photo-41008926.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A people-first digital direction for connecting ambition, opportunity and professional growth.',
  },
  {
    name: 'SUPPLEMENT RETAIL BRAND',
    category: 'Health and Fitness Retail',
    filter: 'Wellness',
    label: 'Portfolio project',
    image: 'https://images.pexels.com/photos/13658923/pexels-photo-13658923.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'An energetic yet considered platform for a modern wellness brand built to show up consistently.',
  },
  {
    name: 'QR MENU STARTUP',
    category: 'Technology and Digital Solutions',
    filter: 'Technology',
    label: 'Internal venture',
    image: 'https://images.pexels.com/photos/8146198/pexels-photo-8146198.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A simple, useful proposition shaped into a digital story that feels as intuitive as the product.',
  },
] as const;

export const services = [
  {
    number: '01',
    title: 'SOCIAL MEDIA MANAGEMENT',
    shortTitle: 'Social Media Management',
    description: 'Build a consistent, considered presence that keeps your brand relevant and your audience engaged.',
    includes: ['Instagram and Facebook management', 'Content calendars', 'Posting and scheduling', 'Audience engagement', 'Profile optimisation'],
    image: 'https://images.pexels.com/photos/39190649/pexels-photo-39190649.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    number: '02',
    title: 'CONTENT CREATION',
    shortTitle: 'Content Creation',
    description: 'Turn ideas into a stream of visual stories, campaigns and assets people want to stop for.',
    includes: ['Instagram posts', 'Reels and stories', 'Carousels', 'Promotional creatives', 'Campaign designs'],
    image: 'https://images.pexels.com/photos/33502978/pexels-photo-33502978.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    number: '03',
    title: 'DIGITAL MARKETING',
    shortTitle: 'Digital Marketing',
    description: 'Put strategy behind your spend with campaigns designed to reach the audiences that matter.',
    includes: ['Meta advertising campaigns', 'Facebook and Instagram advertisements', 'Campaign strategy', 'Audience targeting', 'Performance monitoring'],
    image: 'https://images.pexels.com/photos/36664767/pexels-photo-36664767.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    number: '04',
    title: 'BRANDING & IDENTITY',
    shortTitle: 'Branding & Identity',
    description: 'Create a recognisable brand world with the confidence to stand apart across every touchpoint.',
    includes: ['Brand identity development', 'Creative direction', 'Visual consistency', 'Brand communication', 'Promotional design'],
    image: 'https://images.pexels.com/photos/37363168/pexels-photo-37363168.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    number: '05',
    title: 'STRATEGY & GROWTH',
    shortTitle: 'Strategy & Growth',
    description: 'Find the signal in the noise and build a growth plan that stays connected to the bigger picture.',
    includes: ['Social media strategy', 'Competitor research', 'Content planning', 'Brand positioning', 'Monthly performance analysis'],
    image: 'https://images.pexels.com/photos/10401195/pexels-photo-10401195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    number: '06',
    title: 'DIGITAL PRESENCE',
    shortTitle: 'Digital Presence',
    description: 'Coordinate the places your brand lives online so every first impression feels intentional.',
    includes: ['Website development coordination', 'Landing pages', 'Digital business profiles', 'Online brand presentation'],
    image: 'https://images.pexels.com/photos/8146200/pexels-photo-8146200.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
] as const;

export const approach = [
  ['01', 'DISCOVER', 'Understand the business, audience, market and goals.'],
  ['02', 'STRATEGISE', 'Develop a clear marketing direction and content strategy.'],
  ['03', 'CREATE', 'Design engaging creatives and develop content.'],
  ['04', 'EXECUTE', 'Publish, manage and coordinate campaigns.'],
  ['05', 'OPTIMISE', 'Review performance and improve the strategy.'],
] as const;
