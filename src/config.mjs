// ============================================================================
//  MAYURA PACKERS AND MOVERS — CENTRAL SITE CONFIGURATION
//  Edit business details, copy, services and SEO text here, then run:
//      node build.mjs
//  Everything on the website (header, footer, forms, schema, sitemap) reads
//  from this one file.
// ============================================================================

export const site = {
  // Live address. With a custom domain, set url to it (no trailing slash) and basePath to "".
  // It is used for canonical URLs, Open Graph tags, sitemap.xml and robots.txt.
  url: "https://beingbrieflocalseo-hub.github.io/mayurapackersandmovers",
  basePath: "/mayurapackersandmovers",
  lastModified: "2026-12-11",
  language: "en-IN",
  themeColor: "#0b1f4a",
};

export const business = {
  name: "Mayura Packers and Movers",
  shortName: "Mayura",
  tagline: "Safe Packing | Careful Handling | Reliable Moving Support",
  phoneDisplay: "+91 9791920359",
  phoneTel: "+919791920359",
  whatsappNumber: "919791920359", // country code + number, no "+" or spaces
  address: {
    street: "24, Manthoppu Street",
    area: "Moongilthottam",
    city: "Mayiladuthurai",
    state: "Tamil Nadu",
    postalCode: "609305",
    country: "IN",
  },
  // Primary service location text used in headings and copy
  locality: "Mayiladuthurai",
};

export const nav = [
  { label: "Home", href: "index.html" },
  { label: "Services", href: "services.html" },
  { label: "Gallery", href: "gallery.html" },
  { label: "Contact", href: "contact.html" },
];

export const hero = {
  image: "team-carrying-wardrobe",
  imageAlt:
    "Mayura Packers and Movers team carrying a shrink-wrapped wooden wardrobe towards a moving truck",
  eyebrow: "Packers and Movers · Mayiladuthurai, Tamil Nadu",
  title: "Reliable Packers and Movers in Mayiladuthurai",
  subtitle:
    "Make your relocation simple, safe and stress-free with Mayura Packers and Movers. Get professional support for your household and office shifting requirements.",
  primaryCta: "Get Free Moving Quote",
  highlights: ["Safe Packing", "Careful Handling", "Reliable Moving Support"],
};

export const intro = {
  eyebrow: "About Mayura Packers and Movers",
  title: "Local packers and movers in Mayiladuthurai, for homes and offices",
  paragraphs: [
    "Moving is more than carrying boxes from one place to another. Your furniture, appliances, documents and everyday belongings all need to arrive in good condition. Mayura Packers and Movers is a packing and moving service based at Manthoppu Street, Moongilthottam, Mayiladuthurai, set up to help families and businesses plan a smoother shift.",
    "Tell us what you are moving, where it is going and when you would like to move. We will talk through your requirements, suggest how the work can be handled and share a quotation, so you know what to expect before shifting day.",
  ],
  points: [
    "Furniture wrapped and protected before it is lifted",
    "Household goods packed in sturdy carton boxes",
    "Loading and unloading handled by a trained moving team",
    "Simple enquiry by phone call or WhatsApp",
  ],
  image: "packing-team-in-action",
  imageAlt:
    "Mayura Packers and Movers team packing household goods in a living room with carton boxes, bubble wrap and packing tape",
};

// Service enquiry-based: do not claim availability beyond what the business confirms.
export const services = [
  {
    id: "household-shifting",
    icon: "home",
    title: "Household Shifting",
    summary: "Complete help to pack and move your home.",
    bullets: [
      "Packing and moving household goods",
      "Furniture and appliance handling",
      "Residential relocation assistance",
    ],
    image: "packed-boxes-living-room",
    imageAlt:
      "Household goods packed in carton boxes with a wrapped armchair ready for house shifting in Mayiladuthurai",
  },
  {
    id: "office-relocation",
    icon: "briefcase",
    title: "Office Relocation",
    summary: "Move your workplace with minimum disruption.",
    bullets: [
      "Office furniture shifting",
      "Equipment and document packing",
      "Business relocation assistance",
    ],
    image: "office-relocation",
    imageAlt:
      "Mayura movers carrying an office desk while other team members wrap chairs and pack equipment during an office relocation",
  },
  {
    id: "local-shifting",
    icon: "map",
    title: "Local Shifting",
    summary: "Short-distance moves for homes and apartments.",
    bullets: [
      "Local home and apartment shifting",
      "Short-distance relocation",
    ],
    image: "carrying-wooden-bed",
    imageAlt:
      "Two movers carrying a wrapped wooden cot from a house to the moving truck for a local shifting job",
  },
  {
    id: "packing-services",
    icon: "package",
    title: "Packing Services",
    summary: "Careful packing before anything is moved.",
    bullets: [
      "Carton box packing",
      "Furniture protection",
      "Safe packing assistance",
    ],
    image: "packing-team-in-action",
    imageAlt:
      "Mover sealing a Mayura carton box with tape while teammates wrap furniture with bubble wrap",
  },
  {
    id: "loading-unloading",
    icon: "truck",
    title: "Loading and Unloading",
    summary: "Careful lifting at both ends of your move.",
    bullets: [
      "Careful handling of household goods",
      "Loading and unloading assistance",
    ],
    image: "loading-sofa-truck",
    imageAlt:
      "Movers loading a protected wooden sofa into a Mayura Packers and Movers truck",
  },
  {
    id: "furniture-moving",
    icon: "layers",
    title: "Furniture Moving",
    summary: "Protective wrapping for bulky furniture.",
    bullets: ["Sofa, bed, wardrobe and other furniture transportation"],
    image: "wrapping-sofa",
    imageAlt:
      "Mayura mover wrapping a sofa with protective stretch film before transportation",
  },
  {
    id: "commercial-goods",
    icon: "box",
    title: "Commercial Goods Moving",
    summary: "Packing and moving goods for your business.",
    bullets: ["Packing and moving commercial goods"],
    image: "packing-supplies-apartment",
    imageAlt:
      "Stacked carton boxes, bubble wrap rolls and packing tape ready for moving commercial goods",
  },
  {
    id: "vehicle-transportation",
    icon: "car",
    title: "Vehicle Transportation",
    summary: "Ask us about relocating your vehicle.",
    bullets: ["Vehicle relocation enquiry service"],
    image: "moving-truck",
    imageAlt:
      "Mayura Packers and Movers goods transportation truck parked on a residential street",
    focus: "18% 50%",
  },
];

export const whyChoose = [
  {
    icon: "shield",
    title: "Careful Packing and Handling",
    text: "Furniture is wrapped and goods are boxed so they are protected while they are lifted, loaded and carried.",
  },
  {
    icon: "users",
    title: "Customer-Focused Service",
    text: "We listen to what you need, explain how the work will be handled and keep the conversation simple.",
  },
  {
    icon: "truck",
    title: "Convenient Moving Assistance",
    text: "Packing, loading, transport and unloading support, so you are not coordinating several different people.",
  },
  {
    icon: "home",
    title: "Household and Office Relocation",
    text: "Whether it is a family home or a workplace, we plan the move around the kind of items you have.",
  },
  {
    icon: "message",
    title: "Easy Booking Enquiries",
    text: "Call us or send a WhatsApp message. Our enquiry form even prepares the message for you.",
  },
  {
    icon: "pin",
    title: "Local Moving Support",
    text: "Based in Moongilthottam, Mayiladuthurai, we are close to the families and businesses we serve.",
  },
];

export const process = [
  {
    title: "Contact Us",
    text: "Call or WhatsApp to explain your shifting requirements.",
  },
  {
    title: "Get a Quote",
    text: "Discuss your moving requirements and receive a quotation.",
  },
  {
    title: "Packing",
    text: "Arrange packing and preparation for transportation.",
  },
  {
    title: "Moving",
    text: "Coordinate the relocation and delivery process.",
  },
];

// Gallery: file base names in assets/img (without size suffix)
export const gallery = [
  { image: "team-carrying-wardrobe", alt: "Smiling Mayura movers carrying a wrapped wooden wardrobe outside a house" },
  { image: "wrapping-sofa", alt: "Movers wrapping a sofa with protective film in a living room" },
  { image: "moving-truck", alt: "Mayura Packers and Movers truck with service list and phone number" },
  { image: "loading-sofa-truck", alt: "Movers loading a wrapped sofa onto the moving truck" },
  { image: "office-relocation", alt: "Mayura team moving office desks, chairs and computers" },
  { image: "carrying-wooden-bed", alt: "Two movers unloading a protected wooden cot from the truck" },
  { image: "packed-boxes-living-room", alt: "Neatly packed and taped moving boxes with wrapped armchair" },
  { image: "packing-team-in-action", alt: "Mayura team packing cartons and wrapping furniture" },
  { image: "packing-supplies-apartment", alt: "Carton boxes, bubble wrap, tape and moving blanket ready for packing" },
];

export const serviceAreas = {
  title: "Packers and Movers Services in Mayiladuthurai",
  intro: [
    "Mayura Packers and Movers is based in Moongilthottam, Mayiladuthurai, and offers local packers and movers support for home shifting, office relocation and furniture moving across the town and its surroundings.",
    "Planning a household shifting service in Mayiladuthurai, a home relocation within the district or an office shift for your business? Call or message us with your pickup and drop locations and we will let you know how we can help.",
  ],
  primary: "Mayiladuthurai",
  nearby: [
    "Sirkazhi",
    "Kuthalam",
    "Tharangambadi",
    "Poompuhar",
    "Vaitheeswaran Koil",
    "Nagapattinam",
    "Kumbakonam",
    "Chidambaram",
    "Karaikal",
  ],
  note: "Service availability for each nearby location is confirmed when you enquire. Call or WhatsApp us with your pickup and drop details.",
};

export const faqs = [
  {
    q: "How can I get a moving quote from Mayura Packers and Movers?",
    a: "Call +91 9791920359 or fill in the enquiry form on this website. The form prepares a WhatsApp message with your details, so you only need to press send. We will discuss your requirements and share a quotation.",
  },
  {
    q: "Do you handle both home and office shifting?",
    a: "Yes. We take enquiries for household shifting, office relocation, local shifting, furniture moving and commercial goods moving. Tell us what you need and we will confirm the details.",
  },
  {
    q: "Will my furniture be protected during the move?",
    a: "Furniture such as sofas, beds and wardrobes is wrapped in protective material, and household items are packed in carton boxes before loading.",
  },
  {
    q: "Which areas do you serve?",
    a: "We are based in Mayiladuthurai, Tamil Nadu and serve the town and nearby areas. Please share your pickup and drop locations when you enquire so we can confirm availability.",
  },
  {
    q: "Can I ask about moving a vehicle?",
    a: "Yes. Vehicle relocation is available as an enquiry-based service. Call or WhatsApp us with your vehicle details and locations.",
  },
];

export const enquiry = {
  title: "Get Your Free Moving Quote",
  subtitle:
    "Share a few details and we will open WhatsApp with your enquiry ready to send. You can also call us directly.",
  shiftTypes: ["Home", "Office", "Furniture", "Other"],
};

export const seo = {
  home: {
    title: "Packers and Movers in Mayiladuthurai | Mayura Packers and Movers",
    description:
      "Mayura Packers and Movers in Mayiladuthurai: household shifting, office relocation, packing and furniture moving. Call +91 9791920359 for a free moving quote.",
    path: "index.html",
  },
  services: {
    title: "Packing & Moving Services in Mayiladuthurai | Mayura Packers and Movers",
    description:
      "Household shifting, office relocation, local shifting, packing, loading and unloading and furniture moving in Mayiladuthurai. Enquire with Mayura Packers and Movers.",
    path: "services.html",
  },
  gallery: {
    title: "Moving & Packing Gallery | Mayura Packers and Movers, Mayiladuthurai",
    description:
      "See Mayura Packers and Movers at work: furniture wrapping, carton packing, loading and office relocation in Mayiladuthurai, Tamil Nadu.",
    path: "gallery.html",
  },
  contact: {
    title: "Contact Mayura Packers and Movers | Mayiladuthurai 609305",
    description:
      "Call or WhatsApp Mayura Packers and Movers, 24 Manthoppu Street, Moongilthottam, Mayiladuthurai 609305. Get a free moving quote today.",
    path: "contact.html",
  },
  notFound: {
    title: "Page Not Found | Mayura Packers and Movers",
    description: "The page you are looking for could not be found.",
    path: "404.html",
  },
  ogImage: "assets/img/og-image.jpg",
  keywords: [
    "Packers and Movers in Mayiladuthurai",
    "Best Packers and Movers in Mayiladuthurai",
    "Household Shifting Services Mayiladuthurai",
    "Home Relocation Mayiladuthurai",
    "Office Shifting Services Mayiladuthurai",
    "Packing Services in Mayiladuthurai",
    "Local Packers and Movers",
  ],
};
