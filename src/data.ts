const S = "https://bmw.scene7.com/is/image/BMW/";
const B = "https://www.bmw.in/en/";
export const img = (id: string, w = 2560): string => `${S}${id}?fmt=webp-alpha&wid=${w}&fit=constrain%2C1`;

export interface Model { slug: string; name: string; line: string; image: string; official: string; electric?: boolean }

export const models: Model[] = [
  { slug: "7-series", name: "The 7 Series", line: "From ₹1,95,00,000*", image: "G70_banner:16to7", official: `${B}all-models/7-series/sedan/bmw-7-series-sedan.html` },
  { slug: "i5", name: "i5", line: "Electric, long wheelbase. From ₹79,60,000*", image: "colorswitch:3to1", official: `${B}all-models/bmw-i-series/i5/bmw-i5-overview.html`, electric: true },
  { slug: "x1", name: "X1", line: "Long wheelbase. From ₹50,40,000*", image: "Homepage_x1_Desk_new:3to1", official: `${B}all-models/x-series/X1/bmw-x1-highlights.html` },
  { slug: "x6-m60i", name: "X6 M60i", line: "From ₹1,77,90,000*", image: "banner-x6-m60i:3to1", official: `${B}all-models/x-series/x6/x6-m60i.html` },
  { slug: "x3", name: "X3", line: "Master every moment.", image: "x3-mobile-banner-image-1:3to1", official: `${B}all-models/x-series/x3/bmw-x3.html` },
];

export interface Service { path: string; title: string; text: string; official: string }

export const services: Service[] = [
  { path: "/test-drive", title: "Book a test drive", text: "Choose a model and a dealer", official: "https://www.bmw.in/faas/form/en-in/bmw/tda/test-drive-request.html" },
  { path: "/configure", title: "Build your own", text: "Paint, wheels and interior", official: `${B}configurator.html` },
  { path: "/dealers", title: "Find a dealer", text: "Showrooms across India", official: "https://www.bmw.in/dlo/en-in/bmw/dealer-locator.html" },
];
export const offersUrl = `${B}topics/special-offers.html`;
