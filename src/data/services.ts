export type Service = {
  id: string;
  title: string;
  description: string;
  icon: "tire" | "wheel" | "align" | "brake" | "gauge" | "wrench";
};

export const services: Service[] = [
  {
    id: "new-used-tires",
    title: "New & Used Tires",
    description: "A full range of new and quality used tires for cars, trucks, and SUVs — priced to move.",
    icon: "tire",
  },
  {
    id: "custom-wheels",
    title: "Custom Wheels",
    description: "Rims and wheel packages built for your ride, mounted and balanced in-house.",
    icon: "wheel",
  },
  {
    id: "wheel-alignment",
    title: "Wheel Alignment",
    description: "Precision alignments backed by a solid warranty — stop the pull, save the tread.",
    icon: "align",
  },
  {
    id: "brake-replacement",
    title: "Brake Replacement",
    description: "Pads, rotors, and full brake jobs done right, so you can stop when it counts.",
    icon: "brake",
  },
  {
    id: "tire-repair",
    title: "Flat & Tire Repair",
    description: "Fast, reliable flat repairs — most customers are in and out in under 30 minutes.",
    icon: "wrench",
  },
  {
    id: "rotation-balance",
    title: "Rotation, Mounting & Balancing",
    description: "Routine tire care to keep your ride smooth and your tread wearing evenly.",
    icon: "gauge",
  },
  {
    id: "tire-installation",
    title: "Tire Installation",
    description: "Professional installation on every tire we sell — or ones you bring in yourself.",
    icon: "tire",
  },
  {
    id: "tpms-repair",
    title: "TPMS Repair",
    description: "Tire Pressure Monitoring System diagnostics and repair, done on the spot.",
    icon: "gauge",
  },
];
