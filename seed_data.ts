export interface SeedJob {
  id: string;
  employerId: string;
  employerName: string;
  title: string;
  salary: number;
  address: string;
  location: string;
  lat: number;
  lng: number;
  requiredDocs: string[];
  applicationFee: number;
  phoneContact: string;
  lineIdContact: string;
  status: string;
  description: string;
  vacancies: number;
  source: string;
  sourceUrl: string;
  category: string;
  logoUrl: string;
  district: string;
  workingHours: string;
  benefits: string;
  accommodation: string; // "Yes" or "No"
  overtime: string; // "Yes" or "No"
  createdAt: string;
}

// Complete list of all 77 Provinces of Thailand with coordinates and principal districts
export const THAILAND_PROVINCES = [
  { name: "Bangkok", lat: 13.7563, lng: 100.5018, district: "Phra Nakhon" },
  { name: "Samut Prakan", lat: 13.5991, lng: 100.5968, district: "Mueang Samut Prakan" },
  { name: "Nonthaburi", lat: 13.8591, lng: 100.5217, district: "Mueang Nonthaburi" },
  { name: "Pathum Thani", lat: 14.0135, lng: 100.5231, district: "Khlong Luang" },
  { name: "Nakhon Pathom", lat: 13.8140, lng: 100.0373, district: "Mueang Nakhon Pathom" },
  { name: "Samut Sakhon", lat: 13.5475, lng: 100.2744, district: "Mueang Samut Sakhon" },
  { name: "Phra Nakhon Si Ayutthaya", lat: 14.3532, lng: 100.5681, district: "Phra Nakhon Si Ayutthaya" },
  { name: "Ang Thong", lat: 14.5884, lng: 100.4542, district: "Mueang Ang Thong" },
  { name: "Lopburi", lat: 14.7995, lng: 100.6534, district: "Mueang Lopburi" },
  { name: "Sing Buri", lat: 14.8913, lng: 100.3967, district: "Mueang Sing Buri" },
  { name: "Chai Nat", lat: 15.1852, lng: 100.1251, district: "Mueang Chai Nat" },
  { name: "Saraburi", lat: 14.5290, lng: 100.9107, district: "Mueang Saraburi" },
  { name: "Chonburi", lat: 13.3611, lng: 100.9847, district: "Si Racha" },
  { name: "Rayong", lat: 12.6815, lng: 101.2813, district: "Mueang Rayong" },
  { name: "Chanthaburi", lat: 12.6112, lng: 102.1132, district: "Mueang Chanthaburi" },
  { name: "Trat", lat: 12.2428, lng: 102.5175, district: "Mueang Trat" },
  { name: "Chachoengsao", lat: 13.6904, lng: 101.0774, district: "Bang Pakong" },
  { name: "Prachinburi", lat: 14.0491, lng: 101.3719, district: "Si Maha Phot" },
  { name: "Nakhon Nayok", lat: 14.2069, lng: 101.2131, district: "Mueang Nakhon Nayok" },
  { name: "Sa Kaeo", lat: 13.8240, lng: 102.0646, district: "Aranyaprathet" },
  { name: "Nakhon Ratchasima", lat: 14.9738, lng: 102.0827, district: "Mueang Nakhon Ratchasima" },
  { name: "Buriram", lat: 14.9930, lng: 103.1026, district: "Mueang Buriram" },
  { name: "Surin", lat: 14.8818, lng: 103.4937, district: "Mueang Surin" },
  { name: "Sisaket", lat: 15.1154, lng: 104.3220, district: "Mueang Sisaket" },
  { name: "Ubon Ratchathani", lat: 15.2287, lng: 104.8564, district: "Mueang Ubon Ratchathani" },
  { name: "Yasothon", lat: 15.7924, lng: 104.1453, district: "Mueang Yasothon" },
  { name: "Chaiyaphum", lat: 15.8068, lng: 102.0315, district: "Mueang Chaiyaphum" },
  { name: "Amnat Charoen", lat: 15.8594, lng: 104.6293, district: "Mueang Amnat Charoen" },
  { name: "Nong Bua Lamphu", lat: 17.2023, lng: 102.4379, district: "Mueang Nong Bua Lamphu" },
  { name: "Loei", lat: 17.4860, lng: 101.7223, district: "Mueang Loei" },
  { name: "Udon Thani", lat: 17.4138, lng: 102.7855, district: "Mueang Udon Thani" },
  { name: "Nong Khai", lat: 17.8785, lng: 102.7423, district: "Mueang Nong Khai" },
  { name: "Maha Sarakham", lat: 16.1848, lng: 103.3005, district: "Mueang Maha Sarakham" },
  { name: "Roi Et", lat: 16.0538, lng: 103.6515, district: "Mueang Roi Et" },
  { name: "Kalasin", lat: 16.4322, lng: 103.5074, district: "Mueang Kalasin" },
  { name: "Sakon Nakhon", lat: 17.1610, lng: 104.1472, district: "Mueang Sakon Nakhon" },
  { name: "Nakhon Phanom", lat: 17.4045, lng: 104.7811, district: "Mueang Nakhon Phanom" },
  { name: "Mukdahan", lat: 16.5451, lng: 104.7235, district: "Mueang Mukdahan" },
  { name: "Chiang Mai", lat: 18.7883, lng: 98.9853, district: "Mueang Chiang Mai" },
  { name: "Lamphun", lat: 18.5742, lng: 99.0084, district: "Mueang Lamphun" },
  { name: "Lampang", lat: 18.2855, lng: 99.4931, district: "Mueang Lampang" },
  { name: "Uttaradit", lat: 17.6255, lng: 100.0991, district: "Mueang Uttaradit" },
  { name: "Phrae", lat: 18.1446, lng: 100.1403, district: "Mueang Phrae" },
  { name: "Nan", lat: 18.7831, lng: 100.7816, district: "Mueang Nan" },
  { name: "Phayao", lat: 19.1658, lng: 99.9033, district: "Mueang Phayao" },
  { name: "Chiang Rai", lat: 19.9071, lng: 99.8324, district: "Mae Sai" },
  { name: "Mae Hong Son", lat: 19.3003, lng: 97.9682, district: "Pai" },
  { name: "Nakhon Sawan", lat: 15.7024, lng: 100.1372, district: "Mueang Nakhon Sawan" },
  { name: "Uthai Thani", lat: 15.3812, lng: 100.0245, district: "Mueang Uthai Thani" },
  { name: "Kamphaeng Phet", lat: 16.4831, lng: 99.5218, district: "Mueang Kamphaeng Phet" },
  { name: "Tak", lat: 16.8822, lng: 99.1235, district: "Mae Sot" },
  { name: "Sukhothai", lat: 17.0075, lng: 99.8262, district: "Mueang Sukhothai" },
  { name: "Phitsanulok", lat: 16.8219, lng: 100.2659, district: "Mueang Phitsanulok" },
  { name: "Phichit", lat: 16.4423, lng: 100.3475, district: "Mueang Phichit" },
  { name: "Phetchabun", lat: 16.4191, lng: 101.1554, district: "Mueang Phetchabun" },
  { name: "Ratchaburi", lat: 13.5283, lng: 99.8134, district: "Mueang Ratchaburi" },
  { name: "Kanchanaburi", lat: 14.0228, lng: 99.5328, district: "Mueang Kanchanaburi" },
  { name: "Suphan Buri", lat: 14.4745, lng: 100.1221, district: "Mueang Suphan Buri" },
  { name: "Samut Songkhram", lat: 13.4114, lng: 100.0023, district: "Mueang Samut Songkhram" },
  { name: "Phetchaburi", lat: 13.1118, lng: 99.9392, district: "Cha-am" },
  { name: "Prachuap Khiri Khan", lat: 11.8008, lng: 99.7961, district: "Hua Hin" },
  { name: "Chumphon", lat: 10.4930, lng: 99.1800, district: "Mueang Chumphon" },
  { name: "Ranong", lat: 9.9658, lng: 98.6348, district: "Mueang Ranong" },
  { name: "Surat Thani", lat: 9.1382, lng: 99.3217, district: "Ko Samui" },
  { name: "Phang Nga", lat: 8.4501, lng: 98.5255, district: "Takua Pa" },
  { name: "Phuket", lat: 7.8804, lng: 98.3922, district: "Kathu" },
  { name: "Krabi", lat: 8.0584, lng: 98.9189, district: "Ao Nang" },
  { name: "Nakhon Si Thammarat", lat: 8.4325, lng: 99.9631, district: "Thasala" },
  { name: "Trang", lat: 7.5562, lng: 99.6114, district: "Mueang Trang" },
  { name: "Phatthalung", lat: 7.6167, lng: 100.0740, district: "Mueang Phatthalung" },
  { name: "Songkhla", lat: 7.1895, lng: 100.5954, district: "Hat Yai" },
  { name: "Satun", lat: 6.6231, lng: 100.0674, district: "Mueang Satun" },
  { name: "Pattani", lat: 6.8675, lng: 101.2501, district: "Mueang Pattani" },
  { name: "Yala", lat: 6.5398, lng: 101.2813, district: "Betong" },
  { name: "Narathiwat", lat: 6.4255, lng: 101.8234, district: "Mueang Narathiwat" },
  { name: "Bueng Kan", lat: 18.3582, lng: 103.6542, district: "Mueang Bueng Kan" }
];

// 30 Specific Categories with corresponding Titles, Descriptions, Benefits, Working Hours and Salary brackets
export const CATEGORIES_CONFIG = [
  {
    name: "Factory Worker",
    logo: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=150&auto=format&fit=crop&q=60",
    minSalary: 12000,
    maxSalary: 18000,
    titles: ["Production Line Operator", "Assembly Specialist", "Factory Floor Technician", "Molding Machine Operator", "QA Parts Inspector"],
    descriptions: [
      "Operate heavy injection molding equipment, verify parts alignment, and pack delicate plastic casings. Constant physical activity, strict safety rules, clean work gear provided.",
      "Assemble electronic controller components, solder small connectors under illuminated magnifiers, and report defective units to floor manager.",
      "General manufacturing assistance, loading base components onto conveyors, operating stamping press machinery, and maintaining clean workspaces."
    ],
    benefits: "Free uniform, food allowance (฿50/day), health insurance, dormitory contribution",
    hours: "08:00 - 17:00 (Mon - Sat)"
  },
  {
    name: "Warehouse",
    logo: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=150&auto=format&fit=crop&q=60",
    minSalary: 13000,
    maxSalary: 22000,
    titles: ["Forklift Operations Staff", "Inventory Stock Clerk", "Warehouse Package Sorter", "Logistics Receiver", "Pallet Loader"],
    descriptions: [
      "Drive standard electric or gas forklifts inside our regional warehouse. Organize loaded pallets safely, verify SKU barcodes with mobile tablets.",
      "Manage physical stock logs, carry out daily inventory audits, arrange boxes on high metal shelves, and bundle parcel batches for truck loads.",
      "Scan inbound parcel packages, verify transport shipping labels, sort items by delivery zip codes, and keep high-volume loading docks neat."
    ],
    benefits: "Accident insurance, safety boot allowance, overtime multiplier, seasonal bonus",
    hours: "08:30 - 17:30 (Mon - Sat)"
  },
  {
    name: "Construction",
    logo: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=150&auto=format&fit=crop&q=60",
    minSalary: 12000,
    maxSalary: 20000,
    titles: ["Site Brickmason Helper", "Steel Reinforcement Crew", "Scaffolding Safety Specialist", "Plastering Mason", "General Site Laborer"],
    descriptions: [
      "Mix structural concrete batches, lay structural bricks, level foundation sandbeds, and assist master masons with premium wall plastering.",
      "Cut, bend, bind, and install steel reinforcing bars (rebar) according to site blueprints. Requires high physical stamina and safety focus.",
      "Assemble modular heavy-duty steel pipe scaffolding structures. Hook and verify safety harnesses, inspect platforms at height."
    ],
    benefits: "Daily attendance bonus, free safety gear, medical clinic on-site, weekly cash advance",
    hours: "07:30 - 16:30 (Mon - Sat)"
  },
  {
    name: "Hotel",
    logo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=150&auto=format&fit=crop&q=60",
    minSalary: 15000,
    maxSalary: 45000,
    titles: ["Front Desk Guest Agent", "Resort Butler Associate", "Hotel Luggage Porter", "Lobby Coordinator", "Hotel Night Auditor"],
    descriptions: [
      "Greet premium hotel guests, process electronic key cards, manage reservations via PMS, and coordinate room check-ins politely.",
      "Provide exceptional guest service to luxury private pool villas. Arrange spa schedules, book island tours, and organize personalized dining.",
      "Assist arrivals with heavy travel bags, explain key room amenities, run local errands, and manage taxi shuttle dispatch queues."
    ],
    benefits: "Service charge share (฿8,000 - 15,000/mo), 2 free meals per shift, elegant uniform, medical cover",
    hours: "Shift rotations: 07:00-16:00 / 15:00-24:00 / 23:00-08:00"
  },
  {
    name: "Restaurant",
    logo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=150&auto=format&fit=crop&q=60",
    minSalary: 14000,
    maxSalary: 30000,
    titles: ["Kitchen Line Cook", "Head Chef Assistant", "Dining Room Captain", "Senior Restaurant Waiter", "Dishwashing Team Lead"],
    descriptions: [
      "Prepare fresh culinary ingredients, manage stir-fry woks or deep fryers, plate high-end standard menu items, and enforce strict hygiene.",
      "Oversee general table setups, escort families, take customer orders with electronic tablets, and handle payment bills efficiently.",
      "Support kitchen operations, portion meats and wash organic vegetables, maintain clean cold storages, and manage recycling bins."
    ],
    benefits: "Tip share, free staff meals, annual target bonus, social security, training program",
    hours: "10:30 - 21:30 (Break 14:00-15:00, 6 days/week)"
  },
  {
    name: "Cafe",
    logo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=150&auto=format&fit=crop&q=60",
    minSalary: 13000,
    maxSalary: 22000,
    titles: ["Lead Barista", "Coffee Specialist", "Cafe Shop Assistant", "Pastry Counter Server", "Cafe Cashier"],
    descriptions: [
      "Operate commercial dual-group espresso machinery, grind gourmet coffee beans, steam silky milk, and present beautiful latte art.",
      "Advise cafe guests on specialty pour-over single origin beans, recommend fresh daily croissants, and manage clean sit-in tables.",
      "Perform regular stock inventories of dairy milks, syrups, and take-away cups. Maintain pristine sanitization of coffee counters."
    ],
    benefits: "Free specialty coffee daily, sales incentive, uniform, premium barista training courses",
    hours: "06:30 - 15:30 or 12:00 - 21:00 (Rotational)"
  },
  {
    name: "Security Guard",
    logo: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=150&auto=format&fit=crop&q=60",
    minSalary: 14000,
    maxSalary: 21000,
    titles: ["Residential Guard Officer", "Industrial Park Patrolman", "Corporate Lobby Guard", "Night Watchman", "Gate Access Controller"],
    descriptions: [
      "Control vehicle entrance gates at a luxury private village. Check resident RFID tags, register visitor IDs, and log entry times.",
      "Monitor security cameras (CCTV) in our main monitoring room. Respond to fire alarms, coordinate with emergency services.",
      "Perform hourly night foot patrols with flashlight and clocking keys, ensure all warehouse door locks are fully secure."
    ],
    benefits: "Free high-quality uniforms, overtime allowance, annual health checkup, life insurance coverage",
    hours: "12-hour shifts: 07:00 - 19:00 or 19:00 - 07:00"
  },
  {
    name: "Driver",
    logo: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=150&auto=format&fit=crop&q=60",
    minSalary: 16000,
    maxSalary: 35000,
    titles: ["Company Executive Driver", "Private Family Chauffeur", "Warehouse Shuttle Driver", "Hotel Van Operator", "Heavy Forklift Specialist"],
    descriptions: [
      "Safely transport company executives and VIP visitors around Bangkok. Maintain the vehicle in pristine clean condition, map efficient routes.",
      "Drive a 12-seater VIP commuter van for a luxury resort, transfer guests to and from the airport, carry out regular maintenance checks.",
      "Operate heavy industrial flatbed trucks between factory storage buildings, secure loaded cargo ropes, check axle weights."
    ],
    benefits: "Gasoline allowance, mobile phone plan, OT pay, safe driving cash bonus every 6 months",
    hours: "08:00 - 18:00 (Mon - Sat, flexible OT)"
  },
  {
    name: "Delivery Rider",
    logo: "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?w=150&auto=format&fit=crop&q=60",
    minSalary: 15000,
    maxSalary: 35000,
    titles: ["E-Commerce Motorcycle Rider", "Food Delivery Courier", "Document Express Courier", "Pharmacy Home Delivery Rider", "Logistics Fleet Rider"],
    descriptions: [
      "Deliver online orders to private residential customers. Verify client locations with GPS maps, collect cash-on-delivery (COD) safely.",
      "Deliver hot restaurant meals using food thermal backpacks. Ensure quick and polite deliveries while maintaining high customer ratings.",
      "Transport urgent corporate legal papers and banking drafts between downtown offices. Secure signature confirmations."
    ],
    benefits: "Own bike fuel support, smartphone internet allowance, accidental insurance, peak-hour delivery multipliers",
    hours: "Flexible blocks or 10:00 - 20:00"
  },
  {
    name: "Office Staff",
    logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=150&auto=format&fit=crop&q=60",
    minSalary: 15000,
    maxSalary: 28000,
    titles: ["Administrative Document Clerk", "Data Entry Specialist", "Office Operations Helper", "Billing & Invoice Clerk", "Mailroom Coordinator"],
    descriptions: [
      "Sort and organize corporate documents, scan files into PDF folders, update spreadsheet master logs, and draft monthly operations reports.",
      "Accurately input client registration profiles into our cloud system, check form details for typos, and update customer addresses.",
      "Receive visitors at the front desk, manage office stationary supplies, coordinate water bottle orders, and handle incoming post packages."
    ],
    benefits: "Free medical insurance, provident fund, 12 days annual leave, company outings",
    hours: "08:30 - 17:30 (Mon - Fri)"
  },
  {
    name: "Customer Service",
    logo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=60",
    minSalary: 16000,
    maxSalary: 32000,
    titles: ["Call Center Representative", "Chat Support Agent", "E-Commerce Customer Specialist", "Lobby Helpdesk Assistant", "VIP Helpdesk Host"],
    descriptions: [
      "Receive inbound phone inquiries, help customers with product orders, resolve delivery complaints patiently, and log cases in CRM.",
      "Respond to real-time text chats on LINE Official and Shopee/Lazada channels, recommend matching sizes, and solve voucher coupon bugs.",
      "Welcome visitors at our center lobby, answer general service questions, distribute visitor passes, and handle booking calendars."
    ],
    benefits: "Language capability allowance (English/Burmese/Chinese), performance KPI bonus, group health insurance",
    hours: "Rotational shift (5 days/week)"
  },
  {
    name: "Sales",
    logo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=60",
    minSalary: 15000,
    maxSalary: 60000,
    titles: ["Retail Sales Associate", "Real Estate Agent Assistant", "Field Sales Rep", "B2B Accounts Executive", "Telecom Store Representative"],
    descriptions: [
      "Present high-end smart home appliances to showroom guests, explain product specifications, and close monthly sales targets.",
      "Travel to regional retail shops, distribute new beverage catalogs, coordinate wholesale orders, and manage trade displays.",
      "Help prospective home buyers with condominium viewings, coordinate application papers, and liaison with mortgage banks."
    ],
    benefits: "High commission structure, travel fuel mileage reimbursement, tablet provided, annual sales trip",
    hours: "09:30 - 18:30 (Flexible schedule)"
  },
  {
    name: "Cashier",
    logo: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=150&auto=format&fit=crop&q=60",
    minSalary: 12500,
    maxSalary: 18000,
    titles: ["Hypermarket Cashier", "Convenience Store Staff", "Gas Station Cashier", "Theme Park Ticket Seller", "Cinema Cashier"],
    descriptions: [
      "Scan grocery barcodes with high accuracy, handle cash and credit transactions, check bill totals, and package purchases neatly.",
      "Greet store visitors, operate POS machines, process QR code mobile payments, restock snack shelves, and heat up boxed lunches.",
      "Manage ticket counters, present special promotion packages, handle credit machines, and reconcile the register register drawer at shift end."
    ],
    benefits: "Over-the-counter shortage insurance, food allowance, night shift extra pay, uniform provided",
    hours: "Rotational shifts (8 hours/day, 6 days/week)"
  },
  {
    name: "Electrician",
    logo: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=150&auto=format&fit=crop&q=60",
    minSalary: 18000,
    maxSalary: 35000,
    titles: ["Commercial Building Electrician", "Industrial Plant Wireman", "Solar Rooftop Installer", "Home Maintenance Electrician", "PLC Control Technician"],
    descriptions: [
      "Install metal conduits, pull structural copper wires, mount distribution breaker boards, and test circuit loads on high-rise builds.",
      "Perform preventative electrical maintenance of industrial factory machinery, trace wiring faults, and repair heavy motor starters.",
      "Mount solar panels, run DC/AC inverter lines, install circuit breakers, and connect earthing cables to residential structures."
    ],
    benefits: "Professional license allowance (฿1,500 - 3,000/mo), accident insurance, tool kit allowance, health card",
    hours: "08:00 - 17:00 (Mon - Sat)"
  },
  {
    name: "Welder",
    logo: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=150&auto=format&fit=crop&q=60",
    minSalary: 17000,
    maxSalary: 38000,
    titles: ["MIG/CO2 Welder", "TIG Stainless Steel Welder", "Structural Steel Welder", "Shipyard Welder", "Metal Pipe Welder"],
    descriptions: [
      "Weld heavy-gauge structural steel columns, beams, and truss structures for large-scale warehouse developments.",
      "Perform high-precision TIG welding on stainless steel food tanks, grind weld beads to smooth sanitary finish, check blueprints.",
      "Carry out heavy arc welding on ship hull sections and marine barges under challenging physical conditions."
    ],
    benefits: "Hazardous duty allowance, protective suit & air helmet, medical checkups twice yearly, overtime multiplier",
    hours: "08:00 - 17:00 (Mon - Sat)"
  },
  {
    name: "Mechanic",
    logo: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=150&auto=format&fit=crop&q=60",
    minSalary: 16000,
    maxSalary: 40000,
    titles: ["Automotive Service Mechanic", "Motorcycle Engine Technician", "Diesel Truck Fleet Mechanic", "Heavy Excavator Mechanic", "Machine Tool Technician"],
    descriptions: [
      "Diagnose engine system errors using OBD2 scanners, perform engine oil flushes, replace timing belts, and balance car suspensions.",
      "Overhaul high-performance motorcycle motors, clean fuel injectors, repair gear clutches, and tune carburetor systems.",
      "Service diesel logistics tractor trucks, inspect hydraulic trailer connections, replace brake air chambers, ensure road safety."
    ],
    benefits: "Technical training certifications, tool kit set, clean service bay, quarterly team performance bonus",
    hours: "08:30 - 17:30 (Mon - Sat)"
  },
  {
    name: "Caregiver",
    logo: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=150&auto=format&fit=crop&q=60",
    minSalary: 15000,
    maxSalary: 30000,
    titles: ["Senior Care Assistant", "Home Health Care Aide", "Nursing Home Attendant", "Childcare Assistant", "Physical Rehab Helper"],
    descriptions: [
      "Assist elderly residents with daily activities, help with movement and walking exercises, plan healthy diets, and administer pills.",
      "Provide dedicated home care support to disabled clients, assist with bathing, take vital signs, and report updates to family doctors.",
      "Supervise toddlers in a corporate nursery center, coordinate fun sensory games, feed healthy meals, and ensure absolute safety."
    ],
    benefits: "Free on-duty meals, standard nurse assistant training, health insurance, transportation support",
    hours: "Day or night shift (12 hours/shift, 5 days/week)"
  },
  {
    name: "Housekeeper",
    logo: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=150&auto=format&fit=crop&q=60",
    minSalary: 13000,
    maxSalary: 22000,
    titles: ["Luxury Villa Housekeeper", "Hotel Room Attendant", "Corporate Suite Housekeeper", "Private Estate Maid", "Resort Housekeeping Lead"],
    descriptions: [
      "Maintain a high level of cleanliness in luxury private villas. Change premium bedding, vacuum soft carpets, polish glassware.",
      "Clean standard hotel rooms within set time allocations, replenish guest toiletries, arrange towel designs, and report broken amenities.",
      "Keep private family estates fully organized. Manage laundry washing, iron high-end garments, and carry out light grocery shopping."
    ],
    benefits: "Accommodation included, 1.5x weekend overtime, free uniforms, medical clinic coverage",
    hours: "08:00 - 17:00 (6 days/week)"
  },
  {
    name: "Cleaner",
    logo: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=150&auto=format&fit=crop&q=60",
    minSalary: 12000,
    maxSalary: 17000,
    titles: ["Office Janitor", "Hospital Sanitization Crew", "Shopping Mall Cleaner", "Post-Construction Deep Cleaner", "Floor Machine Operator"],
    descriptions: [
      "Sanitize commercial office workspaces, empty trash baskets, clean elevator buttons, and wipe down common dining tables.",
      "Operate heavy electric floor buffing and scrubbing machinery in department store aisles. Ensure safety caution cones are positioned.",
      "Disinfect clinic rooms, follow strict biohazard disposal routines, and sterilize surgical wash stations with medical detergents."
    ],
    benefits: "Meal allowance, free uniforms, medical insurance, attendance bonuses",
    hours: "06:00 - 15:00 or 13:00 - 22:00 (Rotational)"
  },
  {
    name: "Agriculture",
    logo: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=150&auto=format&fit=crop&q=60",
    minSalary: 12000,
    maxSalary: 19000,
    titles: ["Hydroponics Farm Staff", "Fruit Orchard Harvester", "Mushroom Cultivation Helper", "Rubber Tapper Specialist", "Greenhouse Climate Worker"],
    descriptions: [
      "Manage modern indoor hydroponic vegetable setups. Test mineral water pH levels, clean grow channels, and harvest organic lettuces.",
      "Prune, water, and harvest fresh durian and mango orchard yields. Safely operate fruit picking tools and carry out sorting packs.",
      "Harvest rubber latex early mornings. Maintain tappings, spray trees against fungal infections, and pour latex cups into collection drums."
    ],
    benefits: "Free accommodation, fresh farm food allocations, weather safety allowances, travel subsidy",
    hours: "06:00 - 15:00 (Mon - Sat)"
  },
  {
    name: "Food Processing",
    logo: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=150&auto=format&fit=crop&q=60",
    minSalary: 13000,
    maxSalary: 19000,
    titles: ["Food Line Sorter", "Packaging Line Attendant", "Bakery Machine Helper", "Canning Machine Operator", "Hygiene Control Specialist"],
    descriptions: [
      "Inspect food raw materials on moving conveyor belts, remove under-ripe fruits or irregular cuts, and clean cutting surfaces.",
      "Operate high-speed canning and sealing machinery, check labels, package boxes onto shipping crates, and verify metal detectors.",
      "Mix bulk dough bags, clean food ovens, monitor temperature gauges, and pack fresh breads into protective plastic sleeves."
    ],
    benefits: "Cleanroom gear provided, free lunch, attendance incentives, health checkup twice a year",
    hours: "07:00 - 16:00 or 14:00 - 23:00"
  },
  {
    name: "Seafood Processing",
    logo: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=150&auto=format&fit=crop&q=60",
    minSalary: 13000,
    maxSalary: 19500,
    titles: ["Cold Room Shrimp Sorter", "Fish Fillet Processor", "Canning Line Packer", "Seafood Quality Inspector", "Freezer Clerk"],
    descriptions: [
      "Work in a temperature-controlled cold facility. Wash, peel, devein, and grade fresh sea shrimp by size classes for export packs.",
      "Perform clean, fast knife filleting of fresh sea salmon and tuna. Maintain strict sanitary rules, wear thermal insulated boots.",
      "Grade fresh crab meats, operate packaging vacuum machinery, check seals, and stack ice boxes in container trucks."
    ],
    benefits: "Cold room clothing allowance (฿800/mo), high-quality safety gloves, free daily transport, dormitory",
    hours: "06:00 - 15:00 (Mon - Sat)"
  },
  {
    name: "Manufacturing",
    logo: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=150&auto=format&fit=crop&q=60",
    minSalary: 14000,
    maxSalary: 23000,
    titles: ["CNC Machine Operator", "Plastics Stamping Worker", "Heavy Machinery Helper", "Quality Control Inspector", "Industrial Painter"],
    descriptions: [
      "Input programmed coordinate coordinates into CNC milling machines, load metal rods, check dimensions using digital calipers.",
      "Operate heavy industrial stamping presses to form auto parts. Monitor pressure dials, carry out routine oiling.",
      "Perform high-volume spray painting of manufactured metal equipment inside sealed spray booths. Wear air-supplied respirator masks."
    ],
    benefits: "OT shift multipliers, accident cover, annual health check, free uniform & safety boots",
    hours: "08:00 - 17:00 (Mon - Sat)"
  },
  {
    name: "Logistics",
    logo: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=150&auto=format&fit=crop&q=60",
    minSalary: 15000,
    maxSalary: 35000,
    titles: ["Freight Sorter", "Truck Load Dispatcher", "Logistics Operations Clerk", "Inbound Cargo Receiver", "Logistics Team Leader"],
    descriptions: [
      "Verify shipping waybills against digital inventory logs, coordinate cargo loadouts, scan tracking barcodes, and route trucks.",
      "Supervise daily truck arrivals and departures at our shipping hub. Plan optimal route schedules, balance load weight distributions.",
      "Accept inbound air cargo containers, verify manifest documents, manage customs clearances, and report missing item numbers."
    ],
    benefits: "Provident fund, performance bonus, group health insurance, mobile tablet provided",
    hours: "08:30 - 17:30 (Mon - Fri, Sat half day)"
  },
  {
    name: "Textile",
    logo: "https://images.unsplash.com/photo-1524295988356-02e48aa1c67e?w=150&auto=format&fit=crop&q=60",
    minSalary: 12000,
    maxSalary: 18000,
    titles: ["Industrial Sewing Machinist", "Fabric Pattern Cutter", "Garment Finisher & Packer", "Textile Dyeing Assistant", "Loom Operator"],
    descriptions: [
      "Operate industrial sewing machines, stitch high-end sportswear fabric components, maintain quick production quotas.",
      "Lay out fabric patterns onto heavy cutting tables, operate electric vertical fabric knives, minimize waste scraps.",
      "Inspect finished shirts for loose threads, press with commercial steam irons, fold, bag, and attach brand price labels."
    ],
    benefits: "Piece-rate bonus allowance, eye safety checks, clean air-conditioned room, dormitory contribution",
    hours: "08:00 - 17:00 (Mon - Sat)"
  },
  {
    name: "Packaging",
    logo: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=150&auto=format&fit=crop&q=60",
    minSalary: 12000,
    maxSalary: 17500,
    titles: ["Carton Assembly Worker", "Labeling Machine Specialist", "Gift Box Packer", "Shrink-wrap Operator", "Packaging QA Clerk"],
    descriptions: [
      "Assemble cardboard boxes, load finished items inside, apply protective bubble wrap, and seal boxes using pneumatic tape guns.",
      "Operate automatic labeling machinery, calibrate label reel positioning, check glue temperatures, and inspect barcode scanning.",
      "Hand-pack delicate ceramic items into premium export boxes. Add paper fillings, check product counts against order invoices."
    ],
    benefits: "Attendance bonus, air-conditioned packing room, overtime options, uniform provided",
    hours: "08:00 - 17:00 (Mon - Sat)"
  },
  {
    name: "IT Support",
    logo: "https://images.unsplash.com/photo-1601597111158-2fceff270190?w=150&auto=format&fit=crop&q=60",
    minSalary: 20000,
    maxSalary: 45000,
    titles: ["Desktop Support Technician", "Helpdesk IT Assistant", "Network Cable Installer", "Software Install Coordinator", "IT Hardware Technician"],
    descriptions: [
      "Assemble, configure, and troubleshoot corporate Windows/Mac laptops. Install essential corporate apps and manage active directories.",
      "Resolve network connectivity issues, run ethernet cables inside office ceilings, patch switches, and troubleshoot office Wi-Fi setups.",
      "Repair computer hardware, upgrade RAM disks, change laptop batteries, and clean desktop system thermal fan units."
    ],
    benefits: "Certificate sponsorship, dental care, flexible spending account, annual IT allowance",
    hours: "09:00 - 18:00 (Mon - Fri)"
  },
  {
    name: "Graphic Designer",
    logo: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=150&auto=format&fit=crop&q=60",
    minSalary: 20000,
    maxSalary: 50000,
    titles: ["E-Commerce Graphic Designer", "Social Media Content Designer", "Packaging Graphic Artist", "Banner Layout Assistant", "Video Editor & Designer"],
    descriptions: [
      "Design highly converting Shopee and Lazada product cover banners. Retouch product photos, apply promotions, export web graphics.",
      "Create beautiful Facebook and Instagram story layouts. Animate simple vector graphics, work with content copywriters.",
      "Draft custom print layouts for product cardboard packages. Check print bleed margins, select Pantone color sheets."
    ],
    benefits: "Modern high-spec iMac workspace, creative books budget, work-from-home options, gym membership",
    hours: "09:00 - 18:00 (Mon - Fri)"
  },
  {
    name: "Marketing",
    logo: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=150&auto=format&fit=crop&q=60",
    minSalary: 22000,
    maxSalary: 60000,
    titles: ["Social Media Specialist", "Digital Marketing Assistant", "SEO Optimization Coordinator", "Marketing Event Planner", "Brand Content Writer"],
    descriptions: [
      "Manage company social media pages (Facebook, TikTok, LINE). Plan posting schedules, monitor fan comments, and set up ad budgets.",
      "Conduct keyword research, write SEO-optimized landing copy, monitor search rank positions, and build clean backlink profiles.",
      "Liaison with event decoration suppliers, book hotel conference venues, design corporate booths, and distribute gift items."
    ],
    benefits: "Provident fund, mobile data plan, target commission, health premium cover, flexible holidays",
    hours: "09:00 - 18:00 (Mon - Fri)"
  },
  {
    name: "Accountant",
    logo: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=150&auto=format&fit=crop&q=60",
    minSalary: 25000,
    maxSalary: 65000,
    titles: ["Junior Accountant", "Senior Tax Bookkeeper", "Account Payable Clerk", "Billing Specialist", "Audit Assistant"],
    descriptions: [
      "Review vendor receipt submissions, input expenses into Express accounting software, prepare monthly tax withholding forms (P.N.D. 3/53).",
      "Reconcile monthly corporate bank statements, manage petty cash ledgers, process payroll transactions, and track fixed assets.",
      "Assist senior auditors with document sampling, check transaction ledgers, and verify physical stock counts at inventory sites."
    ],
    benefits: "CPD training hours support, provident fund, medical insurance, annual audit bonus",
    hours: "08:30 - 17:30 (Mon - Fri)"
  }
];

// Generates highly realistic Thai corporate names based on industry
export function generateCompanyName(categoryName: string, index: number): string {
  const thaiWords = ["Siam", "Krungthep", "Lanna", "Sura", "Bangkok", "Ratchada", "Thonglor", "Phuket", "Pattaya", "Thai", "Chonburi", "Ekamai", "Sukhumvit", "Samut", "Isan", "Lopburi", "Ayutthaya", "Ananda", "Central", "Metro", "Srisuwan", "Charoen", "Phatra", "Kirati"];
  const factoryWords = ["Manufacturing", "Industries", "Metalworks", "Plastics", "Precision", "Textiles", "Auto Parts", "Assembly", "Foods", "Electronics"];
  const hospitalityWords = ["Resort & Spa", "Suites", "Grand Hotel", "Beach Club", "Villas", "Boutique Stay", "Lodge", "Inn"];
  const serviceWords = ["Logistics", "Services", "Solutions", "Distribution", "Security Force", "Agency", "Holdings", "Group", "Partners", "Associates"];
  const foodWords = ["Kitchens", "Catering", "Foods & Beverages", "Cafe Lab", "Eatery", "Steakhouse", "Seafoods", "Bakehouse", "Roasters"];

  const prefix = thaiWords[index % thaiWords.length];
  let suffix = "";

  if (["Factory Worker", "Manufacturing", "Textile", "Packaging", "Welder", "Electrician"].includes(categoryName)) {
    suffix = factoryWords[index % factoryWords.length];
  } else if (["Hotel", "Caregiver", "Housekeeper", "Cleaner"].includes(categoryName)) {
    suffix = hospitalityWords[index % hospitalityWords.length];
  } else if (["Restaurant", "Cafe", "Food Processing", "Seafood Processing"].includes(categoryName)) {
    suffix = foodWords[index % foodWords.length];
  } else {
    suffix = serviceWords[index % serviceWords.length];
  }

  // Ensure it sounds like a registered entity
  const ending = (index % 3 === 0) ? "Co., Ltd." : ((index % 3 === 1) ? "Group" : "PCL");
  
  return `${prefix} ${suffix} ${ending}`;
}

export function generateSeedJobs(): SeedJob[] {
  const seedJobs: SeedJob[] = [];
  let jobCounter = 1;

  // We want to generate exactly 500 records
  for (let i = 0; i < 500; i++) {
    // Determine category
    const catIndex = i % CATEGORIES_CONFIG.length;
    const catConfig = CATEGORIES_CONFIG[catIndex];

    // Determine province
    const provinceIndex = i % THAILAND_PROVINCES.length;
    const provinceObj = THAILAND_PROVINCES[provinceIndex];

    // Pick a deterministic offset for coordinates within the province to avoid identical points
    const angle = (i * 137.5) * (Math.PI / 180); // golden angle distribution
    const r = 0.03 + (0.01 * (i % 5)); // varying radius
    const finalLat = parseFloat((provinceObj.lat + r * Math.sin(angle)).toFixed(5));
    const finalLng = parseFloat((provinceObj.lng + r * Math.cos(angle)).toFixed(5));

    // Determine Job Title and descriptions
    const titleTemplate = catConfig.titles[i % catConfig.titles.length];
    const finalTitle = `${titleTemplate} (${provinceObj.name})`;
    const finalDesc = catConfig.descriptions[i % catConfig.descriptions.length];

    // Company Name
    const companyName = generateCompanyName(catConfig.name, i);

    // Monthly Salary (12,000 - 80,000 THB)
    // Distributed smoothly based on index & category salary limits
    const salarySpan = catConfig.maxSalary - catConfig.minSalary;
    const isHigherTier = (i % 7 === 0); // make some records highly paid as senior positions
    let baseSalary = catConfig.minSalary + ((i * 149) % salarySpan);
    if (isHigherTier) {
      baseSalary = Math.round(baseSalary * 1.8);
    }
    // Clip between 12000 and 80000
    const finalSalary = Math.max(12000, Math.min(80000, Math.round(baseSalary / 100) * 100));

    // Address and District details
    const soiNum = (i % 45) + 1;
    const roadNames = ["Sukhumvit Road", "Phetchaburi Road", "Rama 9 Road", "Phahonyothin Road", "Mittraphap Road", "Viphavadi Rangsit Road", "Ratchadaphisek Road", "Charoen Krung Road", "Sathon Road", "Chang Klan Road", "Thalang Road", "Jomtien Beach Road"];
    const road = roadNames[i % roadNames.length];
    const finalAddress = `${150 + i}/${(i % 12) + 1} Soi ${soiNum}, ${road}, Amphoe ${provinceObj.district}, ${provinceObj.name}`;

    // Required Documents
    const documentOptionsList = [
      ["idCard", "photo"],
      ["passport", "visa", "photo"],
      ["idCard", "workPermit", "photo", "healthCertificate"],
      ["idCard", "photo", "policeClearance"],
      ["passport", "workPermit", "visa", "photo"],
      ["idCard", "educationCertificate", "photo"],
      ["idCard", "photo", "healthCertificate"]
    ];
    const requiredDocs = documentOptionsList[i % documentOptionsList.length];

    // Application Fee (mostly 0, some modest charges)
    const fees = [0, 0, 0, 0, 200, 500, 800, 1000];
    const finalAppFee = fees[i % fees.length];

    // Phone and LINE ID Contacts
    const phonePrefix = ["081", "083", "086", "089", "091", "095", "098"];
    const prefix = phonePrefix[i % phonePrefix.length];
    const mid = String(200 + (i % 700));
    const last = String(1000 + (i % 8999));
    const phoneContact = `${prefix}-${mid}-${last}`;
    const lineIdContact = `${companyName.toLowerCase().replace(/[^a-z0-9]/g, "").substring(0, 10)}_hr`;

    // Accommodation (Yes/No)
    const accommodation = (["Factory Worker", "Construction", "Hotel", "Caregiver", "Seafood Processing", "Agriculture", "Housekeeper"].includes(catConfig.name) && (i % 3 !== 0)) ? "Yes" : "No";

    // Overtime
    const overtime = (i % 4 === 0) ? "No" : "Yes";

    // Vacancies (1 to 15)
    const vacancies = (i % 12) + 1;

    // Deterministic UUID based on counter
    const uuidId = `00000000-0000-4000-a000-${String(jobCounter).padStart(12, "0")}`;

    // Date Posted (Spread over the last 30 days)
    const daysAgo = i % 30;
    const dateStr = new Date(Date.now() - (daysAgo * 24 * 3600 * 1000)).toISOString();

    const job: SeedJob = {
      id: uuidId,
      employerId: `00000000-0000-0000-0001-${String((i % 30) + 1).padStart(12, "0")}`,
      employerName: companyName,
      title: finalTitle,
      salary: finalSalary,
      address: finalAddress,
      location: provinceObj.name,
      lat: finalLat,
      lng: finalLng,
      requiredDocs: requiredDocs,
      applicationFee: finalAppFee,
      phoneContact: phoneContact,
      lineIdContact: lineIdContact,
      status: "active",
      description: finalDesc,
      vacancies: vacancies,
      source: "WorkBridge",
      sourceUrl: "default",
      category: catConfig.name,
      logoUrl: catConfig.logo,
      district: provinceObj.district,
      workingHours: catConfig.hours,
      benefits: catConfig.benefits,
      accommodation: accommodation,
      overtime: overtime,
      createdAt: dateStr
    };

    seedJobs.push(job);
    jobCounter++;
  }

  return seedJobs;
}
