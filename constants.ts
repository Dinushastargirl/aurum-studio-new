
export const NAV_LINKS = [
  { label: 'Home', href: '/#' },
  { label: 'Services', href: '/#/services' },
  { label: 'Team', href: '/#/team' },
  { label: 'Gallery', href: '/#/gallery' },
  { label: 'About', href: '/#/about' },
  { label: 'Book', href: '/#/book' },
];

export const SERVICES_PREVIEW = [
  {
    title: 'Hair Design',
    description: 'Bespoke cutting and styling to complement your unique features and lifestyle.',
    icon: '✂️'
  },
  {
    title: 'Color Artistry',
    description: 'From subtle sun-kissed highlights to bold transformations using premium pigments.',
    icon: '🎨'
  },
  {
    title: 'Skin Therapies',
    description: 'Advanced facial treatments designed to rejuvenate, hydrate and restore your natural glow.',
    icon: '✨'
  },
  {
    title: 'Nail Couture',
    description: 'Exquisite manicures and pedicures that blend luxury care with artistic precision.',
    icon: '💅'
  }
];

export const TEAM_MEMBERS = [
  {
    id: 'nilusha',
    name: 'Nilusha',
    role: 'Senior Hair Stylist',
    image: 'https://i.ibb.co/Md8p4kY/nilusha.jpg',
    bio: 'With over a decade of experience in high-fashion editorial styling and premium salon care, Nilusha is a master of color chemistry and avant-garde cutting techniques. Her philosophy centers on "sculpting identity" rather than just cutting hair, ensuring every client leaves with a look that is uniquely theirs.',
    specialties: ['Precision Cutting', 'Balayage Artistry', 'Color Correction', 'Bridal Styling'],
    education: 'Vidal Sassoon Academy Certified'
  },
  {
    id: 'rohan',
    name: 'Rohan',
    role: 'Lead Beautician',
    image: 'https://i.ibb.co/0pRZvdWN/rohan.jpg',
    bio: 'Rohan combines ancient holistic practices with cutting-edge dermatological technology. Specializing in skin rejuvenation and therapeutic facials, he has developed a reputation for his "Gold Touch" treatment. He believes that true beauty radiates from a healthy, well-nourished foundation.',
    specialties: ['Advanced Facials', 'Aromatherapy', 'Organic Skin Care', 'Reflexology'],
    education: 'International Dermal Institute Alumnus'
  }
];

export const SERVICES_DETAILED = [
  {
    category: 'Hair Color',
    description: 'Expertly blended pigments for vibrant, long-lasting results.',
    items: [
      { name: 'Global Color', price: 'from $120', detail: 'Full head coverage with premium ammonia-free pigments.' },
      { name: 'Signature Balayage', price: 'from $250', detail: 'Hand-painted sun-kissed highlights tailored to your hair flow.' },
      { name: 'Highlights / Lowlights', price: 'from $180', detail: 'Multi-dimensional depth for a textured appearance.' },
      { name: 'Root Retouch', price: 'from $85', detail: 'Seamless maintenance for existing color.' }
    ]
  },
  {
    category: 'Hair Treatment',
    description: 'Nourishing therapies to restore hair health and shine.',
    items: [
      { name: 'Keratin Smooth', price: 'from $300', detail: 'Eliminate frizz and add intense shine for up to 4 months.' },
      { name: 'Olaplex Therapy', price: 'from $60', detail: 'Deep molecular repair for damaged or chemically treated hair.' },
      { name: 'Deep Conditioning', price: 'from $45', detail: 'Intense hydration boost for dry or brittle strands.' },
      { name: 'Scalp Detox', price: 'from $75', detail: 'Invigorating treatment to stimulate growth and clarity.' }
    ]
  },
  {
    category: 'Facials',
    description: 'Bespoke skin solutions for a radiant and youthful complexion.',
    items: [
      { name: 'Aurum Signature Glow', price: 'from $150', detail: 'Our premier gold-infused facial for instant luminosity.' },
      { name: 'Deep Cleansing', price: 'from $110', detail: 'Pore extraction and detoxifying clay mask treatment.' },
      { name: 'Hydra-Lift Facial', price: 'from $180', detail: 'High-frequency hydration for fine line reduction.' },
      { name: 'Organic Soothe', price: 'from $95', detail: 'Calming botanical therapy for sensitive skin types.' }
    ]
  },
  {
    category: 'Mani & Pedi',
    description: 'Meticulous care for your hands and feet in a serene environment.',
    items: [
      { name: 'Deluxe Spa Manicure', price: 'from $55', detail: 'Paraffin wax, massage, and precision polish.' },
      { name: 'Gel Extensions', price: 'from $90', detail: 'Durable, lightweight nail enhancement with custom art.' },
      { name: 'Royal Spa Pedicure', price: 'from $75', detail: 'Exfoliation, deep massage, and restorative soak.' },
      { name: 'Express Polish', price: 'from $30', detail: 'Quick refresh for the modern individual on the go.' }
    ]
  }
];

export const GALLERY_IMAGES = [
  { url: 'https://i.ibb.co/cXSM2FVb/1.jpg', title: 'Signature Balayage', category: 'Hair' },
  { url: 'https://i.ibb.co/2002jqYm/2.jpg', title: 'Evening Styling', category: 'Styling' },
  { url: 'https://i.ibb.co/svH3bj1D/3.jpg', title: 'Precision Cut', category: 'Hair' },
  { url: 'https://i.ibb.co/C3CY6Mys/4.jpg', title: 'Gold Facial', category: 'Skin' },
  { url: 'https://i.ibb.co/WNc5nLFX/5.jpg', title: 'Modern Pixie', category: 'Hair' },
  { url: 'https://i.ibb.co/hRD5M5NN/6.jpg', title: 'Bridal Artistry', category: 'Styling' },
  { url: 'https://i.ibb.co/D2c1QYF/7.jpg', title: 'Natural Glow', category: 'Skin' },
  { url: 'https://i.ibb.co/s9h0R6ws/8.jpg', title: 'Luxe Manicure', category: 'Nails' },
  { url: 'https://i.ibb.co/3m5Hh6NZ/9.jpg', title: 'Editorial Look', category: 'Styling' },
  { url: 'https://i.ibb.co/4cbc7Zp/10.jpg', title: 'Color Transformation', category: 'Hair' }
];

export const SALON_GALLERY = [
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800',
];

export const CONTACT_INFO = {
  address: '123 Luxury Lane, Metropolitan Heights, NY 10001',
  phone: '+1 (555) 000-GOLD',
  email: 'hello@aurumstudio.com',
  social: [
    { name: 'Instagram', href: 'https://instagram.com' },
    { name: 'Facebook', href: 'https://facebook.com' },
  ]
};
