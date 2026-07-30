export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  quote: string;
  locationProduct: string;
  initials: string;
  avatarBg: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rohan Sharma",
    rating: 5,
    quote: "The Contour Memory Foam Pillow completely resolved my morning neck stiffness. The cervical alignment is unbeatable!",
    locationProduct: "Delhi · Cervical Pillow",
    initials: "RS",
    avatarBg: "bg-primary/20 text-primary",
  },
  {
    id: "2",
    name: "Priya Verma",
    rating: 5,
    quote: "Spilled tea on the mattress cover and it didn't seep through at all! Completely waterproof and ultra-soft terry cotton.",
    locationProduct: "Mumbai · Mattress Protector",
    initials: "PV",
    avatarBg: "bg-accent/40 text-neutral-dark",
  },
  {
    id: "3",
    name: "Ananya Iyer",
    rating: 5,
    quote: "Took the U-Shape Travel Pillow on a 14-hour flight. Zero neck pain for the first time ever while sleeping in transit.",
    locationProduct: "Bengaluru · Travel Neck Pillow",
    initials: "AI",
    avatarBg: "bg-primary/30 text-primary",
  },
  {
    id: "4",
    name: "Vikram Patel",
    rating: 4,
    quote: "The Car Headrest Cushion eases my daily commuter fatigue in traffic. Super supportive memory foam density.",
    locationProduct: "Pune · Car Headrest",
    initials: "VP",
    avatarBg: "bg-amber-100 text-amber-800",
  },
  {
    id: "5",
    name: "Meera Nair",
    rating: 5,
    quote: "My 6-year-old loves the Kids Contour Pillow. Soft, perfectly sloped, and hypoallergenic for peaceful sleep.",
    locationProduct: "Hyderabad · Kids Pillow",
    initials: "MN",
    avatarBg: "bg-blue-100 text-blue-800",
  },
  {
    id: "6",
    name: "Siddharth Rao",
    rating: 5,
    quote: "The Double Hole Coccyx Cushion transformed my work-from-home setup. Sitting for 8 hours without tailbone pressure!",
    locationProduct: "Chennai · Coccyx Cushion",
    initials: "SR",
    avatarBg: "bg-emerald-100 text-emerald-800",
  },
  {
    id: "7",
    name: "Neha Gupta",
    rating: 4,
    quote: "Extremely breathable materials. No heat buildup even during warm summer nights. Highly recommended brand!",
    locationProduct: "Kolkata · Memory Foam Pillow",
    initials: "NG",
    avatarBg: "bg-purple-100 text-purple-800",
  },
  {
    id: "8",
    name: "Aman Sen",
    rating: 5,
    quote: "The Donut Pillow brought instant postpartum relief for my wife. Build quality and foam density are top notch.",
    locationProduct: "Ahmedabad · Donut Cushion",
    initials: "AS",
    avatarBg: "bg-rose-100 text-rose-800",
  },
  {
    id: "9",
    name: "Kavita Reddy",
    rating: 5,
    quote: "Superb packaging and swift delivery. The C-Shape pillow fits snugly around the neck without slipping off.",
    locationProduct: "Gurugram · C-Shape Travel Pillow",
    initials: "KR",
    avatarBg: "bg-teal-100 text-teal-800",
  },
  {
    id: "10",
    name: "Tarun Kapoor",
    rating: 5,
    quote: "Worth every rupee. Sourced from Happinzo Line and the orthopedic support lives up to all expectations.",
    locationProduct: "Jaipur · Orthopedic Support",
    initials: "TK",
    avatarBg: "bg-indigo-100 text-indigo-800",
  },
];
