import eventWedding from "@/assets/images/event-wedding.webp";
import eventReception from "@/assets/images/event-reception.webp";
import eventEngagement from "@/assets/images/event-engagement.webp";
import eventBirthday from "@/assets/images/event-birthday.webp";
import eventHalfSaree from "@/assets/images/event-halfsaree.webp";
import eventNaming from "@/assets/images/event-naming.webp";
import eventBabyShower from "@/assets/images/event-babyshower.webp";
import eventAnniversary from "@/assets/images/event-anniversary.webp";
import eventCorporate from "@/assets/images/event-corporate.webp";
import eventFamily from "@/assets/images/event-family.webp";

// This replaces the old database-backed "services" table.
// To add/remove/reorder a service, just edit this array — no admin panel or DB needed.
export interface ServiceItem {
  id: string;
  title: string;
  image: string;
}

export const SERVICES: ServiceItem[] = [
  { id: "wedding", title: "Wedding Ceremony", image: eventWedding },
  { id: "reception", title: "Wedding Reception", image: eventReception },
  { id: "engagement", title: "Engagement", image: eventEngagement },
  { id: "birthday", title: "Birthday Parties", image: eventBirthday },
  { id: "halfsaree", title: "Half Saree Function", image: eventHalfSaree },
  { id: "naming", title: "Naming Ceremony", image: eventNaming },
  { id: "babyshower", title: "Baby Shower", image: eventBabyShower },
  { id: "anniversary", title: "Anniversary", image: eventAnniversary },
  { id: "corporate", title: "Corporate Meetings", image: eventCorporate },
  { id: "family", title: "Family Gatherings", image: eventFamily },
];
