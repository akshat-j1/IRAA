// Single data object for Gehna mega menu panels & mobile drawer accordions
// Reuses existing assets/*.webp where they match; missing files fall back to .asset-missing

window.GEHNA_MENU_DATA = {
  "all-jewellery": {
    label: "All Jewellery",
    href: "#all-jewellery",
    layout: "standard",
    tabs: [
      {
        id: "category",
        label: "Category",
        links: [
          { label: "All Jewellery", href: "#all-jewellery", icon: "necklace" },
          { label: "Finger Rings", href: "#finger-rings", img: "assets/finger-ring.webp" },
          { label: "Nose Pin", href: "#nose-pin", icon: "pin" },
          { label: "Bangles", href: "#bangles", img: "assets/Bangles.webp" },
          { label: "Earrings", href: "#earrings", img: "assets/earring.webp" },
          { label: "Mangalsutra", href: "#mangalsutra", img: "assets/Mangalsutra.webp" },
          { label: "Necklaces", href: "#necklaces", icon: "necklace" },
          { label: "Bracelets", href: "#bracelets", img: "assets/Bracelets.webp" },
          { label: "Pendants", href: "#pendants", img: "assets/pendents.webp" },
          { label: "Chains", href: "#chains", img: "assets/Chains.webp" },
          { label: "Necklace Set", href: "#necklace-set", icon: "set" },
          { label: "Pendants & Earring Set", href: "#pendant-earring-set", img: "assets/Rose%20Gold%20Pendant%20%26%20Earrings%20Set.webp" }
        ]
      },
      {
        id: "price",
        label: "Price",
        links: [
          { label: "Under 25K", href: "#under-25k", icon: "tag" },
          { label: "25K to 50K", href: "#25k-50k", icon: "tag" },
          { label: "50K to 1L", href: "#50k-1l", icon: "tag" },
          { label: "Above 1L", href: "#above-1l", icon: "tag" }
        ]
      },
      {
        id: "occasion",
        label: "Occasion",
        links: [
          { label: "Daily Wear", href: "#daily-wear", img: "assets/dailywear.webp" },
          { label: "Wedding", href: "#wedding", img: "assets/wedding.webp" },
          { label: "Festive", href: "#auspicious-occasion", img: "assets/Gold%20Temple%20Pendant.webp" },
          { label: "Gifting", href: "#gifting", img: "assets/Diamond%20Pendant%20in%20IRAA%20Gift%20Box.webp" }
        ]
      },
      {
        id: "gender",
        label: "Gender",
        links: [
          { label: "Women", href: "#women", icon: "sparkle" },
          { label: "Men", href: "#men", icon: "ring" },
          { label: "Kids", href: "#kids", icon: "sparkle" }
        ]
      }
    ],
    strip: {
      heading: "Jewellery for every moment",
      copy: "Discover silhouettes crafted for daily grace and celebrations.",
      href: "#all-jewellery",
      thumbs: ["assets/earring.webp", "assets/finger-ring.webp", "assets/pendents.webp"]
    },
    promo: {
      img: "assets/menu-promo-all.webp",
      alt: "Handcrafted gold jewellery showcase",
      caption: "Timeless handcrafted gold",
      linkLabel: "Explore All Jewellery",
      href: "#all-jewellery"
    }
  },

  gold: {
    label: "Gold",
    href: "#gold",
    layout: "standard",
    tabs: [
      {
        id: "category",
        label: "Category",
        links: [
          { label: "All Gold", href: "#gold", img: "assets/gold.webp" },
          { label: "Gold Earrings", href: "#earrings", img: "assets/earring.webp" },
          { label: "Gold Rings", href: "#finger-rings", img: "assets/finger-ring.webp" },
          { label: "Gold Nose Pins", href: "#nose-pin", icon: "pin" },
          { label: "Gold Bangles", href: "#bangles", img: "assets/Bangles.webp" },
          { label: "Gold Chains", href: "#chains", img: "assets/Chains.webp" },
          { label: "Gold Engagement Rings", href: "#engagement-rings", icon: "ring" },
          { label: "Gold Kadas", href: "#kadas", img: "assets/Bangles.webp" },
          { label: "Gold Bracelets", href: "#bracelets", img: "assets/Bracelets.webp" },
          { label: "Gold Pendants", href: "#pendants", img: "assets/pendents.webp" },
          { label: "Gold Necklaces", href: "#necklaces", icon: "necklace" },
          { label: "Gold Mangalsutras", href: "#mangalsutra", img: "assets/Mangalsutra.webp" }
        ]
      },
      {
        id: "price",
        label: "Price",
        links: [
          { label: "Under 25K", href: "#gold-under-25k", icon: "tag" },
          { label: "25K to 50K", href: "#gold-25k-50k", icon: "tag" },
          { label: "50K to 1L", href: "#gold-50k-1l", icon: "tag" },
          { label: "Above 1L", href: "#gold-above-1l", icon: "tag" }
        ]
      },
      {
        id: "occasion",
        label: "Occasion",
        links: [
          { label: "Bridal Gold", href: "#wedding", img: "assets/wedding.webp" },
          { label: "Auspicious", href: "#auspicious-occasion", img: "assets/Gold%20Temple%20Pendant.webp" },
          { label: "Everyday Gold", href: "#daily-wear", img: "assets/dailywear.webp" },
          { label: "Gifting Gold", href: "#gifting", img: "assets/gold-coin.webp" }
        ]
      },
      {
        id: "gold-coin",
        label: "Gold Coin",
        links: [
          { label: "1g & 2g Coins", href: "#gold-coins", img: "assets/gold-coin.webp" },
          { label: "5g & 10g Coins", href: "#gold-coins", img: "assets/gold-coin.webp" },
          { label: "24K Purity Coins", href: "#gold-coins", img: "assets/gold-coin.webp" }
        ]
      },
      {
        id: "men",
        label: "Men",
        links: [
          { label: "Gold Chains", href: "#chains", img: "assets/Chains.webp" },
          { label: "Gold Rings", href: "#finger-rings", icon: "ring" },
          { label: "Gold Kadas", href: "#kadas", img: "assets/Bracelets.webp" }
        ]
      },
      {
        id: "metal",
        label: "Metal",
        links: [
          { label: "22K Yellow Gold", href: "#gold", img: "assets/gold.webp" },
          { label: "18K Rose Gold", href: "#origami-edit", img: "assets/Rose%20Gold%20Pendant%20%26%20Earrings%20Set.webp" },
          { label: "24K Gold Coins", href: "#gold-coins", img: "assets/gold-coin.webp" }
        ]
      }
    ],
    strip: {
      heading: "From classic to contemporary",
      copy: "22K and 18K gold silhouettes designed to endure.",
      href: "#gold",
      thumbs: ["assets/Bangles.webp", "assets/Chains.webp", "assets/gold-coin.webp"]
    },
    promo: {
      img: "assets/menu-promo-gold.webp",
      alt: "Traditional wedding gold jewellery",
      caption: "Jewellery for every wedding story",
      linkLabel: "Explore Gold",
      href: "#gold"
    }
  },

  diamond: {
    label: "Diamond",
    href: "#diamond",
    layout: "standard",
    tabs: [
      {
        id: "category",
        label: "Category",
        links: [
          { label: "All Diamond", href: "#diamond", img: "assets/diamond.webp" },
          { label: "Diamond Earrings", href: "#earrings", img: "assets/earring.webp" },
          { label: "Diamond Necklace Set", href: "#necklace-set", icon: "set" },
          { label: "Diamond Pendants", href: "#pendants", img: "assets/pendents.webp" },
          { label: "Diamond Bangles", href: "#bangles", img: "assets/Bangles.webp" },
          { label: "Diamond Rings", href: "#finger-rings", img: "assets/finger-ring.webp" },
          { label: "Diamond Necklaces", href: "#necklaces", icon: "necklace" },
          { label: "Diamond Bracelets", href: "#bracelets", img: "assets/Bracelets.webp" },
          { label: "Diamond Mangalsutra", href: "#mangalsutra", img: "assets/Mangalsutra.webp" },
          { label: "Diamond Nose Pins", href: "#nose-pin", icon: "pin" }
        ]
      },
      {
        id: "price",
        label: "Price",
        links: [
          { label: "Under 25K", href: "#diamond-under-25k", icon: "tag" },
          { label: "25K to 50K", href: "#diamond-25k-50k", icon: "tag" },
          { label: "50K to 1L", href: "#diamond-50k-1l", icon: "tag" },
          { label: "Above 1L", href: "#diamond-above-1l", icon: "tag" }
        ]
      },
      {
        id: "occasion",
        label: "Occasion",
        links: [
          { label: "Office & Daily", href: "#daily-wear", img: "assets/dailywear.webp" },
          { label: "Evening Wear", href: "#diamond", img: "assets/diamond.webp" },
          { label: "Milestone Gifts", href: "#gifting", img: "assets/Diamond%20Pendant%20in%20IRAA%20Gift%20Box.webp" }
        ]
      },
      {
        id: "gender",
        label: "Gender",
        links: [
          { label: "Women", href: "#women", icon: "sparkle" },
          { label: "Men", href: "#men", icon: "ring" }
        ]
      }
    ],
    strip: {
      heading: "Diamonds for every sparkle",
      copy: "Natural diamonds set with clarity and balanced light.",
      href: "#diamond",
      thumbs: ["assets/diamond.webp", "assets/finger-ring.webp", "assets/earring.webp"]
    },
    promo: {
      img: "assets/menu-promo-diamond.webp",
      alt: "Natural diamond jewellery showcase",
      caption: "Natural diamonds",
      linkLabel: "Explore Diamonds",
      href: "#diamond"
    }
  },

  earrings: {
    label: "Earrings",
    href: "#earrings",
    layout: "standard",
    tabs: [
      {
        id: "category",
        label: "Category",
        links: [
          { label: "All Earrings", href: "#earrings", img: "assets/earring.webp" },
          { label: "Jhumkas", href: "#jhumkas", icon: "earring" },
          { label: "Drop & Danglers", href: "#drops", img: "assets/stunning-ear.webp" },
          { label: "Studs & Tops", href: "#studs", icon: "earring" },
          { label: "Hoop & Huggies", href: "#hoops", icon: "earring" }
        ]
      },
      {
        id: "price",
        label: "Price",
        links: [
          { label: "Under 25K", href: "#earrings-under-25k", icon: "tag" },
          { label: "25K to 50K", href: "#earrings-25k-50k", icon: "tag" },
          { label: "50K to 1L", href: "#earrings-50k-1l", icon: "tag" },
          { label: "Above 1L", href: "#earrings-above-1l", icon: "tag" }
        ]
      },
      {
        id: "occasion",
        label: "Occasion",
        links: [
          { label: "Everyday Studs", href: "#daily-wear", img: "assets/dailywear.webp" },
          { label: "Festive Jhumkas", href: "#auspicious-occasion", img: "assets/earring.webp" },
          { label: "Cocktail Drops", href: "#earrings", img: "assets/stunning-ear.webp" }
        ]
      },
      {
        id: "gender",
        label: "Gender",
        links: [
          { label: "Women", href: "#women", icon: "sparkle" },
          { label: "Kids", href: "#kids", icon: "sparkle" }
        ]
      },
      {
        id: "metal-stones",
        label: "Metal & Stones",
        links: [
          { label: "Gold Earrings", href: "#gold", img: "assets/gold.webp" },
          { label: "Diamond Earrings", href: "#diamond", img: "assets/diamond.webp" },
          { label: "Gemstone Earrings", href: "#gemstone", icon: "gem" }
        ]
      }
    ],
    strip: {
      heading: "Earrings made for you",
      copy: "From delicate everyday studs to sculptural drops.",
      href: "#earrings",
      thumbs: ["assets/earring.webp", "assets/stunning-ear.webp", "assets/Rose%20Gold%20Pendant%20%26%20Earrings%20Set.webp"]
    },
    promo: {
      img: "assets/menu-promo-earrings.webp",
      alt: "Statement diamond and gold earrings",
      caption: "Singular brilliance, endless charm",
      linkLabel: "Shop Earrings",
      href: "#earrings"
    }
  },

  "daily-wear": {
    label: "Daily Wear",
    href: "#daily-wear",
    layout: "standard",
    tabs: [
      {
        id: "category",
        label: "Category",
        links: [
          { label: "Dailywear Jewellery", href: "#daily-wear", img: "assets/dailywear.webp" },
          { label: "Rings", href: "#finger-rings", img: "assets/finger-ring.webp" },
          { label: "Chains", href: "#chains", img: "assets/Chains.webp" },
          { label: "Mangalsutra", href: "#mangalsutra", img: "assets/Mangalsutra.webp" },
          { label: "Earrings", href: "#earrings", img: "assets/earring.webp" },
          { label: "Pendants", href: "#pendants", img: "assets/pendents.webp" }
        ]
      },
      {
        id: "price",
        label: "Price",
        links: [
          { label: "Under 25K", href: "#daily-under-25k", icon: "tag" },
          { label: "25K to 50K", href: "#daily-25k-50k", icon: "tag" },
          { label: "50K to 1L", href: "#daily-50k-1l", icon: "tag" }
        ]
      },
      {
        id: "style",
        label: "Style",
        links: [
          { label: "Minimal Gold", href: "#gold", img: "assets/Chains.webp" },
          { label: "Sleek Diamond", href: "#diamond", img: "assets/diamond.webp" },
          { label: "Rose Gold Edits", href: "#origami-edit", img: "assets/Rose%20Gold%20Pendant%20%26%20Earrings%20Set.webp" }
        ]
      },
      {
        id: "gender",
        label: "Gender",
        links: [
          { label: "Women", href: "#women", icon: "sparkle" },
          { label: "Men", href: "#men", icon: "ring" }
        ]
      }
    ],
    strip: {
      heading: "Everyday glow",
      copy: "Lightweight essentials designed for effortless wear.",
      href: "#daily-wear",
      thumbs: ["assets/dailywear.webp", "assets/pendents.webp", "assets/Chains.webp"]
    },
    promo: {
      img: "assets/menu-promo-daily.webp",
      alt: "Minimal everyday gold jewellery",
      caption: "Easy style for every day",
      linkLabel: "Explore Daily Wear",
      href: "#daily-wear"
    }
  },

  gemstone: {
    label: "Gemstone",
    href: "#gemstone",
    layout: "standard",
    tabs: [
      {
        id: "category",
        label: "Category",
        links: [
          { label: "Gemstone", href: "#gemstone", icon: "gem" },
          { label: "Gemstone Rings", href: "#finger-rings", img: "assets/finger-ring.webp" },
          { label: "Gemstone Earrings", href: "#earrings", img: "assets/earring.webp" },
          { label: "Emerald", href: "#emerald", icon: "gem" },
          { label: "Gemstone Pendants", href: "#pendants", img: "assets/pendents.webp" },
          { label: "Ruby", href: "#ruby", icon: "gem" }
        ]
      }
    ],
    strip: null,
    promo: {
      img: "assets/menu-promo-gemstone.webp",
      alt: "Vibrant natural gemstone jewellery",
      caption: "Vibrant natural gemstones",
      linkLabel: "Explore Gemstones",
      href: "#gemstone"
    }
  },

  wedding: {
    label: "Wedding",
    href: "#wedding",
    layout: "wedding-cards",
    tabs: [
      {
        id: "category",
        label: "Category",
        cards: [
          { label: "All Bridal", href: "bridal.html", img: "assets/menu-wed-all.webp" },
          { label: "Wedding Choker", href: "#wedding-choker", img: "assets/menu-wed-choker.webp" },
          { label: "Wedding Haram", href: "#wedding-haram", img: "assets/menu-wed-haram.webp" },
          { label: "Wedding Bangles", href: "#wedding-bangles", img: "assets/menu-wed-bangles.webp" },
          { label: "Wedding Diamond", href: "#wedding-diamond", img: "assets/menu-wed-diamond.webp" },
          { label: "Wedding Mangalsutra", href: "#wedding-mangalsutra", img: "assets/menu-wed-mangalsutra.webp" },
          { label: "Accessories", href: "#wedding-accessories", img: "assets/menu-wed-accessories.webp" }
        ]
      },
      {
        id: "community",
        label: "Community",
        links: [
          { label: "South Indian Bride", href: "#wedding-south", icon: "sparkle" },
          { label: "North Indian Bride", href: "#wedding-north", icon: "sparkle" },
          { label: "Bengali Bride", href: "#wedding-bengali", icon: "sparkle" },
          { label: "Marathi Bride", href: "#wedding-marathi", icon: "sparkle" }
        ]
      },
      {
        id: "metal",
        label: "Metal",
        links: [
          { label: "22K Antique Gold", href: "#wedding-gold", img: "assets/gold.webp" },
          { label: "Bridal Diamond", href: "#wedding-diamond", img: "assets/diamond.webp" },
          { label: "Polki & Kundan", href: "#wedding-polki", icon: "gem" }
        ]
      },
      {
        id: "kannada-bride",
        label: "Kannada Bride",
        links: [
          { label: "Kasina Sara", href: "#kasina-sara", icon: "necklace" },
          { label: "Addigai", href: "#addigai", icon: "necklace" },
          { label: "Temple Jhumkas", href: "#earrings", img: "assets/earring.webp" }
        ]
      }
    ],
    strip: null,
    promo: null
  },

  gifting: {
    label: "Gifting",
    href: "#gifting",
    layout: "gifting-cards",
    tabs: [
      {
        id: "gifts-for",
        label: "Gifts for",
        cards: [
          { label: "Her", href: "#gifts-her", img: "assets/menu-gift-her.webp" },
          { label: "Him", href: "#gifts-him", img: "assets/menu-gift-him.webp" },
          { label: "Kids", href: "#gifts-kids", img: "assets/menu-gift-kids.webp" }
        ]
      },
      {
        id: "gift-card",
        label: "Gift Card",
        links: [
          { label: "Digital Gift Card", href: "#gift-of-choice", icon: "gift" },
          { label: "Physical Gift Card", href: "#gift-of-choice", icon: "gift" },
          { label: "Check Balance", href: "#gift-balance", icon: "tag" }
        ]
      },
      {
        id: "price",
        label: "Price",
        links: [
          { label: "Under 25K", href: "#gift-under-25k", icon: "tag" },
          { label: "25K to 50K", href: "#gift-25k-50k", icon: "tag" },
          { label: "50K to 1L", href: "#gift-50k-1l", icon: "tag" },
          { label: "Above 1L", href: "#gift-above-1l", icon: "tag" }
        ]
      },
      {
        id: "occasion",
        label: "Occasion",
        links: [
          { label: "Birthdays", href: "#gifts-birthday", icon: "gift" },
          { label: "Anniversaries", href: "#gifts-anniversary", icon: "sparkle" },
          { label: "Weddings", href: "#wedding", img: "assets/wedding.webp" },
          { label: "Festive", href: "#auspicious-occasion", img: "assets/gold-coin.webp" }
        ]
      },
      {
        id: "corporate",
        label: "Corporate Gifting",
        links: [
          { label: "Gold Coins Bulk", href: "#gold-coins", img: "assets/gold-coin.webp" },
          { label: "Custom Gift Cards", href: "#gift-of-choice", icon: "gift" },
          { label: "Speak to Advisor", href: "#talk-to-expert", icon: "sparkle" }
        ]
      }
    ],
    strip: {
      heading: "Celebrate life's joys",
      copy: "Meaningful keepsakes wrapped with care for every milestone.",
      href: "#gifting",
      thumbs: ["assets/Diamond%20Pendant%20in%20IRAA%20Gift%20Box.webp", "assets/gold-coin.webp", "assets/Rose%20Gold%20Pendant%20%26%20Earrings%20Set.webp"]
    },
    promo: {
      type: "gift-card",
      caption: "IRAA Gift Card",
      linkLabel: "Send a Gift Card",
      href: "#gift-of-choice"
    }
  }
};
