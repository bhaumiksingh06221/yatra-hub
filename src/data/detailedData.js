export const DETAILED_HOTELS = [
  {
    id: 'h-manali-snowcrest',
    name: 'Snowcrest Mountain Resort & Spa, Manali',
    subName: 'Log Huts Area, Old Manali, Kullu, Himachal Pradesh 175131',
    location: 'Manali, Himachal Pradesh',
    state: 'Himachal Pradesh',
    rating: 4.9,
    reviewsCount: 486,
    guests: 4,
    price: 3500,
    originalPrice: 4400,
    taxes: 175,
    category: 'Resort',
    roomTypes: ['AC', 'Wooden', 'Deluxe Mountain View', 'Family Suite'],
    restRoomFeatures: ['Attached Western Restroom', '24x7 Hot Geyser', 'Heated Bathroom Floor', 'Premium Toiletries'],
    transportOptions: [
      { id: 't-none', label: 'Own Vehicle / Self Arrival', price: 0 },
      { id: 't-volvo', label: 'Delhi–Manali AC Volvo + Local Cab', price: 1800 },
      { id: 't-innova', label: 'Private Innova Crysta Pickup (Chandigarh/Bhuntar)', price: 3800 }
    ],
    experience: ['Snow Peak', 'Mountain View', 'Adventure & Sports'],
    mainImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: [
      'AC Rooms', '24x7 Hot Geyser', 'Attached Western Restroom', 'Complementary Breakfast',
      'Free Parking', 'Free WiFi', 'Apple Orchard Lawn', 'Exhaust Fan', 'Multi-Cuisine Restaurant'
    ],
    rooms: [
      {
        id: 'r1',
        name: 'Deluxe Pinewood Room',
        bed: '1 King Bed',
        capacity: '2 Adults, 1 Child',
        restroom: 'Attached Western Restroom • Rain Shower & 24x7 Geyser',
        price: 3500,
        features: ['Snow Peak Balcony', 'Free Breakfast', 'Free Cancellation', 'Room Heater']
      },
      {
        id: 'r2',
        name: 'Luxury Family Duplex Suite',
        bed: '2 Queen Beds',
        capacity: '4 Guests',
        restroom: '2 Attached Restrooms • Bathtub, Hair Dryer & Exhaust Fan',
        price: 5400,
        features: ['Private Terrace', 'Bathtub & Geyser', 'Complimentary Breakfast', 'Mini Bar']
      }
    ],
    nearbyPlaces: [
      { name: 'Hadimba Devi Temple', distance: '1.1 km' },
      { name: 'Old Manali Cafes & Market', distance: '0.6 km' },
      { name: 'Solang Valley Adventure Hub', distance: '13.5 km' },
      { name: 'Bhuntar Kullu Airport (KUU)', distance: '51.0 km' }
    ],
    description: 'Perched amidst deodar forests in Old Manali, Snowcrest Mountain Resort offers heated timber cottages, spotless modern restrooms with 24-hour solar/electric geysers, organic Himachali dining, and direct cab/Volvo pickup transfers.',
    address: 'Log Huts Road, Near Hadimba Temple, Old Manali, Himachal Pradesh 175131',
    policies: [
      'Check-in: 12:00 PM | Check-out: 11:00 AM',
      'Valid Government Photo ID required at check-in (Aadhaar/Passport/DL)',
      '100% Free Cancellation up to 48 hours before check-in'
    ]
  },
  {
    id: 'h-jibhi-tirthan-homestay',
    name: 'Tirthan Riverside Eco Cottages, Jibhi',
    subName: 'Banjar–Gushaini Road, Tirthan Valley, Kullu, Himachal Pradesh 175123',
    location: 'Jibhi & Tirthan, Himachal Pradesh',
    state: 'Himachal Pradesh',
    rating: 4.92,
    reviewsCount: 318,
    guests: 3,
    price: 2200,
    originalPrice: 2900,
    taxes: 110,
    category: 'Homestay',
    roomTypes: ['Wooden', 'Non AC', 'Baiga Huts', 'Treehouse'],
    restRoomFeatures: ['Attached Western Restroom', '24x7 Hot Geyser', 'Exhaust Fan'],
    transportOptions: [
      { id: 't-none', label: 'Own Vehicle / Self Arrival', price: 0 },
      { id: 't-aut', label: 'Aut Tunnel Bus Stop Cab Pickup', price: 900 },
      { id: 't-chd', label: 'Private Dzire/Innova from Chandigarh', price: 4200 }
    ],
    experience: ['ECO', 'Art and Craft', 'Wild Life'],
    mainImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: [
      'RO Water', '24x7 Hot Geyser', 'Attached Western Restroom', 'Free Parking',
      'Organic Siddu & Trout Meals', 'House Keeping', 'Riverside Bonfire', 'Free WiFi'
    ],
    rooms: [
      {
        id: 'jr1',
        name: 'Handcrafted Cedar Treehouse',
        bed: '1 Double Bed',
        capacity: '2 Guests',
        restroom: 'Attached Hygienic Western Restroom • Instant Geyser & Exhaust Fan',
        price: 2200,
        features: ['River Sound Balcony', 'Guided Waterfall Walk', 'Home-cooked Breakfast', 'Private Bath']
      },
      {
        id: 'jr2',
        name: 'Tirthan Family Stone Cottage',
        bed: '1 King Bed + Sofa Bed',
        capacity: '3 Guests',
        restroom: 'Modern Tiled Restroom • Hot Geyser & Fresh Towels',
        price: 3400,
        features: ['River View', 'Room Heater', 'Complimentary Breakfast', 'Free WiFi']
      }
    ],
    nearbyPlaces: [
      { name: 'Jibhi Waterfall', distance: '0.8 km' },
      { name: 'Jalori Pass & Serolsar Lake', distance: '12.5 km' },
      { name: 'Great Himalayan National Park Gate', distance: '9.2 km' },
      { name: 'Aut Tunnel Bus Point', distance: '28.0 km' }
    ],
    description: 'Set directly along crystal-clear Tirthan river streams, our eco-homestay features wooden treehouses, hygienic modern restrooms, home-cooked Himachali Dham, and guided walks to Jalori Pass.',
    address: 'Village Gushaini, Tirthan Valley, Banjar, Kullu, Himachal Pradesh 175123',
    policies: [
      'Check-in: 01:00 PM | Check-out: 11:00 AM',
      'Pet friendly property upon advance notice',
      'Vegetarian and fresh river trout meals available'
    ]
  },
  {
    id: 'h-spiti-kaza-heritage',
    name: 'Spiti Valley Heritage Homestay & 4x4 Camp, Kaza',
    subName: 'Near Key Monastery Road, Kaza, Lahaul & Spiti, Himachal Pradesh 172114',
    location: 'Spiti Valley, Himachal Pradesh',
    state: 'Himachal Pradesh',
    rating: 4.95,
    reviewsCount: 245,
    guests: 4,
    price: 2800,
    originalPrice: 3600,
    taxes: 140,
    category: 'Homestay',
    roomTypes: ['Wooden', 'Non AC', 'Solar Heated Room'],
    restRoomFeatures: ['Attached Western Restroom', '24x7 Hot Geyser', 'Oxygen & Thermal Kit'],
    transportOptions: [
      { id: 't-none', label: 'Own SUV / Bike Arrival', price: 0 },
      { id: 't-4x4', label: '4x4 Scorpio / Innova Sightseeing Circuit', price: 4500 }
    ],
    experience: ['Heritage', 'Art and Craft', 'Mountain View'],
    mainImage: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: [
      'Solar Heated Rooms', '24x7 Hot Geyser', 'Attached Western Restroom', 'Complementary Breakfast',
      'Oxygen Cylinder Backup', '4x4 Parking', 'Traditional Spitian Kitchen'
    ],
    rooms: [
      {
        id: 'sr1',
        name: 'Insulated Mud-Brick Heritage Room',
        bed: '1 King Bed',
        capacity: '2 Guests',
        restroom: 'Attached Heated Western Restroom • Continuous Hot Water',
        price: 2800,
        features: ['Monastery View', 'Thermal Blankets', 'Breakfast & Dinner', 'Altitude Support']
      }
    ],
    nearbyPlaces: [
      { name: 'Key Monastery (1,000 yrs old)', distance: '12.0 km' },
      { name: 'Hikkim Highest Post Office', distance: '16.0 km' },
      { name: 'Chandratal Moon Lake', distance: '88.0 km' }
    ],
    description: 'High-altitude traditional Spitian homestay at 12,500 ft offering warm insulated mud-brick rooms, clean attached western restrooms with running hot water, and 4x4 local expedition transport.',
    address: 'Main Kaza Market Road, Kaza, Spiti Valley, Himachal Pradesh 172114',
    policies: ['Check-in: 12:00 PM | Check-out: 10:00 AM', 'Inner-line permit assistance provided']
  },
  {
    id: 'h-rishikesh-ganga-camp',
    name: 'Ganga Kinare Luxury Resort & Glamping, Rishikesh',
    subName: 'Tapovan, Laxman Jhula Road, Rishikesh, Uttarakhand 249192',
    location: 'Rishikesh, Uttarakhand',
    state: 'Uttarakhand',
    rating: 4.88,
    reviewsCount: 530,
    guests: 4,
    price: 3200,
    originalPrice: 4100,
    taxes: 160,
    category: 'Resort',
    roomTypes: ['AC', 'River View Suite', 'Luxury Swiss Tent'],
    restRoomFeatures: ['Attached Western Restroom', '24x7 Hot Geyser', 'Exhaust Fan', 'Bathtub'],
    transportOptions: [
      { id: 't-none', label: 'Own Vehicle / Self Arrival', price: 0 },
      { id: 't-ded', label: 'Dehradun Airport (DED) / Haridwar Cab Pickup', price: 1400 },
      { id: 't-delhi', label: 'Private AC Sedan from Delhi NCR', price: 3600 }
    ],
    experience: ['Waterfront & Dam', 'ECO', 'Wellness & Medical'],
    mainImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: [
      'AC Rooms', '24x7 Hot Geyser', 'Attached Western Restroom', 'Complementary Breakfast',
      'Ganga River View', 'Yoga & Meditation Deck', 'Rafting Desk', 'Free Parking', 'Free WiFi'
    ],
    rooms: [
      {
        id: 'rr1',
        name: 'AC Luxury Riverside Tent',
        bed: '1 Queen Bed',
        capacity: '2 Adults',
        restroom: 'Private Concrete Attached Restroom • Western WC, Shower & Geyser',
        price: 3200,
        features: ['Ganga View', 'Morning Yoga Session', 'Free Breakfast', 'AC']
      },
      {
        id: 'rr2',
        name: 'Ganga Horizon Family Suite',
        bed: '2 King Beds',
        capacity: '4 Guests',
        restroom: 'Luxury Restroom • Bathtub, Hot Geyser & Organic Toiletries',
        price: 5100,
        features: ['Private River Deck', 'Evening Ganga Aarti Transfer', 'All Meals Option']
      }
    ],
    nearbyPlaces: [
      { name: 'Laxman Jhula & Ram Jhula', distance: '1.2 km' },
      { name: 'Triveni Ghat Ganga Aarti', distance: '4.5 km' },
      { name: 'Shivpuri River Rafting Point', distance: '11.0 km' },
      { name: 'Dehradun Jolly Grant Airport', distance: '21.0 km' }
    ],
    description: 'Overlooking the sacred flowing Ganges in Tapovan, Rishikesh, offering air-conditioned riverside Swiss tents and suites with private concrete western restrooms, yoga decks, and direct rafting transfers.',
    address: 'Tapovan, Near Laxman Jhula, Rishikesh, Uttarakhand 249192',
    policies: ['Check-in: 12:00 PM | Check-out: 11:00 AM', 'Pure vegetarian Satvik kitchen']
  },
  {
    id: 'h-auli-ski-lodge',
    name: 'Auli Alpine Ski Resort & Snow Chalets',
    subName: 'Auli Ropeway Road, Joshimath, Chamoli, Uttarakhand 246443',
    location: 'Auli & Chopta, Uttarakhand',
    state: 'Uttarakhand',
    rating: 4.94,
    reviewsCount: 375,
    guests: 4,
    price: 4500,
    originalPrice: 5800,
    taxes: 225,
    category: 'Resort',
    roomTypes: ['AC', 'Wooden', 'Snow View Suite'],
    restRoomFeatures: ['Attached Western Restroom', '24x7 Hot Geyser', 'Heated Bathroom Floor', 'Exhaust Fan'],
    transportOptions: [
      { id: 't-none', label: 'Own Vehicle / Self Arrival', price: 0 },
      { id: 't-ropeway', label: 'Joshimath Ropeway + 4x4 Gypsy Snow Transfer', price: 1600 },
      { id: 't-haridwar', label: 'Private Innova from Haridwar/Rishikesh', price: 4800 }
    ],
    experience: ['Snow Peak', 'Adventure & Sports', 'Mountain View'],
    mainImage: 'https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: [
      'Room Heaters', '24x7 Hot Geyser', 'Attached Western Restroom', 'Restaurant',
      'Ski Gear Rental', 'Nanda Devi 270° View', 'Complementary Breakfast', 'Free Parking'
    ],
    rooms: [
      {
        id: 'ar1',
        name: 'Nanda Devi Peak Wooden Chalet',
        bed: '1 King Bed',
        capacity: '2 Guests',
        restroom: 'Heated Restroom • 24x7 High-Capacity Geyser & Western WC',
        price: 4500,
        features: ['Direct Slope Access', 'Room Heater', 'Breakfast & Dinner', 'Cable Car Priority']
      }
    ],
    nearbyPlaces: [
      { name: 'Auli Artificial Lake', distance: '0.5 km' },
      { name: 'Gorson Bugyal Trek Base', distance: '1.8 km' },
      { name: 'Joshimath Ropeway Terminal', distance: '4.0 km' }
    ],
    description: 'Wake up directly facing Mount Nanda Devi (7,816m). Features cozy heated alpine wooden chalets, winter-proof insulated restrooms with instant hot water, and skiing gear support.',
    address: 'Upper Auli Slopes, Joshimath, Chamoli, Uttarakhand 246443',
    policies: ['Check-in: 12:00 PM | Check-out: 10:30 AM']
  },
  {
    id: 'h-nainital-corbett-safari',
    name: 'Corbett & Nainital Lakefront Wilderness Resort',
    subName: 'Dhikuli Safari Zone, Ramnagar – Nainital Highway, Uttarakhand 244715',
    location: 'Nainital & Jim Corbett, Uttarakhand',
    state: 'Uttarakhand',
    rating: 4.86,
    reviewsCount: 410,
    guests: 4,
    price: 3900,
    originalPrice: 5100,
    taxes: 195,
    category: 'Resort',
    roomTypes: ['AC', 'Cooler Room', 'Deluxe Jungle Villa'],
    restRoomFeatures: ['Attached Western Restroom', '24x7 Hot Geyser', 'Bathtub', 'Exhaust Fan'],
    transportOptions: [
      { id: 't-none', label: 'Own Vehicle / Self Arrival', price: 0 },
      { id: 't-gypsy', label: '4x4 Open Gypsy Jungle Safari + Ramnagar Pickup', price: 2900 },
      { id: 't-delhi', label: 'Private Innova from Delhi / Kathgodam', price: 3900 }
    ],
    experience: ['Wild Life', 'ECO', 'Waterfront & Dam'],
    mainImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: [
      'AC Rooms', 'Swimming Pool', 'Attached Western Restroom', '24x7 Hot Geyser',
      'Safari Desk', 'Multi-Cuisine Restaurant', 'Lawn & Kids Play Area', 'Free Parking'
    ],
    rooms: [
      {
        id: 'nr1',
        name: 'Luxury Jungle Safari Villa',
        bed: '1 King Bed + Sofa',
        capacity: '4 Guests',
        restroom: 'Spacious Luxury Restroom • Bathtub, Hot Geyser & Rain Shower',
        price: 3900,
        features: ['Sal Forest View', 'Pool Access', 'Complementary Breakfast', 'Safari Assistance']
      }
    ],
    nearbyPlaces: [
      { name: 'Jim Corbett Bijrani Safari Gate', distance: '5.5 km' },
      { name: 'Garjiya Devi Temple', distance: '4.2 km' },
      { name: 'Nainital Naini Lake', distance: '58.0 km' }
    ],
    description: 'Ideally positioned between Jim Corbett Tiger Reserve and Nainital lakes, offering luxury AC villas, swimming pool, spotless modern restrooms, and confirmed 4x4 Gypsy safari permits.',
    address: 'Dhikuli Village, Ramnagar, Nainital District, Uttarakhand 244715',
    policies: ['Check-in: 01:00 PM | Check-out: 11:00 AM']
  },
  {
    id: 'h-shimla-kufri-motel',
    name: 'Shimla Pineview Heritage Hotel & Rest Stop',
    subName: 'Kufri–Chail Highway, Near Mall Road, Shimla, Himachal Pradesh 171001',
    location: 'Shimla & Kufri, Himachal Pradesh',
    state: 'Himachal Pradesh',
    rating: 4.72,
    reviewsCount: 295,
    guests: 3,
    price: 1850,
    originalPrice: 2450,
    taxes: 92,
    category: 'Hotel',
    roomTypes: ['AC', 'Cooler Room', 'Deluxe'],
    restRoomFeatures: ['Attached Western Restroom', '24x7 Hot Geyser', 'Exhaust Fan'],
    transportOptions: [
      { id: 't-none', label: 'Own Vehicle / Self Arrival', price: 0 },
      { id: 't-kalka', label: 'Kalka Railway Station / Chandigarh Cab Pickup', price: 2200 }
    ],
    experience: ['Heritage', 'Mountain View'],
    mainImage: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: [
      'Complementary Breakfast', 'Exhaust Fan', '24x7 Hot Geyser', 'Attached Western Restroom',
      'Restaurant', 'Free Parking', 'Free WiFi'
    ],
    rooms: [
      {
        id: 'shr1',
        name: 'Valley View Deluxe Room',
        bed: '1 Queen Bed',
        capacity: '3 Guests',
        restroom: 'Clean Attached Western Restroom • Instant Geyser & Exhaust Fan',
        price: 1850,
        features: ['Pine Valley View', 'Heater Available', 'Breakfast Included']
      }
    ],
    nearbyPlaces: [
      { name: 'The Ridge & Mall Road Shimla', distance: '4.5 km' },
      { name: 'Kufri Adventure Park', distance: '10.0 km' },
      { name: 'Kalka–Shimla Heritage Railway', distance: '5.2 km' }
    ],
    description: 'Value-packed colonial heritage hotel on the Shimla–Kufri scenic corridor with private parking, hygienic restrooms, and convenient Kalka toy-train station transfers.',
    address: 'Sanjauli–Kufri Bypass, Shimla, Himachal Pradesh 171006',
    policies: ['Check-in: 12:00 PM | Check-out: 11:00 AM']
  },
  {
    id: 'h-kedarnath-guptkashi-resort',
    name: 'Kedarnath Peaks Sanctuary & Helipad Resort, Guptkashi',
    subName: 'Phata Helipad Road, Guptkashi, Rudraprayag, Uttarakhand 246439',
    location: 'Kedarnath & Guptkashi, Uttarakhand',
    state: 'Uttarakhand',
    rating: 4.96,
    reviewsCount: 640,
    guests: 4,
    price: 3600,
    originalPrice: 4600,
    taxes: 180,
    category: 'Resort',
    roomTypes: ['AC', 'Wooden', 'Family Yatra Suite'],
    restRoomFeatures: ['Attached Western Restroom', '24x7 Hot Geyser', 'Heated Bathroom Floor'],
    transportOptions: [
      { id: 't-none', label: 'Own Vehicle / Self Arrival', price: 0 },
      { id: 't-sonprayag', label: 'Sonprayag Trek Base Shuttle (Round Trip)', price: 800 },
      { id: 't-haridwar', label: 'Private Tempo/Innova from Haridwar + Helipad Drop', price: 4500 }
    ],
    experience: ['Heritage', 'Mountain View', 'Wellness & Medical'],
    mainImage: 'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: [
      '24x7 Hot Geyser', 'Attached Western Restroom', 'Pure Veg Satvik Kitchen',
      'Helipad Transfer Desk', 'Medical & Oxygen Support', 'Thermal Blankets', 'Free Parking'
    ],
    rooms: [
      {
        id: 'kr1',
        name: 'Mandakini Valley Yatra Cottage',
        bed: '2 Double Beds',
        capacity: '4 Guests',
        restroom: 'Insulated Western Restroom • 24x7 Piping Hot Geyser Water',
        price: 3600,
        features: ['Helipad 5-Min Drive', 'Satvik Breakfast & Dinner', 'Warm Blankets']
      }
    ],
    nearbyPlaces: [
      { name: 'Phata Kedarnath Helipad', distance: '2.5 km' },
      { name: 'Guptkashi Vishwanath Temple', distance: '4.0 km' },
      { name: 'Sonprayag Trek Base', distance: '18.0 km' }
    ],
    description: 'Specifically designed for Char Dham & Kedarnath pilgrims, offering heated family cottages, spotless western restrooms with continuous hot geyser water, pure Satvik meals, and direct helipad/Sonprayag transport.',
    address: 'Phata Helipad Road, Guptkashi, Rudraprayag, Uttarakhand 246439',
    policies: ['Check-in: 12:00 PM | Check-out: 10:00 AM', 'Senior citizen medical support available']
  }
];

export const OPERATORS_TABLE_DATA = [
  { sNo: 1, name: 'HIMALAYAN HORIZON TRAVELS', fleet: 'Innova Crysta, 4x4 Scorpio, 12-Seater Tempo', address: 'THE MALL ROAD, MANALI, KULLU, HP 175131', phone: '9876543210', email: 'info@himalayanhorizon.in' },
  { sNo: 2, name: 'DEVBHOOMI YATRA & TRANSPORT CO.', fleet: 'Tempo Traveller, Force Urbania, AC Dzire', address: 'TAPOVAN, LAXMAN JHULA, RISHIKESH, UK 249192', phone: '9816012345', email: 'yatras@devbhoomitours.com' },
  { sNo: 3, name: 'SPITI 4X4 EXPEDITION FLEET', fleet: '4x4 Mahindra Thar, 4x4 Scorpio-N, Fortuner', address: 'MAIN MARKET, KAZA, LAHAUL & SPITI, HP 172114', phone: '9418055432', email: 'expeditions@spiti4x4.in' },
  { sNo: 4, name: 'GARHWAL HIMALAYAN TREKS & CABS', fleet: 'Bolero Camper, Innova Hycross, Hill Buses', address: 'CLOCK TOWER, RAJPUR ROAD, DEHRADUN, UK 248001', phone: '9756011223', email: 'hello@garhwaltreks.com' },
  { sNo: 5, name: 'KANGRA VALLEY HOLIDAYS', fleet: 'AC Etios, Ertiga, 17-Seater Luxury Coach', address: 'MCLEODGANJ SQUARE, DHARAMSHALA, HP 176219', phone: '9805122334', email: 'bookings@kangravalley.in' },
  { sNo: 6, name: 'KUMAON LAKE & SAFARI TOURS', fleet: '4x4 Safari Gypsy, Innova Crysta, Sedan', address: 'MALLITAL, NAINI LAKE ROAD, NAINITAL, UK 263001', phone: '9927044556', email: 'safari@kumaontours.com' },
  { sNo: 7, name: 'SHIMLA HERITAGE TAXI & TOURS', fleet: 'Innova, Ertiga, Vintage Tour Vans', address: 'VICTORY TUNNEL, CIRCULAR ROAD, SHIMLA, HP 171001', phone: '9418122990', email: 'cabs@shimlaheritage.in' },
  { sNo: 8, name: 'CHAR DHAM HELI & GROUND LOGISTICS', fleet: 'Innova Crysta, 20-Seater Coach, Helipad Shuttles', address: 'HARIDWAR BYPASS, NEAR CHANDI GHAT, UK 249401', phone: '9837099112', email: 'support@chardhamlogistics.in' },
  { sNo: 9, name: 'PARVATI & TIRTHAN ECO TRANSPORT', fleet: '4x4 Sumo Gold, Bolero, Himalayan Bikes', address: 'BHUNTAR AIRPORT ROAD, KULLU, HP 175125', phone: '9816544887', email: 'rides@parvatieco.in' },
  { sNo: 10, name: 'NORTH INDIA HIMALAYAN VOLVO HUB', fleet: 'Volvo 9600 Semi-Sleeper, Scania Multi-Axle', address: 'MAJNU KA TILLA / ISBT KASHMERE GATE, DELHI 110054', phone: '9811564334', email: 'volvo@himalayanbus.in' },
  { sNo: 11, name: 'AULI SNOW & CHOPTA EXPEDITIONS', fleet: '4x4 Snow-Chained Gypsy, Scorpio, Innova', address: 'MAIN BAZAAR, JOSHIMATH, CHAMOLI, UK 246443', phone: '9758033441', email: 'ski@aulisnowexpeditions.com' },
  { sNo: 12, name: 'DALHOUSIE & KHAJJIAR TRAVEL DESK', fleet: 'Swift Dzire, Innova, Tempo Traveller', address: 'GANDHI CHOWK, DALHOUSIE, CHAMBA, HP 176304', phone: '9805577889', email: 'desk@dalhousietravel.in' }
];

export const TRANSPORT_FLEET = [
  {
    id: 'tr-dzire',
    name: 'AC Sedan (Dzire / Etios)',
    capacity: 'Up to 4 Guests • 2 Large Bags',
    pricePerDay: 2800,
    idealFor: 'Couples & Small Families (Shimla, Manali, Nainital, Rishikesh)',
    features: ['Experienced Hill Driver', 'AC & Heater', 'Music System', 'First-Aid & Oxygen Can'],
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'tr-innova',
    name: 'Toyota Innova Crysta (6+1)',
    capacity: 'Up to 6 Guests • 5 Large Bags',
    pricePerDay: 4500,
    idealFor: 'Families & Char Dham / Manali / Auli Long Circuits',
    features: ['Captain Seats', 'Roof Carrier Included', 'All Interstate Taxes Clear', '24x7 GPS Tracked'],
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'tr-4x4',
    name: '4x4 SUV (Scorpio / Thar / Gypsy)',
    capacity: 'Up to 5 Guests • High Ground Clearance',
    pricePerDay: 5500,
    idealFor: 'Spiti Valley, Rohtang Snow, Auli Winter & Corbett Jungle Safari',
    features: ['4WD Snow Chains', 'High-Altitude Oxygen Cylinder', 'Expert Off-Road Pilot', 'Tow Rope'],
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 'tr-tempo',
    name: 'Luxury Tempo Traveller (12 / 17 Seater)',
    capacity: '12–17 Guests • Pushback Recliner Seats',
    pricePerDay: 7200,
    idealFor: 'Group Trips, College Batches & Joint Family Yatras',
    features: ['LED TV & Mic', 'Individual AC Vents', 'Spacious Luggage Boot', 'Icebox'],
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80'
  }
];

export const FESTIVALS_DATA = [
  {
    id: 'f1',
    title: 'International Kullu Dussehra',
    date: 'October Annual • Dhalpur Maidan, Kullu (HP)',
    desc: 'A week-long royal congregation of 200+ local mountain deities arriving in colorful palanquins with traditional drums, folk dances, and Himalayan craft fairs.',
    banner: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'f2',
    title: 'International Yoga & Ganga Mahotsav',
    date: 'March & November • Rishikesh (Uttarakhand)',
    desc: 'Held on the banks of the sacred Ganges with global yoga masters, Vedic Maha Ganga Aarti, classical music evenings, and spiritual wellness workshops.',
    banner: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'f3',
    title: 'Losar & Spiti Winter Snow Festival',
    date: 'February – March • Kaza, Spiti Valley (HP)',
    desc: 'Celebrate the Tibetan-Himalayan New Year with ancient Cham masked monastery dances, butter-lamp lighting, and snow trekking under crystal-clear stars.',
    banner: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80'
  }
];

export const BLOGS_DATA = [
  {
    id: 'b1',
    date: '14 November 2026',
    title: 'Manali to Spiti Valley via Atal Tunnel: Complete 4x4 Road Guide',
    desc: 'Route permits, oxygen precautions, best homestays with hot water restrooms in Kaza, and Chandratal camping tips.',
    image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'b2',
    date: '28 October 2026',
    title: 'Kedarnath & Badrinath Yatra 2026: Helicopter & Stay Checklist',
    desc: 'How to book Phata helipad shuttles, choose clean heated cottages in Guptkashi, and prepare warm layers for 11,755 ft.',
    image: 'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'b3',
    date: '05 October 2026',
    title: 'Jibhi & Tirthan Valley: Himachal’s Quietest Pine Forest Escape',
    desc: 'Wooden treehouses, Jalori Pass treks to Serolsar Lake, and fresh Himalayan trout cafes away from tourist crowds.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80'
  }
];
