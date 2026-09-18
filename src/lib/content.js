// Page copy that is shared between pages. Photos are Unsplash stand-ins
// (see public/images/CREDITS.md) until Dependable Care supplies its own.

export const nav = [
  ["/", "Home"],
  ["/about", "About"],
  ["/services", "Care & services"],
  ["/our-home", "Our home"],
  ["/admissions", "Admissions"],
  ["/contact", "Contact"],
];

export const serviceGroups = [
  {
    id: "daily-living",
    title: "Daily living",
    image: "/images/care-activity.jpg",
    summary: "Hands-on help with the everyday things, given patiently and without rushing.",
    items: [
      ["Bathing and personal hygiene", "Showers or bed baths on each resident's own schedule, with privacy respected."],
      ["Dressing and grooming", "Help choosing clothes, dressing, hair care, shaving and nail care."],
      ["Toileting and continence care", "Regular, discreet support, including incontinence products and skin care."],
      ["Mobility and transfers", "Walkers, wheelchairs and one- or two-person transfers, done safely."],
      ["Laundry and housekeeping", "Personal laundry washed in-house and rooms cleaned daily."],
    ],
  },
  {
    id: "health",
    title: "Health & medication",
    image: "/images/care-checkup.jpg",
    summary: "Careful oversight of health, so small changes are caught before they become big ones.",
    items: [
      ["Medication management", "Medications stored securely, given on time and recorded every day."],
      ["Health monitoring", "Blood pressure, weight, appetite, sleep and mood watched and written down."],
      ["Working with doctors and nurses", "We coordinate with physicians, home health, hospice and pharmacies."],
      ["Appointments", "Rides arranged and notes passed back to family after each visit."],
      ["Diabetes and chronic conditions", "Blood sugar checks, special diets and plans set by the resident's doctor."],
    ],
  },
  {
    id: "memory",
    title: "Memory care",
    image: "/images/care-companionship.jpg",
    summary: "A calm, familiar setting that suits people living with dementia.",
    items: [
      ["Steady routines", "The same caregivers and the same rhythm each day, which lowers confusion and anxiety."],
      ["Gentle redirection", "Caregivers trained to respond to agitation or wandering with patience."],
      ["Safe surroundings", "Secured doors, alarms and a layout that is easy to find your way around."],
      ["Meaningful activity", "Music, photos, folding laundry, gardening: familiar tasks that give the day purpose."],
    ],
  },
  {
    id: "meals",
    title: "Meals & nutrition",
    image: "/images/meal.jpg",
    summary: "Three home-cooked meals a day, made in our kitchen and eaten together.",
    items: [
      ["Home-style cooking", "Meals made fresh in the house, not delivered on trays."],
      ["Special diets", "Diabetic, low-salt, heart-healthy, soft and pureed diets."],
      ["Snacks and drinks", "Available all day, with a close eye on hydration."],
      ["Favorite foods", "We ask what each resident likes and put it on the menu."],
    ],
  },
  {
    id: "life",
    title: "Activities & companionship",
    image: "/images/cards.jpg",
    summary: "Company, conversation and things to look forward to.",
    items: [
      ["Daily activities", "Cards, puzzles, music, crafts, reading and films."],
      ["Time outdoors", "Walks and quiet time in the garden, weather permitting."],
      ["Celebrations", "Birthdays and holidays marked properly, with family welcome."],
      ["Faith and community", "Help getting to services, or visits from clergy at home."],
    ],
  },
  {
    id: "end-of-life",
    title: "Hospice & end-of-life",
    image: "/images/hands.jpg",
    summary: "Staying at home, with people who know them, through the end of life.",
    items: [
      ["Working with hospice", "We work alongside the resident's hospice team so they can stay in the house."],
      ["Comfort care", "Pain relief as prescribed, repositioning, mouth and skin care."],
      ["Family at the bedside", "Families are welcome at any hour in the final days."],
    ],
  },
];

export const day = [
  { from: 6, time: "6:30 am", title: "Slow mornings", text: "Help with washing, dressing and getting ready, at each person's own pace. Nobody is woken to fit a schedule." },
  { from: 8, time: "8:00 am", title: "Breakfast and morning medications", text: "Cooked in the kitchen and eaten at the dining table. Medications are given and recorded at the same time every day." },
  { from: 10, time: "10:00 am", title: "Out to the garden", text: "Weather permitting, a walk round the back garden or time on the patio. Indoors, there's music, puzzles and conversation." },
  { from: 12, time: "12:30 pm", title: "Lunch together", text: "Home-style meals, planned around diets, allergies and what people actually like to eat." },
  { from: 14, time: "2:00 pm", title: "Rest, visits, appointments", text: "A quiet afternoon. Families drop by, and we handle rides and notes for doctor's visits." },
  { from: 17, time: "5:30 pm", title: "Supper and evening medications", text: "The last meal of the day, then TV, phone calls home, or an early night." },
  { from: 20, time: "8:30 pm", title: "Settling in", text: "Help getting ready for bed. Lights go down when each resident is ready." },
  { from: 22, time: "Overnight", title: "Someone is always awake", text: "Caregivers are in the house through the night for turns, toileting and anything that comes up." },
];

export const admissionSteps = [
  ["Call us", "We'll ask about health, mobility, memory, daily routines and what worries you most. If we're not the right home, we'll say so and suggest where to look."],
  ["Visit the house", "Walk through the rooms, meet the caregivers, and bring your questions. Bring your loved one too if they're able."],
  ["Assessment and care plan", "We meet the future resident and review their records. Together we write a care plan covering routines, medications, diet and what matters to them."],
  ["Move-in day", "We help set up the room with their own furniture and photos, and call you in the first few days to tell you how things are going."],
];

export const galleryPhotos = [
  { src: "/images/house-exterior.jpg", alt: "Craftsman-style house with a front porch", caption: "The house", w: 1800, h: 1200 },
  { src: "/images/living-room.jpg", alt: "Bright living room with sofa and armchairs", caption: "Living room", w: 1800, h: 1200 },
  { src: "/images/bedroom.jpg", alt: "Private bedroom with a made bed and window", caption: "Private bedroom", w: 1800, h: 1200 },
  { src: "/images/dining-room.jpg", alt: "Dining table with chairs in a bright room", caption: "Dining room", w: 1800, h: 1200 },
  { src: "/images/kitchen.jpg", alt: "Farmhouse kitchen with a wooden table", caption: "Kitchen", w: 1800, h: 1200 },
  { src: "/images/garden.jpg", alt: "Back garden with lawn and patio seating", caption: "Back garden", w: 1800, h: 1200 },
  { src: "/images/bathroom.jpg", alt: "Accessible bathroom with grab bars", caption: "Accessible bathroom", w: 1800, h: 1200 },
  { src: "/images/living-room-2.jpg", alt: "Sitting room with a sofa and plants", caption: "Sitting room", w: 1800, h: 1200 },
  { src: "/images/bedroom-2.jpg", alt: "Second bedroom with white bedding", caption: "Bedroom", w: 1800, h: 1200 },
  { src: "/images/bathroom-2.jpg", alt: "Toilet with fold-down grab bars", caption: "Grab bars throughout", w: 1800, h: 1200 },
];
