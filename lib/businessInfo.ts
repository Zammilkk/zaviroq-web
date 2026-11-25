/**
 * Single source of truth for Zaviroq's name, address and phone (NAP)
 * in structured data. Keep these identical to the footer, contact page
 * and Google Business Profile: mismatches hurt local rankings.
 */
export const BUSINESS = {
  name: 'Zaviroq',
  url: 'https://www.zaviroq.com',
  orgId: 'https://www.zaviroq.com/#organization',
  logo: 'https://www.zaviroq.com/logo.png',
  telephone: '+917483830582',
  telephoneDisplay: '+91 74838 30582',
  whatsappLink: 'https://wa.me/917483830582',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Jannath+Complex+Naringana+Konaje+Mangaluru+574199',
  hoursDisplay: 'Monday to Saturday, 9:15 am to 5:30 pm (closed Sunday)',
  email: 'info@zaviroq.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jannath Complex, Naringana, Konaje Proper',
    addressLocality: 'Mangaluru',
    addressRegion: 'Karnataka',
    postalCode: '574199',
    addressCountry: 'IN',
  },
  // Pricing depends on the service, so no fixed range is published
  priceRange: 'Price on request',
  // Mon–Sat 9:15 am – 5:30 pm, closed Sunday
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:15',
      closes: '17:30',
    },
  ],
};
