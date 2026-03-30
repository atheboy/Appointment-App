export const services = [
  { id: 1, name: 'Deep Tissue Massage', icon: '💆', category: 'wellness', desc: '60-minute therapeutic massage targeting muscle tension and chronic pain relief.', price: 890, duration: '60 min' },
  { id: 2, name: 'Hair Styling & Color', icon: '✂️', category: 'beauty', desc: 'Full hair treatment including wash, cut, style, and optional color services.', price: 650, duration: '90 min' },
  { id: 3, name: 'Business Strategy Session', icon: '📊', category: 'consulting', desc: 'One-on-one consultation with a senior business strategist.', price: 1800, duration: '60 min' },
  { id: 4, name: 'Personal Training', icon: '🏋️', category: 'fitness', desc: 'Custom workout session designed around your fitness goals and level.', price: 550, duration: '45 min' },
  { id: 5, name: 'Facial Treatment', icon: '🌿', category: 'beauty', desc: 'Luxury facial using premium skincare with extraction and hydration mask.', price: 780, duration: '75 min' },
  { id: 6, name: 'Nutrition Consultation', icon: '🥗', category: 'wellness', desc: 'Personalized meal planning and dietary advice from a certified nutritionist.', price: 620, duration: '45 min' },
  { id: 7, name: 'Legal Consultation', icon: '⚖️', category: 'consulting', desc: 'Initial legal advice session covering your specific situation and options.', price: 1400, duration: '60 min' },
  { id: 8, name: 'Yoga Session', icon: '🧘', category: 'fitness', desc: 'Private guided yoga session for all levels, focus on flexibility and mindfulness.', price: 480, duration: '60 min' },
];

export const TIME_SLOTS = ['09:00','09:30','10:00','10:30','11:00','11:30','13:00','13:30','14:00','14:30','15:00','16:00','16:30'];
export const UNAVAILABLE_SLOTS = ['10:30','13:30'];

export const initialBookings = [
  { id: 'RES-194821', client: 'Lena Hauge', service: 'Deep Tissue Massage', datetime: '2026-04-02 10:00', amount: 890, status: 'confirmed' },
  { id: 'RES-283740', client: 'Omar Naseer', service: 'Business Strategy Session', datetime: '2026-04-02 14:00', amount: 1800, status: 'confirmed' },
  { id: 'RES-371650', client: 'Sofia Chen', service: 'Hair Styling & Color', datetime: '2026-04-03 11:30', amount: 650, status: 'pending' },
  { id: 'RES-460932', client: 'Markus Lie', service: 'Personal Training', datetime: '2026-04-01 08:00', amount: 550, status: 'cancelled' },
  { id: 'RES-512047', client: 'Aisha Malik', service: 'Facial Treatment', datetime: '2026-04-04 15:00', amount: 780, status: 'confirmed' },
];
