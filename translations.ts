export type Language = 'en' | 'th' | 'my' | 'lo' | 'km';

export interface TranslationSet {
  appTitle: string;
  tagline: string;
  jobSeeker: string;
  employer: string;
  admin: string;
  selectRole: string;
  seekerPortal: string;
  employerPortal: string;
  adminPortal: string;
  
  // Auth / Login
  login: string;
  logout: string;
  phone: string;
  password: string;
  noAccount: string;
  hasAccount: string;
  register: string;
  lineId: string;
  fullName: string;
  companyName: string;
  invalidCredentials: string;
  
  // Dashboard & Navigation
  findJobs: string;
  myApplications: string;
  myJobs: string;
  postJob: string;
  settings: string;
  overview: string;
  pendingVerifications: string;
  users: string;
  statistics: string;
  
  // Job Fields
  jobTitle: string;
  salary: string;
  address: string;
  location: string;
  mapLocation: string;
  pinLocation: string;
  requiredDocs: string;
  applicationFee: string;
  phoneContact: string;
  lineIdContact: string;
  searchPlaceholder: string;
  
  // Documents
  passport: string;
  workPermit: string;
  visa: string;
  idCard: string;
  photo: string;
  otherDocs: string;
  
  // Statuses & Actions
  applyNow: string;
  applied: string;
  status: string;
  pending: string;
  approved: string;
  rejected: string;
  action: string;
  submit: string;
  cancel: string;
  details: string;
  uploadReceipt: string;
  paymentReceipt: string;
  paymentDetails: string;
  approvePayment: string;
  rejectPayment: string;
  activeJobs: string;
  
  // General Messages
  saveSuccess: string;
  applySuccess: string;
  paymentUploaded: string;
  welcomeBack: string;
  requiredField: string;
  currencySymbol: string;
  viewOnMap: string;
  mapsSimulationTitle: string;
  mapsSimulationSubtitle: string;

  // New Multilingual translation keys from user request
  home: string;
  jobs: string;
  categories: string;
  search: string;
  profile: string;
  saveJob: string;
  savedJobs: string;
  notifications: string;
  language: string;
  employerDashboard: string;
  candidateDashboard: string;
}

export const translations: Record<Language, TranslationSet> = {
  en: {
    appTitle: "WorkBridge Thailand",
    tagline: "Empowering Workers & Thai Employers",
    jobSeeker: "Job Seeker",
    employer: "Employer",
    admin: "Admin Portal",
    selectRole: "Select Your Role to Continue",
    seekerPortal: "Job Seeker Portal",
    employerPortal: "Employer Portal",
    adminPortal: "WorkBridge Administration",
    login: "Log In",
    logout: "Log Out",
    phone: "Phone Number",
    password: "Password",
    noAccount: "Don't have an account? Register",
    hasAccount: "Already have an account? Log In",
    register: "Register Account",
    lineId: "LINE ID",
    fullName: "Full Name",
    companyName: "Company Name",
    invalidCredentials: "Invalid phone number or password",
    findJobs: "Find Jobs",
    myApplications: "My Applications",
    myJobs: "My Job Listings",
    postJob: "Post a Job",
    settings: "Settings",
    overview: "Dashboard Overview",
    pendingVerifications: "Verify Payments",
    users: "User Directories",
    statistics: "Platform Analytics",
    jobTitle: "Job Title",
    salary: "Salary (Baht/Month)",
    address: "Work Address in Thailand",
    location: "Location",
    mapLocation: "Google Maps Coordinates",
    pinLocation: "Pin Location on Map",
    requiredDocs: "Required Documents",
    applicationFee: "Processing / Application Fee",
    phoneContact: "Contact Number",
    lineIdContact: "LINE ID Contact",
    searchPlaceholder: "Search jobs by title or city...",
    passport: "Passport",
    workPermit: "Thai Work Permit",
    visa: "Non-Immigrant LA Visa",
    idCard: "National ID Card",
    photo: "Passport Photo (3x4 cm)",
    otherDocs: "Other Supporting Documents",
    applyNow: "Apply for Job",
    applied: "Applied",
    status: "Application Status",
    pending: "Verification Pending",
    approved: "Approved & Connected",
    rejected: "Verification Declined",
    action: "Actions",
    submit: "Submit Details",
    cancel: "Cancel",
    details: "Job Specifications",
    uploadReceipt: "Upload Payment Receipt (QR Code)",
    paymentReceipt: "Payment Receipt",
    paymentDetails: "Application Fee Payment",
    approvePayment: "Approve Payment",
    rejectPayment: "Reject & Decline",
    activeJobs: "Active Job Listings",
    saveSuccess: "Successfully saved!",
    applySuccess: "Applied successfully! Please submit the processing fee receipt.",
    paymentUploaded: "Receipt uploaded successfully! Awaiting admin review.",
    welcomeBack: "Welcome back",
    requiredField: "This field is required",
    currencySymbol: "฿",
    viewOnMap: "View Location on Google Maps",
    mapsSimulationTitle: "Select Work Location (Bangkok, Samut Prakan, Chiang Mai, etc.)",
    mapsSimulationSubtitle: "Drag pin or tap to set exact coordinates for workers",
    home: "Home",
    jobs: "Jobs",
    categories: "Categories",
    search: "Search",
    profile: "Profile",
    saveJob: "Save Job",
    savedJobs: "Saved Jobs",
    notifications: "Notifications",
    language: "Language",
    employerDashboard: "Employer Dashboard",
    candidateDashboard: "Candidate Dashboard"
  },
  th: {
    appTitle: "WorkBridge Thailand",
    tagline: "เชื่อมโยงแรงงานกับนายจ้างไทยอย่างมั่นใจ",
    jobSeeker: "ผู้หางาน",
    employer: "นายจ้าง (ไทย)",
    admin: "ผู้ดูแลระบบ",
    selectRole: "เลือกสถานะของคุณเพื่อเริ่มต้นใช้งาน",
    seekerPortal: "พอร์ทัลผู้หางาน",
    employerPortal: "พอร์ทัลนายจ้าง",
    adminPortal: "ระบบจัดการหลังบ้าน WorkBridge",
    login: "เข้าสู่ระบบ",
    logout: "ออกจากระบบ",
    phone: "เบอร์โทรศัพท์",
    password: "รหัสผ่าน",
    noAccount: "ยังไม่มีบัญชี? ลงทะเบียน",
    hasAccount: "มีบัญชีอยู่แล้ว? เข้าสู่ระบบ",
    register: "ลงทะเบียนบัญชีใหม่",
    lineId: "LINE ID",
    fullName: "ชื่อ-นามสกุล",
    companyName: "ชื่อบริษัท/ร้านค้า",
    invalidCredentials: "เบอร์โทรศัพท์หรือรหัสผ่านไม่ถูกต้อง",
    findJobs: "ค้นหางาน",
    myApplications: "ประวัติการสมัครงาน",
    myJobs: "งานที่คุณโพสต์",
    postJob: "ลงประกาศงานใหม่",
    settings: "ตั้งค่าระบบ",
    overview: "ภาพรวมแดชบอร์ด",
    pendingVerifications: "ตรวจสอบการชำระเงิน",
    users: "รายชื่อผู้ใช้งาน",
    statistics: "สถิติของแพลตฟอร์ม",
    jobTitle: "ตำแหน่งงาน",
    salary: "เงินเดือน (บาท/เดือน)",
    address: "สถานที่ทำงานในประเทศไทย",
    location: "จังหวัด/ทำเลที่ตั้ง",
    mapLocation: "พิกัด Google Maps",
    pinLocation: "ปักหมุดตำแหน่งบนแผนที่",
    requiredDocs: "เอกสารที่จำเป็นต้องใช้",
    applicationFee: "ค่าธรรมเนียมการดำเนินการ / สมัครงาน",
    phoneContact: "เบอร์ติดต่อประสานงาน",
    lineIdContact: "LINE ID สำหรับติดต่อ",
    searchPlaceholder: "ค้นหางานจากชื่อตำแหน่งหรือจังหวัด...",
    passport: "หนังสือเดินทาง (Passport)",
    workPermit: "ใบอนุญาตทำงาน (Work Permit)",
    visa: "วีซ่าทำงาน (LA Visa)",
    idCard: "บัตรประชาชนประจำตัว",
    photo: "รูปถ่ายประจำตัว (3x4 ซม.)",
    otherDocs: "เอกสารแนบอื่นๆ",
    applyNow: "สมัครงานนี้",
    applied: "สมัครแล้ว",
    status: "สถานะการสมัครงาน",
    pending: "รอตรวจสอบการชำระเงิน",
    approved: "อนุมัติแล้ว (เชื่อมต่อข้อมูล)",
    rejected: "เอกสาร/การชำระเงินไม่ผ่าน",
    action: "การจัดการ",
    submit: "บันทึกข้อมูล",
    cancel: "ยกเลิก",
    details: "รายละเอียดงาน",
    uploadReceipt: "แนบสลิปการชำระเงิน (คิวอาร์โค้ด)",
    paymentReceipt: "หลักฐานการชำระเงิน",
    paymentDetails: "การชำระค่าธรรมเนียมสมัครงาน",
    approvePayment: "อนุมัติการชำระเงิน",
    rejectPayment: "ปฏิเสธการชำระเงิน",
    activeJobs: "ตำแหน่งงานที่เปิดรับ",
    saveSuccess: "บันทึกข้อมูลสำเร็จ!",
    applySuccess: "ส่งข้อมูลการสมัครสำเร็จ! กรุณาแนบสลิปค่าธรรมเนียม",
    paymentUploaded: "แนบสลิปสำเร็จแล้ว! รอผู้ดูแลระบบตรวจสอบความถูกต้อง",
    welcomeBack: "ยินดีต้อนรับกลับ",
    requiredField: "จำเป็นต้องกรอกข้อมูลนี้",
    currencySymbol: "฿",
    viewOnMap: "ดูตำแหน่งบนแผนที่ Google Maps",
    mapsSimulationTitle: "เลือกสถานที่ทำงาน (กรุงเทพฯ, สมุทรปราการ, เชียงใหม่ ฯลฯ)",
    mapsSimulationSubtitle: "ลากหมุดหรือแตะเพื่อกำหนดพิกัดที่แม่นยำให้กับแรงงาน",
    home: "หน้าแรก",
    jobs: "งานทั้งหมด",
    categories: "หมวดหมู่",
    search: "ค้นหา",
    profile: "โปรไฟล์",
    saveJob: "บันทึกงาน",
    savedJobs: "งานที่บันทึกไว้",
    notifications: "การแจ้งเตือน",
    language: "ภาษา",
    employerDashboard: "แดชบอร์ดนายจ้าง",
    candidateDashboard: "แดชบอร์ดผู้สมัคร"
  },
  my: {
    appTitle: "WorkBridge Thailand",
    tagline: "အလုပ်သမားများနှင့် ထိုင်းအလုပ်ရှင်များကို ချိတ်ဆက်ပေးခြင်း",
    jobSeeker: "အလုပ်ရှာဖွေသူ",
    employer: "အလုပ်ရှင် (ထိုင်း)",
    admin: "အက်ဒမင် ပေါ်တယ်",
    selectRole: "ဆက်လက်ဆောင်ရွက်ရန် သင့်အခန်းကဏ္ဍကို ရွေးချယ်ပါ",
    seekerPortal: "အလုပ်ရှာဖွေသူ ပေါ်တယ်",
    employerPortal: "အလုပ်ရှင် ပေါ်တယ်",
    adminPortal: "WorkBridge စီမံခန့်ခွဲမှုစနစ်",
    login: "လော့ဂ်အင်ဝင်ရန်",
    logout: "ထွက်ရန်",
    phone: "ဖုန်းနံပါတ်",
    password: "လျှို့ဝှက်နံပါတ်",
    noAccount: "အကောင့်မရှိသေးဘူးလား? အကောင့်ဖွင့်ရန်",
    hasAccount: "အကောင့်ရှိပြီးသားလား? လော့ဂ်အင်ဝင်ရန်",
    register: "အကောင့်သစ်ဖွင့်ရန်",
    lineId: "LINE ID",
    fullName: "နာမည်အပြည့်အစုံ",
    companyName: "ကုမ္ပဏီ/ဆိုင် အမည်",
    invalidCredentials: "ဖုန်းနံပါတ် သို့မဟုတ် လျှို့ဝှက်နံပါတ် မှားယွင်းနေပါသည်",
    findJobs: "အလုပ်ရှာရန်",
    myApplications: "လျှောက်ထားမှုမှတ်တမ်း",
    myJobs: "သင်တင်ထားသော အလုပ်များ",
    postJob: "အလုပ်သစ်ခေါ်ရန်",
    settings: "ဆက်တင်များ",
    overview: "ဒိုင်ခရက် အကျဉ်းချုပ်",
    pendingVerifications: "ငွေပေးချေမှု စစ်ဆေးရန်",
    users: "အသုံးပြုသူ စာရင်းများ",
    statistics: "ပလက်ဖောင်း စာရင်းဇယား",
    jobTitle: "အလုပ်အကိုင်အမည်",
    salary: "လစာ (ဘတ်/လ)",
    address: "ထိုင်းနိုင်ငံရှိ လုပ်ငန်းခွင်လိပ်စာ",
    location: "မြို့နယ်/နေရာ",
    mapLocation: "ဂူဂဲလ်မြေပုံ ကိုဩဒိနိတ်",
    pinLocation: "မြေပုံပေါ်တွင် တည်နေရာသတ်မှတ်ရန်",
    requiredDocs: "လိုအပ်သော စာရွက်စာတမ်းများ",
    applicationFee: "ဆောင်ရွက်ခ / လျှောက်လွှာကြေး",
    phoneContact: "ဆက်သွယ်ရန် ဖုန်းနံပါတ်",
    lineIdContact: "ဆက်သွယ်ရန် LINE ID",
    searchPlaceholder: "အလုပ်ခေါင်းစဉ် သို့မဟုတ် မြို့ဖြင့် ရှာဖွေပါ...",
    passport: "နိုင်ငံကူးလက်မှတ် (Passport)",
    workPermit: "ထိုင်းအလုပ်လုပ်ကိုင်ခွင့်ကတ် (Work Permit)",
    visa: "အလုပ်ဗီဇာ (Non-Immigrant LA)",
    idCard: "နိုင်ငံသားစိစစ်ရေးကတ်",
    photo: "ပတ်စပို့ဓာတ်ပုံ (၃ x ၄ စင်တီမီတာ)",
    otherDocs: "အခြား ထောက်ခံစာရွက်စာတမ်းများ",
    applyNow: "အလုပ်လျှောက်ရန်",
    applied: "လျှောက်ထားပြီး",
    status: "လျှောက်လွှာ အခြေအနေ",
    pending: "စစ်ဆေးဆဲ",
    approved: "အတည်ပြုပြီး (ချိတ်ဆက်မိပါပြီ)",
    rejected: "ငြင်းပယ်ခံရသည်",
    action: "လုပ်ဆောင်ချက်များ",
    submit: "အချက်အလက် တင်သွင်းရန်",
    cancel: "ပယ်ဖျက်ရန်",
    details: "အလုပ်အချက်အလက်များ",
    uploadReceipt: "ငွေလွှဲဖြတ်ပိုင်းတင်ရန် (QR Code)",
    paymentReceipt: "ငွေလွှဲဖြတ်ပိုင်း",
    paymentDetails: "လျှောက်လွှာကြေး ပေးချေမှု",
    approvePayment: "ငွေပေးချေမှု အတည်ပြုရန်",
    rejectPayment: "ငြင်းပယ်ရန်",
    activeJobs: "လက်ရှိခေါ်ယူနေသော အလုပ်များ",
    saveSuccess: "အချက်အလက် သိမ်းဆည်းခြင်း အောင်မြင်ပါသည်!",
    applySuccess: "လျှောက်ထားမှု အောင်မြင်ပါသည်! ဆောင်ရွက်ခ ငွေလွှဲဖြတ်ပိုင်း တင်ပေးပါရန်။",
    paymentUploaded: "ဖြတ်ပိုင်း တင်ပြီးပါပြီ! အက်ဒမင် စစ်ဆေးမှုကို စောင့်ဆိုင်းနေပါသည်။",
    welcomeBack: "ပြန်လည်ကြိုဆိုပါသည်",
    requiredField: "ဤနေရာကို ဖြည့်စွက်ရန် လိုအပ်ပါသည်",
    currencySymbol: "฿",
    viewOnMap: "ဂူဂဲလ်မြေပုံပေါ်တွင် ကြည့်ရန်",
    mapsSimulationTitle: "လုပ်ငန်းခွင် တည်နေရာရွေးချယ်ပါ (ဘန်ကောက်၊ စမွတ်ပရာကန်၊ ချင်းမိုင် စသည်)",
    mapsSimulationSubtitle: "အလုပ်သမားများအတွက် တိကျသော ကိုဩဒိနိတ်ရရှိရန် မျဉ်းတံဆိပ်ကို ဆွဲရွှေ့ပါ သို့မဟုတ် နှိပ်ပါ",
    home: "ပင်မစာမျက်နှာ",
    jobs: "အလုပ်များ",
    categories: "ကဏ္ဍများ",
    search: "ရှာဖွေရန်",
    profile: "ကိုယ်ရေးအကျဉ်း",
    saveJob: "အလုပ်သိမ်းဆည်းရန်",
    savedJobs: "သိမ်းဆည်းထားသောအလုပ်များ",
    notifications: "အကြောင်းကြားချက်များ",
    language: "ဘာသာစကား",
    employerDashboard: "အလုပ်ရှင် ဒိုင်ခရက်",
    candidateDashboard: "အလုပ်ရှာဖွေသူ ဒိုင်ခရက်"
  },
  lo: {
    appTitle: "WorkBridge Thailand",
    tagline: "ສ້າງຄວາມເຂັ້ມແຂງໃຫ້ແຮງງານ ແລະ ນາຍຈ້າງໄທຢ່າງໝັ້ນໃຈ",
    jobSeeker: "ຜູ້ຊອກວຽກ",
    employer: "ນາຍຈ້າງ (ໄທ)",
    admin: "ພອດທັລຜູ້ດູແລ",
    selectRole: "ເລືອກບົດບາດຂອງທ່ານເພື່ອດຳເນີນການຕໍ່",
    seekerPortal: "ພອດທັລຜູ້ຊອກວຽກ",
    employerPortal: "ພອດທັລນາຍຈ້າງ",
    adminPortal: "ການບໍລິຫານ WorkBridge",
    login: "ເຂົ້າສູ່ລະບົບ",
    logout: "ອອກຈາກລະບົບ",
    phone: "ເບີໂທລະສັບ",
    password: "ລະຫັດຜ່ານ",
    noAccount: "ບໍ່ມີບັນຊີເທື່ອ? ລົງທະບຽນ",
    hasAccount: "ມີບັນຊີແລ້ວ? ເຂົ້າສູ່ລະບົບ",
    register: "ລົງທະບຽນບັນຊີ",
    lineId: "LINE ID",
    fullName: "ຊື່ແລະນາມສະກຸນ",
    companyName: "ຊື່ບໍລິສັດ/ຮ້ານຄ້າ",
    invalidCredentials: "ເບີໂທລະສັບ ຫຼື ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ",
    findJobs: "ຊອກຫາວຽກ",
    myApplications: "ປະຫວັດການສະໝັກວຽກ",
    myJobs: "ວຽກທີ່ທ່ານໂພສ",
    postJob: "ລົງປະກາດວຽກໃໝ່",
    settings: "ຕັ້ງຄ່າລະບົບ",
    overview: "ພາບລວມຂອງແດຊບອດ",
    pendingVerifications: "ກວດສອບການຊຳລະເງິນ",
    users: "ລາຍຊື່ຜູ້ໃຊ້",
    statistics: "ການວິເຄາະເວທີ",
    jobTitle: "ຕຳແໜ່ງວຽກ",
    salary: "ເງິນເດືອນ (ບາດ/ເດືອນ)",
    address: "ທີ່ຢູ່ບ່ອນເຮັດວຽກໃນປະເທດໄທ",
    location: "ສະຖານທີ່/ແຂວງ",
    mapLocation: "ພິກັດ Google Maps",
    pinLocation: "ປັກໝຸດສະຖານທີ່ໃນແຜນທີ່",
    requiredDocs: "ເອກະສານທີ່ຈຳເປັນ",
    applicationFee: "ຄ່າທຳນຽມການດຳເນີນການ / ສະໝັກວຽກ",
    phoneContact: "ເບີໂທຕິດຕໍ່",
    lineIdContact: "LINE ID ຕິດຕໍ່",
    searchPlaceholder: "ຄົ້ນຫາວຽກຕາມຕຳແໜ່ງ ຫຼື ເມືອງ...",
    passport: "ໜັງສືຜ່ານແດນ (Passport)",
    workPermit: "ໃບອະນຸຍາດເຮັດວຽກໄທ",
    visa: "ວີຊ່າເຮັດວຽກໄທ (LA Visa)",
    idCard: "ບັດປະຈຳຕົວປະຊາຊົນ",
    photo: "ຮູບຖ່າຍ (3x4 ຊມ.)",
    otherDocs: "ເອກະສານປະກອບອື່ນໆ",
    applyNow: "ສະໝັກວຽກນີ້",
    applied: "ສະໝັກແລ້ວ",
    status: "ສະຖານະການສະໝັກວຽກ",
    pending: "ລໍຖ້າການກວດສອບການຊຳລະເງິນ",
    approved: "ອະນຸມັດ ແລະ ເຊື່ອມຕໍ່ແລ້ວ",
    rejected: "ການກວດສອບຖືກປະຕິເສດ",
    action: "ການຈັດການ",
    submit: "ສົ່ງຂໍ້ມູນ",
    cancel: "ຍົກເລີກ",
    details: "ລາຍລະອຽດວຽກ",
    uploadReceipt: "ແນບສະລິບການຊຳລະເງິນ (QR Code)",
    paymentReceipt: "ໃບຮັບເງິນ",
    paymentDetails: "ການຊຳລະຄ່າທຳນຽມ",
    approvePayment: "ອະນຸມັດການຊຳລະເງິນ",
    rejectPayment: "ປະຕິເສດການຊຳລະ",
    activeJobs: "ຕຳແໜ່ງວຽກທີ່ເປີດຮັບ",
    saveSuccess: "ບັນທຶກຂໍ້ມູນສຳເລັດ!",
    applySuccess: "ສົ່ງຂໍ້ມູນການສະໝັກສຳເລັດ! ກະລຸນາແນບສະລິບຄ່າທຳນຽມ",
    paymentUploaded: "ແນບສະລິບສຳເລັດແລ້ວ! ລໍຖ້າຜູ້ດູແລລະບົບກວດສອບ",
    welcomeBack: "ຍິນດີຕ້ອນຮັບກັບຄືນ",
    requiredField: "ຈຳເປັນຕ້ອງປ້ອນຂໍ້ມູນນີ້",
    currencySymbol: "฿",
    viewOnMap: "ເບິ່ງຕຳແໜ່ງໃນ Google Maps",
    mapsSimulationTitle: "ເລືອກສະຖານທີ່ເຮັດວຽກ (ກຸງເທບ, ສະໝຸດປາການ, ຊຽງໃໝ່, ແລະອື່ນໆ)",
    mapsSimulationSubtitle: "ລາກໝຸດຫຼືແຕະເພື່ອ ກຳນົດພິກັດທີ່ແນ່ນອນ",
    home: "ໜ້າແຮກ",
    jobs: "ວຽກທັງໝົດ",
    categories: "ໝວດໝູ່",
    search: "ຄົ້ນຫາ",
    profile: "ໂປຣໄຟລ໌",
    saveJob: "ບັນທຶກວຽກ",
    savedJobs: "ວຽກທີ່ບັນທຶກໄວ້",
    notifications: "ການແຈ້ງເຕືອນ",
    language: "ພາສາ",
    employerDashboard: "ແດຊບອດນາຍຈ້າງ",
    candidateDashboard: "ແດຊບອດຜູ້ສະໝັກ"
  },
  km: {
    appTitle: "WorkBridge Thailand",
    tagline: "ពង្រឹងអំណាចពលករ និងនិយោជកថៃដោយភាពជឿជាក់",
    jobSeeker: "អ្នកស្វែងរកការងារ",
    employer: "និយោជក",
    admin: "វិបផតថលអ្នកគ្រប់គ្រង",
    selectRole: "ជ្រើសរើសតួនាទីរបស់អ្នកដើម្បីបន្ត",
    seekerPortal: "វិបផតថលអ្នកស្វែងរកការងារ",
    employerPortal: "វិបផតថលនិយោជក",
    adminPortal: "ការគ្រប់គ្រង WorkBridge",
    login: "ចូលប្រព័ន្ធ",
    logout: "ចាកចេញពីប្រព័ន្ធ",
    phone: "លេខទូរស័ព្ទ",
    password: "លេខសម្ងាត់",
    noAccount: "មិនទាន់មានគណនី? ចុះឈ្មោះ",
    hasAccount: "មានគណនីហើយ? ចូលប្រព័ន្ធ",
    register: "ចុះឈ្មោះគណនី",
    lineId: "LINE ID",
    fullName: "ឈ្មោះពេញ",
    companyName: "ឈ្មោះក្រុមហ៊ុន/ហាង",
    invalidCredentials: "លេខទូរស័ព្ទ ឬលេខសម្ងាត់មិនត្រឹមត្រូវ",
    findJobs: "ស្វែងរកការងារ",
    myApplications: "ប្រវត្តិការងារដែលបានដាក់",
    myJobs: "ការងារដែលអ្នកបានបង្ហោះ",
    postJob: "បង្ហោះការងារថ្មី",
    settings: "ការកំណត់ប្រព័ន្ធ",
    overview: "ទិដ្ឋភាពទូទៅនៃផ្ទាំងព័ត៌មាន",
    pendingVerifications: "ផ្ទៀងផ្ទាត់ការបង់ប្រាក់",
    users: "បញ្ជីឈ្មោះអ្នកប្រើប្រាស់",
    statistics: "ការវិភាគប្រព័ន្ធ",
    jobTitle: "ចំណងជើងការងារ",
    salary: "ប្រាក់ខែ (បាត/ខែ)",
    address: "អាសយដ្ឋានការងារនៅប្រទេសថៃ",
    location: "ទីតាំង/ខេត្ត",
    mapLocation: "កូអរដោនេ Google Maps",
    pinLocation: "ខ្ទាស់ទីតាំងនៅលើផែនទី",
    requiredDocs: "ឯកសារដែលត្រូវការ",
    applicationFee: "ថ្លៃសេវាដំណើរការ / ការដាក់ពាក្យ",
    phoneContact: "លេខទំនាក់ទំនង",
    lineIdContact: "LINE ID ទំនាក់ទំនង",
    searchPlaceholder: "ស្វែងរកការងារតាមចំណងជើង ឬទីក្រុង...",
    passport: "លិខិតឆ្លងដែន (Passport)",
    workPermit: "លិខិតអនុញ្ញាតការងារថៃ",
    visa: "ទិដ្ឋាការការងារថៃ (LA Visa)",
    idCard: "អត្តសញ្ញាណប័ណ្ណផ្ទាល់ខ្លួន",
    photo: "រូបថតលិខិតឆ្លងដែន (3x4 សង់ទីម៉ែត្រ)",
    otherDocs: "ឯកសារគាំទ្រផ្សេងទៀត",
    applyNow: "ដាក់ពាក្យការងារនេះ",
    applied: "បានដាក់ពាក្យ",
    status: "ស្ថានភាពការងារ",
    pending: "កំពុងរង់ចាំការផ្ទៀងផ្ទាត់ការបង់ប្រាក់",
    approved: "បានអនុម័ត និងភ្ជាប់ទំនាក់ទំនង",
    rejected: "ការផ្ទៀងផ្ទាត់ត្រូវបានបដិសេធ",
    action: "ការគ្រប់គ្រង",
    submit: "រក្សាទុកព័ត៌មាន",
    cancel: "បោះបង់",
    details: "ព័ត៌មានលម្អិតការងារ",
    uploadReceipt: "បង្ហោះបង្កាន់ដៃបង់ប្រាក់ (QR Code)",
    paymentReceipt: "បង្កាន់ដៃបង់ប្រាក់",
    paymentDetails: "ការបង់ថ្លៃសេវាការងារ",
    approvePayment: "អនុម័តការបង់ប្រាក់",
    rejectPayment: "បដិសេធការបង់ប្រាក់",
    activeJobs: "បញ្ជីការងារកំពុងជ្រើសរើស",
    saveSuccess: "រក្សាទុកដោយជោគជ័យ!",
    applySuccess: "បានដាក់ពាក្យដោយជោគជ័យ! សូមផ្ញើបង្កាន់ដៃបង់ថ្លៃសេវា។",
    paymentUploaded: "បានបង្ហោះបង្កាន់ដៃដោយជោគជ័យ! រង់ចាំការពិនិត្យឡើងវិញ។",
    welcomeBack: "ស្វាគមន៍ការត្រឡប់មកវិញ",
    requiredField: "វាលនេះត្រូវតែបំពេញ",
    currencySymbol: "฿",
    viewOnMap: "មើលទីតាំងនៅលើ Google Maps",
    mapsSimulationTitle: "ជ្រើសរើសទីតាំងការងារ (បាងកក, សមុទ្រปราការ, ឈៀងម៉ៃ ។ល។)",
    mapsSimulationSubtitle: "អូសកូអរដោនេ ឬប៉ះដើម្បីកំណត់ទីតាំងច្បាស់លាស់",
    home: "ទំព័រដើម",
    jobs: "ការងារទាំងអស់",
    categories: "ប្រភេទការងារ",
    search: "ស្វែងរក",
    profile: "ប្រវត្តិរូប",
    saveJob: "រក្សាទុកការងារ",
    savedJobs: "ការងារដែលបានរក្សាទុក",
    notifications: "ការជូនដំណឹង",
    language: "ភាសា",
    employerDashboard: "ផ្ទាំងព័ត៌មាននិយោជក",
    candidateDashboard: "ផ្ទាំងព័ត៌មានបេក្ខជន"
  }
};
