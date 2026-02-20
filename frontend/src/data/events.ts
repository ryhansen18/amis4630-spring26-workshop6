export interface Event {
  id: number;
  title: string;
  date: string;
  venue: string;
  category: string;
  price: number;
}

export const events: Event[] = [
  {
    id: 1,
    title: "Ohio State Buckeyes Football vs. Penn State",
    date: "October 24, 2026",
    venue: "Ohio Stadium, Columbus, OH",
    category: "Sports",
    price: 145,
  },
  {
    id: 2,
    title: "Ohio State Buckeyes Men's Basketball vs. Michigan",
    date: "February 14, 2026",
    venue: "Value City Arena, Columbus, OH",
    category: "Sports",
    price: 85,
  },
  {
    id: 3,
    title: "OSU Symphony Orchestra: Winter Masterworks",
    date: "January 31, 2026",
    venue: "Mershon Auditorium, Columbus, OH",
    category: "Music",
    price: 30,
  },
  {
    id: 4,
    title: "Columbus Crew vs. FC Cincinnati",
    date: "May 9, 2026",
    venue: "Lower.com Field, Columbus, OH",
    category: "Sports",
    price: 55,
  },
  {
    id: 5,
    title: "Summer Concert Night: Indie on the Scioto",
    date: "July 18, 2026",
    venue: "Scioto Mile, Columbus, OH",
    category: "Music",
    price: 40,
  },
  {
    id: 6,
    title: "Columbus Food Truck Festival",
    date: "June 21, 2026",
    venue: "Columbus Commons, Columbus, OH",
    category: "Food",
    price: 20,
  },
];