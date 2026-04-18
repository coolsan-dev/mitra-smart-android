/* ==========================================================
   MITRA SMART — User Database & Behavior Config
   Production synthetic data for JioMart Mitra Smart widget
   ========================================================== */
window.MITRA_DB = {

  AVATAR_URL: "https://lh3.googleusercontent.com/aida/ADBb0ugTF5PBW0fJBmWXlw01KXJfHpGXmRdMxcHpNZD0fhyuNcW6uoFS_q5GQ7mpdaLW0C8w-6NZkqPZPdo9ADYYoz3ZzYvQRzIfDBdBq2Zf_Xcy8rPnwaFpw8QeAqfVolB9s2fMlr-urk2YwfxzC-tcEfkvhtsi7xwks0d6EWKSPTVlJwd7vDsOBbyl6sAowBnRwbRCJIRPWqN0NCeCr1_Oqx495XHCvgcAa_5PIpx1NG0LFUYPun91STt2fzNM",

  /* ── 7 Synthetic Users ─────────────────────────────────── */
  users: {
    U1: {
      id: "U1", name: "Priya Sharma", initials: "PS",
      basketItems: ["Atta", "Toor Dal", "Sunflower Oil"],
      basketType: "Staples",
      orderDay: "Sunday", orderTime: "8:15 PM",
      addressType: "Family apartment",
      address: "Flat 402, Sai Garden Apartments, Sector 15, Ghansoli, Navi Mumbai – 400701",
      payment: "UPI", promoUsed: true,
      mitraScore: 82, daysSinceOrder: 3,
      orderAmount: "₹847", orderNo: "JM992384192",
    },
    U2: {
      id: "U2", name: "Rohan Mehta", initials: "RM",
      basketItems: ["Chips", "Coke", "Nachos"],
      basketType: "Occasion",
      orderDay: "Friday", orderTime: "7:40 PM",
      addressType: "Bachelor flat",
      address: "Room 12, Sunshine PG, Andheri West, Mumbai – 400058",
      payment: "COD", promoUsed: true,
      mitraScore: 54, daysSinceOrder: 3,
      orderAmount: "₹423", orderNo: "JM882716341",
    },
    U3: {
      id: "U3", name: "Sunita Rao", initials: "SR",
      basketItems: ["Atta", "Rice", "Salt"],
      basketType: "Staples",
      orderDay: "Monday", orderTime: "10:30 AM",
      addressType: "Nuclear family",
      address: "B-204, Shanti Nagar, Borivali East, Mumbai – 400066",
      payment: "UPI", promoUsed: true,
      mitraScore: 76, daysSinceOrder: 7,
      orderAmount: "₹612", orderNo: "JM771203847",
    },
    U4: {
      id: "U4", name: "Anika Joshi", initials: "AJ",
      basketItems: ["Cookies", "Ice Cream", "Juice"],
      basketType: "Occasion",
      orderDay: "Saturday", orderTime: "9:10 PM",
      addressType: "Young couple",
      address: "301, The Nest Apartments, Powai, Mumbai – 400076",
      payment: "Card", promoUsed: true,
      mitraScore: 61, daysSinceOrder: 7,
      orderAmount: "₹534", orderNo: "JM663827491",
    },
    U5: {
      id: "U5", name: "Kabir Nair", initials: "KN",
      basketItems: ["Pasta", "Cheese", "Sauce", "Oats"],
      basketType: "Exploratory",
      orderDay: "Wednesday", orderTime: "6:50 PM",
      addressType: "Urban couple",
      address: "14B, Skyline Heights, Bandra West, Mumbai – 400050",
      payment: "UPI", promoUsed: false,
      mitraScore: 38, daysSinceOrder: 3,
      orderAmount: "₹1,124", orderNo: "JM554918273",
    },
    U6: {
      id: "U6", name: "Meena Pillai", initials: "MP",
      basketItems: ["Detergent", "Floor Cleaner"],
      basketType: "Utility",
      orderDay: "Sunday", orderTime: "11:15 AM",
      addressType: "Family",
      address: "C-Wing, Shivam Residency, Thane West – 400601",
      payment: "UPI", promoUsed: true,
      mitraScore: 71, daysSinceOrder: 7,
      orderAmount: "₹385", orderNo: "JM445736281",
    },
    U7: {
      id: "U7", name: "Deepak Singh", initials: "DS",
      basketItems: ["Atta", "Snacks", "Shampoo"],
      basketType: "Exploratory",
      orderDay: "Thursday", orderTime: "5:40 PM",
      addressType: "Family",
      address: "Flat 7, Krishna Kunj, Vasai Road, Mumbai – 401201",
      payment: "COD", promoUsed: true,
      mitraScore: 47, daysSinceOrder: 7,
      orderAmount: "₹763", orderNo: "JM336829174",
    },
  },

  /* ── Basket-Type Behavior Config ───────────────────────── */
  behavior: {

    Staples: {
      tone: "warm-maternal",
      accentColor: "#008ECC",
      accentLight: "#e0f4ff",
      badgeColor: "#008ECC",
      icon: "kitchen",
      basketIcon: "grain",
      widget: {
        headline: "Ghar ki zaroorat yaad dilayein?",
        subtext: "Aapke regular items khatam hone wale hain",
        cta: "Smart Restock Karein",
      },
      d3: {
        greeting: "Namaste",
        message: "Aapne {items} {days} din pehle order kiya tha. {first_item} khatam hone wala hai — abhi restock karein?",
        bundleLabel: "Ghar ka Bhandaar Pack",
        bundleDesc: "Includes 4 kitchen staples",
        bundlePrice: "₹562", bundleMRP: "₹684",
        products: [
          { name: "Chakki Atta (5kg)", price: "₹285", mrp: "₹320",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9iCr0kn7g5_0nA_Y7-So4R8LwvencFLE_IBUPzhzBrbP45B1eWO64uj9DuAb_l6NbkIDz-xPMoMqGRnogP2KR_jPZXQvPje8jmr9NkDWPjm376-HWFa-tO4Sqmvim04EvuU2LOmyVhPCjEAYNqezU3JuAbkXxzSGjSX_75OvOs8r_hTiyyIVE0-szEAg-pS0STB38YdgCk3sUt4YlMu-CJQxJycWZKF24Fv-gZrjCAbAeZW2qojyfqBZsALKCweVSTgcDZCv1uTdy",
            alt: "Chakki Atta flour bag", aiChoice: false },
          { name: "Toor Dal (1kg)", price: "₹142", mrp: "₹165",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpr-pXpZZUDEl34mUZrlevzXoskLWby7VGcER2J8q9OKgk2S5yGZg26unvfLbu0PfKbrPS6ltYdmvu1iJXcgczy-1vCTEcN7sg13t8-HwgHglYQvO3yOP2RzqozxWummTXhrE9ByyS5O1uimgMQS83NUu_2rCUwejI_TBEbBvQQCYftmFyZuIusDEShrMvuL5D1miRxhxNI2zaVH7RTFdzC9UHntKWcl6-q-nFcinmNQJaC3faJfys0MZg--PUwxZgurzsr1",
            alt: "Yellow Toor Dal", aiChoice: true },
          { name: "Sunflower Oil (1L)", price: "₹175", mrp: "₹199",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWa9mxJ8Wy-scHp-7nV2cqFprtYbWRFEtJMCHUYWdrj8Dwt5PvXkITJP5lIE-VFV_mxo7ItUs-xLxAGJ-bdj8pi0kMsc3_VIltEcN7sg13t8-HwgHglYQvO3yOP2RzqozxWummTXhrE9ByyS5O1uimgMQS83NUu_2rCUwejI_TBEbBvQQCYftmFyZuIusDEShrMvuL5D1miRxhxNI2zaVH7RTFdzC9UHntKWcl6-q-nFcinmNQJaC3faJfys0MZg--PUwxZgurzsr1",
            alt: "Sunflower cooking oil", aiChoice: false },
        ],
        quickReplies: ["Haan, add kar do!", "Smart Mitra Setup Karein", "Baad mein dekhenge"],
      },
      d7: {
        alertText: "Mitra Score {score}% pe aa gaya hai!",
        message: "Dal, Chawal aur Tel 2 din mein khatam ho sakte hain. Abhi Smart Restock karein aur ₹120 bachao.",
        urgency: "Sirf 2 din baaki hain!",
        bundleLabel: "Monthly Staples Pack",
        bundleDesc: "Atta + Dal + Oil + Salt",
        bundlePrice: "₹847", bundleMRP: "₹1,090",
        cta: "Quick Reorder Karein",
      },
      setupItems: [
        { name: "Chakki Atta", icon: "grain",      bg: "#fff8e1", iconColor: "#f59e0b", desc: "Premium wheat flour",   freqs: ["Daily","Every 3 days","Weekly","Every 15 days","Monthly"], selected: 2, checked: true },
        { name: "Toor Dal",    icon: "spa",         bg: "#fff3e0", iconColor: "#e8a045", desc: "Yellow lentils (1kg)",  freqs: ["Weekly","Every 15 days","Monthly"],                          selected: 1, checked: true },
        { name: "Sunflower Oil",icon:"water_drop",  bg: "#e8f5e9", iconColor: "#4caf50", desc: "Refined cooking oil",  freqs: ["Weekly","Every 15 days","Monthly"],                          selected: 2, checked: true },
        { name: "Salt & Spices",icon:"restaurant",  bg: "#fce4ec", iconColor: "#e57373", desc: "Kitchen essentials",   freqs: ["Monthly","Every 2 months"],                                  selected: 0, checked: false },
      ],
      orderMsg: "Aapne Atta aur Dal toh le liya — par kya Masala bhi khatam hone wala hai?",
      orderCta: "Masala Restock Karein",
      orderCtaIcon: "restaurant",
      nextItems: ["Garam Masala", "Rice (5kg)", "Wheat Rava"],
      savingsEst: "₹1,240",
    },

    Occasion: {
      tone: "fun-celebratory",
      accentColor: "#9c27b0",
      accentLight: "#f3e5f5",
      badgeColor: "#9c27b0",
      icon: "celebration",
      basketIcon: "local_bar",
      widget: {
        headline: "Weekend party ready ho?",
        subtext: "Party pack at the best price — order now!",
        cta: "Party Pack Dekho",
      },
      d3: {
        greeting: "Hey",
        message: "Kal {day} hai — {items} stocks ready hain? Weekend pe dost aate hain toh pehle se plan karo!",
        bundleLabel: "Weekend Party Pack",
        bundleDesc: "Snacks + Drinks + Desserts",
        bundlePrice: "₹429", bundleMRP: "₹540",
        products: [
          { name: "Lay's Chips (4-Pack)", price: "₹180", mrp: "₹220",
            img: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop",
            alt: "Assorted chips packets", aiChoice: false },
          { name: "Coca-Cola (6 cans)", price: "₹220", mrp: "₹270",
            img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop",
            alt: "Coca cola cans", aiChoice: true },
          { name: "Doritos Nachos", price: "₹95", mrp: "₹120",
            img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=300&fit=crop",
            alt: "Nachos chips", aiChoice: false },
        ],
        quickReplies: ["Party pack add karo!", "Kuch aur bhi chahiye?", "Next time"],
      },
      d7: {
        alertText: "Ek hafte se party nahi ki? Mitra Score {score}%",
        message: "Agle weekend ke liye abhi order karo — Weekend Bumper Pack pe special {name} discount available hai!",
        urgency: "Friday tak hi valid — jaldi karo!",
        bundleLabel: "Weekend Bumper Pack",
        bundleDesc: "Chips + Drinks + Ice Cream + Snacks",
        bundlePrice: "₹680", bundleMRP: "₹895",
        cta: "Party Bundle Order Karein",
      },
      setupItems: [
        { name: "Chips & Crisps",    icon: "cookie",         bg: "#fff3e0", iconColor: "#ff9800", desc: "Assorted party snacks",    freqs: ["Weekly","Every 3 days","Bi-weekly"],  selected: 0, checked: true },
        { name: "Soft Drinks",       icon: "local_bar",      bg: "#fce4ec", iconColor: "#e53935", desc: "Coke, Pepsi, Sprite",      freqs: ["Weekly","Every 3 days","Bi-weekly"],  selected: 0, checked: true },
        { name: "Ice Cream",         icon: "icecream",       bg: "#f3e5f5", iconColor: "#9c27b0", desc: "Weekend treat",            freqs: ["Weekends","Weekly","Bi-weekly"],      selected: 0, checked: true },
        { name: "Juices & Mocktails",icon: "liquor",         bg: "#fdf6e3", iconColor: "#f59e0b", desc: "Fresh fruit juices",       freqs: ["Weekly","Bi-weekly","Monthly"],       selected: 1, checked: false },
      ],
      orderMsg: "Perfect weekend basket! Next party ke liye kuch aur chahiye?",
      orderCta: "Weekend Bundle Dekho",
      orderCtaIcon: "celebration",
      nextItems: ["Energy Drinks", "Popcorn Pack", "Nachos + Dip Combo"],
      savingsEst: "₹680",
    },

    Exploratory: {
      tone: "curious-modern",
      accentColor: "#00897b",
      accentLight: "#e0f2f1",
      badgeColor: "#00897b",
      icon: "explore",
      basketIcon: "ramen_dining",
      widget: {
        headline: "Aaj kuch naya try karein?",
        subtext: "Trending recipes curated for your taste",
        cta: "Recipes Explore Karein",
      },
      d3: {
        greeting: "Chef",
        message: "Aapne {items} liya tha — Aglio e Olio try kiya kya? Sirf 15 min mein ready! Extra ingredients chahiye?",
        bundleLabel: "Italian Kitchen Pack",
        bundleDesc: "Pasta + Cheese + Sauces + Olive Oil",
        bundlePrice: "₹625", bundleMRP: "₹790",
        products: [
          { name: "Extra Virgin Olive Oil", price: "₹345", mrp: "₹420",
            img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=300&fit=crop",
            alt: "Olive oil bottle", aiChoice: false },
          { name: "Parmesan Cheese (100g)", price: "₹285", mrp: "₹340",
            img: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=400&h=300&fit=crop",
            alt: "Parmesan cheese", aiChoice: true },
          { name: "Fresh Garlic (200g)", price: "₹45", mrp: "₹60",
            img: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=300&fit=crop",
            alt: "Fresh garlic", aiChoice: false },
        ],
        quickReplies: ["Recipe dikhao!", "Ingredients add karo", "Aur recipes?"],
      },
      d7: {
        alertText: "Naya recipe trend this week! Mitra Score {score}%",
        message: "Is hafte trending: Thai Green Curry! Aapke {items} ke saath perfect match — ingredients abhi order karein.",
        urgency: "Limited time discount on international items!",
        bundleLabel: "World Cuisine Pack",
        bundleDesc: "Thai + Italian + Japanese essentials",
        bundlePrice: "₹875", bundleMRP: "₹1,120",
        cta: "World Cuisine Order Karein",
      },
      setupItems: [
        { name: "Pasta (Penne/Fusilli)", icon: "ramen_dining",    bg: "#fff3e0", iconColor: "#ff8f00", desc: "Italian pasta variety",       freqs: ["Weekly","Bi-weekly","Monthly"], selected: 1, checked: true },
        { name: "Cheese Selection",      icon: "lunch_dining",    bg: "#fffde7", iconColor: "#ffc107", desc: "Mozzarella & Parmesan",        freqs: ["Weekly","Bi-weekly"],           selected: 0, checked: true },
        { name: "International Sauces",  icon: "set_meal",        bg: "#fce4ec", iconColor: "#e53935", desc: "Pesto, Arrabiata, Basil",      freqs: ["Monthly","Bi-monthly"],         selected: 0, checked: true },
        { name: "Oats & Granola",        icon: "breakfast_dining",bg: "#e8f5e9", iconColor: "#66bb6a", desc: "Morning health boost",         freqs: ["Weekly","Bi-weekly","Monthly"], selected: 1, checked: false },
      ],
      orderMsg: "Exploratory basket spotted! Naye cuisines try karna chahte hain kya?",
      orderCta: "Recipe Discovery Karein",
      orderCtaIcon: "explore",
      nextItems: ["Thai Curry Kit", "Japanese Ramen Pack", "Mexican Salsa Bundle"],
      savingsEst: "₹520",
    },

    Utility: {
      tone: "practical-efficient",
      accentColor: "#0277bd",
      accentLight: "#e1f5fe",
      badgeColor: "#0277bd",
      icon: "home_repair_service",
      basketIcon: "cleaning_services",
      widget: {
        headline: "Ghar saaf raho, tension-free raho",
        subtext: "Monthly household pack at best price",
        cta: "Monthly Pack Order Karein",
      },
      d3: {
        greeting: "Namaste",
        message: "{items} khatam hone wale hain. Monthly pack order karo aur ₹120 bachao — free delivery bhi milegi!",
        bundleLabel: "Ghar Safai Monthly Pack",
        bundleDesc: "Detergent + Cleaner + Dishwash",
        bundlePrice: "₹480", bundleMRP: "₹600",
        products: [
          { name: "Surf Excel (2kg)", price: "₹285", mrp: "₹340",
            img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
            alt: "Surf Excel detergent", aiChoice: false },
          { name: "Floor Cleaner (2L)", price: "₹145", mrp: "₹175",
            img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=300&fit=crop",
            alt: "Floor cleaner bottle", aiChoice: true },
          { name: "Dishwash Liquid (500ml)", price: "₹85", mrp: "₹110",
            img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop",
            alt: "Dishwash liquid", aiChoice: false },
        ],
        quickReplies: ["Monthly pack order karo", "Single items chahiye", "Next week dekhenge"],
      },
      d7: {
        alertText: "Monthly restock time! Mitra Score {score}%",
        message: "{items} + dishwash + toilet cleaner — sab ek saath order karein, ₹180 bachao aur free delivery pao!",
        urgency: "Free delivery on orders above ₹399!",
        bundleLabel: "Super Home Care Pack",
        bundleDesc: "Complete household essentials",
        bundlePrice: "₹890", bundleMRP: "₹1,120",
        cta: "Home Care Pack Order Karein",
      },
      setupItems: [
        { name: "Detergent (Surf Excel)", icon: "local_laundry_service", bg: "#e3f2fd", iconColor: "#1565c0", desc: "Washing powder 2kg",    freqs: ["Monthly","Every 3 weeks","Bi-monthly"], selected: 0, checked: true },
        { name: "Floor Cleaner",          icon: "cleaning_services",     bg: "#e0f2f1", iconColor: "#00897b", desc: "Lizol / Phenyl 2L",    freqs: ["Monthly","Bi-monthly"],                 selected: 0, checked: true },
        { name: "Dishwash Liquid",        icon: "water_drop",            bg: "#e1f5fe", iconColor: "#0288d1", desc: "Vim / Pril 500ml",     freqs: ["Monthly","Every 3 weeks"],              selected: 0, checked: true },
        { name: "Toilet Cleaner",         icon: "bathroom",              bg: "#f3e5f5", iconColor: "#7b1fa2", desc: "Harpic 500ml",         freqs: ["Monthly","Bi-monthly"],                 selected: 0, checked: false },
      ],
      orderMsg: "Ghar ki safai ready! Kya koi aur household item chahiye?",
      orderCta: "Home Care Bundle Dekho",
      orderCtaIcon: "home_repair_service",
      nextItems: ["Toilet Cleaner", "Air Freshener", "Garbage Bags"],
      savingsEst: "₹890",
    },
  },

  /* ── Helpers ────────────────────────────────────────────── */
  getUser(id) { return this.users[id] || this.users["U1"]; },
  getBehavior(basketType) { return this.behavior[basketType] || this.behavior["Staples"]; },
  getUserBehavior(id) {
    const user = this.getUser(id);
    return { user, behavior: this.getBehavior(user.basketType) };
  },
  getUrlUser() {
    try {
      const p = new URLSearchParams(window.location.search);
      return p.get("user") || "U1";
    } catch { return "U1"; }
  },
  interpolate(tpl, user, behavior) {
    const first = user.name.split(" ")[0];
    return tpl
      .replace(/{name}/g, first)
      .replace(/{items}/g, user.basketItems.slice(0,2).join(" aur "))
      .replace(/{first_item}/g, user.basketItems[0])
      .replace(/{days}/g, user.daysSinceOrder)
      .replace(/{day}/g, user.orderDay)
      .replace(/{score}/g, user.mitraScore);
  },
  paymentIcon(p) {
    return { UPI: "account_balance_wallet", COD: "payments", Card: "credit_card" }[p] || "payment";
  },
  scoreColor(s) {
    if (s >= 70) return "#22c55e";
    if (s >= 50) return "#f59e0b";
    return "#ef4444";
  },
  ALL_USER_IDS: ["U1","U2","U3","U4","U5","U6","U7"],

  /* ── Per-item product imagery ───────────────────────────
     Keyed by exact basketItem name. Unsplash URLs (300×300).
     Stitch aida-public URLs used where already validated.   */
  itemImages: {
    // Staples
    "Atta":
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=300&fit=crop&q=80",
    "Toor Dal":
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop&q=80",
    "Sunflower Oil":
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop&q=80",
    "Rice":
      "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=300&h=300&fit=crop&q=80",
    "Salt":
      "https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?w=300&h=300&fit=crop&q=80",
    // Occasion
    "Chips":
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=300&fit=crop&q=80",
    "Coke":
      "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=300&h=300&fit=crop&q=80",
    "Nachos":
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=300&h=300&fit=crop&q=80",
    "Cookies":
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=300&fit=crop&q=80",
    "Ice Cream":
      "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=300&h=300&fit=crop&q=80",
    "Juice":
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300&h=300&fit=crop&q=80",
    // Exploratory
    "Pasta":
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=300&fit=crop&q=80",
    "Cheese":
      "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=300&h=300&fit=crop&q=80",
    "Sauce":
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=300&h=300&fit=crop&q=80",
    "Oats":
      "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=300&h=300&fit=crop&q=80",
    "Snacks":
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&h=300&fit=crop&q=80",
    "Shampoo":
      "https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=300&h=300&fit=crop&q=80",
    // Utility
    "Detergent":
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop&q=80",
    "Floor Cleaner":
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&h=300&fit=crop&q=80",
  },

  /* Derive per-item urgency from days since order + position */
  itemUrgency(itemIndex, daysSinceOrder, basketType) {
    if (basketType === "Occasion") {
      return itemIndex === 0 ? "get-ready" : "plan-ahead";
    }
    if (daysSinceOrder >= 7) {
      return itemIndex === 0 ? "critical" : itemIndex === 1 ? "low" : "ok";
    }
    if (daysSinceOrder >= 3) {
      return itemIndex === 0 ? "low" : "ok";
    }
    return "ok";
  },

  URGENCY_META: {
    "critical":   { label: "Restock Now",  dot: "#ef4444", text: "#ef4444", bg: "#fef2f2" },
    "low":        { label: "Running Low",  dot: "#f59e0b", text: "#b45309", bg: "#fffbeb" },
    "get-ready":  { label: "Get Ready",    dot: "#9c27b0", text: "#7b1fa2", bg: "#f3e5f5" },
    "plan-ahead": { label: "Plan Ahead",   dot: "#008ECC", text: "#006499", bg: "#e0f4ff" },
    "ok":         { label: "In Stock",     dot: "#22c55e", text: "#166534", bg: "#f0fdf4" },
  },
};
