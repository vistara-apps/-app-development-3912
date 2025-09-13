// Mock data following the specified data models

export const subscriptionTiers = [
  {
    id: 'local-essentials',
    name: 'Local Essentials',
    price: 45,
    description: 'Curated selection of everyday local favorites',
    features: [
      '4-6 locally-made products',
      'Monthly delivery',
      'Local pantry staples',
      'Free delivery'
    ],
    popular: false
  },
  {
    id: 'artisan-showcase',
    name: 'Artisan Showcase',
    price: 65,
    description: 'Premium collection of unique handcrafted items',
    features: [
      '6-8 artisan products',
      'Monthly delivery',
      'Limited edition items',
      'Maker stories included',
      'Free delivery'
    ],
    popular: true
  },
  {
    id: 'community-collector',
    name: 'Community Collector',
    price: 95,
    description: 'The ultimate local discovery experience',
    features: [
      '8-12 premium products',
      'Monthly delivery',
      'Exclusive collaborations',
      'Early access to new makers',
      'Free delivery & returns'
    ],
    popular: false
  }
];

export const featuredProducts = [
  {
    productId: 'p1',
    supplierId: 's1',
    name: 'Artisan Honey Blend',
    description: 'Raw wildflower honey from local beekeepers',
    imageUrl: '/api/placeholder/300/300',
    price: 18,
    category: 'Food & Beverage',
    inventoryCount: 25,
    supplier: {
      name: 'Golden Hive Apiaries',
      location: 'Local Valley'
    }
  },
  {
    productId: 'p2',
    supplierId: 's2',
    name: 'Handcrafted Lavender Soap',
    description: 'Natural soap made with locally-grown lavender',
    imageUrl: '/api/placeholder/300/300',
    price: 12,
    category: 'Bath & Body',
    inventoryCount: 40,
    supplier: {
      name: 'Lavender Dreams',
      location: 'Hillside Farm'
    }
  },
  {
    productId: 'p3',
    supplierId: 's3',
    name: 'Small-Batch Coffee',
    description: 'Expertly roasted single-origin coffee beans',
    imageUrl: '/api/placeholder/300/300',
    price: 22,
    category: 'Food & Beverage',
    inventoryCount: 30,
    supplier: {
      name: 'Mountain Peak Roasters',
      location: 'Downtown District'
    }
  },
  {
    productId: 'p4',
    supplierId: 's4',
    name: 'Ceramic Mug Set',
    description: 'Hand-thrown pottery mugs, set of 2',
    imageUrl: '/api/placeholder/300/300',
    price: 35,
    category: 'Home & Living',
    inventoryCount: 15,
    supplier: {
      name: 'Clay & Fire Studio',
      location: 'Arts Quarter'
    }
  }
];

export const themedBoxes = [
  {
    boxId: 'b1',
    theme: 'Cozy Evening In',
    description: 'Everything you need for a perfect night at home',
    products: ['p1', 'p2', 'p3', 'p4'],
    imageUrl: '/api/placeholder/400/300',
    status: 'available'
  },
  {
    boxId: 'b2',
    theme: 'Local Pantry Essentials',
    description: 'Stock your kitchen with local favorites',
    products: ['p1', 'p3'],
    imageUrl: '/api/placeholder/400/300',
    status: 'available'
  },
  {
    boxId: 'b3',
    theme: 'Handcrafted Gifts',
    description: 'Thoughtful presents from local artisans',
    products: ['p2', 'p4'],
    imageUrl: '/api/placeholder/400/300',
    status: 'available'
  }
];

export const suppliers = [
  {
    supplierId: 's1',
    name: 'Golden Hive Apiaries',
    contactInfo: {
      email: 'contact@goldenhive.local',
      phone: '555-0123'
    },
    productCategories: ['Food & Beverage'],
    onboardedStatus: 'APPROVED',
    location: 'Local Valley',
    description: 'Family-owned apiary producing raw, unfiltered honey'
  },
  {
    supplierId: 's2',
    name: 'Lavender Dreams',
    contactInfo: {
      email: 'hello@lavenderdreams.local',
      phone: '555-0456'
    },
    productCategories: ['Bath & Body'],
    onboardedStatus: 'APPROVED',
    location: 'Hillside Farm',
    description: 'Artisan soaps and skincare from farm-grown lavender'
  }
];