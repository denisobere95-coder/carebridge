export const HOSPITAL = {
  name: "Nairobi CareBridge Hospital",
  shortName: "CareBridge",
  phone: "+254 20 555 0142",
  phoneHref: "tel:+254205550142",
  emergency: "+254 700 555 911",
  emergencyHref: "tel:+254700555911",
  email: "care@nairobbicarebridge.co.ke",
  address: "Ngong Road, Nairobi, Kenya",
  hours: "Open 24 hours · Emergency & maternity always open",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ngong+Road+Nairobi+Kenya+hospital",
};

export const IMAGES = {
  hero: "/manus-storage/public/async-images/PHXVIvmazawQDHO1WP87Kd/image-1.webp",
  doctorPortrait:
    "/manus-storage/public/async-images/PHXVIvmazawQDHO1WP87Kd/image-2.webp",
  surgery:
    "/manus-storage/public/async-images/PHXVIvmazawQDHO1WP87Kd/image-3.webp",
};

export type Department = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  services: string[];
  icon: string;
  hours: string;
};

export const DEPARTMENTS: Department[] = [
  {
    id: "general-outpatient",
    name: "General Outpatient & Family Medicine",
    tagline: "Everyday care for the whole family",
    description:
      "Same-day consultations, chronic-disease reviews and referrals — the friendly front door to CareBridge, with most visits completed in under an hour.",
    services: ["General consultations", "Blood pressure & diabetes clinics", "Child wellness visits", "Travel & school medicals"],
    icon: "stethoscope",
    hours: "Mon–Sat · 7:00am–9:00pm",
  },
  {
    id: "emergency",
    name: "Emergency & Urgent Care",
    tagline: "Open around the clock",
    description:
      "A 24-hour emergency unit staffed by resuscitation-trained teams, with on-site imaging, laboratory and ambulance response across Nairobi.",
    services: ["24/7 emergency unit", "Ambulance dispatch", "Trauma & accident care", "Stabilisation & referral"],
    icon: "siren",
    hours: "24 hours · every day",
  },
  {
    id: "maternity",
    name: "Maternity & Newborn Care",
    tagline: "Safe beginnings, gentle support",
    description:
      "Antenatal clinics, delivery suites and a newborn unit led by experienced midwives and obstetricians — plus postnatal home-visit support.",
    services: ["Antenatal clinics", "Normal & caesarean delivery", "Newborn care unit", "Postnatal support"],
    icon: "baby",
    hours: "24 hours · every day",
  },
  {
    id: "surgery",
    name: "Surgery & Orthopaedics",
    tagline: "Skilled hands, modern theatres",
    description:
      "From day-case procedures to joint replacement, our theatres run to international safety standards with dedicated recovery and rehab pathways.",
    services: ["General & laparoscopic surgery", "Orthopaedic & joint surgery", "Day-case procedures", "Physiotherapy rehab"],
    icon: "scissors",
    hours: "Mon–Sat · theatres from 8:00am",
  },
  {
    id: "paediatrics",
    name: "Paediatrics & Child Health",
    tagline: "Care little ones actually enjoy",
    description:
      "Gentle, play-friendly clinics for babies and children — immunisation, growth monitoring and same-day care for fever, coughs and tummy troubles.",
    services: ["Well-baby & immunisation", "Child development checks", "Nutrition guidance", "Same-day sick-child visits"],
    icon: "heartHandshake",
    hours: "Mon–Sat · 8:00am–8:00pm",
  },
  {
    id: "diagnostics",
    name: "Laboratory & Imaging",
    tagline: "Answers the same day",
    description:
      "Accredited laboratory, digital X-ray, ultrasound and CT — most results back within hours, shared straight to your phone and your doctor.",
    services: ["Full laboratory panel", "Digital X-ray & ultrasound", "CT imaging", "Same-day results"],
    icon: "scanLine",
    hours: "24 hours · every day",
  },
];

export type Doctor = {
  name: string;
  specialty: string;
  departmentId: string;
  summary: string;
  initials: string;
  languages: string;
};

export const DOCTORS: Doctor[] = [
  {
    name: "Dr. Amara Otieno",
    specialty: "Family Physician",
    departmentId: "general-outpatient",
    summary: "Leads our outpatient clinics with a whole-person approach — diabetes, hypertension and preventive care families trust year after year.",
    initials: "AO",
    languages: "English · Kiswahili",
  },
  {
    name: "Dr. David Mwangi",
    specialty: "Emergency Medicine",
    departmentId: "emergency",
    summary: "Resuscitation-trained emergency lead coordinating our 24-hour unit and ambulance teams across the city.",
    initials: "DM",
    languages: "English · Kiswahili",
  },
  {
    name: "Dr. Faith Wanjiru",
    specialty: "Obstetrician & Gynaecologist",
    departmentId: "maternity",
    summary: "Has guided over 3,000 safe deliveries at CareBridge, known for calm antenatal care and honest, unhurried conversations.",
    initials: "FW",
    languages: "English · Kiswahili · Kikuyu",
  },
  {
    name: "Dr. James Kamau",
    specialty: "General & Laparoscopic Surgeon",
    departmentId: "surgery",
    summary: "Specialist in minimally invasive surgery with same-week theatre lists and a strong record of fast, confident recoveries.",
    initials: "JK",
    languages: "English · Kiswahili",
  },
  {
    name: "Dr. Grace Achieng",
    specialty: "Paediatrician",
    departmentId: "paediatrics",
    summary: "Beloved by little patients for turning check-ups into games — immunisation, growth tracking and gentle sick-child care.",
    initials: "GA",
    languages: "English · Kiswahili · Dholuo",
  },
  {
    name: "Dr. Peter Njoroge",
    specialty: "Radiologist",
    departmentId: "diagnostics",
    summary: "Heads imaging and laboratory services, making sure results are accurate, explained clearly and back to you the same day.",
    initials: "PN",
    languages: "English · Kiswahili",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "I booked at 8am, was seen by 9, and had my results by lunch. The doctor explained everything in plain Kiswahili and English — no rush, no jargon.",
    name: "Mercy N.",
    detail: "Outpatient visit · Westlands",
    initials: "MN",
  },
  {
    quote:
      "When my daughter arrived early at 2am, the maternity team was ready and calm. We felt looked after at every step — I'll never forget that night.",
    name: "Brian & Sharon K.",
    detail: "Maternity · Ngong Road",
    initials: "BK",
  },
  {
    quote:
      "After my knee surgery I was walking with physio within days. Clear bills, honest advice, and a team that checks on you after you go home.",
    name: "Joseph M.",
    detail: "Orthopaedic surgery · Karen",
    initials: "JM",
  },
];

export const STATS = [
  { value: "24/7", label: "Emergency & maternity" },
  { value: "40+", label: "Specialist doctors" },
  { value: "15k+", label: "Families cared for yearly" },
  { value: "< 1 hr", label: "Average outpatient wait" },
];

export const TIME_SLOTS = [
  "8:00 – 9:00 AM",
  "9:00 – 10:00 AM",
  "10:00 – 11:00 AM",
  "11:00 AM – 12:00 PM",
  "2:00 – 3:00 PM",
  "3:00 – 4:00 PM",
  "4:00 – 5:00 PM",
  "5:00 – 6:00 PM",
];
