export type Review = {
  name: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  featured?: boolean;
};

// Real customer reviews, sourced from Yelp. Do not invent or edit these.
// The site's headline rating uses the real aggregate (4.7 stars, 91 reviews)
// from the Google Business listing, not an average of just these quotes.
export const reviews: Review[] = [
  {
    name: "Karen S.",
    location: "Antioch, CA",
    rating: 5,
    date: "July 27, 2024",
    text: "This shop is well organized and has amazing customer service! I called about my 2014 Mercedes needing new tires and they provided me a very reasonable phone quote. The original equipment tire, Pirellis were going to take a day or 2 to be sent to the shop and they said they'd call me. They actually came in the next day and I drove over around 4:00pm and they were installed in 30 minutes. Offered me some water or soda while I waited and they were awesome! I used ACIMA and walked out the door with only $55 out of my pocket for my $995 beautiful tires! My husband has gotten new tires for his 2020 Chevy Trailboss there as well. I highly recommend!",
    featured: true,
  },
  {
    name: "Akmal K.",
    location: "Rose Garden, Brentwood, CA",
    rating: 5,
    date: "June 30, 2026",
    text: "Staff and owner are great no-nonsense people. They work very fast but are also thorough with what they do, prices are really good too. Came by for a few alignments (they have a good warranty), tires (solid and cheap) and the owner/staff don't try to get over on you at all, they won't overcharge or sell you on something you don't need, which I respect.",
    featured: true,
  },
  {
    name: "Linna B.",
    location: "Antioch, CA",
    rating: 5,
    date: "June 1, 2026",
    text: "Called in for a used tire, got there in about 6 minutes and they were ready. Good priced, had me in and out within about 20 minutes! The workers are nice and informative!",
  },
  {
    name: "James B.",
    location: "San Jose, CA",
    rating: 5,
    date: "February 13, 2026",
    text: "I bought a set of wheels here at a great price and set up. I had a small problem and this place took care of me. This place provides great service and customer service. I highly recommend this place.",
  },
  {
    name: "Andrew P.",
    location: "Financial District, San Francisco, CA",
    rating: 5,
    date: "February 22, 2026",
    text: "Great place and very helpful. They even refilled the air in my spare tire... They were quick and on top of everything.",
  },
  {
    name: "Adriana A.",
    location: "Camp Pendleton North, CA",
    rating: 5,
    date: "February 10, 2026",
    text: "Open on New Years Day, they got me in/out right away - installing a new tire and good value.",
  },
  {
    name: "Billy R.",
    location: "Pittsburg, CA",
    rating: 5,
    date: "November 11, 2025",
    text: "Just like other places they suggest will the best brand of tires, BUT they also recommend great quality ones that will save you money and time! They also accept walk-ins which is convenient (at least during the time I had all 4 of my tires replaced). They provide great service and communication.",
  },
  {
    name: "DJ J.",
    location: "Bay Point, CA",
    rating: 5,
    date: "December 17, 2025",
    text: "Very professional and very knowledgeable crew members. I bring my vehicle with all the impressive reviews and in fact indeed they are very professional.",
  },
];
