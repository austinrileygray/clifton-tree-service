export const BUSINESS = {
  name: "Clifton Tree Service",
  legalName: "Clifton Tree Service LLC",
  phone: "509-398-2840",
  phoneFormatted: "509-398-2840",
  phoneHref: "tel:509-398-2840",
  email: "info@cliftontreeservice.com",
  url: "https://cliftontreeservice.com",
  address: {
    street: "17917 River Rd",
    city: "Leavenworth",
    state: "WA",
    zip: "98826",
  },
  license: "CLIFTTS765MN",
  gaId: "G-ZPTEECQ7VX",
  social: {
    instagram: "https://www.instagram.com/cliftontreeservice/",
    facebook:
      "https://www.facebook.com/profile.php?id=61573196214563",
    yelp: "https://www.yelp.com/biz/clifton-tree-service-leavenworth",
  },
  embeds: {
    jobberFormId: "56d4b9b4-cce1-4d14-91e7-afd8e2c7b653",
    ownrOpsSurvey: "N8BdZVKvocJMJt1siwPK",
    sociableKitReviews: "25568223",
  },
  serviceAreas: [
    "Leavenworth",
    "Lake Wenatchee",
    "Plain",
    "Cashmere",
    "Wenatchee",
    "Peshastin",
    "Dryden",
  ],
  googleReviewCount: 75,
  googleRating: 5,
  owners: {
    colby: {
      name: "Colby McArthur",
      role: "Owner / Lead Arborist",
    },
    izzy: {
      name: "Izzy Clark",
      role: "Operations Manager",
    },
  },
  certifications: [
    "ISA Certified Arborist on Staff",
    "TCIA Member",
    "Licensed",
    "Bonded",
    "Insured",
  ],
} as const;

export const SERVICES = [
  {
    name: "Tree Removal",
    slug: "tree-removal",
    icon: "/images/pine-round-green.svg",
    shortDesc: "Safe, professional tree removal for any size tree.",
    heroImage: "/images/worksite1_1.avif",
    isNew: false,
  },
  {
    name: "Tree Pruning & Trimming",
    slug: "tree-pruning",
    icon: "/images/pine-tree-green.svg",
    shortDesc: "Expert pruning to keep your trees healthy and beautiful.",
    heroImage: "/images/worksite2_1.avif",
    isNew: false,
  },
  {
    name: "Stump Grinding",
    slug: "stump-grinding",
    icon: "/images/stump-grinding-green.svg",
    shortDesc: "Complete stump removal so you can reclaim your yard.",
    heroImage: "/images/stump-grinding_1.avif",
    isNew: false,
  },
  {
    name: "Wildfire Mitigation",
    slug: "wildfire-mitigation",
    icon: "/images/wildfire-mitigation.svg",
    shortDesc:
      "Protect your home with defensible space and Firewise plans.",
    heroImage: "/images/clifton-tree-service-gallery-25_1.avif",
    isNew: false,
  },
  {
    name: "Emergency Tree Service",
    slug: "emergency-tree-service",
    icon: "/images/storm-cloud-green.svg",
    shortDesc: "Fast response for storm damage and hazardous trees.",
    heroImage: "/images/worksite4.jpg",
    isNew: false,
  },
  {
    name: "Site Cleanup & Wood Hauling",
    slug: "cleanup-wood-hauling",
    icon: "/images/pine-cone-green.svg",
    shortDesc: "We haul it all away and leave your property spotless.",
    heroImage: "/images/worksite3_1.avif",
    isNew: false,
  },
  {
    name: "Lot Clearing",
    slug: "lot-clearing",
    icon: "/images/pine-round-green.svg",
    shortDesc: "Clear land for building, landscaping, or fire safety.",
    heroImage: "/images/worksite1_1.avif",
    isNew: true,
  },
  {
    name: "Hazard Tree Assessment",
    slug: "hazard-tree-assessment",
    icon: "/images/storm-cloud-green.svg",
    shortDesc: "Professional evaluation of dangerous or at-risk trees.",
    heroImage: "/images/worksite4.jpg",
    isNew: true,
  },
  {
    name: "Plant Healthcare",
    slug: "plant-healthcare",
    icon: "/images/pine-tree-green.svg",
    shortDesc:
      "Disease treatment, pest control, and ongoing tree health management.",
    heroImage: "/images/worksite2_1.avif",
    isNew: true,
  },
  {
    name: "Tree Assessment & Consulting",
    slug: "tree-assessment",
    icon: "/images/pine-round-green.svg",
    shortDesc: "Expert arborist evaluations and written reports.",
    heroImage: "/images/worksite1_1.avif",
    isNew: true,
  },
] as const;

export const PROCESS_STEPS = [
  {
    icon: "/images/request-estimate.svg",
    title: "Request a free estimate",
  },
  {
    icon: "/images/receive-call.svg",
    title: "Receive a call from our team",
  },
  {
    icon: "/images/schedule-visit.svg",
    title: "Schedule an on-site visit",
  },
  {
    icon: "/images/receive-estimate.svg",
    title: "Receive your project estimate",
  },
  {
    icon: "/images/pay-deposit.svg",
    title: "Pay 50% project deposit",
  },
  {
    icon: "/images/schedule-project.svg",
    title: "We'll schedule your project!",
  },
] as const;

export const SERVICE_AREAS = [
  {
    name: "Leavenworth",
    slug: "leavenworth",
    title: "Tree Service in Leavenworth, WA | Clifton Tree Service",
    description: "Professional tree services in Leavenworth, WA. Tree removal, pruning, stump grinding, and wildfire mitigation from a certified arborist.",
  },
  {
    name: "Lake Wenatchee",
    slug: "lake-wenatchee",
    title: "Tree Service Lake Wenatchee, WA | Clifton Tree Service",
    description: "Expert tree care services in Lake Wenatchee, WA. Tree removal, wildfire mitigation, and pruning from Clifton Tree Service.",
  },
  {
    name: "Plain",
    slug: "plain-wa",
    title: "Tree Service in Plain, WA | Clifton Tree Service",
    description: "Professional tree removal and care in Plain, WA. Trusted local arborists serving the Plain community.",
  },
  {
    name: "Cashmere",
    slug: "cashmere-wa",
    title: "Tree Service in Cashmere, WA | Clifton Tree Service",
    description: "Tree removal, stump grinding, and pruning services in Cashmere, WA from certified arborists.",
  },
  {
    name: "Wenatchee",
    slug: "wenatchee",
    title: "Tree Service in Wenatchee, WA | Clifton Tree Service",
    description: "Professional tree services in Wenatchee, WA. Licensed, bonded, and insured arborists.",
  },
  {
    name: "Peshastin",
    slug: "peshastin",
    title: "Tree Service in Peshastin, WA | Clifton Tree Service",
    description: "Reliable tree removal and care services in Peshastin, WA from Clifton Tree Service.",
  },
  {
    name: "Dryden",
    slug: "dryden",
    title: "Tree Service in Dryden, WA | Clifton Tree Service",
    description: "Expert tree services in Dryden, WA. Tree removal, pruning, and emergency services.",
  },
  {
    name: "Chelan County",
    slug: "chelan-county",
    title: "Tree Service Chelan County, WA | Clifton Tree Service",
    description: "Serving all of Chelan County with professional tree removal, wildfire mitigation, and arborist services.",
  },
] as const;

export const REVIEWS = [
  {
    quote:
      "We have used Clifton Tree Service for many years, primarily for pruning ornamental trees surrounding Mountain Home lodge. However, the need for delicate tree removal has been performed near structures too. We have even hired their assistance in drone recovery in a pine tree over 100 feet tall. Their staff, expertise and communication is simply unmatched.",
    author: "Mountain Home Lodge",
    rating: 5,
  },
  {
    quote:
      "Clifton Tree Service was excellent to work with to take down a tree on our property. They have an effective and efficient communication system for providing quotes and scheduling services. They showed up right on time. Colby was great\u2014he took the tree down quickly and safely, he cleaned up the work area afterward, and he was friendly and pleasant throughout the process. We would definitely recommend them and would work with them again in the future.",
    author: "Chris M.",
    rating: 5,
  },
  {
    quote:
      "I had Colby and crew come out to remove two big trees that were right next to power lines, they did an excellent job! All the debris was chipped and hauled off, the trees were cut into rounds and stacked neatly, and the stumps were ground. Highly recommend Clifton Tree Service!",
    author: "Preston M.",
    rating: 5,
  },
  {
    quote:
      "Colby and his team are fantastic. Quick to respond, on time and complete professionals. They have went above and beyond my expectations every time I\u2019ve hired them. They\u2019re the best.",
    author: "Tyler T.",
    rating: 5,
  },
] as const;
