export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  ready: boolean;
};

// Real photos are wired up below by filename. Drop files into
// /public/images/gallery using these exact names and flip `ready` to true —
// nothing else needs to change.
export const galleryImages: GalleryImage[] = [
  {
    id: "shop-alignment-bay",
    src: "/images/gallery/shop-alignment-bay.jpg",
    alt: "Inside the shop, performing a wheel alignment with tire racks in the background",
    ready: false,
  },
  {
    id: "customer-car-mercedes",
    src: "/images/gallery/customer-car-mercedes.jpg",
    alt: "A customer's Mercedes fitted with new tires",
    ready: false,
  },
  {
    id: "customer-wheel-pirelli",
    src: "/images/gallery/customer-wheel-pirelli.jpg",
    alt: "Close-up of a new Pirelli tire mounted on an AMG wheel",
    ready: false,
  },
  {
    id: "storefront",
    src: "/images/gallery/storefront.jpg",
    alt: "Pittsburg Tires And Wheels storefront and service bays",
    ready: false,
  },
  {
    id: "tire-rack",
    src: "/images/gallery/tire-rack.jpg",
    alt: "Rows of new and used tires ready for installation",
    ready: false,
  },
  {
    id: "tech-at-work",
    src: "/images/gallery/tech-at-work.jpg",
    alt: "A technician mounting a tire in the service bay",
    ready: false,
  },
];
