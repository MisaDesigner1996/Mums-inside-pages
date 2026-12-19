export interface NavMenuColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  columns: NavMenuColumn[];
  showRamadanAd?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'classifieds',
    label: 'CLASSIFIEDS',
    href: '#classifieds',
    columns: [
      {
        heading: 'CATEGORIES',
        links: [
          { label: 'Baby & Kids', href: '#classifieds' },
          { label: 'Furniture & Home', href: '#classifieds' },
          { label: 'Books & Uniforms', href: '#classifieds' },
          { label: 'Electronics', href: '#classifieds' },
        ],
      },
      {
        heading: 'ACTIONS',
        links: [
          { label: 'Browse All Ads', href: '#classifieds' },
          { label: 'Post A Free Ad', href: '#classifieds' },
        ],
      },
    ],
  },
  {
    id: 'about-bahrain',
    label: 'ABOUT BAHRAIN',
    href: '#about-bahrain',
    columns: [
      {
        heading: 'LIVING IN BAHRAIN',
        links: [
          { label: 'Visiting Bahrain', href: '#about-bahrain' },
          { label: 'Residential Areas in Bahrain', href: '#about-bahrain' },
          { label: 'Public Holidays Bahrain', href: '#about-bahrain' },
          { label: 'Family Clubs', href: '#about-bahrain' },
        ],
      },
    ],
  },
  {
    id: 'parenting',
    label: 'PARENTING',
    href: '#parenting',
    columns: [
      {
        heading: 'FAMILY LIFE',
        links: [
          { label: 'Baby Shops', href: '#parenting' },
          { label: 'Real Life Stories', href: '#parenting' },
          { label: 'Mothercare', href: '#parenting' },
          { label: 'Online Consultations', href: '#parenting' },
        ],
      },
    ],
  },
  {
    id: 'education',
    label: 'EDUCATION',
    href: '#education',
    columns: [
      {
        heading: 'SCHOOLING',
        links: [
          { label: 'Schools', href: '#education' },
          { label: 'Back To School', href: '#education' },
          { label: "Children's Furniture", href: '#education' },
          { label: 'Learning Resources', href: '#education' },
        ],
      },
    ],
  },
  {
    id: 'health-beauty',
    label: 'HEALTH & BEAUTY',
    href: '#health-beauty',
    columns: [
      {
        heading: 'WELLBEING',
        links: [
          { label: 'Healthy Recipes', href: '#health-beauty' },
          { label: 'Fitness', href: '#health-beauty' },
          { label: 'Nutritions', href: '#health-beauty' },
          { label: 'Massage And Spa', href: '#health-beauty' },
        ],
      },
    ],
  },
  {
    id: 'things-to-do',
    label: 'THINGS TO DO',
    href: '#things-to-do',
    columns: [
      {
        heading: 'DINING & OUTINGS',
        links: [
          { label: 'Family Dining', href: '#skywalk-cafe' },
          { label: 'Brunches in Bahrain', href: '#skywalk-cafe' },
          { label: 'Events', href: '#things-to-do' },
          { label: 'Activity Centers', href: '#things-to-do' },
        ],
      },
    ],
  },
  {
    id: 'community',
    label: 'COMMUNITY',
    href: '#community',
    showRamadanAd: true,
    columns: [
      {
        heading: 'PURPLE CARD',
        links: [
          { label: 'What Is Purple Card?', href: '#purple-card' },
          { label: 'Where To Use?', href: '#where-to-use' },
          { label: 'Where To Buy?', href: '#where-to-buy' },
        ],
      },
      {
        heading: 'FORUM',
        links: [
          { label: 'General', href: '#forum-general' },
          { label: 'MiB Membership Card', href: '#forum-mib-card' },
          { label: 'Health', href: '#forum-health' },
          { label: 'Shopping', href: '#forum-shopping' },
          { label: 'New to Bahrain / Moving', href: '#forum-moving' },
        ],
      },
      {
        heading: 'MIB EXPERTS',
        links: [
          { label: 'Ask the Doctor', href: '#ask-the-doctor' },
          { label: 'Family Therapist', href: '#family-therapist' },
          { label: 'Relationship Consultant', href: '#relationship-consultant' },
          { label: 'Ask the Expert', href: '#ask-the-expert' },
          { label: 'Book An Appointment', href: '#book-appointment' },
        ],
      },
    ],
  },
  {
    id: 'playgroups',
    label: 'PLAYGROUPS',
    href: '#playgroups',
    columns: [
      {
        heading: 'PLAY & MEETUPS',
        links: [
          { label: 'Baby & Toddler Groups', href: '#playgroups' },
          { label: 'Community Meetups', href: '#playgroups' },
          { label: 'Birthday Venues', href: '#playgroups' },
        ],
      },
    ],
  },
];

export const SKYWALK_CAFE = {
  name: 'Skywalk Cafe',
  category: 'Family Dining',
  hotel: 'Marriott Executive Apartments',
  floor: 'Ground Floor',
  location: 'Manama',
  phone: '17363999',
  phoneHref: 'tel:+97317363999',
  cuisine: 'International & Mediterranean',
  meals: ['Breakfast', 'Lunch', 'Dinner'],
  originalSummary:
    'A cozy stylish cafe restaurant located on the ground floor of the Marriott Executive Apartments, offering mouth-watering international and Mediterranean inspired cuisines for breakfast, lunch and dinner, served with prompt and friendly service.',
  overviewParagraphs: [
    'Situated on the ground floor of the Marriott Executive Apartments in Manama, Skywalk Cafe is a cozy and stylish cafe restaurant suited for families, casual meetups, and relaxed everyday dining.',
    'The kitchen focuses on international and Mediterranean inspired cuisine prepared for breakfast, lunch, and dinner, paired with prompt and friendly service throughout the day.',
  ],
  servicePeriods: [
    {
      title: 'Breakfast',
      detail: 'Start the day with international and Mediterranean morning selections served in a calm ground-floor cafe setting.',
    },
    {
      title: 'Lunch',
      detail: 'A welcoming midday stop in Manama for relaxed family dining, business catch-ups, or unhurried cafe plates.',
    },
    {
      title: 'Dinner',
      detail: 'Evening dining inside Marriott Executive Apartments offering flavorful Mediterranean inspired and international dishes.',
    },
  ],
  highlights: [
    { label: 'Venue', value: 'Skywalk Cafe' },
    { label: 'Setting', value: 'Cozy & stylish cafe restaurant' },
    { label: 'Building', value: 'Marriott Executive Apartments' },
    { label: 'Floor', value: 'Ground Floor' },
    { label: 'Cuisine', value: 'International & Mediterranean' },
    { label: 'Service', value: 'Prompt and friendly service' },
    { label: 'Contact', value: '17363999' },
    { label: 'Location', value: 'Manama' },
  ],
  sourceDirectoryNote:
    'Listed under Family Dining on Mums in Bahrain. For table inquiries or current hours, please contact the cafe directly on 17363999.',
};

export interface DiningVenue {
  id: string;
  name: string;
  purpleCardOffer?: string;
  purpleCardColor?: 'blue' | 'plum';
  cuisine?: string;
  website?: string;
  contact?: string;
  email?: string;
  location?: string;
  description: string;
  compact?: boolean;
}

export const FAMILY_DINING_VENUES: DiningVenue[] = [
  {
    id: 'nicoles',
    name: "Nicole's Mediterranean Restaurant & Lounge",
    purpleCardOffer: '10 % for Purple Card Members',
    purpleCardColor: 'blue',
    cuisine: 'Mediterranean',
    description:
      'Italian, French, Greek, Lebanese, and Spanish dishes crafted with a creative twist by the Cordon Bleu chef in an inviting setting with attentive service.',
  },
  {
    id: 'engies',
    name: "Engie's Restaurant & Café",
    purpleCardOffer: '15 % for Purple Card Members',
    purpleCardColor: 'plum',
    cuisine: 'Cafes',
    description:
      'Parisian fusion cuisine and artisanal pastries prepared by experienced chefs in a bright cafe atmosphere.',
  },
  {
    id: 'brasa-de-brazil',
    name: 'Brasa de Brazil',
    purpleCardOffer: '15 % for Purple Card Members',
    purpleCardColor: 'plum',
    cuisine: 'Brazil',
    description:
      'Southern Brazilian rodizio dining where gaucho-style servers carve freshly grilled rotisserie meats directly at your table.',
  },
  {
    id: 'cicos',
    name: "Cico's Italian Restaurant",
    cuisine: 'Italian',
    website: 'www.cicosrestaurant.com',
    contact: '17713710',
    email: 'reception@cicosrestaurant.com',
    description:
      "Established in 1978, this long-standing trattoria blends northern and southern Italian classics with fresh produce and welcoming hospitality for families and generations of diners.",
  },
  {
    id: 'baharat',
    name: 'Baharat, Le Meridien City Centre',
    cuisine: 'Arabic',
    description:
      'Arabian fine dining featuring regional specialties, live traditional Oud music, and an international five-star Friday brunch buffet.',
  },
  {
    id: 'saveur',
    name: 'Saveur, Westin City Centre',
    cuisine: 'European',
    description:
      'Interactive dining built around open-concept cooking stations where guests can watch chefs prepare European dishes fresh to order.',
  },
  {
    id: 'la-med',
    name: 'La Med, The Ritz-Carlton',
    cuisine: 'Mediterranean & Arabic',
    description:
      'Sunlit casual dining overlooking the Gulf, offering Arabic breakfasts, Mediterranean and Arabic buffets, all-day tapas and sandwiches, and a poolside terrace menu.',
  },
  {
    id: 'nasmat',
    name: 'Nasmat, Westin City Centre',
    cuisine: 'Mediterranean',
    description:
      'Relaxed poolside al fresco lounge and restaurant serving Mediterranean plates, light snacks, and refreshing drinks.',
  },
  {
    id: 'overlook',
    name: 'Overlook, The Ritz-Carlton',
    cuisine: 'Seafood',
    description:
      'Waterfront beach and poolside dining featuring fresh seafood, wood-fired pizzas, light appetizers, sandwiches, smoothies, a salad bar, and a kids menu.',
  },
  {
    id: 'il-giardino-elite-hotel',
    name: 'Il Giardino, Elite Hotel & Spa',
    cuisine: 'International',
    description:
      'Garden-side restaurant serving a broad international menu with views across the pool deck and greenery.',
  },
  {
    id: 'nirvana',
    name: 'Nirvana, The Ritz-Carlton',
    cuisine: 'Indian',
    description:
      'Royal Indian dining featuring signature kebabs, vegetarian selections, grilled seafood platters, ornate decor, and live Santoor performances.',
  },
  {
    id: 'cafe-t',
    name: 'Cafe T',
    contact: '17750777',
    location: 'Riffa',
    description:
      "Open to the public at the Royal Golf Club's academy, serving beverages, fresh sandwiches, salads, pastries, and light snacks.",
    compact: true,
  },
  {
    id: 'the-polo-lounge',
    name: 'The Polo Lounge',
    contact: '17725000',
    location: 'Manama',
    description: 'Vibrant gastro-cafe at the Palace Hotel offering classic gastro-pub dishes.',
    compact: true,
  },
  {
    id: 'terrazza-bistro',
    name: 'Terrazza Bistro',
    contact: '17360000',
    location: 'Juffair',
    description:
      'Poolside bistro at the K Hotel serving fresh salads, pasta, light sandwiches, snacks, and Mediterranean plates.',
    compact: true,
  },
  {
    id: 'zodiac-lounge',
    name: 'Zodiac Lounge',
    contact: '17565888',
    location: 'Seef',
    description:
      'Comfortable and cozy lounge ideal for relaxing and catching up with friends over drinks and music.',
    compact: true,
  },
  {
    id: 'tgi-friday',
    name: 'TGI Friday',
    contact: '17179041',
    location: 'Juffair',
    description:
      'Casual family-friendly restaurant with a broad American menu, friendly service, and an upbeat atmosphere.',
    compact: true,
  },
  {
    id: 'trader-vics',
    name: "Trader Vic's",
    contact: '17586555',
    location: 'Seef',
    description:
      'Global island-inspired dining blending Chinese, Japanese, Polynesian, Vietnamese, Thai, French, and Californian flavors.',
    compact: true,
  },
  {
    id: 'klouds-restaurant',
    name: 'Klouds Restaurant',
    contact: '17360000',
    location: 'Manama',
    description:
      'All-day lobby-level dining at the K Hotel serving four meals a day and transitioning into a steak house in the evening.',
    compact: true,
  },
  {
    id: 'casa-mexicana',
    name: 'Casa Mexicana',
    contact: '177155221',
    location: 'Adliya',
    description:
      'Authentic Mexican dishes known for ceviche, enchiladas, and tamales inspired by Acapulco traditions.',
    compact: true,
  },
  {
    id: 'il-giardino-seef',
    name: 'il Giardino',
    contact: '17583388',
    location: 'Seef',
    description:
      'Poolside Mediterranean restaurant at Elite Seef Residence & Hotel featuring contemporary Spanish-designed interiors.',
    compact: true,
  },
  {
    id: 'skywalk-cafe',
    name: 'Skywalk Cafe',
    contact: '17363999',
    location: 'Manama',
    description:
      'Cozy, stylish cafe restaurant on the ground floor of the Marriott Executive Apartments serving international and Mediterranean inspired dishes for breakfast, lunch, and dinner with friendly service.',
    compact: true,
  },
];

export interface ClassifiedItem {
  id: string;
  image: string;
  category: string;
  title: string;
  fullDescription: string;
}

export const CLASSIFIED_ITEMS: ClassifiedItem[] = [
  {
    id: 'cl-1',
    image: '/assets/mib/classified_1.png',
    category: 'BEDROOM FURNITURE...',
    title: 'Used Dressing table and tv...',
    fullDescription: 'Gently used white dressing table with matching oval mirror and glass top.',
  },
  {
    id: 'cl-2',
    image: '/assets/mib/classified_2.png',
    category: 'SMART SAMSUNG TV',
    title: 'Samsung Smart TV works 1080p',
    fullDescription: 'Samsung Smart TV in working condition with clear 1080p display.',
  },
  {
    id: 'cl-3',
    image: '/assets/mib/classified_3.png',
    category: 'NEET GUIDES & CBSE...',
    title: 'Neet guides for bio, chem and...',
    fullDescription: 'Study guides for Biology, Chemistry, and exam preparation in good condition.',
  },
  {
    id: 'cl-4',
    image: '/assets/mib/classified_4.png',
    category: 'BOOKS FOR IGCSE & A...',
    title: 'French books for IGCSE Bio,...',
    fullDescription: 'Pre-loved IGCSE and A-Level French and Biology textbooks ready for a new student.',
  },
];

export interface ArticleCardItem {
  id: string;
  image: string;
  title: string;
  excerpt: string;
  fullText: string;
  accentColor: string;
}

export const ARTICLE_CARDS: ArticleCardItem[] = [
  {
    id: 'art-1',
    image: '/assets/mib/article_1.png',
    title: 'ASK THE DOCTOR',
    excerpt:
      'Ask the doctor is a completely free service to all our Mums in Bahrain members. You can ask our network of doctors any health related questions.',
    fullText:
      'Ask the doctor is a completely free service to all our Mums in Bahrain members. You can ask our network of doctors any health related questions confidentially through the community expert corner.',
    accentColor: '#18aea4',
  },
  {
    id: 'art-2',
    image: '/assets/mib/article_2.png',
    title: 'BIRTH CERTIFICATE',
    excerpt:
      'A birth certificate is often needed for satisfying guidelines for proving birth, age, name, parentage and place of birth. Follow the steps outlined in this article to acquire a certificate.',
    fullText:
      'A birth certificate is often needed for satisfying guidelines for proving birth, age, name, parentage and place of birth. Prepare hospital notification records, parent ID copies, and marriage certificate documentation before applying.',
    accentColor: '#75a428',
  },
  {
    id: 'art-3',
    image: '/assets/mib/article_3.png',
    title: 'PREPARING FOR NEW SCHOOL YEAR',
    excerpt:
      'The start of the new year, or joining a new school after a relocation, can be a daunting prospect for both children and parents.',
    fullText:
      'The start of the new year, or joining a new school after a relocation, can be a daunting prospect for both children and parents. Gradually re-establishing bedtime routines and touring the campus ahead of day one helps families settle comfortably.',
    accentColor: '#f15d0b',
  },
  {
    id: 'art-4',
    image: '/assets/mib/article_4.png',
    title: 'MOVING TO BAHRAIN',
    excerpt:
      "Moving to a new country is an exciting but daunting prospect. We've put together information to help you both before & during your move to Bahrain",
    fullText:
      "Moving to a new country is an exciting but daunting prospect. We've put together information to help you both before & during your move to Bahrain, from residential areas and schools to everyday essentials.",
    accentColor: '#18aea4',
  },
];

export const FOOTER_COLUMNS = {
  col1: [
    {
      heading: 'ABOUT BAHRAIN',
      links: ['Visiting Bahrain', 'Residential Areas in Bahrain', 'Family Clubs', 'Public Holidays Bahrain'],
    },
    {
      heading: 'BEAUTY',
      links: ['Healthy Recipes', 'Fitness', 'Nutritions', 'Massage And Spa'],
    },
  ],
  col1Bottom: 'EVENTS',
  col2: [
    {
      heading: 'EDUCATION',
      links: ['Schools', 'Back To School', "Children's Furniture", 'Learning Resources'],
    },
    {
      heading: 'PARENTING',
      links: ['Baby Shops', 'Real Life Stories', 'Mothercare', 'Online Consultations'],
    },
  ],
  col2Bottom: 'BRUNCHES IN BAHRAIN',
  col3: [
    {
      heading: 'PURPLE CLUB',
      links: ['What Is Purple Card', 'Where To Use', 'Where To Buy', 'Purple Card Offers'],
    },
    {
      heading: 'EXPERT CORNER',
      links: ['Ask A Doctor', 'Relationship Consultant', 'Family Therapist', 'Life Coaching'],
    },
  ],
  col3Bottom: 'MUMS IN BUSINESS',
  col4Primary: [
    'Baby Essentials',
    "Children's Books",
    'Gifts Shops',
    'Toys&Games Shops',
    'Summer Camps Bahrain',
    'Movie Timings',
    'Activity Centers',
    'Family Clubs',
    'Aziza Birds Kingdom',
    'Real Estate Agency',
  ],
  col4Secondary: ['Charities', 'Removal Companies', 'Birthday Venues'],
};
