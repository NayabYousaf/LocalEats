export const CURRENT_USER = {
  id: '11111111-1111-1111-1111-111111111101',
  name: 'Ayesha',
  fullName: 'Ayesha Khan',
  email: 'ayesha@example.com',
  avatar:
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
};

export const REGISTERED_USERS = [
  {
    id: '11111111-1111-1111-1111-111111111102',
    name: 'Ahsan Ali',
    email: 'ahsan@example.com',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    badgeColor: '#2563EB'
  },
  {
    id: '11111111-1111-1111-1111-111111111103',
    name: 'Bilal Khan',
    email: 'bilal@example.com',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    badgeColor: '#EA580C'
  },
  {
    id: '11111111-1111-1111-1111-111111111104',
    name: 'Sara Ahmed',
    email: 'sara@example.com',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    badgeColor: '#16A34A'
  },
  {
    id: '11111111-1111-1111-1111-111111111105',
    name: 'Omar Farooq',
    email: 'omar@example.com',
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    badgeColor: '#7C3AED'
  }
];

export const INITIAL_PLACES = [
  {
    id: '22222222-2222-2222-2222-222222222201',
    ownerId: '11111111-1111-1111-1111-111111111101',
    isOwner: true,
    name: 'Bundu Khan Restaurant',
    cuisine: 'Pakistani • BBQ',
    city: 'Dubai',
    address: 'Al Garhoud, Near Sheikh Rashid Road, Dubai',
    rating: 4.6,
    reviewsCount: 1240,
    isFavorite: true,
    planToVisit: false,
    coordinates: { lat: 25.2425, lng: 55.3442, mapX: 43, mapY: 54 },
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
    previewThumb:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80',
    photos: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80'
    ],
    privateNote: 'Try the chicken karahi and seekh kebab. Great place for family dinner.'
  },
  {
    id: '22222222-2222-2222-2222-222222222202',
    ownerId: '11111111-1111-1111-1111-111111111101',
    isOwner: true,
    name: 'Pizza Hut',
    cuisine: 'Italian • Pizza',
    city: 'Dubai',
    address: 'Jumeirah Beach Road, Umm Suqeim 1, Dubai',
    rating: 4.4,
    reviewsCount: 890,
    isFavorite: false,
    planToVisit: true,
    coordinates: { lat: 25.1582, lng: 55.2094, mapX: 29, mapY: 69 },
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
    previewThumb:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',
    photos: [
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80'
    ],
    privateNote: 'Super Supreme stuffed crust is best when ordered hot dine-in.'
  },
  {
    id: '22222222-2222-2222-2222-222222222203',
    ownerId: '11111111-1111-1111-1111-111111111101',
    isOwner: true,
    name: 'Al Reef Biryani',
    cuisine: 'Biryani • Pakistani',
    city: 'Sharjah',
    address: 'Al Majaz Waterfront, Corniche Street, Sharjah',
    rating: 4.5,
    reviewsCount: 640,
    isFavorite: true,
    planToVisit: false,
    coordinates: { lat: 25.3284, lng: 55.3852, mapX: 67, mapY: 26 },
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
    previewThumb:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80',
    photos: [
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80'
    ],
    privateNote: 'Ask for extra raita and mint chutney. Friday special mutton dum biryani.'
  },
  {
    id: '22222222-2222-2222-2222-222222222204',
    ownerId: '11111111-1111-1111-1111-111111111101',
    isOwner: true,
    name: "Nando's",
    cuisine: 'Peri-Peri • Grilled Chicken',
    city: 'Dubai',
    address: 'Downtown Dubai, Sheikh Mohammed bin Rashid Blvd, Dubai',
    rating: 4.3,
    reviewsCount: 1120,
    isFavorite: false,
    planToVisit: true,
    coordinates: { lat: 25.1972, lng: 55.2744, mapX: 43, mapY: 36 },
    image:
      'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80',
    previewThumb:
      'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=400&q=80',
    photos: [
      'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80'
    ],
    privateNote: 'Garlic + Hot peri-peri half chicken with spicy rice and garlic bread.'
  }
];

export const SHARED_WITH_ME_PLACES = [
  {
    id: '22222222-2222-2222-2222-222222222207',
    ownerId: '11111111-1111-1111-1111-111111111102',
    isOwner: false,
    sharedBy: {
      id: '11111111-1111-1111-1111-111111111102',
      name: 'Ahsan Ali',
      email: 'ahsan@example.com'
    },
    name: 'Spice Garden Grill',
    cuisine: 'Pakistani • Mughlai',
    city: 'Dubai',
    address: 'Oud Metha Road, Near Lamcy Plaza, Dubai',
    rating: 4.7,
    reviewsCount: 980,
    coordinates: { lat: 25.2361, lng: 55.3115, mapX: 48, mapY: 48 },
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
    photos: [
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80'
    ],
    privateNote: null
  }
];

export const CUISINE_OPTIONS = [
  'Pakistani • BBQ',
  'Italian • Pizza',
  'Biryani • Pakistani',
  'Peri-Peri • Grilled Chicken',
  'Pakistani • Traditional',
  'Emirati • Cafe',
  'Burgers • Fast Casual',
  'Seafood • Coastal',
  'Chinese • Asian Fusion',
  'Dessert • Bakery'
];
