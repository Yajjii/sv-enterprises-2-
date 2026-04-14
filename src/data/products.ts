export const allProducts = [
  { id: 1, name: 'Advanced Chemistry Lab Kit', category: 'Laboratory Equipment', subcategory: 'Chemicals', price: '₹45,000', image: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Complete chemistry lab setup with all essential apparatus and chemicals for high school experiments.' },
  { id: 2, name: 'Physics Mechanics Set', category: 'Laboratory Equipment', subcategory: 'Physics Equipment', price: '₹32,000', image: 'https://images.pexels.com/photos/8326569/pexels-photo-8326569.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Interactive physics models and equipment for demonstrating fundamental physics principles.' },
  { id: 3, name: 'Human Anatomy Model', category: 'Teaching Aids', price: '₹12,500', image: 'https://images.pexels.com/photos/159844/cellular-education-classroom-159844.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Comprehensive collection of educational charts covering various subjects and topics.' },
  { id: 4, name: 'Professional Basketball Set', category: 'Sports Equipment – Indoor & Outdoor', subcategory: 'Outdoor Sports Equipment', price: '₹8,000', image: 'https://images.pexels.com/photos/163444/sport-treadmill-tor-route-163444.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Complete sports equipment set for indoor and outdoor physical education activities.' },
  { id: 5, name: 'STEM Robotics Kit', category: 'Kids Activities', price: '₹15,000', image: 'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Educational games and activities designed to make learning fun and engaging for children.' },
  { id: 6, name: 'Biology Specimen Collection', category: 'Laboratory Equipment', subcategory: 'Glassware', price: '₹28,000', image: 'https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Preserved specimens and models for biology education and practical learning.' },
  { id: 7, name: 'Interactive Smart Board', category: 'Teaching Aids', price: '₹1,20,000', image: 'https://images.pexels.com/photos/7162731/pexels-photo-7162731.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'State-of-the-art interactive smart board for modern classrooms.' },
  { id: 8, name: 'Cricket Practice Net', category: 'Sports Equipment – Indoor & Outdoor', subcategory: 'Outdoor Sports Equipment', price: '₹25,000', image: 'https://images.pexels.com/photos/3628912/pexels-photo-3628912.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'High-quality cricket practice net for professional and school training.' },
  { id: 9, name: 'Classroom Desk and Chair', category: 'Furniture', subcategory: 'Classroom Furniture', price: '₹4,500', image: 'https://images.pexels.com/photos/256431/pexels-photo-256431.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Durable and comfortable desk and chair set for students.' },
];

export const categories = [
  { 
    id: 'laboratory-equipment', 
    name: 'Laboratory Equipment', 
    description: 'Complete chemistry, physics, and biology lab setups with all necessary apparatus and chemicals.',
    subcategories: [
      { id: 'glassware', name: 'Glassware' },
      { id: 'chemicals', name: 'Chemicals' },
      { id: 'charts', name: 'Charts' },
      { id: 'microscopes', name: 'Microscopes' },
      { id: 'physics-equipment', name: 'Physics Equipment' }
    ]
  },
  { 
    id: 'furniture', 
    name: 'Furniture', 
    description: 'High-quality, durable furniture for classrooms, libraries, and staffrooms.',
    subcategories: [
      { id: 'classroom-furniture', name: 'Classroom Furniture' },
      { id: 'library-furniture', name: 'Library Furniture' },
      { id: 'office-staffroom-furniture', name: 'Office / Staffroom Furniture' },
      { id: 'playschool-furniture', name: 'Playschool Furniture' }
    ]
  },
  { 
    id: 'sports-equipment', 
    name: 'Sports Equipment – Indoor & Outdoor', 
    description: 'Quality sports gear for indoor and outdoor activities, promoting physical fitness and teamwork.',
    subcategories: [
      { id: 'indoor-sports', name: 'Indoor Sports Equipment' },
      { id: 'outdoor-sports', name: 'Outdoor Sports Equipment' }
    ]
  },
  { id: 'teaching-aids', name: 'Teaching Aids', description: 'Educational charts, models, maps, and visual aids to enhance classroom learning experience.' },
  { id: 'kids-activities', name: 'Kids Activities', description: 'Educational toys, games, and activity kits designed to make learning fun and interactive.' }
];
