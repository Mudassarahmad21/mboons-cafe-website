import { cafeSchema } from "@/lib/schema";

export const cafe = cafeSchema.parse({
  name: "MB'OONs",
  tagline:
    "Specialty coffee, hearth-baked pizza & comfort plates on MM Alam Road.",
  address: "MM Alam Rd, Block P, Gulberg 2, Lahore, Pakistan",
  shortAddress: "MM Alam Rd, Gulberg 2, Lahore",
  phone: "+923049750253",
  whatsappUrl: "https://wa.me/923049750253",
  email: "mlkmud56@gmail.com",
  openingHours: "11:00 AM–2:00 AM",
  openHour24: 11,
  closeHour24: 2,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=MM%20Alam%20Rd%2C%20Block%20P%2C%20Gulberg%202%2C%20Lahore",
  announcement:
    "Open daily 11:00 AM–2:00 AM on MM Alam Road, Gulberg 2 · Table requests & house sauces available all week",
});
