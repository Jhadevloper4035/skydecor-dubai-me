const salesOfficeAddress =
  "Al Saqr Business Tower, Trade Centre Second, Office A-89, Dubai-237810, United Arab Emirates";
const whatsappHref = "https://wa.me/971588939560";

export const contactDetails = {
  companyName: "skydecor Dubai",
  locationLabel: "Dubai, United Arab Emirates",
  emails: [
    {
      label: "info@skydecor.me",
      href: "mailto:info@skydecor.me",
    },
    {
      label: "sales.mgr@skydecor.me",
      href: "mailto:sales.mgr@skydecor.me",
    },
  ],
  phones: [
    {
      label: "+971 4 575 1322",
      href: "tel:+97145751322",
    },
    {
      label: "+971 58 893 9560",
      href: "tel:+971588939560",
    },
  ],
  addresses: [
    {
      label: "Sales office",
      value: salesOfficeAddress,
      directionsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(salesOfficeAddress)}`,
    },
    {
      label: "Distribution centre",
      value: "B23, Dubai Industrial City, Phase 1, Dubai, United Arab Emirates",
    },
  ],
  whatsapp: {
    label: "Chat with us on WhatsApp",
    href: whatsappHref,
  },
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(salesOfficeAddress)}&output=embed`,
  socialLinks: [
    {
      href: "https://www.facebook.com/Skydecormiddleeast",
      className: "social-facebook",
      iconClass: "fab fa-facebook-f fa-xs",
      label: "Facebook",
    },
    {
      href: "https://www.instagram.com/skydecor.me/?hl=en",
      className: "social-instagram",
      iconClass: "fab fa-instagram fa-xs",
      label: "Instagram",
    },
    {
      href: whatsappHref,
      className: "social-whatsapp",
      iconClass: "fab fa-whatsapp fa-xs",
      label: "WhatsApp",
    },
  ],
};
