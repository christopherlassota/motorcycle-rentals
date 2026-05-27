export type Motorcycle = {
  id: string;
  name: string;
  type: string;
  price: string;
  period: string;
  transmission: string;
  seats: number;
  included: string[];
  requirements: string[];
  availability: string;
  image: string;
};

export const motorcycles: Motorcycle[] = [
  {
    id: "honda-click-125i",
    name: "Honda Click 125i",
    type: "Scooter",
    price: "₱500",
    period: "per day",
    transmission: "Automatic",
    seats: 2,
    included: ["Helmet"],
    requirements: ["International Driver's Licence"],
    availability: "Available",
    image: "/assets/images/rental-scooter-card.png",
  },
  {
    id: "beat-fs",
    name: "Beat FS",
    type: "Scooter",
    price: "₱400",
    period: "per day",
    transmission: "Automatic",
    seats: 2,
    included: ["Helmet"],
    requirements: ["International Driver's Licence"],
    availability: "Available",
    image: "/assets/images/rental-scooter-card.png",
  },
];

export const rentalSteps = [
  {
    eyebrow: "Step 01",
    title: "Choose your motorcycle",
    text: "Compare daily rates, seating, transmission, and availability before choosing a ride.",
  },
  {
    eyebrow: "Step 02",
    title: "Request your dates",
    text: "Share your pickup dates and preferred motorcycle so availability can be confirmed.",
  },
  {
    eyebrow: "Step 03",
    title: "Ride prepared",
    text: "Pickup details and rental expectations are confirmed before the ride is locked in.",
  },
];

export const trustItems = [
  {
    title: "Inspected before pickup",
    text: "Each motorcycle receives a practical check covering tires, brakes, lights, controls, and helmet.",
  },
  {
    title: "Clear rental expectations",
    text: "Mileage, deposit, pickup, and return details are confirmed before the booking is finalized.",
  },
  {
    title: "Route-ready support",
    text: "Get practical pickup notes and rental guidance for town errands, coastal rides, and day trips.",
  },
];

export const rentalFaqs = [
  {
    question: "What do I need to rent a motorcycle?",
    answer:
      "An International Driver's Licence is required. Additional deposit or pickup details are confirmed during booking.",
  },
  {
    question: "Can I request a bike that is currently unavailable?",
    answer:
      "Yes. Send your preferred dates and motorcycle, and availability can be checked before anything is confirmed.",
  },
  {
    question: "Are daily prices final?",
    answer:
      "The listed prices are daily rates for the motorcycles shown. Deposit, pickup, and any extra terms are confirmed during booking.",
  },
  {
    question: "Where do pickups happen?",
    answer:
      "Pickup details are confirmed with the booking request so the route and timing are clear before your rental starts.",
  },
];
