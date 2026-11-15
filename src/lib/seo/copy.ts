/**
 * Per-page titles and meta descriptions (LAUNCH-STANDARD.md section A): 50-60 character titles, 120-160 character
 * descriptions, real facts only (all from src/data/business.ts, services.ts and gallery.ts).
 * The business name already says the trade, so titles lead with it or include it (pageMetadata adds nothing then).
 */
import { localTitle } from "./metadata";

export const pageCopy = {
  home: {
    title: `Pittsburg Tires And Wheels | ${localTitle("Tire Shop", "Pittsburg")}`,
    description:
      "New and used tires, custom wheels, alignments and brakes at 2145 Railroad Ave in Pittsburg, CA. Open 7 days, walk-ins welcome. Call (925) 267-9199.",
    path: "/",
  },
  services: {
    title: "Tire, Wheel & Brake Services | Pittsburg Tires And Wheels",
    description:
      "New and used tires, custom wheels, alignments, brakes, flat repair, balancing and TPMS repair in Pittsburg, CA. Walk-ins welcome, open 7 days a week.",
    path: "/services",
  },
  about: {
    title: "About Pittsburg Tires And Wheels | Pittsburg, CA Tire Shop",
    description:
      "Pittsburg Tires And Wheels on Railroad Ave: experienced technicians for tires, wheels, alignments and brakes in Pittsburg, CA. Open 7 days, including holidays.",
    path: "/about",
  },
  gallery: {
    title: "Gallery | Pittsburg Tires And Wheels in Pittsburg, CA",
    description:
      "A look inside Pittsburg Tires And Wheels at 2145 Railroad Ave in Pittsburg, CA: wheel alignments, new and used tire racks, custom wheels and the service bays.",
    path: "/gallery",
  },
  contact: {
    title: "Call or Visit Pittsburg Tires And Wheels in Pittsburg, CA",
    description:
      "Call (925) 267-9199 or stop by 2145 Railroad Ave #60F in Pittsburg, CA. Open 9 AM to 6 PM, 7 days a week. Walk-ins welcome, appointments available.",
    path: "/contact",
  },
};
