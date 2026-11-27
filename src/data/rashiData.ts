export interface RashiItem {
  rashi: string;
  zodiac: string;
  dateRange: string;
  lord: string;
  syllables: string[];
  traits: string[];
  careers: string[];
  compatible: string[];
}

export const RASHIS: readonly RashiItem[] = [
  {
    rashi: 'Mesha',
    zodiac: 'Aries',
    dateRange: 'March 21 – April 20',
    lord: 'Mangal (Mars)',
    syllables: ['Chu', 'Choo', 'Che', 'Chay', 'Cho', 'La', 'Lha', 'Li', 'Lee', 'Lu', 'Loo', 'Le', 'Lay', 'Lo', 'A'],
    traits: [
      'Ambitious, courageous, independent, and action-oriented',
      'Direct and frank in relationships with practical convictions',
      'Energetic and pioneering; thrives when tempering impatience',
    ],
    careers: ['Defense & Armed Forces', 'Surgery & Medicine', 'Law', 'Engineering Machinery', 'Manufacturing'],
    compatible: ['Leo', 'Libra', 'Sagittarius'],
  },
  {
    rashi: 'Vrishabh',
    zodiac: 'Taurus',
    dateRange: 'April 21 – May 20',
    lord: 'Sukra (Venus)',
    syllables: ['I', 'Ee', 'U', 'Oo', 'Ae', 'Ai', 'E', 'Oh', 'Va', 'Ba', 'Vi', 'Bi', 'Vu', 'Bu', 'Ve', 'Be', 'Vo', 'Bo'],
    traits: [
      'Steady, patient, persevering, and strongly grounded',
      'Deep appreciation for art, music, nature, beauty, and domestic comfort',
      'Loyal and caring with strong financial prudence',
    ],
    careers: ['Finance & Banking', 'Music & Performing Arts', 'Hospitality', 'Cinema', 'Education', 'Fashion'],
    compatible: ['Cancer', 'Virgo', 'Scorpio', 'Capricorn', 'Pisces'],
  },
  {
    rashi: 'Mithuna',
    zodiac: 'Gemini',
    dateRange: 'May 21 – June 20',
    lord: 'Buddh (Mercury)',
    syllables: ['Ka', 'Ca', 'Ki', 'Ke', 'Ku', 'Cu', 'Gha', 'Yan', 'Cha', 'Chh', 'Kay', 'Ko', 'Co', 'Ha'],
    traits: [
      'Quick-witted, versatile, energetic, and intellectually curious',
      'Drawn to music, drawing, travel, and communication',
      'Insightful advisor who flourishes with sustained focus',
    ],
    careers: ['Business & Trade', 'Legal Advocacy', 'Journalism & Media', 'Travel', 'Advisory Ventures'],
    compatible: ['Aries', 'Leo', 'Libra', 'Aquarius'],
  },
  {
    rashi: 'Karka',
    zodiac: 'Cancer',
    dateRange: 'June 21 – July 20',
    lord: 'Chandra (Moon)',
    syllables: ['Hi', 'He', 'Hu', 'Hoo', 'Hey', 'Ho', 'Hau', 'Da', 'Dha', 'Di', 'Dee', 'Du', 'Doo', 'De', 'Do'],
    traits: [
      'Deeply imaginative, sentimental, nurturing, and family-devoted',
      'Honest in financial dealings and builds lasting security',
      'Emotionally sensitive and protective; flourishes in calm environments',
    ],
    careers: ['Marine Commerce & Shipping', 'Import/Export', 'Hospitality & Catering', 'Travel', 'Public Works'],
    compatible: ['Cancer', 'Scorpio', 'Pisces'],
  },
  {
    rashi: 'Simha',
    zodiac: 'Leo',
    dateRange: 'July 21 – August 20',
    lord: 'Surya (Sun)',
    syllables: ['Ma', 'Mi', 'Mee', 'Mu', 'Moo', 'May', 'Me', 'Mo', 'Mau', 'Ta', 'Ti', 'Tee', 'Tu', 'Too', 'Te', 'Tay'],
    traits: [
      'Warm-hearted, generous, fearless, and naturally commanding',
      'Strong organizing ability, inventiveness, optimism, and loyalty',
      'Authoritative leader who forgives easily and inspires confidence',
    ],
    careers: ['Executive Leadership', 'Corporate Management', 'Government Administration', 'Aviation & Command'],
    compatible: ['Aries', 'Gemini', 'Libra', 'Sagittarius', 'Aquarius'],
  },
  {
    rashi: 'Kanya',
    zodiac: 'Virgo',
    dateRange: 'August 21 – September 20',
    lord: 'Buddh (Mercury)',
    syllables: ['To', 'Tau', 'Pa', 'Pha', 'Pi', 'Pee', 'Pu', 'Poo', 'Sha', 'Ana', 'Na', 'Th', 'Pe', 'Pay', 'Po'],
    traits: [
      'Analytical, methodical, modest, and gifted with an eye for detail',
      'Sharp commercial instinct, diplomatic manners, and prudent habits',
      'Thoughtful perfectionist who excels in structured mastery',
    ],
    careers: ['Accounting & Auditing', 'Law', 'Journalism', 'Engineering', 'Surgery', 'Inspection'],
    compatible: ['Taurus', 'Cancer', 'Scorpio', 'Capricorn'],
  },
  {
    rashi: 'Tula',
    zodiac: 'Libra',
    dateRange: 'September 21 – October 20',
    lord: 'Sukra (Venus)',
    syllables: ['Ra', 'Rha', 'Ri', 'Ree', 'Ru', 'Roo', 'Rey', 'Ray', 'Ro', 'Rau', 'Ta', 'Tee', 'Tu', 'Tho', 'Te'],
    traits: [
      'Graceful, courteous, hospitable, cheerful, and aesthetically refined',
      'Imaginative lover of art, music, beauty, and harmonious partnerships',
      'Charming and adaptable in collaboration and client relations',
    ],
    careers: ['Civil Services', 'Architecture & Design', 'Writing & Music', 'Performing Arts', 'Electrical Engineering'],
    compatible: ['Gemini', 'Aquarius'],
  },
  {
    rashi: 'Vrishchika',
    zodiac: 'Scorpio',
    dateRange: 'October 21 – November 20',
    lord: 'Mangal (Mars)',
    syllables: ['To', 'Tho', 'Na', 'Nau', 'Ni', 'Nee', 'Nu', 'Noo', 'Ne', 'Nay', 'No', 'Ya', 'Yi', 'Yee', 'Yu', 'Yoo'],
    traits: [
      'Keen, penetrating, courageous, intuitive, and highly resourceful',
      'Drawn to research, investigation, and uncovering deeper truths',
      'Independent and fiercely resolute under pressure',
    ],
    careers: ['Chemistry & Pharmaceuticals', 'Medicine & Surgery', 'Investigation', 'Insurance', 'Research Sciences'],
    compatible: ['Cancer', 'Scorpio', 'Pisces'],
  },
  {
    rashi: 'Dhanu',
    zodiac: 'Sagittarius',
    dateRange: 'November 21 – December 20',
    lord: 'Guru (Jupiter)',
    syllables: ['Ye', 'Yo', 'Yho', 'Bha', 'Bhi', 'Bhee', 'Bhu', 'Bhoo', 'Dha', 'Pha', 'Fa', 'Bhe', 'Bhay'],
    traits: [
      'Generous, bold, warm-hearted, charitable, and truth-loving',
      'Enthusiastic about higher education, travel, philosophy, and ethics',
      'Intuitive and outspoken with deep respect for justice and culture',
    ],
    careers: ['Teaching & Academia', 'Public Speaking', 'Banking', 'Publishing', 'Corporate Law', 'Civil Engineering'],
    compatible: ['Aries', 'Gemini', 'Leo', 'Sagittarius'],
  },
  {
    rashi: 'Makara',
    zodiac: 'Capricorn',
    dateRange: 'December 21 – January 20',
    lord: 'Shani (Saturn)',
    syllables: ['Bho', 'Bhau', 'Ja', 'Ji', 'Jee', 'Khi', 'Khee', 'Khu', 'Khoo', 'Khey', 'Kho', 'Ga', 'Gi', 'Gee'],
    traits: [
      'Prudent, methodical, hardworking, self-reliant, and persistent',
      'Strong strategist who handles long-term responsibilities patiently',
      'Steadfast and loyal once committed to a path or partnership',
    ],
    careers: ['Engineering & Construction', 'Land & Agriculture', 'Law', 'Scientific Research', 'Enterprise Leadership'],
    compatible: ['Cancer', 'Scorpio', 'Pisces'],
  },
  {
    rashi: 'Kumbha',
    zodiac: 'Aquarius',
    dateRange: 'January 21 – February 20',
    lord: 'Shani (Saturn)',
    syllables: ['Gu', 'Goo', 'Gey', 'Gay', 'Go', 'Gau', 'Sa', 'Sha', 'Si', 'See', 'Shi', 'Su', 'Soo', 'Say', 'So', 'Da'],
    traits: [
      'Intelligent, humane, original, and gifted with sharp reasoning',
      'Unconventional thinker valuing sincere friendships and ethics',
      'Self-controlled, practical, and dependable in partnerships',
    ],
    careers: ['Science & Medicine', 'Executive Leadership', 'Advisory & Lecturing', 'Astrology & Numerology', 'Export'],
    compatible: ['Gemini', 'Libra'],
  },
  {
    rashi: 'Meena',
    zodiac: 'Pisces',
    dateRange: 'February 21 – March 20',
    lord: 'Guru (Jupiter)',
    syllables: ['Tha', 'Jha', 'Ja', 'Ana', 'Di', 'Dee', 'Du', 'Doo', 'De', 'Day', 'Do', 'Dau', 'Cha', 'Chi', 'Chee'],
    traits: [
      'Compassionate, philosophical, imaginative, polite, and versatile',
      'Affectionate, hospitable, and drawn to creative or service vocations',
      'Deeply empathetic; thrives with steady routines that nurture focus',
    ],
    careers: ['Poetry, Music & Fine Arts', 'Education', 'Healthcare', 'Finance & Banking', 'Hospitality', 'Spiritual Sciences'],
    compatible: ['Cancer', 'Virgo'],
  },
];
