module.exports = {
  PORT: process.env.PORT || 3000,

  // =========================================================================
  // 1. REDIRECT & FLOW SETTINGS (ලේසියෙන්ම වෙනස් කරගන්න)
  // =========================================================================

  // Spin Wheel එකේ "Collect Offer" / Claim button එක click කළාම යන Login Page එක (ඒ tab එකේම)
  REDIRECT_URL: "/apex-login.html",

  // Apex Login page එකේ "Log In" කළාට පස්සේ User යන ඔයාගේ ඊළඟ Website එක
  AFTER_LOGIN_REDIRECT_URL: "https://your-next-website.com/home",

  // ඊළඟ site එකට user ගේ name සහ offer එක URL parameters විදියට යවන්න ඕන නම් true තියන්න
  PASS_PARAMS_TO_NEXT_SITE: true,

  // Excel File එක save වෙන path එක (Spin Logs + Claimed Offers + Login Logs ඔක්කොම මේකේ)
  EXCEL_FILE_PATH: "./data/spin_records.xlsx",

  // =========================================================================
  // 2. APEX LOGIN VALIDATION RULES (Email, Phone & Password Standard)
  // =========================================================================
  LOGIN_VALIDATION: {
    ALLOW_EMAIL: true,
    ALLOW_PHONE: true,
    MIN_PHONE_DIGITS: 9,          // උදා: 0771234567 (10 digits) හෝ +94771234567
    MAX_PHONE_DIGITS: 15,
    MIN_PASSWORD_LENGTH: 6,       // Password එකේ අවම අකුරු ගාණ
    MAX_PASSWORD_LENGTH: 128,
    REQUIRE_LETTER_AND_NUMBER: false // අකුරු + ඉලක්කම් දෙකම අනිවාර්ය කරන්න ඕන නම් true කරන්න
  },

  // =========================================================================
  // 3. SPIN WHEEL LIMITS & WHATSAPP SETTINGS
  // =========================================================================

  // Testing සඳහා true තියන්න. Live දාද්දී false කරන්න (එතකොට IP එකකට Max 2 Spins)
  UNLIMITED_SPINS: false,

  INITIAL_SPINS: 2,
  WHATSAPP_BONUS_SPINS: 1,

  // WhatsApp Share Message (Sinhala)
  WHATSAPP_SHARE_MESSAGE:
    " 🎅🎁 Daraz නත්තල් විශේෂ Offer එක! \n 100% OFF දක්වා Discount සහ වටිනා තෑගි දිනාගන්න තාමත් අවස්ථාව තියෙනවා! \n🎉 මටත් දැන් 98% OFF Discount එකක් හම්බුණා 🤩  පරක්කු නොවී දැන්ම පහත ලින්ක් එක ක්ලික් කරලා ඔයාගේ වාසනාවත් බලන්න 👇 ",

  // =========================================================================
  // 4. TOP AUTO-CHANGING ADVERTISEMENT BANNERS
  // =========================================================================
  AD_BANNERS: [
    {
      id: "ad1",
      tag: "12.12 GRAND CHRISTMAS SALE",
      headline: "LUXURY DROP",
      highlight: "UP TO 99% OFF",
      subtext: "MacBook Pro, iPhone, Swiss Watches & Designer Gear",
      pills: ["Free Delivery", "100% Authentic"],
      cta: "Spin Now",
      bgGradient: "linear-gradient(125deg, #F85606 0%, #E03A00 55%, #B91C1C 100%)",
      accentColor: "#FFD700",
      iconKey: "giftBox",
      image: ""
    },
    {
      id: "ad2",
      tag: "PREMIUM GIFT COLLECTION",
      headline: "MEGA SAVINGS",
      highlight: "UP TO 80% OFF",
      subtext: "Luxury Watches, AirPods Max, Gucci & Gaming Gear",
      pills: ["Official Warranty", "Verified Luxury"],
      cta: "Win Now",
      bgGradient: "linear-gradient(125deg, #B91C1C 0%, #D92332 55%, #881337 100%)",
      accentColor: "#FDE047",
      iconKey: "watch",
      image: "/images/watch.png"
    },
    {
      id: "ad3",
      tag: "LIMITED HOLIDAY OFFER",
      headline: "VIP REWARDS",
      highlight: "FLAT 80% OFF",
      subtext: "Spin the Wheel & Collect Exclusive High-End Offers",
      pills: ["Instant Claim", "Verified Store"],
      cta: "Try Luck",
      bgGradient: "linear-gradient(125deg, #7C2D12 0%, #C2410C 55%, #F85606 100%)",
      accentColor: "#FACC15",
      iconKey: "discountTag",
      image: ""
    }
  ],

  // =========================================================================
  // 5. FLASH SALE SHOWCASE ITEMS (Luxury High-End Products & Studio Cutouts)
  // =========================================================================
  FLASH_DEALS: {
    male: [
      {
        title: "Swiss Skeleton Automatic Luxury Watch",
        price: "Rs. 24,900",
        oldPrice: "Rs. 124,500",
        discount: "-80%",
        iconKey: "watch",
        image: "/images/watch.png"
      },
      {
        title: "Apple MacBook Pro 14\" Space Grey",
        price: "Rs. 89,500",
        oldPrice: "Rs. 447,500",
        discount: "-80%",
        iconKey: "giftBox",
        image: "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp"
      },
      {
        title: "Pro RGB Mechanical Gaming Keyboard",
        price: "Rs. 14,900",
        oldPrice: "Rs. 59,600",
        discount: "-75%",
        iconKey: "keyboard",
        image: "/images/keybord.jpg"
      },
      {
        title: "Apple AirPods Max Studio Edition",
        price: "Rs. 34,900",
        oldPrice: "Rs. 174,500",
        discount: "-80%",
        iconKey: "giftBox",
        image: "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp"
      },
      {
        title: "Nike Air Jordan 1 Limited Edition",
        price: "Rs. 16,500",
        oldPrice: "Rs. 82,500",
        discount: "-80%",
        iconKey: "shoes",
        image: "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/thumbnail.webp"
      }
    ],
    female: [
      {
        title: "Apple iPhone 13 Pro Luxury Edition",
        price: "Rs. 64,900",
        oldPrice: "Rs. 324,500",
        discount: "-80%",
        iconKey: "giftBox",
        image: "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/1.webp"
      },
      {
        title: "Apple MacBook Pro 14\" Space Grey",
        price: "Rs. 89,500",
        oldPrice: "Rs. 447,500",
        discount: "-80%",
        iconKey: "giftBox",
        image: "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp"
      },
      {
        title: "Gucci Bloom Eau de Parfum (100ml)",
        price: "Rs. 12,900",
        oldPrice: "Rs. 64,500",
        discount: "-80%",
        iconKey: "perfume",
        image: "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/thumbnail.webp"
      },
      {
        title: "Apple AirPods Max Studio Silver",
        price: "Rs. 34,900",
        oldPrice: "Rs. 174,500",
        discount: "-80%",
        iconKey: "giftBox",
        image: "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp"
      },
      {
        title: "Dolce & Gabbana Shine Eau de Parfum",
        price: "Rs. 11,500",
        oldPrice: "Rs. 46,000",
        discount: "-75%",
        iconKey: "perfume",
        image: "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/thumbnail.webp"
      }
    ]
  },

  // =========================================================================
  // 6. 14-SEGMENT SPIN WHEEL (Discounts High Chance | Physical Gifts Very Rare)
  // =========================================================================
  WHEEL_SEGMENTS: {
    male: [
      { id: "m1", label: "Pro Gaming Keyboard", shortLabel: "Keyboard", type: "gift", weight: 1, iconKey: "keyboard", image: "/images/keybord.jpg", color: "#F85606", textColor: "#FFFFFF" },
      { id: "m2", label: "25% OFF Voucher", shortLabel: "25% OFF", type: "discount", weight: 32, iconKey: "discountTag", color: "#FFFFFF", textColor: "#F85606" },
      { id: "m3", label: "Try Again", shortLabel: "No Luck", type: "empty", weight: 18, iconKey: "snowflake", color: "#FFF3EB", textColor: "#757575" },
      { id: "m4", label: "70% OFF Offer", shortLabel: "70% OFF", type: "discount", weight: 28, iconKey: "discountTag", color: "#D92332", textColor: "#FFFFFF" },
      { id: "m5", label: "Swiss Luxury Watch", shortLabel: "Watch", type: "gift", weight: 1, iconKey: "watch", image: "/images/watch.png", color: "#FFFFFF", textColor: "#212121" },
      { id: "m6", label: "1 More Spin", shortLabel: "+1 Spin", type: "extra_spin", weight: 14, iconKey: "respin", color: "#15803D", textColor: "#FFFFFF" },
      { id: "m7", label: "80% OFF Offer", shortLabel: "80% OFF", type: "discount", weight: 20, iconKey: "discountTag", color: "#F85606", textColor: "#FFFFFF" },
      { id: "m8", label: "No Gift", shortLabel: "No Gift", type: "empty", weight: 18, iconKey: "snowflake", color: "#FFFFFF", textColor: "#757575" },
      { id: "m9", label: "Nike Air Jordan 1", shortLabel: "Jordan 1", type: "gift", weight: 1, iconKey: "shoes", image: "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/thumbnail.webp", color: "#D92332", textColor: "#FFFFFF" },
      { id: "m10", label: "99% OFF Mega Deal", shortLabel: "99% OFF", type: "discount", weight: 12, iconKey: "goldTag", color: "#FFB800", textColor: "#212121" },
      { id: "m11", label: "So Close!", shortLabel: "So Close", type: "empty", weight: 18, iconKey: "snowflake", color: "#FFF3EB", textColor: "#757575" },
      { id: "m12", label: "Apple MacBook Pro 14\"", shortLabel: "MacBook", type: "gift", weight: 1.5, iconKey: "giftBox", image: "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp", color: "#F85606", textColor: "#FFFFFF" },
      { id: "m13", label: "1 More Spin", shortLabel: "+1 Spin", type: "extra_spin", weight: 10, iconKey: "respin", color: "#15803D", textColor: "#FFFFFF" },
      { id: "m14", label: "25% OFF Voucher", shortLabel: "25% OFF", type: "discount", weight: 28, iconKey: "discountTag", color: "#FFFFFF", textColor: "#F85606" }
    ],

    female: [
      { id: "f1", label: "Apple iPhone 13 Pro", shortLabel: "iPhone", type: "gift", weight: 1, iconKey: "giftBox", image: "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/1.webp", color: "#F85606", textColor: "#FFFFFF" },
      { id: "f2", label: "25% OFF Voucher", shortLabel: "25% OFF", type: "discount", weight: 32, iconKey: "discountTag", color: "#FFFFFF", textColor: "#F85606" },
      { id: "f3", label: "Try Again", shortLabel: "No Luck", type: "empty", weight: 18, iconKey: "snowflake", color: "#FFF3EB", textColor: "#757575" },
      { id: "f4", label: "70% OFF Offer", shortLabel: "70% OFF", type: "discount", weight: 28, iconKey: "discountTag", color: "#D92332", textColor: "#FFFFFF" },
      { id: "f5", label: "Apple AirPods Max", shortLabel: "AirPods", type: "gift", weight: 1, iconKey: "giftBox", image: "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp", color: "#FFFFFF", textColor: "#212121" },
      { id: "f6", label: "1 More Spin", shortLabel: "+1 Spin", type: "extra_spin", weight: 14, iconKey: "respin", color: "#15803D", textColor: "#FFFFFF" },
      { id: "f7", label: "80% OFF Offer", shortLabel: "80% OFF", type: "discount", weight: 20, iconKey: "discountTag", color: "#F85606", textColor: "#FFFFFF" },
      { id: "f8", label: "No Gift", shortLabel: "No Gift", type: "empty", weight: 18, iconKey: "snowflake", color: "#FFFFFF", textColor: "#757575" },
      { id: "f9", label: "Apple MacBook Pro 14\"", shortLabel: "MacBook", type: "gift", weight: 1, iconKey: "giftBox", image: "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp", color: "#D92332", textColor: "#FFFFFF" },
      { id: "f10", label: "99% OFF Mega Deal", shortLabel: "99% OFF", type: "discount", weight: 12, iconKey: "goldTag", color: "#FFB800", textColor: "#212121" },
      { id: "f11", label: "So Close!", shortLabel: "So Close", type: "empty", weight: 18, iconKey: "snowflake", color: "#FFF3EB", textColor: "#757575" },
      { id: "f12", label: "Gucci Bloom Parfum", shortLabel: "Gucci", type: "gift", weight: 1.5, iconKey: "perfume", image: "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/thumbnail.webp", color: "#F85606", textColor: "#FFFFFF" },
      { id: "f13", label: "1 More Spin", shortLabel: "+1 Spin", type: "extra_spin", weight: 10, iconKey: "respin", color: "#15803D", textColor: "#FFFFFF" },
      { id: "f14", label: "25% OFF Voucher", shortLabel: "25% OFF", type: "discount", weight: 28, iconKey: "discountTag", color: "#FFFFFF", textColor: "#F85606" }
    ]
  }
};