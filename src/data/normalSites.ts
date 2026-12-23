export type NormalSite = {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  accent: string;
  paper: string;
  ink: string;
  hours: string;
  phone: string;
  address: string;
  sections: Array<{
    title: string;
    items: string[];
  }>;
};

export const normalSites: NormalSite[] = [
  {
    slug: "harbor-bakery",
    name: "Harbor Street Bakery",
    tagline: "Bread, pastry, and coffee on Harbor Street.",
    intro:
      "A small neighborhood bakery. Order ahead for pickup, or stop in for the morning bake.",
    accent: "#8a4b2f",
    paper: "#f7f1e8",
    ink: "#2b211c",
    hours: "Tue–Sun, 7:00–15:00",
    phone: "555-0142",
    address: "18 Harbor Street",
    sections: [
      {
        title: "Today",
        items: ["Country loaf", "Butter croissants", "Cinnamon rolls", "Drip coffee"],
      },
      {
        title: "Pickup",
        items: ["Order by 10:00 for same-day pickup", "Whole cakes need one day notice"],
      },
    ],
  },
  {
    slug: "maple-dental",
    name: "Maple Dental Clinic",
    tagline: "Family dental care on Maple Avenue.",
    intro:
      "A local clinic for checkups, cleanings, and everyday dental visits. New patients are welcome.",
    accent: "#2f6f8a",
    paper: "#f4f8fa",
    ink: "#1d2a30",
    hours: "Mon–Fri, 8:30–17:00",
    phone: "555-0198",
    address: "42 Maple Avenue",
    sections: [
      {
        title: "Services",
        items: ["Checkups", "Cleanings", "Fillings", "Children’s visits"],
      },
      {
        title: "Appointments",
        items: ["Call the front desk", "Please arrive 10 minutes early"],
      },
    ],
  },
  {
    slug: "riverside-auto",
    name: "Riverside Auto Care",
    tagline: "Repairs and maintenance by the river road.",
    intro:
      "A neighborhood garage for oil changes, brakes, and everyday car repair. Walk-ins welcome when the bay is free.",
    accent: "#b4532a",
    paper: "#f6f3ef",
    ink: "#241c18",
    hours: "Mon–Sat, 8:00–18:00",
    phone: "555-0116",
    address: "7 River Road",
    sections: [
      {
        title: "Services",
        items: ["Oil change", "Brake service", "Tire rotation", "Battery check"],
      },
      {
        title: "Quotes",
        items: ["Call with the year and model", "Most quotes the same day"],
      },
    ],
  },
  {
    slug: "oak-pine-inn",
    name: "Oak & Pine Guesthouse",
    tagline: "Four rooms, breakfast, and a quiet street.",
    intro:
      "A small guesthouse for weekend stays. Rooms include breakfast, and parking is behind the house.",
    accent: "#3f6b4a",
    paper: "#f3f6f2",
    ink: "#1c261e",
    hours: "Check-in 15:00, check-out 11:00",
    phone: "555-0174",
    address: "9 Oak Lane",
    sections: [
      {
        title: "Rooms",
        items: ["Garden room", "Pine room", "Family room", "Attic room"],
      },
      {
        title: "Stay",
        items: ["Breakfast from 8:00", "Ask about midweek rates"],
      },
    ],
  },
  {
    slug: "northline-hardware",
    name: "Northline Hardware",
    tagline: "Tools, paint, and household supplies.",
    intro:
      "A neighborhood hardware store. If we do not have it on the shelf, ask at the counter and we will check the back room.",
    accent: "#8a6a2f",
    paper: "#f8f5ee",
    ink: "#2a2418",
    hours: "Mon–Sat, 8:00–19:00",
    phone: "555-0133",
    address: "120 Northline Road",
    sections: [
      {
        title: "Departments",
        items: ["Hand tools", "Paint", "Plumbing", "Garden"],
      },
      {
        title: "Store notes",
        items: ["Key cutting at the counter", "Paint mixing until 18:00"],
      },
    ],
  },
  {
    slug: "cedar-tutoring",
    name: "Cedar Lane Tutoring",
    tagline: "After-school help for math and reading.",
    intro:
      "A small tutoring room for local students. Sessions are one hour, and parents can book by phone.",
    accent: "#4d5f8a",
    paper: "#f5f6fa",
    ink: "#1e2433",
    hours: "Mon–Thu, 15:30–19:30",
    phone: "555-0161",
    address: "3 Cedar Lane",
    sections: [
      {
        title: "Subjects",
        items: ["Math", "Reading", "Writing", "Exam review"],
      },
      {
        title: "Booking",
        items: ["Weekday sessions after school", "Saturday mornings by request"],
      },
    ],
  },
];

export function getNormalSite(slug: string) {
  return normalSites.find((site) => site.slug === slug);
}
