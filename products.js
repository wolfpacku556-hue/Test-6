/* ==========================================================================
   IMPERIAL FORGE — PRODUCT DATA
   Central product array. Edit this file to add, remove, or change products.
   Every page (home, shop, product detail) reads from this single source.
   ========================================================================== */

const PRODUCTS = [
  {
    id: "IF-001",
    name: "Iron Legion Vanguard Squad",
    category: "iron-legion",
    categoryLabel: "Iron Legion",
    price: 1850,
    rating: 4.8,
    reviews: 62,
    stock: 14,
    badge: "BEST SELLER",
    badgeLabel: "ขายดี",
    tags: ["power-armor", "infantry", "squad"],
    icon: "fa-shield-halved",
    description: "หมวดหน่วยบุกเบิกสิบนาย หล่อจากเรซินคุณภาพสูง ออกแบบมาสำหรับภารกิจบุกเจาะระยะประชิด มาพร้อมชุดอาวุธสลับได้และแผงธงประจำหมวด"
  },
  {
    id: "IF-002",
    name: "Ash Covenant Blightbringer",
    category: "ash-covenant",
    categoryLabel: "Ash Covenant",
    price: 2200,
    rating: 4.6,
    reviews: 38,
    stock: 6,
    badge: "LIMITED",
    badgeLabel: "จำนวนจำกัด",
    tags: ["champion", "single-model", "chaos"],
    icon: "fa-fire",
    description: "แชมเปี้ยนผู้แปดเปื้อนแห่ง Ash Covenant พันด้วยโซ่พิธีกรรมและสัญลักษณ์ที่แปรปรวนจากพลังวาร์ป โมเดลตัวเด่นสำหรับกองทัพนอกรีตทุกกอง"
  },
  {
    id: "IF-003",
    name: "Swarm Eternal Broodmass",
    category: "swarm-eternal",
    categoryLabel: "Swarm Eternal",
    price: 1650,
    rating: 4.7,
    reviews: 51,
    stock: 22,
    badge: "NEW",
    badgeLabel: "ใหม่",
    tags: ["horde", "bio-form", "swarm"],
    icon: "fa-bug",
    description: "สิ่งมีชีวิตฝูงจำนวนสิบสองตัวจากกองเรือรังของ Swarm Eternal ประกอบง่าย เรซินยืดหยุ่นให้จัดท่าทางแบบธรรมชาติได้ทันทีจากแผง"
  },
  {
    id: "IF-004",
    name: "Dynasty of Rust Reclaimer",
    category: "dynasty-of-rust",
    categoryLabel: "Dynasty of Rust",
    price: 2450,
    rating: 4.9,
    reviews: 44,
    stock: 9,
    badge: "BEST SELLER",
    badgeLabel: "ขายดี",
    tags: ["heavy", "single-model", "necron"],
    icon: "fa-robot",
    description: "หน่วยกู้คืนโบราณที่ตื่นขึ้นหลังหลับใหลนับพันปี ข้อต่อขยับได้และแขนอาวุธแบบแม่เหล็กเพื่อปรับแต่งพร้อมลงสนามได้ทันที"
  },
  {
    id: "IF-005",
    name: "Imperial Vanguard Command Squad",
    category: "imperial-vanguard",
    categoryLabel: "Imperial Vanguard",
    price: 1450,
    rating: 4.5,
    reviews: 29,
    stock: 31,
    badge: "SALE",
    badgeLabel: "ลดราคา",
    tags: ["command", "infantry", "guard"],
    icon: "fa-flag",
    description: "หมวดบัญชาการห้านาย ประกอบด้วยผู้ถือธง เจ้าหน้าที่วิทยุ และหน่วยพยาบาล จำเป็นสำหรับยึดแนวรบของ Imperial Vanguard แบบผสม"
  },
  {
    id: "IF-006",
    name: "Scrap Warband Ramshackle Buggy",
    category: "scrap-warbands",
    categoryLabel: "Scrap Warbands",
    price: 1980,
    rating: 4.4,
    reviews: 33,
    stock: 11,
    badge: "NEW",
    badgeLabel: "ใหม่",
    tags: ["vehicle", "ork-style", "fast-attack"],
    icon: "fa-truck-monster",
    description: "รถบักกี้สงครามที่ต่อขึ้นจากเศษเหล็กและเครื่องยนต์ขนาดใหญ่เกินตัว มาพร้อมท่าทางลูกเรือสามแบบและใบมีดชนแบบเสริมพิเศษ"
  },
  {
    id: "IF-007",
    name: "Ruined Cathedral Battlefield Set",
    category: "battlefield-terrain",
    categoryLabel: "Battlefield Terrain",
    price: 2900,
    rating: 4.8,
    reviews: 19,
    stock: 7,
    badge: "LIMITED",
    badgeLabel: "จำนวนจำกัด",
    tags: ["terrain", "scenery", "gothic"],
    icon: "fa-landmark-dome",
    description: "ชุดฉากกำแพงมหาวิหารปรักหักพังแบบปรับแต่งได้ พร้อมฐานเศษซาก เหมาะสำหรับสร้างสมรภูมิโกธิกที่หนาแน่นและมีมิติสำหรับเกมแนวเรื่องราว"
  },
  {
    id: "IF-008",
    name: "Forge Master Paint Set — Gunmetal Line",
    category: "paints-accessories",
    categoryLabel: "Paints & Accessories",
    price: 890,
    rating: 4.9,
    reviews: 87,
    stock: 48,
    badge: "BEST SELLER",
    badgeLabel: "ขายดี",
    tags: ["paint", "accessories", "tools"],
    icon: "fa-fill-drip",
    description: "ชุดสีอะคริลิก 12 สี ปรับสูตรเพื่อโทนโลหะและงานทำเก่า พัฒนาขึ้นเฉพาะสำหรับการทาสีโมเดลสเกลแนวแกร์มดาร์ก มาพร้อมจานผสมสีและน้ำยาผสม"
  },
  {
    id: "IF-009",
    name: "Iron Legion Siege Walker",
    category: "iron-legion",
    categoryLabel: "Iron Legion",
    price: 3200,
    rating: 4.9,
    reviews: 21,
    stock: 5,
    badge: "LIMITED",
    badgeLabel: "จำนวนจำกัด",
    tags: ["heavy", "single-model", "walker"],
    icon: "fa-jet-fighter-up",
    description: "หุ่นเดินเท้าสำหรับปิดล้อมป้อมปราการ ชุดเรซินหลายชิ้นที่ปรับท่าแขนไฮดรอลิกได้และติดตั้งชุดปืนใหญ่หนัก"
  },
  {
    id: "IF-010",
    name: "Ash Covenant Ritual Standard",
    category: "ash-covenant",
    categoryLabel: "Ash Covenant",
    price: 1150,
    rating: 4.3,
    reviews: 17,
    stock: 26,
    badge: "SALE",
    badgeLabel: "ลดราคา",
    tags: ["support", "single-model", "chaos"],
    icon: "fa-skull",
    description: "ผู้ถือธงพิธีกรรมที่มอบพรมืดของ Covenant ให้หน่วยใกล้เคียง โมเดลตัวเด่นเชิงเรื่องราวสำหรับกองทัพขนาดเล็ก"
  },
  {
    id: "IF-011",
    name: "Dynasty of Rust Scarab Cluster",
    category: "dynasty-of-rust",
    categoryLabel: "Dynasty of Rust",
    price: 780,
    rating: 4.6,
    reviews: 40,
    stock: 35,
    badge: "NEW",
    badgeLabel: "ใหม่",
    tags: ["swarm", "objective", "necron"],
    icon: "fa-gears",
    description: "ฐานหน่วยแมลงกลซ่อมแซมตัวเองได้ เหมาะเป็นแนวกันหน้าสำหรับยึดจุดหรือใช้เสริมกองทัพ"
  },
  {
    id: "IF-012",
    name: "Imperial Vanguard Artillery Crew",
    category: "imperial-vanguard",
    categoryLabel: "Imperial Vanguard",
    price: 1620,
    rating: 4.5,
    reviews: 24,
    stock: 18,
    badge: "",
    badgeLabel: "",
    tags: ["heavy-support", "artillery", "guard"],
    icon: "fa-crosshairs",
    description: "ปืนใหญ่ตั้งประจำที่พร้อมลูกเรือสามนาย สร้างขึ้นเพื่อยึดแนวระยะไกล มาพร้อมชิ้นส่วนตาข่ายพรางตัวเสริม"
  }
];

// Utility: fetch a subset for the home page "Featured" rail
function getFeaturedProducts(count = 4) {
  return PRODUCTS.filter(p => p.badge === "BEST SELLER" || p.badge === "LIMITED").slice(0, count);
}

// Utility: unique category list, derived from product data
function getCategories() {
  const map = new Map();
  PRODUCTS.forEach(p => {
    if (!map.has(p.category)) {
      map.set(p.category, { slug: p.category, label: p.categoryLabel, count: 0, icon: p.icon });
    }
    map.get(p.category).count += 1;
  });
  return Array.from(map.values());
}
