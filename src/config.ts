// ============================================
//  JHONY TAILORING — CONTACT INFO
//  Edit these values to update the whole site.
// ============================================

export const SHOP = {
  name: 'NEW TAILORING',
  tagline: 'Stitched For You',
  // Phone number in international format (no +, no spaces) for wa.me links
  whatsappNumber: '919791876948',
  phoneDisplay: '+91 97918 76948',
  email: 'muthukumar436872@gmail.com',
  address: 'Nochiodaipatti, Dindigul',
  hours: 'Monday - Sunday · 9:00 AM - 9:00 PM',
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    whatsapp: 'https://wa.me/919791876948',
  },
  // Replace the src below with your own Google Maps embed URL
  mapEmbedUrl: 'https://www.google.com/maps?q=Nochiodaipatti,Dindigul&output=embed',
};

export const waLink = (message: string) =>
  `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(message)}`;
