export type NavItem = {
  id: string;
  label: string;
};

export type ScheduleEvent = {
  id: string;
  title: string;
  time: string;
  endTime: string;
  startIso: string;
  endIso: string;
  venue: string;
  address: string;
  note: string;
  mapEmbed: string;
  mapLink: string;
  directionsLink: string;
};

export const couple = {
  bride: {
    fullName: "Marvie Dane Tupas",
    firstName: "Marvie Dane",
  },
  groom: {
    fullName: "Arnulfo Bernaje Jr",
    firstName: "Arnulfo Jr",
  },
  displayNames: "Arnulfo Jr & Marvie Dane",
  shortNames: "Arnulfo & Marvie",
  hashtag: "#ArnulfoAndMarvie2027",
};

export const weddingDate = {
  day: "Friday",
  dateLabel: "April 23, 2027",
  longLabel: "Friday, April 23, 2027",
  target: "2027-04-23T14:00:00+08:00",
  city: "Bacolod City, Negros Occidental",
  region: "Western Visayas, Philippines",
};

export const verse = {
  text: "The Lord has done great things for us, and we are filled with joy.",
  citation: "Psalm 126:3",
};

export const invitation = {
  kicker: "Our forever begins…",
  welcome:
    "With thanksgiving to God, and together with our parents, it is with joy that we invite you to a celebration of love as we are united in marriage.",
  storyLead: "Two lives, one vow, and a joy we cannot keep to ourselves.",
  story:
    "What began as an ordinary meeting grew into a love we now commend to God. Through quiet faithfulness, shared laughter, and the grace that carried us here, we found a home in each other.",
  storyClose:
    "On this Friday in April, surrounded by the people who have shaped our lives, we will make our vows and begin the rest of our days as one. We are filled with joy — and we cannot wait to share it with you.",
};

export const rsvp = {
  deadlineLabel: "March 15, 2027",
  deadlineIso: "2027-03-15",
  contactName: "Marvie Dane Tupas",
  phoneDisplay: "0450 306 579",
  whatsapp: "https://wa.me/61450306579",
};

export const navItems: NavItem[] = [
  { id: "welcome", label: "Welcome" },
  { id: "story", label: "Our Story" },
  { id: "schedule", label: "Schedule & Venues" },
  { id: "attire", label: "Wedding Attire" },
  { id: "stay", label: "Where to Stay" },
  { id: "transport", label: "Transportation" },
  { id: "menu", label: "Menu" },
  { id: "gifts", label: "Tokens of Love" },
  { id: "entourage", label: "Entourage" },
  { id: "rsvp", label: "RSVP" },
  { id: "faq", label: "Q&A" },
];

const lourdesQuery = encodeURIComponent(
  "Our Lady of Lourdes Parish, Barangay Granada, Bacolod City, Negros Occidental",
);
const anyagQuery = encodeURIComponent(
  "Anyag Leisure Farm & Resort, HDA Sto. Domingo, Brgy. Granada, Bacolod City",
);

export const events: ScheduleEvent[] = [
  {
    id: "ceremony",
    title: "Wedding Ceremony",
    time: "2:00 PM",
    endTime: "4:00 PM",
    startIso: "2027-04-23T14:00:00+08:00",
    endIso: "2027-04-23T16:00:00+08:00",
    venue: "Our Lady of Lourdes Parish",
    address: "Barangay Granada, Bacolod City, Negros Occidental",
    note: "Join us as we exchange our vows and begin this beautiful new chapter together, surrounded by the family and friends who have shared in our journey.",
    mapEmbed: `https://maps.google.com/maps?q=${lourdesQuery}&z=16&output=embed`,
    mapLink: `https://www.google.com/maps/search/?api=1&query=${lourdesQuery}`,
    directionsLink: `https://www.google.com/maps/dir/?api=1&destination=${lourdesQuery}`,
  },
  {
    id: "cocktail",
    title: "Cocktail Hour",
    time: "4:00 PM",
    endTime: "5:30 PM",
    startIso: "2027-04-23T16:00:00+08:00",
    endIso: "2027-04-23T17:30:00+08:00",
    venue: "Anyag Leisure Farm & Resort",
    address:
      "HDA Sto. Domingo, Brgy. Granada, Bacolod City, Negros Occidental, Philippines",
    note: "Following the ceremony, we invite you to join us for cocktails and canapés as we gather, raise a glass, and celebrate.",
    mapEmbed: `https://maps.google.com/maps?q=${anyagQuery}&z=16&output=embed`,
    mapLink: `https://www.google.com/maps/search/?api=1&query=${anyagQuery}`,
    directionsLink: `https://www.google.com/maps/dir/?api=1&destination=${anyagQuery}`,
  },
  {
    id: "reception",
    title: "Dinner & Reception",
    time: "5:30 PM",
    endTime: "11:00 PM",
    startIso: "2027-04-23T17:30:00+08:00",
    endIso: "2027-04-23T23:00:00+08:00",
    venue: "Anyag Leisure Farm & Resort",
    address:
      "HDA Sto. Domingo, Brgy. Granada, Bacolod City, Negros Occidental, Philippines",
    note: "Join us for an elegant evening of dinner, music, heartfelt toasts, and dancing as we celebrate our marriage and the beginning of our life together.",
    mapEmbed: `https://maps.google.com/maps?q=${anyagQuery}&z=16&output=embed`,
    mapLink: `https://www.google.com/maps/search/?api=1&query=${anyagQuery}`,
    directionsLink: `https://www.google.com/maps/dir/?api=1&destination=${anyagQuery}`,
  },
];

export const attire = {
  theme: "Strictly Formal",
  intro:
    "We would love to see our family and friends dress up with us. The dress code is strictly formal, in keeping with our Vintage Elegance celebration.",
  ladies:
    "Floor-length gown in shades of Brown, Nude, Sage Green, or Moss Green.",
  gentlemen: "Black suit, white dress shirt, and black bow tie.",
  palette: [
    { name: "Brown", hex: "#8B5E3C" },
    { name: "Nude", hex: "#DCC3A8" },
    { name: "Sage Green", hex: "#9CAF88" },
    { name: "Moss Green", hex: "#6E7F4A" },
  ],
  avoid: [
    { name: "White", hex: "#F7F4EF" },
    { name: "Ivory", hex: "#EDE4D4" },
    { name: "Burgundy", hex: "#6B2430" },
  ],
  shoes:
    "Anyag is a leisure farm with gardens and lawn. Ladies, please choose block heels, wedges, or elegant flats rather than stilettos.",
};

export const hotels = [
  {
    name: "Anyag Leisure Farm & Resort",
    distance: "Reception venue",
    note: "Stay where we celebrate. Anyag offers countryside rooms on the same grounds as cocktail hour and dinner — a restful choice if you would like to linger after the last dance.",
    address: "HDA Sto. Domingo, Brgy. Granada, Bacolod City",
    link: "https://www.google.com/maps/search/?api=1&query=Anyag+Leisure+Farm+Resort+Granada+Bacolod",
    image:
      "https://images.unsplash.com/photo-1600585154340-0ef53e42b35f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Eastview Hotel",
    distance: "About 20 minutes",
    note: "A comfortable city stay along Circumferential Road, with a straightforward drive toward Granada for both the ceremony and reception.",
    address: "Carlos Hilado Circumferential Road, Brgy. Villamonte, Bacolod City",
    link: "https://eastviewhotel.com",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Seda Capitol Central",
    distance: "About 25 minutes",
    note: "An elegant downtown hotel beside the Negros Occidental Provincial Capitol — polished rooms, reliable service, and an easy base for exploring Bacolod.",
    address: "Lacson St. cor. North Capitol Road, Bacolod City",
    link: "https://www.sedahotels.com/capitolcentral",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "L'Fisher Hotel",
    distance: "About 25 minutes",
    note: "A Bacolod classic on Lacson Street. Warm hospitality, a central location, and a familiar favorite for many visiting families.",
    address: "14th Lacson Street, Bacolod City",
    link: "https://www.lfisherhotelbacolod.com",
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80",
  },
];

export const transport = {
  intro:
    "The ceremony and reception are both in Barangay Granada, so the transfer between church and farm is short. We recommend arriving in Bacolod the night before if you are traveling from another city.",
  items: [
    {
      title: "By air",
      body: "Fly into Bacolod–Silay Airport (BCD). The airport is about 45 minutes from Granada by car, depending on traffic. Taxis and Grab are available at arrivals.",
    },
    {
      title: "Church to reception",
      body: "Our Lady of Lourdes Parish and Anyag Leisure Farm sit in the same barangay. Allow about 10–15 minutes between the ceremony and cocktail hour.",
    },
    {
      title: "Parking",
      body: "Parking is available at the parish grounds and at Anyag. If you prefer not to drive, Grab and private vans are easy to arrange in Bacolod.",
    },
    {
      title: "Getting around",
      body: "Grab operates in Bacolod City. For a seamless day, we suggest booking a car with a driver or traveling with family staying at the same hotel.",
    },
  ],
};

export const menuCourses = [
  { course: "Welcome", dish: "Garden canapés & chilled refreshments" },
  { course: "First", dish: "Seasonal soup, served warm" },
  { course: "Garden", dish: "Greens with olive oil & local greens" },
  { course: "Main", dish: "A plated choice of beef, chicken, or fish" },
  { course: "Sweet", dish: "Wedding cake and a light dessert" },
  { course: "Toast", dish: "Wine, juice, and coffee for the evening" },
];

export const gifts = {
  intro:
    "Your presence at our wedding is the greatest gift we could ask for.",
  body: "As we will be returning to Australia after our celebration, we kindly request no boxed or physical gifts. Should you wish to bless us further, a monetary gift would be deeply appreciated as we begin this new chapter together. Your love and support mean the world to us.",
};

export const entourage = {
  note: "The beloved family and friends who stand with us as we begin our forever.",
  parents: [
    {
      title: "Parents of the Groom",
      names: ["Engr. Arnulfo Bernaje Sr.", "Mrs. Inez Bernaje"],
    },
    {
      title: "Parents of the Bride",
      names: ["Mr. Danilo Tupas", "Mrs. Melva Tupas"],
    },
  ],
  principalSponsors: {
    title: "Principal Sponsors",
    columns: [
      {
        title: "Gentlemen",
        names: [
          "Hon. Judge Conrado Estreller Jr.",
          "Hon. Julian Gatuslao",
          "Hon. Myco Eliver",
          "Dr. Ronel Sapu-an",
          "Engr. Charles Diño",
          "Engr. Jesus Verde",
          "Engr. Mayo Pelagio",
          "Engr. Patrick Mabag",
          "Engr. Regie Calvo",
          "Engr. Ritchie Nillos",
          "Engr. Christopher Taclobos",
          "SPO4 Miguelito Garque",
          "Mr. Jess Mar Lozada",
          "Mr. Louie Adon",
          "Mr. Paterno Tuhao Jr.",
          "Mr. Edward Verzosa",
          "Mr. Eliodoro Examen",
          "Mr. Francisco Vaflor",
          "Mr. Jolito Tupas",
          "Mr. Lorenzo Eliver",
          "Mr. Lorenzo Tumbis",
          "Mr. Louie Eliver",
          "Mr. Pablito Verzosa",
          "Mr. Regino Jose Presillas",
          "Mr. Rey Guerra",
          "Mr. Woonseok Chae",
          "Mr. Roberto Segovia",
          "Mr. Truman Baling",
          "Mr. Donald Decatoria Sr.",
        ],
      },
      {
        title: "Ladies",
        names: [
          "Mrs. Rosalie Bayle-Padrid",
          "Dr. Judy Paez",
          "Mrs. Ma. Leona Carmena Eliver",
          "Dr. Flerida Demegillo",
          "Engr. Marjorie Diño",
          "Mrs. Rose Cordero",
          "Engr. Ma. Lina Bautista",
          "Engr. Glia Mabag",
          "Engr. Ma Zella Lasola",
          "Engr. Amelita Baculna",
          "Mrs. Karla Salvallon",
          "Mrs. Leah Garque",
          "Mrs. Rachel Ann Piansay-Peralta",
          "Mrs. Joan Adon",
          "Mrs. Ofelia Kepros",
          "Mrs. Sugar Tongson",
          "Engr. Ma. Cecilia Quilab",
          "Mrs. Judith Vaflor",
          "Mrs. Mary Jane Tupas",
          "Mrs. Imelda Eliver",
          "Mrs. Mary Glo Aronales",
          "Mrs. Angie Claudine Eliver",
          "Mrs. Rhodelia Gauma",
          "Mrs. Juanita Escalante",
          "Mrs. Elma Guerra",
          "Mrs. Helen Bajada",
          "Mrs. Suzette Segovia",
          "Mrs. Gesila Talisay",
          "Mrs. Ma. Leah Decatoria",
        ],
      },
    ],
  },
  honorAttendants: [
    {
      title: "Best Man",
      names: ["Engr. Carmelo Lasola"],
    },
    {
      title: "Maid of Honor",
      names: ["Dr. Tanya Julyn Paez"],
    },
    {
      title: "Man of Honor",
      names: ["Mr. Dave Tajanlangit"],
    },
  ],
  weddingParty: [
    {
      title: "Groomswomen",
      names: [
        "Ms. Lyrine Ortiz",
        "Ms. Jordan Carson",
        "Ms. Alexa Marie Verzosa",
      ],
    },
    {
      title: "Bridesmen",
      names: [
        "Mr. Justine Yee",
        "Mr. Prins Gesulgon",
        "Mr. Vansh Bhardwaj",
      ],
    },
  ],
  attendants: [
    {
      title: "Groomsmen",
      names: [
        "Mr. Armando Verzosa III",
        "Mr. Austin Clark Temana",
        "Mr. Jeson Sanita",
        "Mr. Cristian Jan Luberas",
        "Mr. Jaime Padrid",
        "Mr. Josh Bickerdike",
        "Engr. Dennis Vega",
        "Engr. Garry Gomez Jr.",
        "Engr. Gideon Lorenzo Montealegre",
        "Engr. Ivan Carlo Tiña",
        "Engr. Juan Miguel Quiñones",
        "Engr. Karl Julius Siosan",
        "Engr. King Renier Sevillo",
        "Engr. Leuven Sanre Dalisay",
        "Engr. Raine Patrick Nicholas Gravanto",
      ],
    },
    {
      title: "Bridesmaids",
      names: [
        "Ms. Hyacinth Bernaje",
        "Ms. Danica Bianca Uygioco",
        "Ms. Danice Marie Francesca Suacito",
        "Ms. Elaika Jed Rosquillo",
        "Ms. Farrah May Carcedo",
        "Ms. Kadek Devi Widiadyani",
        "Ms. Mikaela Chanelle Eliver",
        "Ms. Ma. Jean Vanguardia",
        "Ms. Mutia Ardelia Hakim",
        "Ms. Rina June Pasustento",
        "Ms. Vanessa Aurelia Matthew",
      ],
    },
    {
      title: "Junior Bridesmaids",
      names: [
        "Ms. Alejah Miel Mudanza",
        "Ms. Amity Al Rose Temana",
        "Ms. Aubrey Claire Temana",
        "Ms. Claudia Louisse Eliver",
      ],
    },
  ],
  secondarySponsors: [
    {
      title: "Candle",
      names: ["Mr. John Dexter Tupas", "Mrs. Christine Joy Tupas"],
    },
    {
      title: "Veil",
      names: ["Engr. Manuel Paolo Masias", "Engr. Justine Marie Masias"],
    },
    {
      title: "Cord",
      names: ["Mr. Dennis Tupas", "Mrs. Ciara Anne Tupas"],
    },
  ],
  bearers: [
    {
      title: "Ring Bearer",
      names: ["Callyx Javier Tupas"],
    },
    {
      title: "Coin Bearer",
      names: ["Khyle Caleb Liu"],
    },
    {
      title: "Bible Bearer",
      names: ["Peter William Verzosa"],
    },
  ],
  flowerGirls: {
    title: "Flower Girls",
    names: [
      "Anne Lorraine Centena",
      "Amhira Lightzane Agbuya",
      "Adrianna Gale Braca",
      "Khylie Calen Liu",
      "Reilah Katniss Guerra",
      "Zephyra Drae Decatoria",
      "Zsophia Elise Tiña",
      "Cylvi Darzelle Tupas",
      "Dennise Cate Tupas",
      "Danielle Celestine Tupas",
    ],
  },
};

export const faqs = [
  {
    question: "What is the RSVP deadline?",
    answer:
      "Please RSVP by March 15, 2027 so we can prepare an accurate headcount for church and dinner.",
  },
  {
    question: "Who should I contact if I have questions?",
    answer:
      "Reach Marvie Dane Tupas on WhatsApp at 0450 306 579. We are happy to help.",
  },
  {
    question: "What should I wear?",
    answer:
      "Strictly formal. Ladies: a floor-length gown in brown, nude, sage green, or moss green. Gentlemen: black suit, white dress shirt, and black bow tie. Please avoid white, ivory, and burgundy.",
  },
  {
    question: "Can I bring a guest?",
    answer:
      "Please follow the names on your invitation. If you hope to bring someone who is not listed, message Marvie before the RSVP deadline.",
  },
  {
    question: "Are children welcome?",
    answer:
      "We adore your little ones. Seating is reserved for named guests, so please RSVP only for those listed on your invitation.",
  },
  {
    question: "Is the celebration indoors or outdoors?",
    answer:
      "The ceremony is in church. Cocktail hour and reception are at Anyag Leisure Farm, with garden grounds and indoor function spaces. April in Bacolod is warm — light, breathable formalwear is ideal.",
  },
  {
    question: "May we take photos?",
    answer:
      "Yes — we would love your photos after the ceremony. We kindly ask for an unplugged Mass: no phones or cameras while we exchange our vows.",
  },
  {
    question: "Do you have a wedding hashtag?",
    answer: `${couple.hashtag} — please tag us if you share photos after the day.`,
  },
];

export const gallery = {
  welcome: {
    src: "/photos/arnulfo-marvie-crossing.jpg",
    alt: "Arnulfo Jr and Marvie Dane walking hand in hand across a city street",
  },
  story: {
    src: "/photos/arnulfo-marvie-doors.jpg",
    alt: "Arnulfo Jr and Marvie Dane standing together in a sunlit stone doorway",
  },
};
