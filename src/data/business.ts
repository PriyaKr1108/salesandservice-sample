export const BUSINESS = {
  name: "Sales & Service Tire & Suspension Inc.",
  shortName: "Sales & Service",
  address: "17711 Van Dyke Ave, Detroit, MI 48234",
  street: "17711 Van Dyke Ave",
  city: "Detroit",
  state: "MI",
  postalCode: "48234",
  phoneDisplay: "(313) 365-8560",
  phoneHref: "tel:+13133658560",
  email: "salesnservice67@gmail.com",
  mapUrl: "https://share.google/O0h2pcUmzO1sSPbvu",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=17711+Van+Dyke+Ave,+Detroit,+MI+48234",
  facebookUrl: "https://facebook.com/116165228468206",
  latitude: 42.424633,
  longitude: -83.024292,
  rating: 4.6,
  reviewCount: 120,
  reviewChecked: "December 2026",
  weekdayHours: "Monday–Friday, 9 AM–5 PM",
  weekendHours: "Saturday–Sunday, closed",
  hours: [
    { days: "Monday–Friday", opens: "09:00", closes: "17:00", display: "9 AM–5 PM" },
    { days: "Saturday–Sunday", opens: "", closes: "", display: "Closed" },
  ],
} as const;

export const shopSchema = {
  "@type": "AutoRepair",
  "@id": "/#shop",
  name: BUSINESS.name,
  telephone: "+1-313-365-8560",
  email: BUSINESS.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.state,
    postalCode: BUSINESS.postalCode,
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.latitude,
    longitude: BUSINESS.longitude,
  },
  hasMap: BUSINESS.mapUrl,
  sameAs: [BUSINESS.facebookUrl],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
};

export const isShopOpenNow = (date = new Date()) => {
  const day = date.getDay();
  const minutes = date.getHours() * 60 + date.getMinutes();
  return day >= 1 && day <= 5 && minutes >= 540 && minutes < 1020;
};
