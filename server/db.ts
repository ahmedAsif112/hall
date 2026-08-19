import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import {
  EventItem,
  DecorationItem,
  MenuPackage,
  Inquiry,
  Testimonial,
  SiteSettings,
  MediaItem,
  AdminUser,
} from '../src/types';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

export interface DatabaseSchema {
  admin: {
    id: string;
    email: string;
    name: string;
    passwordHash: string;
    role: 'SuperAdmin' | 'EventCoordinator';
  };
  settings: SiteSettings;
  events: EventItem[];
  decorations: DecorationItem[];
  menus: MenuPackage[];
  inquiries: Inquiry[];
  testimonials: Testimonial[];
  media: MediaItem[];
}

const DEFAULT_SETTINGS: SiteSettings = {
  venueName: 'Al-Miraj Grand Marquee & Palace',
  tagline: 'Where Royal Traditions Meet Modern Opulence',
  whatsappNumber: '+923001234567',
  contactPhone: '+92 42 35789000',
  contactEmail: 'bookings@almirajmarquee.com',
  address: 'Main Boulevard, Gulberg III / Express Highway, Lahore, Pakistan',
  city: 'Lahore, Pakistan',
  googleMapsUrl: 'https://maps.google.com/?q=Al-Miraj+Grand+Marquee+Lahore',
  currencySymbol: 'Rs.',
  currencyCode: 'PKR',
  taxRatePercentage: 5,
  serviceChargePercentage: 0,
  instagramUrl: 'https://instagram.com/almirajmarquees',
  facebookUrl: 'https://facebook.com/almirajmarquees',
  tiktokUrl: 'https://tiktok.com/@almirajmarquees',
  aboutText:
    'Al-Miraj Grand Marquee & Palace is Pakistan’s foremost luxury wedding and banquet destination. Featuring column-free architectural grandeur, imported crystal chandeliers, central climate control, dedicated royal bridal suites, and world-class live culinary stations, we turn dream celebrations into timeless royal memories.',
  halls: [
    {
      id: 'hall-imperial',
      name: 'The Imperial Grand Hall',
      capacity: '600 - 1500 Guests',
      minGuests: 500,
      maxGuests: 1500,
      baseRent: 350000,
      image:
        'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80',
      features: [
        'Massive 30ft high column-free ceiling',
        'Imported Bohemian crystal chandeliers',
        'Dedicated VIP entry with red carpet lounge',
        'State-of-the-art acoustic sound & dynamic truss lighting',
        'Separate VIP Family Section & Private Bridal Suite',
      ],
    },
    {
      id: 'hall-crystal',
      name: 'The Crystal Ballroom',
      capacity: '250 - 600 Guests',
      minGuests: 250,
      maxGuests: 600,
      baseRent: 250000,
      image:
        'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
      features: [
        'Intimate luxury setting with mirror accents',
        'Dedicated stage backdrop trussing',
        'Complete surround audio and intelligent lighting',
        'Direct access to bridal suite and green rooms',
        'Ideal for Barat, Walima, and High-End Receptions',
      ],
    },
    {
      id: 'hall-mughal',
      name: 'Royal Mughal Lawn & Marquee',
      capacity: '300 - 1000 Guests',
      minGuests: 300,
      maxGuests: 1000,
      baseRent: 280000,
      image:
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80',
      features: [
        'Lush landscaped gardens with fairy-light canopy',
        'Water fountain illuminated entrance walkway',
        'Outdoor live BBQ grill & Tandoor display arena',
        'Perfect for Mehndi celebrations, Qawwali nights, and Barat',
        'Weather-proof retractable silk canopy structure',
      ],
    },
  ],
  whyChooseUs: [
    {
      title: 'Grand Architecture & Opulence',
      description:
        'Spacious column-free banquets with 30ft ceilings, Austrian crystal chandeliers, and lavish carpeted floors.',
      icon: 'Crown',
    },
    {
      title: '5-Star Master Chefs & Mughlai Feasts',
      description:
        'Renowned executive chefs serving royal Mutton Dumba Karahi, fragrant Zafrani Biryani, sizzling live BBQ, and gourmet desserts.',
      icon: 'UtensilsCrossed',
    },
    {
      title: 'Complete Uninterrupted Comfort',
      description:
        'Multi-ton central AC/heating with 100% heavy-duty dual industrial generator backup so your celebration never skips a beat.',
      icon: 'ShieldCheck',
    },
    {
      title: '1500+ Capacity Valet & Dedicated Suites',
      description:
        'Spacious secure parking with computerized valet management and fully furnished air-conditioned VIP bridal dressing suites.',
      icon: 'Car',
    },
  ],
};

const SEED_DECORATIONS: DecorationItem[] = [
  {
    id: 'decor-royal-gold',
    name: 'The Royal Mughal Gold & Emerald Stage',
    category: 'Stage',
    description:
      'Opulent gilded gold arches with fresh imported white hydrangeas, baby’s breath, deep emerald velour seating, and cascading crystal chandeliers.',
    images: [
      'https://images.unsplash.com/photo-1545232979-fbf68fe9b1af?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    ],
    price: 180000,
    packageName: 'Imperial Royal Setup',
    active: true,
    featured: true,
    features: [
      '32ft wide hand-carved floral backdrop',
      'Emerald & Gold velvet royal sofa set',
      'Warm amber floor uplighting & stage spots',
      'Imported crystal candelabras and gold pedestals',
    ],
    createdAt: '2026-01-10T10:00:00.000Z',
  },
  {
    id: 'decor-ivory-blossom',
    name: 'Enchanted Ivory Floral Tunnel & Walkway',
    category: 'Floral Tunnel',
    description:
      'A breathtaking 60ft covered entry tunnel adorned with thousands of cascading white wisterias, blooming roses, hanging glass globes with fairy lights.',
    images: [
      'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=80',
    ],
    price: 135000,
    packageName: 'Grand Entrance Masterpiece',
    active: true,
    featured: true,
    features: [
      '60-foot length floral canopy structure',
      'Dimmable warm string lights & hanging glass orbs',
      'Mirror-finish polished aisle runner',
      'Cold-pyro firework sparker mounting zones',
    ],
    createdAt: '2026-01-12T10:00:00.000Z',
  },
  {
    id: 'decor-mehndi-shehnai',
    name: 'Vibrant Shehnai & Marigold Mehndi Extravaganza',
    category: 'Traditional Royal',
    description:
      'Vibrant celebration setup with mustard marigolds, fuchsia drapery, traditional brass lanterns, multi-colored low diwan seating, and fairy-lit umbrella structures.',
    images: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
    ],
    price: 150000,
    packageName: 'Festive Mehndi Magic',
    active: true,
    featured: true,
    features: [
      'Marigold flower walls & hanging tassels',
      'Colorful silk cushions & low Moroccan ottomans',
      'Customized dance floor with LED matrix border',
      'Traditional Dholki & Mehndi stage swing (Jhoola)',
    ],
    createdAt: '2026-01-15T10:00:00.000Z',
  },
  {
    id: 'decor-minimal-crystal',
    name: 'Modern Mirror & Crystal Symphony Walima Setup',
    category: 'Modern Luxury',
    description:
      'Ultra-contemporary minimalist aesthetics with reflective glass tabletops, geometric gold framing, pastel blush orchids, and ambient architectural wash lights.',
    images: [
      'https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522413452208-996ff3f3e740?auto=format&fit=crop&w=1000&q=80',
    ],
    price: 195000,
    packageName: 'Modern Opulence',
    active: true,
    featured: false,
    features: [
      'High-gloss acrylic reflective stage platform',
      'Floating floral centerpieces with tall glass flutes',
      'Full computerized moving head beam lighting',
      'Custom monograms & laser-cut couple initials',
    ],
    createdAt: '2026-01-20T10:00:00.000Z',
  },
  {
    id: 'decor-grand-tables',
    name: 'Royal Banquet Table Setting & Centerpieces',
    category: 'Tables & Seating',
    description:
      'Custom damask table linens, gold chiavari chairs with satin sashes, fine porcelain dinnerware, crystal water goblets, and fresh floral candelabras on every table.',
    images: [
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=80',
    ],
    price: 85000,
    packageName: 'Table Elegance Suite',
    active: true,
    featured: false,
    features: [
      'Gold Chiavari chairs with padded cushions',
      'Tall crystal candelabras with fresh rose wreaths',
      'Personalized embossed menu cards at each seat',
      'Velvet table runners in burgundy or emerald',
    ],
    createdAt: '2026-01-22T10:00:00.000Z',
  },
];

const SEED_MENUS: MenuPackage[] = [
  {
    id: 'menu-imperial-royal',
    name: 'The Imperial Royal Feast (Signature 12-Course)',
    tagline: 'The ultimate royal Pakistani banquet experience with live tandoors and premium mutton specialties.',
    pricePerPerson: 3600,
    minGuests: 250,
    description:
      'Designed for grand Barats and prestigious receptions. Features tender Mutton Dum Pukht, Special Zafrani Biryani, Sizzling Seekh Kababs, and signature desserts.',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
    isPopular: true,
    active: true,
    categories: [
      {
        name: 'Welcome Drinks & Starters',
        items: [
          {
            id: 'item-1',
            name: 'Fresh Mint Margarita & Royal Rooh Afza',
            category: 'Welcome Drinks',
            description: 'Refreshing chilled welcome drinks served in crystal flutes upon guest arrival.',
            dietary: 'Veg',
          },
          {
            id: 'item-2',
            name: 'Crispy Finger Fish with Tartar Sauce',
            category: 'Starters',
            description: 'Fresh fillet crumbed to golden crisp perfection.',
            dietary: 'Non-Veg',
          },
          {
            id: 'item-3',
            name: 'Chicken Reshmi Kabab',
            category: 'Starters',
            description: 'Melt-in-mouth marinated chicken skewers grilled on live charcoals.',
            dietary: 'Non-Veg',
          },
        ],
      },
      {
        name: 'Royal Mughlai Main Courses',
        items: [
          {
            id: 'item-4',
            name: 'Special Mutton Dumba Karahi (Desi Ghee)',
            category: 'Main Course',
            description: 'Fresh mountain goat prepared in pure desi ghee, crushed black pepper, and ginger.',
            dietary: 'Mughlai Specialty',
            isPopular: true,
          },
          {
            id: 'item-5',
            name: 'Chicken White Makhani Handi',
            category: 'Main Course',
            description: 'Boneless chicken cubes simmered in rich cashew cream and fresh dairy butter.',
            dietary: 'Non-Veg',
          },
          {
            id: 'item-6',
            name: 'Special Mutton Zafrani Pulao / Biryani',
            category: 'Rice',
            description: 'Aged long-grain Basmati steamed with saffron, whole aromatic spices, and tender mutton chunks.',
            dietary: 'Mughlai Specialty',
            isPopular: true,
          },
          {
            id: 'item-7',
            name: 'Palak Paneer with Butter Tadka',
            category: 'Main Course',
            description: 'Pureed spinach cooked with golden cottage cheese cubes and garlic tadka.',
            dietary: 'Veg',
          },
        ],
      },
      {
        name: 'Live Tandoor & Fresh Salads',
        items: [
          {
            id: 'item-8',
            name: 'Assorted Fresh Tandoori Naan & Roghani Naan',
            category: 'Breads',
            description: 'Hot out of the clay oven sesame Roghani, Garlic Naan, and Kalonji Kulcha.',
            dietary: 'Veg',
          },
          {
            id: 'item-9',
            name: 'Gourmet Salad Bar & Zeera Raita',
            category: 'Salads',
            description: 'Russian salad, fresh Kachumber, beetroot slices, and roasted cumin yogurt dip.',
            dietary: 'Veg',
          },
        ],
      },
      {
        name: 'Royal Sweets & Traditional Beverages',
        items: [
          {
            id: 'item-10',
            name: 'Hot Zafrani Gulab Jamun & Shahi Tukray',
            category: 'Desserts',
            description: 'Warm syrup-soaked dumplings and traditional royal cardamom bread pudding.',
            dietary: 'Sweet',
          },
          {
            id: 'item-11',
            name: 'Special Matka Kulfi with Falooda & Rabri',
            category: 'Desserts',
            description: 'Traditional slow-cooked thick milk kulfi topped with pistachio and rose falooda.',
            dietary: 'Sweet',
            isPopular: true,
          },
          {
            id: 'item-12',
            name: 'Traditional Kashmiri Pink Chai with Crushed Almonds',
            category: 'Beverages',
            description: 'Authentic brewing with sea salt, rich milk cream, and slivered pistachios.',
            dietary: 'Veg',
          },
        ],
      },
    ],
    createdAt: '2026-01-01T10:00:00.000Z',
  },
  {
    id: 'menu-walima-executive',
    name: 'The Executive Walima Banquet (10-Course)',
    tagline: 'Sophisticated flavors curated specially for Walima receptions and family celebrations.',
    pricePerPerson: 2950,
    minGuests: 200,
    description:
      'A refined, balanced menu featuring succulent Chicken Steam Roast, Mutton Qorma, Chicken Biryani, and French pastries alongside classic desserts.',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    isPopular: false,
    active: true,
    categories: [
      {
        name: 'Welcome & Starters',
        items: [
          {
            id: 'w-item-1',
            name: 'Peach Bellini Mocktail & Fresh Lemonade',
            category: 'Welcome Drinks',
            description: 'Chilled refreshing mocktails upon arrival.',
            dietary: 'Veg',
          },
          {
            id: 'w-item-2',
            name: 'Chicken Drumsticks & Fried Wontons',
            category: 'Starters',
            description: 'Crisp seasoned appetizers with sweet chili sauce.',
            dietary: 'Non-Veg',
          },
        ],
      },
      {
        name: 'Banquet Main Course',
        items: [
          {
            id: 'w-item-3',
            name: 'Shahi Mutton Badami Qorma',
            category: 'Main Course',
            description: 'Traditional Mughlai mutton curry cooked with ground almond paste and saffron.',
            dietary: 'Mughlai Specialty',
          },
          {
            id: 'w-item-4',
            name: 'Lahori Chicken Chargha Steam Roast',
            category: 'Main Course',
            description: 'Whole spiced marinated chicken steamed and lightly fried to perfection.',
            dietary: 'Non-Veg',
          },
          {
            id: 'w-item-5',
            name: 'Sindhi Dum Biryani',
            category: 'Rice',
            description: 'Layered aromatic basmati with chicken, potatoes, and prunes.',
            dietary: 'Non-Veg',
          },
          {
            id: 'w-item-6',
            name: 'Fresh Roghani Naan & Kandhari Naan',
            category: 'Breads',
            description: 'Freshly baked breads from live clay ovens.',
            dietary: 'Veg',
          },
        ],
      },
      {
        name: 'Desserts & Beverages',
        items: [
          {
            id: 'w-item-7',
            name: 'Special Gajar Ka Halwa (Desi Ghee)',
            category: 'Desserts',
            description: 'Slow-simmered red carrots with khoya and silver warq.',
            dietary: 'Sweet',
          },
          {
            id: 'w-item-8',
            name: 'Vanilla & Belgian Chocolate Ice Cream',
            category: 'Desserts',
            description: 'Served with hot fudge and wafer sticks.',
            dietary: 'Sweet',
          },
          {
            id: 'w-item-9',
            name: 'Green Cardamom Tea / Doodh Patti',
            category: 'Beverages',
            description: 'Freshly brewed aromatic tea.',
            dietary: 'Veg',
          },
        ],
      },
    ],
    createdAt: '2026-01-05T10:00:00.000Z',
  },
  {
    id: 'menu-mehndi-shehnai',
    name: 'Shehnai Festive Mehndi Gala Buffet',
    tagline: 'Vibrant street foods, sizzling live BBQ stations, Puri Halwa, and chaat bars.',
    pricePerPerson: 2600,
    minGuests: 150,
    description:
      'High-energy interactive live food stations perfect for musical nights, Mehndi, Dholki, and pre-wedding festivities.',
    image:
      'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=1000&q=80',
    isPopular: true,
    active: true,
    categories: [
      {
        name: 'Live Street & Chaat Stations',
        items: [
          {
            id: 'm-item-1',
            name: 'Live Gol Gappa (Pani Puri) & Dahi Bhalla Station',
            category: 'Live Food',
            description: 'Crisp puris with 4 varieties of flavored spiced waters and creamy sweet curd vadas.',
            dietary: 'Veg',
            isPopular: true,
          },
          {
            id: 'm-item-2',
            name: 'Live Samosa Chaat & Papri Chaat Bar',
            category: 'Live Food',
            description: 'Tangy tamarind, mint chutneys, and spiced chickpeas.',
            dietary: 'Veg',
          },
        ],
      },
      {
        name: 'Live BBQ & Grills',
        items: [
          {
            id: 'm-item-3',
            name: 'Live Chicken Tikka Boti & Malai Boti',
            category: 'BBQ',
            description: 'Hot skewers straight from glowing coals to plate.',
            dietary: 'Non-Veg',
          },
          {
            id: 'm-item-4',
            name: 'Beef Bihari Kabab & Puri Parathas',
            category: 'BBQ',
            description: 'Paper-thin marinated beef strips with flaky fried parathas.',
            dietary: 'Non-Veg',
          },
          {
            id: 'm-item-5',
            name: 'Special Chicken Yakhni Pulao',
            category: 'Rice',
            description: 'Delicate broth-infused basmati rice.',
            dietary: 'Non-Veg',
          },
        ],
      },
      {
        name: 'Desserts & Refreshments',
        items: [
          {
            id: 'm-item-6',
            name: 'Live Hot Jalebi Station (Desi Ghee)',
            category: 'Desserts',
            description: 'Crispy hot spiral sweets fried live in front of guests.',
            dietary: 'Sweet',
            isPopular: true,
          },
          {
            id: 'm-item-7',
            name: 'Peshawari Kahwa with Saffron & Cinnamon',
            category: 'Beverages',
            description: 'Digestive soothing herbal tea with crystal sugar candy.',
            dietary: 'Veg',
          },
        ],
      },
    ],
    createdAt: '2026-01-08T10:00:00.000Z',
  },
];

const SEED_EVENTS: EventItem[] = [
  {
    id: 'event-hamza-ayesha-barat',
    title: 'Hamza & Ayesha’s Royal Barat Gala',
    category: 'Barat',
    date: '2026-02-14',
    guestCount: 950,
    hallName: 'The Imperial Grand Hall',
    description:
      'A fairytale celebration featuring a 32ft gold floral stage, red-carpet royal groom arrival with bagpipe fanfare, 12-course Imperial buffet, and cold-firework entrance.',
    coverImage:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1545232979-fbf68fe9b1af?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=80',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    featured: true,
    published: true,
    decorThemeUsed: 'The Royal Mughal Gold & Emerald Stage',
    menuPackageUsed: 'The Imperial Royal Feast (Signature 12-Course)',
    createdAt: '2026-02-15T12:00:00.000Z',
  },
  {
    id: 'event-zainab-bilal-walima',
    title: 'Zainab & Bilal’s Crystal Symphony Walima',
    category: 'Walima',
    date: '2026-01-28',
    guestCount: 650,
    hallName: 'The Crystal Ballroom',
    description:
      'An exquisite evening of contemporary romance with reflective glass tables, pastel blush floral arrangements, moving-head ambient lighting, and gourmet Mughlai dining.',
    coverImage:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522413452208-996ff3f3e740?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    ],
    featured: true,
    published: true,
    decorThemeUsed: 'Modern Mirror & Crystal Symphony Walima Setup',
    menuPackageUsed: 'The Executive Walima Banquet (10-Course)',
    createdAt: '2026-01-30T14:00:00.000Z',
  },
  {
    id: 'event-shehnai-mehndi-night',
    title: 'Sahar & Daniyal’s Magical Marigold Mehndi',
    category: 'Mehndi',
    date: '2026-01-18',
    guestCount: 500,
    hallName: 'Royal Mughal Lawn & Marquee',
    description:
      'A pulsating celebration under the starlit Mughal lawn with vibrant marigolds, live Dhol performers, interactive Chaat and Jalebi stations, and an electrifying dance floor.',
    coverImage:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=1000&q=80',
    ],
    featured: true,
    published: true,
    decorThemeUsed: 'Vibrant Shehnai & Marigold Mehndi Extravaganza',
    menuPackageUsed: 'Shehnai Festive Mehndi Gala Buffet',
    createdAt: '2026-01-20T10:00:00.000Z',
  },
  {
    id: 'event-corporate-annual-gala',
    title: 'Systems Ltd Annual Excellence Gala & Awards',
    category: 'Corporate',
    date: '2026-01-05',
    guestCount: 800,
    hallName: 'The Imperial Grand Hall',
    description:
      'A premier corporate gathering with twin high-definition LED stages, customized keynote podiums, 8-course executive dinner, and smooth valet coordination for 350+ executive vehicles.',
    coverImage:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80',
    ],
    featured: false,
    published: true,
    createdAt: '2026-01-07T08:00:00.000Z',
  },
];

const SEED_INQUIRIES: Inquiry[] = [
  {
    id: 'inq-101',
    refNumber: 'ALM-2026-8891',
    clientName: 'Barrister Tariq Mehmood',
    clientPhone: '+923214567890',
    clientEmail: 'tariq.mehmood@legalchambers.pk',
    eventType: 'Barat',
    eventDate: '2026-11-20',
    timeSlot: 'Dinner (7:30 PM - 11:30 PM)',
    guestCount: 850,
    hallName: 'The Imperial Grand Hall',
    decorationId: 'decor-royal-gold',
    decorationName: 'The Royal Mughal Gold & Emerald Stage',
    menuId: 'menu-imperial-royal',
    menuName: 'The Imperial Royal Feast (Signature 12-Course)',
    customMenuDishes: [
      'Special Mutton Dumba Karahi (Desi Ghee)',
      'Chicken Reshmi Kabab',
      'Special Mutton Zafrani Pulao / Biryani',
      'Hot Zafrani Gulab Jamun & Shahi Tukray',
    ],
    selectedAddons: [
      'Cold Firework Pyrotechnics Entry',
      'VIP Bridal Dressing Suite',
      'Valet Parking Staff & Coordination',
    ],
    estimatedTotal: 3410000,
    additionalNotes: 'Need 12 VIP sofa lounges in front of the main stage for senior family members.',
    status: 'New',
    createdAt: '2026-02-16T14:30:00.000Z',
    updatedAt: '2026-02-16T14:30:00.000Z',
  },
  {
    id: 'inq-102',
    refNumber: 'ALM-2026-8842',
    clientName: 'Dr. Sameera Khan',
    clientPhone: '+923009876543',
    clientEmail: 'sameera.khan@gmail.com',
    eventType: 'Walima',
    eventDate: '2026-10-15',
    timeSlot: 'Dinner (7:30 PM - 11:30 PM)',
    guestCount: 450,
    hallName: 'The Crystal Ballroom',
    decorationId: 'decor-minimal-crystal',
    decorationName: 'Modern Mirror & Crystal Symphony Walima Setup',
    menuId: 'menu-walima-executive',
    menuName: 'The Executive Walima Banquet (10-Course)',
    estimatedTotal: 1577500,
    additionalNotes: 'Requested special acoustic setup for live string quartet performance.',
    status: 'Contacted',
    adminNotes: 'Coordinator Ali called client on Feb 15. Sent revised quotation with sound technician charges.',
    createdAt: '2026-02-14T09:15:00.000Z',
    updatedAt: '2026-02-15T11:00:00.000Z',
  },
  {
    id: 'inq-103',
    refNumber: 'ALM-2026-8790',
    clientName: 'Chaudhry Waqas Anwar',
    clientPhone: '+923334123987',
    eventType: 'Mehndi',
    eventDate: '2026-09-05',
    timeSlot: 'Dinner (7:30 PM - 11:30 PM)',
    guestCount: 600,
    hallName: 'Royal Mughal Lawn & Marquee',
    decorationId: 'decor-mehndi-shehnai',
    decorationName: 'Vibrant Shehnai & Marigold Mehndi Extravaganza',
    menuId: 'menu-mehndi-shehnai',
    menuName: 'Shehnai Festive Mehndi Gala Buffet',
    estimatedTotal: 1990000,
    status: 'Confirmed',
    adminNotes: 'Advance token payment of Rs. 500,000 received. Date locked in hall calendar.',
    createdAt: '2026-02-10T16:00:00.000Z',
    updatedAt: '2026-02-12T10:00:00.000Z',
  },
];

const SEED_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'Farhan & Maham Siddiqui',
    eventTitle: 'Barat Ceremony in Imperial Hall',
    rating: 5,
    comment:
      'Words cannot describe how breathtaking the setup was! The mutton dumba karahi was cooked to perfection and all 900 guests were handled with seamless VIP valet service. Truly the top marquee in Lahore.',
    date: 'February 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    published: true,
  },
  {
    id: 'test-2',
    clientName: 'Dr. Asim & Dr. Rabia',
    eventTitle: 'Walima Reception in Crystal Ballroom',
    rating: 5,
    comment:
      'The crystal chandelier ambience and stage aesthetics looked like something straight out of a royal magazine. The management team took care of every single minute detail.',
    date: 'January 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    published: true,
  },
  {
    id: 'test-3',
    clientName: 'Chaudhry Munir Ahmad',
    eventTitle: 'Mehndi Gala in Mughal Lawn',
    rating: 5,
    comment:
      'The live Jalebi, Chaat stations and open-air BBQ grill under the fairy lights were the highlight of the night. Every guest praised the hospitality and food quality.',
    date: 'January 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    published: true,
  },
];

const SEED_MEDIA: MediaItem[] = [
  {
    id: 'media-1',
    title: 'Imperial Hall Chandelier View',
    url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    category: 'Hall Architecture',
    uploadedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'media-2',
    title: 'Emerald Gold Stage Decor',
    url: 'https://images.unsplash.com/photo-1545232979-fbf68fe9b1af?auto=format&fit=crop&w=1000&q=80',
    type: 'image',
    category: 'Stages',
    uploadedAt: '2026-01-02T00:00:00.000Z',
  },
  {
    id: 'media-3',
    title: 'Enchanted Wisteria Tunnel',
    url: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1000&q=80',
    type: 'image',
    category: 'Entrances',
    uploadedAt: '2026-01-03T00:00:00.000Z',
  },
  {
    id: 'media-4',
    title: 'Sizzling Live BBQ Feast',
    url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
    type: 'image',
    category: 'Catering',
    uploadedAt: '2026-01-04T00:00:00.000Z',
  },
  {
    id: 'media-5',
    title: 'Fairy Lit Garden Lawn',
    url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80',
    type: 'image',
    category: 'Lawns',
    uploadedAt: '2026-01-05T00:00:00.000Z',
  },
];

class DatabaseManager {
  private data: DatabaseSchema;

  constructor() {
    this.ensureDataDir();
    this.data = this.loadOrSeed();
  }

  private ensureDataDir() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  }

  private loadOrSeed(): DatabaseSchema {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        if (parsed && parsed.admin && parsed.events) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not read existing database, seeding fresh data:', e);
    }

    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync('admin123', salt);

    const initialDb: DatabaseSchema = {
      admin: {
        id: 'admin-master-01',
        email: 'admin@almiraj.com',
        name: 'Chief Event Director',
        passwordHash: passwordHash,
        role: 'SuperAdmin',
      },
      settings: DEFAULT_SETTINGS,
      events: SEED_EVENTS,
      decorations: SEED_DECORATIONS,
      menus: SEED_MENUS,
      inquiries: SEED_INQUIRIES,
      testimonials: SEED_TESTIMONIALS,
      media: SEED_MEDIA,
    };

    this.save(initialDb);
    return initialDb;
  }

  private save(dataToSave?: DatabaseSchema) {
    try {
      this.ensureDataDir();
      fs.writeFileSync(DB_FILE, JSON.stringify(dataToSave || this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to write database to disk:', err);
    }
  }

  public getAdmin() {
    return this.data.admin;
  }

  public updateAdmin(updates: Partial<DatabaseSchema['admin']>) {
    this.data.admin = { ...this.data.admin, ...updates };
    this.save();
    return this.data.admin;
  }

  public getSettings(): SiteSettings {
    return this.data.settings;
  }

  public updateSettings(updates: Partial<SiteSettings>): SiteSettings {
    this.data.settings = { ...this.data.settings, ...updates };
    this.save();
    return this.data.settings;
  }

  // Events
  public getEvents(filter?: { category?: string; publishedOnly?: boolean }): EventItem[] {
    let list = [...this.data.events];
    if (filter?.publishedOnly) {
      list = list.filter((e) => e.published);
    }
    if (filter?.category && filter.category !== 'All') {
      list = list.filter((e) => e.category === filter.category);
    }
    return list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  public getEventById(id: string): EventItem | undefined {
    return this.data.events.find((e) => e.id === id);
  }

  public createEvent(event: Omit<EventItem, 'id' | 'createdAt'>): EventItem {
    const newEvent: EventItem = {
      ...event,
      id: `event-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      createdAt: new Date().toISOString(),
    };
    this.data.events.unshift(newEvent);
    this.save();
    return newEvent;
  }

  public updateEvent(id: string, updates: Partial<EventItem>): EventItem | null {
    const idx = this.data.events.findIndex((e) => e.id === id);
    if (idx === -1) return null;
    this.data.events[idx] = { ...this.data.events[idx], ...updates };
    this.save();
    return this.data.events[idx];
  }

  public deleteEvent(id: string): boolean {
    const before = this.data.events.length;
    this.data.events = this.data.events.filter((e) => e.id !== id);
    if (this.data.events.length !== before) {
      this.save();
      return true;
    }
    return false;
  }

  // Decorations
  public getDecorations(filter?: { category?: string; activeOnly?: boolean }): DecorationItem[] {
    let list = [...this.data.decorations];
    if (filter?.activeOnly) {
      list = list.filter((d) => d.active);
    }
    if (filter?.category && filter.category !== 'All') {
      list = list.filter((d) => d.category === filter.category);
    }
    return list;
  }

  public getDecorationById(id: string): DecorationItem | undefined {
    return this.data.decorations.find((d) => d.id === id);
  }

  public createDecoration(decor: Omit<DecorationItem, 'id' | 'createdAt'>): DecorationItem {
    const newDecor: DecorationItem = {
      ...decor,
      id: `decor-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      createdAt: new Date().toISOString(),
    };
    this.data.decorations.push(newDecor);
    this.save();
    return newDecor;
  }

  public updateDecoration(id: string, updates: Partial<DecorationItem>): DecorationItem | null {
    const idx = this.data.decorations.findIndex((d) => d.id === id);
    if (idx === -1) return null;
    this.data.decorations[idx] = { ...this.data.decorations[idx], ...updates };
    this.save();
    return this.data.decorations[idx];
  }

  public deleteDecoration(id: string): boolean {
    const before = this.data.decorations.length;
    this.data.decorations = this.data.decorations.filter((d) => d.id !== id);
    if (this.data.decorations.length !== before) {
      this.save();
      return true;
    }
    return false;
  }

  // Menus
  public getMenus(activeOnly = false): MenuPackage[] {
    let list = [...this.data.menus];
    if (activeOnly) {
      list = list.filter((m) => m.active);
    }
    return list;
  }

  public getMenuById(id: string): MenuPackage | undefined {
    return this.data.menus.find((m) => m.id === id);
  }

  public createMenu(menu: Omit<MenuPackage, 'id' | 'createdAt'>): MenuPackage {
    const newMenu: MenuPackage = {
      ...menu,
      id: `menu-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      createdAt: new Date().toISOString(),
    };
    this.data.menus.push(newMenu);
    this.save();
    return newMenu;
  }

  public updateMenu(id: string, updates: Partial<MenuPackage>): MenuPackage | null {
    const idx = this.data.menus.findIndex((m) => m.id === id);
    if (idx === -1) return null;
    this.data.menus[idx] = { ...this.data.menus[idx], ...updates };
    this.save();
    return this.data.menus[idx];
  }

  public deleteMenu(id: string): boolean {
    const before = this.data.menus.length;
    this.data.menus = this.data.menus.filter((m) => m.id !== id);
    if (this.data.menus.length !== before) {
      this.save();
      return true;
    }
    return false;
  }

  // Inquiries
  public getInquiries(filter?: { status?: string; search?: string }): Inquiry[] {
    let list = [...this.data.inquiries];
    if (filter?.status && filter.status !== 'All') {
      list = list.filter((i) => i.status === filter.status);
    }
    if (filter?.search) {
      const q = filter.search.toLowerCase();
      list = list.filter(
        (i) =>
          i.clientName.toLowerCase().includes(q) ||
          i.clientPhone.includes(q) ||
          i.refNumber.toLowerCase().includes(q) ||
          i.eventType.toLowerCase().includes(q)
      );
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public getInquiryById(id: string): Inquiry | undefined {
    return this.data.inquiries.find((i) => i.id === id || i.refNumber === id);
  }

  public createInquiry(data: Omit<Inquiry, 'id' | 'refNumber' | 'createdAt' | 'updatedAt' | 'status'>): Inquiry {
    const year = new Date().getFullYear();
    const randomSeq = Math.floor(1000 + Math.random() * 9000);
    const refNumber = `ALM-${year}-${randomSeq}`;
    const now = new Date().toISOString();

    const newInquiry: Inquiry = {
      ...data,
      id: `inq-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      refNumber,
      status: 'New',
      createdAt: now,
      updatedAt: now,
    };

    this.data.inquiries.unshift(newInquiry);
    this.save();
    return newInquiry;
  }

  public updateInquiry(id: string, updates: Partial<Inquiry>): Inquiry | null {
    const idx = this.data.inquiries.findIndex((i) => i.id === id);
    if (idx === -1) return null;
    this.data.inquiries[idx] = {
      ...this.data.inquiries[idx],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.save();
    return this.data.inquiries[idx];
  }

  public deleteInquiry(id: string): boolean {
    const before = this.data.inquiries.length;
    this.data.inquiries = this.data.inquiries.filter((i) => i.id !== id);
    if (this.data.inquiries.length !== before) {
      this.save();
      return true;
    }
    return false;
  }

  // Testimonials
  public getTestimonials(publishedOnly = false): Testimonial[] {
    let list = [...this.data.testimonials];
    if (publishedOnly) {
      list = list.filter((t) => t.published);
    }
    return list;
  }

  public createTestimonial(t: Omit<Testimonial, 'id'>): Testimonial {
    const item: Testimonial = {
      ...t,
      id: `test-${Date.now()}`,
    };
    this.data.testimonials.push(item);
    this.save();
    return item;
  }

  public updateTestimonial(id: string, updates: Partial<Testimonial>): Testimonial | null {
    const idx = this.data.testimonials.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    this.data.testimonials[idx] = { ...this.data.testimonials[idx], ...updates };
    this.save();
    return this.data.testimonials[idx];
  }

  public deleteTestimonial(id: string): boolean {
    const before = this.data.testimonials.length;
    this.data.testimonials = this.data.testimonials.filter((t) => t.id !== id);
    if (this.data.testimonials.length !== before) {
      this.save();
      return true;
    }
    return false;
  }

  // Media
  public getMedia(category?: string): MediaItem[] {
    if (category && category !== 'All') {
      return this.data.media.filter((m) => m.category === category);
    }
    return this.data.media;
  }

  public createMedia(m: Omit<MediaItem, 'id' | 'uploadedAt'>): MediaItem {
    const item: MediaItem = {
      ...m,
      id: `media-${Date.now()}`,
      uploadedAt: new Date().toISOString(),
    };
    this.data.media.unshift(item);
    this.save();
    return item;
  }

  public deleteMedia(id: string): boolean {
    const before = this.data.media.length;
    this.data.media = this.data.media.filter((m) => m.id !== id);
    if (this.data.media.length !== before) {
      this.save();
      return true;
    }
    return false;
  }

  // Analytics Stats
  public getStats() {
    const totalEvents = this.data.events.length;
    const totalDecorations = this.data.decorations.length;
    const totalMenus = this.data.menus.length;
    const inquiries = this.data.inquiries;
    const totalInquiries = inquiries.length;
    const newInquiries = inquiries.filter((i) => i.status === 'New').length;
    const contactedInquiries = inquiries.filter((i) => i.status === 'Contacted').length;
    const confirmedInquiries = inquiries.filter((i) => i.status === 'Confirmed').length;
    const cancelledInquiries = inquiries.filter((i) => i.status === 'Cancelled').length;

    const totalPipelineValue = inquiries
      .filter((i) => i.status === 'Confirmed' || i.status === 'New' || i.status === 'Contacted')
      .reduce((sum, item) => sum + (item.estimatedTotal || 0), 0);

    const confirmedRevenue = inquiries
      .filter((i) => i.status === 'Confirmed')
      .reduce((sum, item) => sum + (item.estimatedTotal || 0), 0);

    return {
      totalEvents,
      totalDecorations,
      totalMenus,
      totalInquiries,
      newInquiries,
      contactedInquiries,
      confirmedInquiries,
      cancelledInquiries,
      totalPipelineValue,
      confirmedRevenue,
      recentInquiries: inquiries.slice(0, 5),
    };
  }
}

export const db = new DatabaseManager();
