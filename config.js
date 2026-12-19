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
    " 🎅🎁 Daraz නත්තල් විශේෂ Offer එක! \n\n 100% OFF දක්වා Discount සහ වටිනා තෑගි දිනාගන්න තාමත් අවස්ථාව තියෙනවා! \n\n🎉 මටත් දැන් 98% OFF Discount එකක් හම්බුණා 🤩  පරක්කු නොවී දැන්ම පහත ලින්ක් එක ක්ලික් කරලා ඔයාගේ වාසනාවත් බලන්න 👇 ",

  // =========================================================================
  // 4. TOP AUTO-CHANGING ADVERTISEMENT BANNERS
  // =========================================================================
  AD_BANNERS: [
    {
      id: "ad1",
      tag: "12.12 GRAND CHRISTMAS SALE",
      headline: "HOT DEAL",
      highlight: "UP TO 99% OFF",
      subtext: "Too Hot to Last. Best Festive Prices.",
      pills: ["Free Delivery", "Voucher Deals"],
      cta: "Spin Now",
      bgGradient: "linear-gradient(125deg, #F85606 0%, #E03A00 55%, #B91C1C 100%)",
      accentColor: "#FFD700",
      iconKey: "giftBox",
      image: ""
    },
    {
      id: "ad2",
      tag: "CHRISTMAS GIFT DROP",
      headline: "MEGA SAVINGS",
      highlight: "UP TO 80% OFF",
      subtext: "Watches, Gaming Gear, Bags & Footwear",
      pills: ["Free Delivery", "100% Authentic"],
      cta: "Win Now",
      bgGradient: "linear-gradient(125deg, #B91C1C 0%, #D92332 55%, #881337 100%)",
      accentColor: "#FDE047",
      iconKey: "watch",
      image: "/images/watch.png"
    },
    {
      id: "ad3",
      tag: "LIMITED HOLIDAY OFFER",
      headline: "FLASH REWARDS",
      highlight: "FLAT 70% OFF",
      subtext: "Spin the Wheel & Collect Instant Offers",
      pills: ["Instant Claim", "Verified Store"],
      cta: "Try Luck",
      bgGradient: "linear-gradient(125deg, #7C2D12 0%, #C2410C 55%, #F85606 100%)",
      accentColor: "#FACC15",
      iconKey: "discountTag",
      image: ""
    }
  ],

  // =========================================================================
  // 5. FLASH SALE SHOWCASE ITEMS
  // =========================================================================
  FLASH_DEALS: {
    male: [
      {
        title: "Chronograph Luxury Steel Watch",
        price: "Rs. 1,890",
        oldPrice: "Rs. 9,450",
        discount: "-80%",
        iconKey: "watch",
        image: "/images/watch.png"
      },
      {
        title: "RGB Mechanical Gaming Keyboard",
        price: "Rs. 2,490",
        oldPrice: "Rs. 8,300",
        discount: "-70%",
        iconKey: "keyboard",
        image: "/images/keyboard.png"
      },
      {
        title: "Pro Sport Running Sneakers",
        price: "Rs. 1,690",
        oldPrice: "Rs. 3,300",
        discount: "-49%",
        iconKey: "shoes",
        image: "/images/shoes.png"
      },
      {
        title: "Waterproof Urban Travel Pack",
        price: "Rs. 1,450",
        oldPrice: "Rs. 5,800",
        discount: "-75%",
        iconKey: "bag",
        image: "/images/bag.png"
      }
    ],
    female: [
      {
        title: "Rose Gold Minimalist Watch",
        price: "Rs. 1,790",
        oldPrice: "Rs. 5,990",
        discount: "-70%",
        iconKey: "watch",
        image: "/images/watch.png"
      },
      {
        title: "Classic Leather Designer Handbag",
        price: "Rs. 2,190",
        oldPrice: "Rs. 10,950",
        discount: "-80%",
        iconKey: "handbag",
        image: "/images/handbag.png"
      },
      {
        title: "Signature Floral Eau de Parfum",
        price: "Rs. 1,540",
        oldPrice: "Rs. 4,100",
        discount: "-62%",
        iconKey: "perfume",
        image: "/images/perfume.png"
      },
      {
        title: "Comfort Fashion Heels & Sneakers",
        price: "Rs. 1,690",
        oldPrice: "Rs. 3,300",
        discount: "-49%",
        iconKey: "shoes",
        image: "/images/shoes.png"
      }
    ]
  },

  // =========================================================================
  // 6. 14-SEGMENT SPIN WHEEL (Discounts High Chance | Physical Gifts Very Rare)
  // =========================================================================
  WHEEL_SEGMENTS: {
    male: [
      { id: "m1", label: "Gaming Keyboard", shortLabel: "Keyboard", type: "gift", weight: 1, iconKey: "keyboard", image: "/images/keyboard.png", color: "#F85606", textColor: "#FFFFFF" },
      { id: "m2", label: "25% OFF Voucher", shortLabel: "25% OFF", type: "discount", weight: 32, iconKey: "discountTag", color: "#FFFFFF", textColor: "#F85606" },
      { id: "m3", label: "Try Again", shortLabel: "No Luck", type: "empty", weight: 18, iconKey: "snowflake", color: "#FFF3EB", textColor: "#757575" },
      { id: "m4", label: "70% OFF Offer", shortLabel: "70% OFF", type: "discount", weight: 28, iconKey: "discountTag", color: "#D92332", textColor: "#FFFFFF" },
      { id: "m5", label: "Luxury Watch", shortLabel: "Watch", type: "gift", weight: 1, iconKey: "watch", image: "/images/watch.png", color: "#FFFFFF", textColor: "#212121" },
      { id: "m6", label: "1 More Spin", shortLabel: "+1 Spin", type: "extra_spin", weight: 14, iconKey: "respin", color: "#15803D", textColor: "#FFFFFF" },
      { id: "m7", label: "80% OFF Offer", shortLabel: "80% OFF", type: "discount", weight: 20, iconKey: "discountTag", color: "#F85606", textColor: "#FFFFFF" },
      { id: "m8", label: "No Gift", shortLabel: "No Gift", type: "empty", weight: 18, iconKey: "snowflake", color: "#FFFFFF", textColor: "#757575" },
      { id: "m9", label: "Branded Shoes", shortLabel: "Shoes", type: "gift", weight: 1, iconKey: "shoes", image: "/images/shoes.png", color: "#D92332", textColor: "#FFFFFF" },
      { id: "m10", label: "99% OFF Mega Deal", shortLabel: "99% OFF", type: "discount", weight: 12, iconKey: "goldTag", color: "#FFB800", textColor: "#212121" },
      { id: "m11", label: "So Close!", shortLabel: "So Close", type: "empty", weight: 18, iconKey: "snowflake", color: "#FFF3EB", textColor: "#757575" },
      { id: "m12", label: "Travel Bag", shortLabel: "Bag", type: "gift", weight: 1.5, iconKey: "bag", image: "/images/bag.png", color: "#F85606", textColor: "#FFFFFF" },
      { id: "m13", label: "1 More Spin", shortLabel: "+1 Spin", type: "extra_spin", weight: 10, iconKey: "respin", color: "#15803D", textColor: "#FFFFFF" },
      { id: "m14", label: "25% OFF Voucher", shortLabel: "25% OFF", type: "discount", weight: 28, iconKey: "discountTag", color: "#FFFFFF", textColor: "#F85606" }
    ],

    female: [
      { id: "f1", label: "Designer Handbag", shortLabel: "Handbag", type: "gift", weight: 1, iconKey: "handbag", image: "/images/handbag.png", color: "#F85606", textColor: "#FFFFFF" },
      { id: "f2", label: "25% OFF Voucher", shortLabel: "25% OFF", type: "discount", weight: 32, iconKey: "discountTag", color: "#FFFFFF", textColor: "#F85606" },
      { id: "f3", label: "Try Again", shortLabel: "No Luck", type: "empty", weight: 18, iconKey: "snowflake", color: "#FFF3EB", textColor: "#757575" },
      { id: "f4", label: "70% OFF Offer", shortLabel: "70% OFF", type: "discount", weight: 28, iconKey: "discountTag", color: "#D92332", textColor: "#FFFFFF" },
      { id: "f5", label: "Luxury Watch", shortLabel: "Watch", type: "gift", weight: 1, iconKey: "watch", image: "/images/watch.png", color: "#FFFFFF", textColor: "#212121" },
      { id: "f6", label: "1 More Spin", shortLabel: "+1 Spin", type: "extra_spin", weight: 14, iconKey: "respin", color: "#15803D", textColor: "#FFFFFF" },
      { id: "f7", label: "80% OFF Offer", shortLabel: "80% OFF", type: "discount", weight: 20, iconKey: "discountTag", color: "#F85606", textColor: "#FFFFFF" },
      { id: "f8", label: "No Gift", shortLabel: "No Gift", type: "empty", weight: 18, iconKey: "snowflake", color: "#FFFFFF", textColor: "#757575" },
      { id: "f9", label: "Branded Shoes", shortLabel: "Shoes", type: "gift", weight: 1, iconKey: "shoes", image: "/images/shoes.png", color: "#D92332", textColor: "#FFFFFF" },
      { id: "f10", label: "99% OFF Mega Deal", shortLabel: "99% OFF", type: "discount", weight: 12, iconKey: "goldTag", color: "#FFB800", textColor: "#212121" },
      { id: "f11", label: "So Close!", shortLabel: "So Close", type: "empty", weight: 18, iconKey: "snowflake", color: "#FFF3EB", textColor: "#757575" },
      { id: "f12", label: "Perfume Set", shortLabel: "Perfume", type: "gift", weight: 1.5, iconKey: "perfume", image: "/images/perfume.png", color: "#F85606", textColor: "#FFFFFF" },
      { id: "f13", label: "1 More Spin", shortLabel: "+1 Spin", type: "extra_spin", weight: 10, iconKey: "respin", color: "#15803D", textColor: "#FFFFFF" },
      { id: "f14", label: "25% OFF Voucher", shortLabel: "25% OFF", type: "discount", weight: 28, iconKey: "discountTag", color: "#FFFFFF", textColor: "#F85606" }
    ]
  }
};