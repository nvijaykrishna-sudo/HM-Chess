export const siteConfig = {
  coach: {
    name: 'Hamsa Murthy',
    location: 'Bengaluru, India',
    phone: '+91 93532 54881',
    phoneHref: 'tel:+919353254881',
    whatsappUrl:
      'https://wa.me/919353254881?text=Hi%20Hamsa%2C%20I%27m%20interested%20in%20a%20free%20chess%20demo%20class.',
    aboutEyebrow: 'A thoughtful approach to the game',
    aboutTitle: 'Beyond the Board. A Journey of Mastery.',
    aboutCopy:
      'Every player sees the board differently. Coaching begins by understanding your goals, building on what you already know, and turning each lesson into practical ideas you can use in your next game.',
  },
  seo: {
    title: 'Hamsa Murthy | Online Chess Coach in Bengaluru',
    description:
      'Personalised online and in-person chess coaching for children and adults, based in Bengaluru and available worldwide.',
    keywords: [
      'chess coach Bangalore',
      'online chess classes',
      'chess coaching for kids',
      'chess lessons for adults',
    ],
    siteUrl: 'https://your-domain.com',
  },
  hero: {
    eyebrow: 'Strategy · Focus · Excellence',
    headline: 'ELEVATE',
    accent: 'YOUR CHESS\nJOURNEY',
    description: 'Expert chess coaching for every stage of the game, from first principles to tournament preparation.',
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Coaching', href: '#classes' },
    { label: 'Experience', href: '#approach' },
    { label: 'Global Learning', href: '#global-coaching' },
    { label: 'Contact', href: '#booking' },
  ],
  classes: [
    { name: 'Beginner Chess Coaching', number: '01', piece: '♟', format: 'Online · in person', description: 'Build a confident foundation in the rules, piece movement, and essential checkmates.' },
    { name: 'Intermediate Strategy', number: '02', piece: '♞', format: 'Online · in person', description: 'Develop tactical vision, positional understanding, and a reliable opening repertoire.' },
    { name: 'Advanced Chess Development', number: '03', piece: '♝', format: 'Online · in person', description: 'Refine calculation, strategic planning, and practical decision-making.' },
    { name: 'Tournament Preparation', number: '04', piece: '♜', format: 'Online · in person', description: 'Prepare with focused practice, game review, and tournament-day routines.' },
    { name: 'Chess for Children', number: '05', piece: '♛', format: 'Online · in person', description: 'Age-aware lessons that make learning chess rewarding and fun.' },
    { name: 'Adult Chess Learning', number: '06', piece: '♚', format: 'Online · in person', description: 'Flexible coaching for adults who want to learn, improve, or return to chess.' },
  ],
  approach: [
    { number: '01', title: 'A plan that fits you', description: 'Lessons shaped around your goals, current level, and the way you like to learn.' },
    { number: '02', title: 'Learn by playing', description: 'Understand ideas on the board, then put them into practice in meaningful positions.' },
    { number: '03', title: 'Your games, your insights', description: 'Review your own games to recognise patterns and turn mistakes into useful lessons.' },
    { number: '04', title: 'Progress you can see', description: 'Revisit key ideas and milestones so improvement feels clear, steady, and motivating.' },
  ],
  marqueeTerms: ['Opening', 'Middlegame', 'Endgame', 'Tactics', 'Strategy'],
  faqs: [
    { question: 'How are sessions structured?', answer: 'Each lesson pairs a focused idea with positions to practise and time to review your decisions.' },
    { question: 'Can lessons follow my own games?', answer: 'Yes. Bring a game or a difficult position and explore the decisions with Hamsa.' },
    { question: 'Who can join the classes?', answer: 'Classes are planned for kids and adults, from beginners to tournament-focused players.' },
    { question: 'Are lessons online or in person?', answer: 'Online lessons are available worldwide. In-person lessons are available in Bangalore, subject to schedule.' },
    { question: 'How do I book a free demo?', answer: 'Send a booking request using the form or message Hamsa on WhatsApp to arrange a time.' },
    { question: 'What should I bring to a lesson?', answer: 'For online lessons, have a stable internet connection and a chessboard or online board ready. Details can be confirmed when booking.' },
  ],
} as const
