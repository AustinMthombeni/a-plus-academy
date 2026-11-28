export interface SubjectItem {
  name: string;
  gradeRange: "Grades 7–9" | "Grades 10–12";
  description: string;
}

export interface TutoringPackage {
  id: string;
  name: string;
  type: "one-on-one" | "group";
  priceLabel: string;
  priceAmount: number;
  billingCycle: "per hour" | "per month";
  hoursIncluded: number | null;
  effectiveHourlyRate: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export const ACADEMY_INFO = {
  name: "A+ Academy",
  tagline: "Confidence. Knowledge. Results.",
  phoneDisplay: "082 735 3407",
  phoneRaw: "0827353407",
  whatsappInternational: "27827353407",
  defaultWhatsappMessage:
    "Hello A+ Academy, I would like to enquire about tutoring services.",
  founder: {
    name: "Austin Mthombeni",
    title: "Founder & Lead Tutor",
    university: "University of the Witwatersrand (Wits)",
    credentials: [
      "Two-time Wits graduate",
      "BSc Computer Science",
      "BSc Honours in Computer Science",
      "Three years of tutoring experience",
    ],
    bio: [
      "Austin Mthombeni is the founder of A+ Academy and a two-time graduate of the University of the Witwatersrand, holding both a Bachelor of Science in Computer Science and a BSc Honours in Computer Science.",
      "With three years of dedicated tutoring experience, Austin has built a strong track record of helping learners strengthen their foundational understanding, build genuine academic confidence, and perform well in their school assessments.",
      "His approach combines structured problem-solving from his computer science training with patient, learner-centred instruction tailored to each student's pace and curriculum needs.",
    ],
    imageSrc: "/images/founder-graduation.jpg",
    imageAlt: "Austin Mthombeni graduation portrait — Founder of A+ Academy",
  },
} as const;

export const SUBJECTS: SubjectItem[] = [
  {
    name: "Mathematics",
    gradeRange: "Grades 7–9",
    description:
      "Building strong algebraic thinking, number sense, geometry, and problem-solving habits for Senior Phase learners.",
  },
  {
    name: "Natural Sciences",
    gradeRange: "Grades 7–9",
    description:
      "Developing curiosity and clear scientific reasoning across matter, energy, life, and earth systems.",
  },
  {
    name: "Mathematics",
    gradeRange: "Grades 10–12",
    description:
      "Focused FET preparation covering functions, calculus, trigonometry, Euclidean geometry, and exam technique.",
  },
  {
    name: "Physical Sciences",
    gradeRange: "Grades 10–12",
    description:
      "Mastering mechanics, electricity, waves, and chemical systems through step-by-step conceptual and numerical practice.",
  },
  {
    name: "Life Sciences",
    gradeRange: "Grades 10–12",
    description:
      "Structured support for biological processes, genetics, evolution, and clear scientific essay and diagram interpretation.",
  },
  {
    name: "Geography",
    gradeRange: "Grades 10–12",
    description:
      "Climatology, geomorphology, settlement geography, and practical mapwork skills for confident exam performance.",
  },
];

export const TUTORING_PACKAGES: TutoringPackage[] = [
  {
    id: "one-on-one-payg",
    name: "Pay As You Go",
    type: "one-on-one",
    priceLabel: "R170",
    priceAmount: 170,
    billingCycle: "per hour",
    hoursIncluded: 1,
    effectiveHourlyRate: "R170/hour",
    description:
      "Flexible individual sessions ideal for targeted topic revision, test preparation, or occasional support.",
    features: [
      "1-on-1 personalised attention",
      "R170 per hour — pay per session",
      "No monthly commitment required",
      "Tailored to learner's current school topics",
    ],
  },
  {
    id: "one-on-one-6h",
    name: "6 Hours Monthly",
    type: "one-on-one",
    priceLabel: "R900",
    priceAmount: 900,
    billingCycle: "per month",
    hoursIncluded: 6,
    effectiveHourlyRate: "R150/hour",
    description:
      "Consistent weekly or bi-weekly support to keep pace with classwork and build steady momentum.",
    features: [
      "6 hours of 1-on-1 tutoring per month",
      "R150/hour effective rate (save R120)",
      "Structured lesson tracking",
      "Homework & assessment preparation",
    ],
  },
  {
    id: "one-on-one-12h",
    name: "12 Hours Monthly",
    type: "one-on-one",
    priceLabel: "R1,620",
    priceAmount: 1620,
    billingCycle: "per month",
    hoursIncluded: 12,
    effectiveHourlyRate: "R135/hour",
    description:
      "Our most balanced monthly plan for learners tackling multiple subjects or closing foundational gaps.",
    features: [
      "12 hours of 1-on-1 tutoring per month",
      "R135/hour effective rate (save R420)",
      "Comprehensive concept reinforcement",
      "Regular exam & past-paper practice",
    ],
    highlighted: true,
  },
  {
    id: "one-on-one-16h",
    name: "16 Hours Monthly",
    type: "one-on-one",
    priceLabel: "R1,920",
    priceAmount: 1920,
    billingCycle: "per month",
    hoursIncluded: 16,
    effectiveHourlyRate: "R120/hour",
    description:
      "Intensive academic support designed for Matric preparation or multi-subject mastery.",
    features: [
      "16 hours of 1-on-1 tutoring per month",
      "R120/hour effective rate (best value)",
      "4 hours per week structured guidance",
      "Deep exam readiness & study planning",
    ],
  },
  {
    id: "group-monthly",
    name: "Group Tutoring",
    type: "group",
    priceLabel: "R800",
    priceAmount: 800,
    billingCycle: "per month",
    hoursIncluded: 8,
    effectiveHourlyRate: "R100/hour",
    description:
      "Collaborative small-group sessions that combine structured teaching with peer learning and accountability.",
    features: [
      "8 hours of tutoring per month",
      "R800 per learner per month (R100/hour)",
      "Interactive concept explanations",
      "Guided problem-solving & revision",
    ],
  },
];

export const TUTORING_BENEFITS = [
  {
    title: "Structured Concept Mastery",
    description:
      "We break complex topics into clear, logical steps so learners understand the why behind every formula and method.",
  },
  {
    title: "Tailored to Your Grade & Pace",
    description:
      "Whether catching up on fundamentals or aiming for top distinctions, lessons adapt to each learner's school syllabus.",
  },
  {
    title: "Exam & Assessment Readiness",
    description:
      "Guided practice with past papers, problem-solving strategies, and time management builds calm confidence before exams.",
  },
  {
    title: "Transparent Hour Tracking",
    description:
      "Clear monthly hour allocations and lesson records keep parents and learners informed at every step.",
  },
] as const;

export const GRADE_OPTIONS = [
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
] as const;
