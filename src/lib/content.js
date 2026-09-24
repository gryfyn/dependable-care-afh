import { site } from "@/lib/site";

// Page copy that is shared between pages. Photos are Unsplash stand-ins
// (see public/images/CREDITS.md) until Dependable Care supplies its own.

export const nav = [
  ["/", "Home"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/our-facility", "Our facility"],
  ["/referrals", "Referrals"],
  ["/contact", "Contact"],
];

export const serviceGroups = [
  {
    id: "stabilization",
    title: "24-hour support",
    image: "/images/hero-talk.jpg",
    summary: "Trained staff on site day and night, so residents have structure, safety and someone to talk to at any hour.",
    items: [
      ["Awake staff around the clock", "Residential staff are on site and awake 24 hours a day, 7 days a week."],
      ["Daily check-ins", "Staff check in with each resident every day about mood, sleep, stress and goals."],
      ["Predictable routine", "A steady daily structure that supports stability after a hospital stay or crisis."],
      ["Safe, calm setting", "A home-like building with secure medication storage and clear house expectations."],
    ],
  },
  {
    id: "medication",
    title: "Medication management",
    image: "/images/nurse-checkin.jpg",
    summary: "Medications given as prescribed, recorded every time, and reviewed with each resident's prescriber.",
    items: [
      ["Administration and records", "Medications stored securely, given on schedule and documented on a medication record."],
      ["Working with prescribers", "We coordinate with psychiatric and primary care prescribers and the pharmacy."],
      ["Watching for side effects", "Staff note changes and report concerns to the prescriber promptly."],
      ["Building independence", "Residents learn their own medications and routines, ready for living more independently."],
    ],
  },
  {
    id: "mental-health",
    title: "Mental health support",
    image: "/images/one-to-one.jpg",
    summary: "Individual and group support, coordinated with each resident's treatment team.",
    items: [
      ["Individual support", "One-to-one time with staff to work on personal goals and coping skills."],
      ["Skills groups", "Regular groups on coping, communication, wellness and symptom management."],
      ["Treatment coordination", "We work alongside case managers, therapists, psychiatric providers and community mental health programs."],
      ["Co-occurring recovery", "Support for residents also working on recovery from substance use."],
      ["Crisis prevention", "Personal safety plans, early warning signs and a clear plan for difficult days."],
    ],
  },
  {
    id: "life-skills",
    title: "Independent living skills",
    image: "/images/life-skills-cooking.jpg",
    summary: "Practical skills for everyday life, practiced every day so they stick.",
    items: [
      ["Cooking and nutrition", "Planning meals, shopping on a budget and cooking in a real kitchen."],
      ["Personal care and housekeeping", "Hygiene, laundry, keeping a room clean and a daily routine."],
      ["Money management", "Budgeting, paying bills and handling benefits."],
      ["Appointments and transportation", "Keeping a calendar, getting to appointments, using public transit."],
    ],
  },
  {
    id: "community",
    title: "Community integration",
    image: "/images/community-walk.jpg",
    summary: "Reconnecting with the wider community: friends, family, work, learning and things to enjoy.",
    items: [
      ["Outings and activities", "Walks, parks, libraries, shopping and community events."],
      ["Work and education", "Support to explore volunteering, classes, job training or employment."],
      ["Peer and family connection", "Help rebuilding relationships and joining peer support in the community."],
      ["Wellness and recreation", "Exercise, gardening, art and hobbies that support good mental health."],
    ],
  },
  {
    id: "transition",
    title: "Transition planning",
    image: "/images/reading.jpg",
    summary: "Planning the next step from the day someone arrives, toward the most independent setting that fits.",
    items: [
      ["Goals from day one", "Each resident's plan includes the skills and supports needed to move on."],
      ["Housing options", "Help exploring supported housing, apartments or other community settings."],
      ["Warm handoffs", "Coordination with the next provider so support continues after discharge."],
    ],
  },
];

export const day = [
  { from: 6, time: "7:00 am", title: "Wake up and morning routine", text: "Residents get up, wash, dress and tidy their rooms, with prompts and support where needed." },
  { from: 8, time: "8:00 am", title: "Breakfast and morning medications", text: "Breakfast together, then medications given and recorded by staff." },
  { from: 10, time: "10:00 am", title: "Groups and skills practice", text: "Skills groups, one-to-one time with staff, or practical sessions like cooking and budgeting." },
  { from: 12, time: "12:00 pm", title: "Lunch", text: "Often planned and cooked with residents as part of building kitchen skills." },
  { from: 13, time: "1:00 pm", title: "Appointments and community time", text: "Therapy and prescriber appointments, outings, errands, volunteering or classes." },
  { from: 17, time: "5:30 pm", title: "Dinner and evening medications", text: "A shared meal, then evening medications." },
  { from: 19, time: "7:00 pm", title: "Free time and evening check-in", text: "TV, games, phone calls, reading or art, and a check-in with staff before bed." },
  { from: 22, time: "Overnight", title: "Awake staff all night", text: "Staff stay awake and on site through the night for safety and anyone who needs support." },
];

export const admissionSteps = [
  ["Referral", "A case manager, hospital social worker, community mental health program or family member contacts us about a possible resident."],
  ["Screening", "We review the referral packet and talk with the referral source to understand needs, history and goals."],
  ["Interview and tour", "The prospective resident visits (or joins by video), meets staff and sees the facility. It has to feel right for them too."],
  ["Admission and treatment plan", "On move-in, we complete an assessment and build an individual plan with the resident and their team."],
];

export const galleryPhotos = [
  { src: "/images/living-room.jpg", alt: "Bright shared living room with sofa and armchairs", caption: "Shared living room" },
  { src: "/images/bedroom.jpg", alt: "Resident bedroom with a made bed and window", caption: "Resident bedroom" },
  { src: "/images/kitchen.jpg", alt: "Kitchen with a wooden table", caption: "Kitchen for skills practice" },
  { src: "/images/dining-room.jpg", alt: "Dining table with chairs in a bright room", caption: "Dining room" },
  { src: "/images/garden.jpg", alt: "Back garden with lawn and patio seating", caption: "Outdoor space" },
  { src: "/images/living-room-2.jpg", alt: "Quiet sitting room with a sofa and plants", caption: "Quiet room" },
  { src: "/images/bathroom.jpg", alt: "Clean bathroom with grab bars", caption: "Bathroom" },
  { src: "/images/bedroom-2.jpg", alt: "Second bedroom with white bedding", caption: "Bedroom" },
  { src: "/images/house-exterior-2.jpg", alt: "The building from the street", caption: "Out front" },
  { src: "/images/gardening.jpg", alt: "Hands planting in a garden bed", caption: "Garden projects" },
];

export const faqs = [
  ["Who can make a referral?", "Case managers, hospital social workers, community mental health programs, care coordinators, families and individuals themselves. Most referrals come through a treatment team."],
  ["How long do residents stay?", "It depends on each person's needs and goals. Stays are reviewed regularly with the resident and their team, always working toward the next, more independent setting."],
  ["Can residents leave the facility?", "Residents take part in community outings, appointments and activities. Time away is planned in line with each person's treatment plan and any legal requirements."],
  ["Can family visit?", `Yes. Family involvement is encouraged when the resident wants it. ${site.visitingHours}.`],
  ["Do you accept people with co-occurring substance use?", "Often, yes, when the person is working on recovery. We'll talk through each situation during screening."],
  ["What if someone is in crisis?", "Staff follow each resident's safety plan and work with crisis services. In an emergency we call 911. Anyone can call or text 988 for the Suicide & Crisis Lifeline."],
  ["What happens at discharge?", "We plan discharge with the resident and their team well ahead of time, and coordinate with the next provider so support carries on."],
  ["Do you have an opening now?", "Openings change often. Call us for current availability."],
];
