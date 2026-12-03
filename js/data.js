/* =====================================================
   data.js — site content & icon library
   Edit THIS file to update services, first-aid topics,
   team members, FAQs, phone numbers, and icons.
   No routing or rendering logic lives here.
   ===================================================== */

/* ============ ICON LIBRARY (inline SVG paths) ============ */
const ICONS = {
  syringe:'<path d="M18 2l4 4M13 7l4 4M4 20l4-4M2 22l4-4M9.5 6.5 17.5 14.5M11 8l-6 6 2 2 6-6M8 11l3 3"/>',
  heart:'<path d="M12 21s-7.5-4.6-10-9.3C.5 8 2.4 4 6.3 4c2.1 0 3.7 1.2 4.7 2.7C12 5.2 13.6 4 15.7 4c3.9 0 5.8 4 4.3 7.7C19.5 16.4 12 21 12 21Z"/>',
  flask:'<path d="M9 2h6M10 2v6l-6 11a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3L14 8V2"/><path d="M7.5 15h9"/>',
  shieldCheck:'<path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3Z"/><path d="M9 12l2 2 4-4"/>',
  wave:'<path d="M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/><path d="M2 17c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/>',
  family:'<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 21c0-4 3-6 6-6s6 2 6 6M12 21c0-3.5 2.5-6 6-6 2.2 0 4 1 5 3"/>',
  stetho:'<path d="M5 3v6a4 4 0 0 0 8 0V3M9 13v2a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="9" r="2"/>',
  ambulance:'<path d="M2 17V8h11l4 4h4v5H2Z"/><path d="M9 8v9M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M13 12h4M15 10v4"/>',
  phone:'<path d="M4 5c0 8 7 15 15 15l3-4-6-3-2 2c-2-1-4-3-5-5l2-2-3-6-4 3Z"/>',
  whatsapp:'<path d="M21 11.5a8.5 8.5 0 1 1-3.6-6.9M21 11.5 12 12l1-3"/>',
  telegram:'<path d="M22 2 2 10l6 2 2 7 4-4 5 4 3-17Z"/><path d="M8 12l10-7-7 8"/>',
  pin:'<path d="M12 21s7-7.4 7-12a7 7 0 1 0-14 0c0 4.6 7 12 7 12Z"/><circle cx="12" cy="9" r="2.4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert:'<path d="M12 2 2 21h20L12 2Z"/><path d="M12 9v5M12 17h.01"/>',
  check:'<path d="M4 12l5 5L20 6"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron:'<path d="M6 9l6 6 6-6"/>',
  lungs:'<path d="M12 2v9M8 7c-3 0-5 2-5 6 0 4 2 8 4 8 1.5 0 2-1.5 2-4v-6M16 7c3 0 5 2 5 6 0 4-2 8-4 8-1.5 0-2-1.5-2-4v-6"/>',
  drop:'<path d="M12 2c4 6 7 9.5 7 13a7 7 0 1 1-14 0c0-3.5 3-7 7-13Z"/>',
  flame:'<path d="M12 2c1 4-4 5-4 9a4 4 0 0 0 8 0c0-2-1-3-1-3 1 2-1 3-1 3 1-3-2-5-2-9Z"/>',
  baby:'<circle cx="12" cy="8" r="4"/><path d="M6 21c0-4 2.7-6 6-6s6 2 6 6"/>',
  snake:'<path d="M4 6c3-3 6 1 9-1s5-2 7 1c-2 2-5 1-7 2s-4 4-7 3-4-3-2-5Z"/>',
  pill:'<rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-30 12 12)"/><path d="M12 8l0 8" transform="rotate(-30 12 12)"/>',
  clipboard:'<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="M9 11h6M9 15h6"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.6"/><path d="M3 20c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5M15 20c0-2.6 1.8-4.5 4-4.5"/>'
};
function icon(name, cls){ return `<svg class="icon ${cls||''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]||''}</svg>`; }

/* ============ SCENE ILLUSTRATIONS (flat SVG, site palette) ============
   Decorative spots photos can't cover — always aria-hidden, text
   beside them carries the meaning. */
const SCENES = {
  emergency:`<rect x="8" y="52" width="304" height="96" rx="24" fill="var(--green-100)"/><rect x="40" y="76" width="150" height="56" rx="14" fill="var(--surface)"/><rect x="190" y="88" width="80" height="44" rx="10" fill="var(--green-600)"/><rect x="214" y="96" width="12" height="28" rx="4" fill="#fff"/><rect x="206" y="104" width="28" height="12" rx="4" fill="#fff"/><circle cx="90" cy="140" r="16" fill="var(--ink-900)"/><circle cx="90" cy="140" r="7" fill="var(--gold-300)"/><circle cx="230" cy="140" r="16" fill="var(--ink-900)"/><circle cx="230" cy="140" r="7" fill="var(--gold-300)"/><circle cx="150" cy="40" r="14" fill="var(--red-600)"/><rect x="146" y="30" width="8" height="20" rx="3" fill="#fff"/><rect x="140" y="36" width="20" height="8" rx="3" fill="#fff"/><path d="M20 100h14M8 112h14" stroke="var(--green-500)" stroke-width="6" stroke-linecap="round"/>`,
  pulse:`<path d="M0 30h70l14-16 12 32 14-24 10 8h200" fill="none" stroke="var(--green-500)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="106" cy="30" r="7" fill="var(--red-600)"/>`
};
function scene(name){ return `<svg class="scene scene-${name}" viewBox="0 0 320 160" aria-hidden="true" focusable="false">${SCENES[name]||''}</svg>`; }

/* ============ DATA ============ */
const SERVICES = [
  {id:'immunization', name:'Immunization', icon:'syringe',
    short:'Routine and catch-up immunization that protects your child from preventable disease.',
    who:'Infants, children and adults who are due or overdue for a vaccine dose.',
    expect:'A quick health check, the immunization itself from trained staff, and an updated immunization card so you can track every dose. We can also help you catch up on missed doses safely.',
    note:'Walk-ins are welcome, or book ahead so we can have everything ready for you.'},
  {id:'antenatal', name:'Antenatal Care', icon:'family',
    short:'Comprehensive care through every stage of pregnancy, for a healthy mother and a safe delivery.',
    who:'Women who are pregnant or planning a pregnancy, at any stage.',
    expect:'Regular check-ups, growth and wellness monitoring for you and your baby, nutrition and birth-preparation counselling, and a clear plan for delivery day.',
    note:'Bring any previous antenatal records if you have them, so we can continue your care without repeating tests unnecessarily.'},
  {id:'laboratory', name:'Laboratory', icon:'flask',
    short:'Accurate, fast diagnostic testing to support every diagnosis and treatment plan.',
    who:'Anyone who needs a diagnostic test — with or without a referral from one of our doctors.',
    expect:'Common tests include malaria, typhoid, full blood count, pregnancy testing, blood grouping and genotype, and routine screening panels, with results explained in plain language.',
    note:'Most results are ready the same day.'},
  {id:'vaccination', name:'Vaccination', icon:'shieldCheck',
    short:'Vaccination for children and adults, administered by trained staff in a safe, clean environment.',
    who:'Children on the national immunization schedule, and adults needing travel or routine vaccines.',
    expect:'A short screening to confirm the right vaccine and dose, the vaccination itself, and guidance on any after-effects to watch for.',
    note:'We keep proper cold-chain storage so every dose is stored the right way.'},
  {id:'ultrasound', name:'Ultrasound Scanning', icon:'wave',
    short:'Pregnancy, abdominal and general ultrasound scans using modern equipment.',
    who:'Pregnant women needing a dating, growth or anomaly scan, and anyone needing an abdominal or general scan.',
    expect:'A comfortable scanning session with a trained sonographer, images reviewed with you, and a written report you can keep with your records.',
    note:'For pregnancy scans, come with a reasonably full bladder in early pregnancy unless told otherwise.'},
  {id:'family-planning', name:'Family Planning', icon:'family',
    short:'Confidential counselling and a range of family planning methods — plan today, for a better tomorrow.',
    who:'Anyone who wants to space, plan or prevent a pregnancy, married or unmarried.',
    expect:'A private, judgement-free conversation about your options, and support choosing and starting a method that fits your life.',
    note:'Everything discussed here stays confidential.'},
  {id:'consultation', name:'General Consultation', icon:'stetho',
    short:'Diagnosis and treatment for everyday illnesses and ongoing conditions.',
    who:'Anyone feeling unwell, or managing an ongoing condition like hypertension or diabetes.',
    expect:'A thorough consultation with a clinician, any needed lab tests arranged on the spot, and a treatment plan you understand before you leave.',
    note:'For anything urgent, tell our front desk immediately — you will be seen without delay.'},
  {id:'emergency', name:'Emergency Services', icon:'ambulance',
    short:'24/7 emergency care for accidents, sudden illness and obstetric emergencies.',
    who:'Anyone facing a medical emergency — no appointment needed, ever.',
    expect:'Immediate attention from our team, day or night. Call or WhatsApp us on your way so we can prepare, and use our First Aid Guide for what to do right now.',
    note:'If you cannot reach us and the situation is life-threatening, go to the nearest emergency facility immediately.'}
];

const CLINIC = {
  email: 'care@ahuososeclinic.ng',
  emailNote: 'We reply within one working day. For urgent care, call — do not email.',
  licenseStatus: 'Licensed private clinic & maternity in Karu LGA. Certificate numbers are published below as issued.'
};

const BACKEND = {
  formEndpoint: '',
  endpointNote: 'Optional: paste a Formspree/Web3Forms/your-API POST URL here. When empty, requests are saved on this device only.',
  adminPin: '1234',
  paystackLink: '',
  flutterwaveLink: '',
  bankDetails: 'To be added — bank name, account number, account name for transfers'
};

const LICENSES = [
  {body:'Nasarawa State Ministry of Health — facility licence', value:'To be added — certificate to be displayed at reception', status:'pending'},
  {body:'Medical & Dental Council of Nigeria (MDCN) — supervising physician', value:'To be added', status:'pending'},
  {body:'Nursing & Midwifery Council of Nigeria — matron / midwives', value:'To be added', status:'pending'},
  {body:'Corporate Affairs Commission (CAC) — business registration', value:'To be added', status:'pending'}
];

const TEAM = [
  {name:'To be confirmed', role:'Lead Physician', dept:'General & Family Medicine',
    qual:'MBBS — full name, qualifications and MDCN number to be added',
    reg:'MDCN: to be added', bio:'Supervising clinician for general care, antenatal risk review and emergency cover. Full profile coming with registration details.'},
  {name:'To be confirmed', role:'Matron / Head Nurse', dept:'Nursing & Patient Care',
    qual:'RN / RM — details to be added',
    reg:'NMCN: to be added', bio:'Leads nursing, delivery-room readiness and 24/7 shift cover. Full profile coming soon.'},
  {name:'To be confirmed', role:'Laboratory Scientist', dept:'Diagnostics',
    qual:'BMLS — details to be added',
    reg:'MLSCN: to be added', bio:'Runs malaria, blood-count, pregnancy and routine panels with same-day results. Full profile coming soon.'},
  {name:'To be confirmed', role:'Community Health Officer', dept:'Antenatal & Maternity',
    qual:'CHO — details to be added',
    reg:'To be added', bio:'Coordinates antenatal classes, immunization days and community outreach. Full profile coming soon.'}
];

const FEES = [
  {group:'Consultation', items:[
    {name:'General consultation (adult / child)', price:'Confirm on WhatsApp'},
    {name:'Antenatal visit (routine)', price:'Confirm on WhatsApp'},
    {name:'Emergency review (24/7)', price:'Billed by care given — ask on arrival'}
  ]},
  {group:'Maternity', items:[
    {name:'Delivery package — normal (SVD)', price:'Quote before due date'},
    {name:'Antenatal + delivery bundle', price:'Quote at booking visit'},
    {name:'Postnatal check (mother + baby)', price:'Confirm on WhatsApp'}
  ]},
  {group:'Scans & tests', items:[
    {name:'Obstetric ultrasound', price:'Confirm on WhatsApp'},
    {name:'Malaria / typhoid / full blood count', price:'Confirm on WhatsApp'},
    {name:'Blood group, genotype, pregnancy test', price:'Confirm on WhatsApp'}
  ]},
  {group:'Prevention', items:[
    {name:'Routine childhood immunization (EPI schedule)', price:'Free per national schedule — bring card'},
    {name:'Family planning counselling', price:'Confirm on WhatsApp'},
    {name:'Family planning method / consumable', price:'Priced by method — ask in clinic'}
  ]}
];

const INSURANCE = {
  nhia: 'We support NHIA enrollees subject to HMO referral rules. Message us your HMO and enrollee ID before your visit so we can confirm cover.',
  hmos: ['NHIA', 'To be added — list your accepted HMOs here'],
  selfPay: 'No insurance? You are welcome. Self-pay patients get a written estimate before non-emergency care.'
};

const EPI_SCHEDULE = [
  {at:'Birth', dayOffset:0, vaccines:['BCG', 'OPV 0', 'Hepatitis B 0']},
  {at:'6 weeks', dayOffset:42, vaccines:['OPV 1', 'Penta 1 (DPT + HepB + Hib)', 'PCV 1']},
  {at:'10 weeks', dayOffset:70, vaccines:['OPV 2', 'Penta 2', 'PCV 2']},
  {at:'14 weeks', dayOffset:98, vaccines:['OPV 3', 'Penta 3', 'PCV 3', 'IPV']},
  {at:'9 months', dayOffset:274, vaccines:['Measles 1', 'Yellow Fever', 'Meningitis A']},
  {at:'12 months', dayOffset:365, vaccines:['Measles 2', 'Vitamin A']},
  {at:'15 months (catch-up check)', dayOffset:456, vaccines:['Confirm card — catch up any missed doses']}
];

const ANC_CONTACTS = [
  {when:'Booking visit — as soon as pregnancy is known', focus:'Confirm pregnancy, blood group, genotype, HIV/syphilis/HB screening, malaria prevention, birth plan started.'},
  {when:'13–16 weeks', focus:'Growth check, blood pressure, anaemia check, ultrasound if needed, nutrition and malaria counselling.'},
  {when:'20 weeks (anomaly window)', focus:'Fetal growth and movement review, ultrasound where indicated, birth-preparedness review.'},
  {when:'26 weeks', focus:'Blood pressure, urine, anaemia recheck, preterm warning signs, delivery-kit checklist.'},
  {when:'30 weeks', focus:'Growth, position, birth-plan confirmation, transport plan, emergency contact check.'},
  {when:'34 weeks', focus:'Final labs, delivery-package quote, postnatal and breastfeeding plan.'},
  {when:'36–40 weeks (weekly)', focus:'Weekly review until delivery — movement counts, swelling, headache or bleeding checks.'},
  {when:'After birth — 24h, day 3, weeks 1–6', focus:'Mother bleeding, fever and breastfeeding checks plus newborn cord, warmth, feeding and vaccine checks.'}
];

const NEWBORN_DANGER = [
  'Not feeding well or vomiting everything',
  'Fast or difficult breathing, grunting, or chest pulling in',
  'Fever or body unusually cold',
  'Yellow eyes/body in first days, or cord red, swollen, smelly',
  'Fits, floppy or unusually sleepy, few or no wet nappies'
];

const SMS_NUM = '+2347062019538';
function smsLink(number, text){ return `sms:${number}?body=${encodeURIComponent(text)}`; }

/* Full-screen cinema intro — 4 unique scenes for Ahu-Osose:
   1 clinic at the rural/urban edge, 2 safe maternity, 3 immunization, 4 outreach.
   Alt text via i18n keys. Captions via hero.capN keys. */
const HERO_SLIDES = [
  {src:'assets/hero-cinema-2.jpg', altKey:'hero.slide1.alt', capKey:'hero.cap1'},
  {src:'assets/hero-cinema-1.jpg', altKey:'hero.slide2.alt', capKey:'hero.cap2'},
  {src:'assets/hero-cinema-3.jpg', altKey:'hero.slide3.alt', capKey:'hero.cap3'},
  {src:'assets/hero-cinema-4.jpg', altKey:'hero.slide4.alt', capKey:'hero.cap4'}
];

/* Site photography: every card and page pairs text with a photo.
   Edit paths here — pages and cards pick them up automatically. */
const SERVICE_ART = {
  immunization:'assets/hero-immunization.jpg',
  antenatal:'assets/photo-antenatal.jpg',
  laboratory:'assets/photo-lab.jpg',
  vaccination:'assets/hero-outreach.jpg',
  ultrasound:'assets/hero-maternity.jpg',
  'family-planning':'assets/photo-consult.jpg',
  consultation:'assets/hero-clinic.jpg',
  emergency:'' /* emergency uses an illustrated SVG scene instead */
};
const PAGE_ART = {
  services:'assets/photo-consult.jpg',
  maternity:'assets/photo-antenatal.jpg',
  childHealth:'assets/hero-immunization.jpg',
  about:'assets/hero-clinic.jpg',
  outreach:'assets/hero-outreach.jpg',
  team:'assets/photo-lab.jpg',
  fees:'assets/hero-clinic.jpg',
  appointments:'assets/photo-antenatal.jpg',
  contact:'assets/hero-clinic.jpg',
  firstAid:'assets/hero-outreach.jpg'
};

const OUTREACH = [
  {date:'Every Wednesday 9am–1pm', place:'Clinic — Immunization Day', detail:'Routine EPI vaccines, catch-up doses, card checks. Bring the child health card.'},
  {date:'Every Friday 10am–12pm', place:'Clinic — Antenatal Class', detail:'Birth planning, breastfeeding, danger signs, delivery-package questions.'},
  {date:'First Saturday monthly', place:'Auta-Balefi community visit', detail:'Blood pressure, malaria tests, child weights. Venue confirmed on WhatsApp/SMS.'},
  {date:'On request', place:'Village / church / mosque health talk', detail:'Invite us for immunization, hygiene, or family-planning talks. Message us a date.'}
];

const I18N = {
  en: {
    'nav.home':'Home','nav.about':'About','nav.services':'Services','nav.mothers':'Mothers','nav.children':'Children','nav.fees':'Fees & Insurance','nav.firstaid':'First Aid','nav.team':'Our Team','nav.appts':'Appointments','nav.contact':'Contact',
    'hero.badge':'Open 24/7 — every day, all year',
    'hero.title':'Healthy families,<br>brighter futures.',
    'hero.lead':'Ahu-Osose (Power of God) Clinic and Maternity offers warm, thorough primary and maternity care in Auta-Balefi, Karu LGA — with a team that treats every visit like family.',
    'hero.book':'Book an appointment','hero.firstaid':'Get first-aid help now',
    'hub.kicker':'MOTHERS & CHILDREN FIRST','hub.title':'Built for safe births and healthy kids.',
    'emg.title':'This is an emergency','emg.text':'Skip booking — call us now or open our First Aid Guide.'
  },
  ha: {
    'nav.home':'Gida','nav.about':'Dangane da mu','nav.services':'Ayyuka','nav.mothers':'Mata Masu Juna biyu','nav.children':'Yara','nav.fees':'Kudade & Inshora','nav.firstaid':'Agajin Gaggawa','nav.team':'Ma’aikatanmu','nav.appts':'Alƙawari','nav.contact':'Tuntuɓe mu',
    'hero.badge':'A bude 24/7 — kowace rana',
    'hero.title':'Iyalai masu lafiya,<br>makoma mai haske.',
    'hero.lead':'Asibitin Ahu-Osose yana ba da kulawa mai kyau ga mata masu juna biyu da yara a Auta-Balefi, Karu — muna kula da kowa kamar iyali.',
    'hero.book':'Yi alƙawari','hero.firstaid':'Taimakon gaggawa yanzu',
    'hub.kicker':'MATA DA YARA NA FARKO','hub.title':'An gina don haihuwa mai aminci da yara masu lafiya.',
    'emg.title':'Wannan gaggawa ne','emg.text':'Kar a jira alƙawari — kira mu yanzu ko buɗe jagorar agaji.'
  },
  pcm: {
    'nav.home':'Home','nav.about':'About Us','nav.services':'Services','nav.mothers':'Mama Dem','nav.children':'Pikin Dem','nav.fees':'Price & Insurance','nav.firstaid':'First Aid','nav.team':'Our Team','nav.appts':'Book Visit','nav.contact':'Contact Us',
    'hero.badge':'We open 24/7 — every day',
    'hero.title':'Healthy family,<br>beta future.',
    'hero.lead':'Ahu-Osose Clinic dey give beta care for mama and pikin for Auta-Balefi, Karu — we go treat you like family.',
    'hero.book':'Book visit','hero.firstaid':'Get first-aid help now',
    'hub.kicker':'MAMA AND PIKIN FIRST','hub.title':'We build am for safe born and healthy pikin.',
    'emg.title':'Na emergency be this','emg.text':'No wait for booking — call us now or open First Aid Guide.'
  }
};
function t(key){ const lang = (typeof localStorage!=='undefined' && localStorage.getItem('ahu-lang')) || 'en'; const pack = I18N[lang] || I18N.en; return pack[key] || I18N.en[key] || key; }
function getLang(){ try{ return localStorage.getItem('ahu-lang') || 'en'; }catch(e){ return 'en'; } }

const FIRSTAID = [
  {id:'choking', title:'Choking', icon:'lungs',
    summary:'Someone cannot breathe, cough or speak properly after something got stuck in their throat.',
    redflag:'Call us or emergency services immediately if the person turns blue, loses consciousness, or cannot breathe at all.',
    steps:[
      'Ask "are you choking?" If they can cough forcefully, encourage them to keep coughing — do not interfere.',
      'If they cannot cough, speak or breathe, stand behind them, lean them forward, and give 5 firm back blows between the shoulder blades with the heel of your hand.',
      'If that does not clear it, give 5 abdominal thrusts: stand behind them, make a fist above the navel, grasp it with your other hand, and pull sharply inward and upward.',
      'Alternate 5 back blows and 5 abdominal thrusts until the object comes out or the person can breathe or cough normally.',
      'If the person becomes unconscious, lower them to the ground gently and call us or emergency services immediately while you begin basic CPR.',
      'For a baby under 1 year, use gentle back blows and chest thrusts instead of abdominal thrusts — call us immediately for guidance.']},
  {id:'bleeding', title:'Severe Bleeding', icon:'drop',
    summary:'A wound is bleeding heavily and needs to be controlled right away.',
    redflag:'Call us immediately for any wound that will not stop bleeding, spurts blood, or is very deep or large.',
    steps:[
      'Wash your hands or put on gloves if available, to protect both of you.',
      'Remove or cut clothing to see the wound clearly, but leave any large embedded object in place.',
      'Press down firmly and directly on the wound with a clean cloth or bandage, and keep steady pressure — do not keep lifting it to check.',
      'If blood soaks through, add more cloth on top rather than removing the first layer.',
      'Raise the injured area above the level of the heart if possible, while continuing pressure.',
      'Keep the person warm, still and calm, and call or WhatsApp us or emergency services while you continue applying pressure.']},
  {id:'burns', title:'Burns', icon:'flame',
    summary:'Skin has been burned by heat, hot liquid, chemicals or electricity.',
    redflag:'Call us immediately for any burn on the face, hands, joints or genitals, any burn larger than the person\'s palm, or any burn that looks white, charred or leathery.',
    steps:[
      'Move the person away from the source of the burn and, for electrical burns, make sure the power is off first.',
      'Cool the burn under cool (not ice-cold) running water for 10 to 20 minutes.',
      'Gently remove any tight clothing or jewellery near the burn before it swells, unless it is stuck to the skin.',
      'Cover loosely with a clean, non-fluffy cloth or cling film — do not use ice, butter, toothpaste or raw egg on a burn.',
      'Do not burst any blisters.',
      'For anything beyond a small, minor burn, call or bring the person to us right away.']},
  {id:'fainting', title:'Fainting &amp; Unconsciousness', icon:'alert',
    summary:'Someone has fainted, or is unresponsive when you speak to them or touch their shoulder.',
    redflag:'Call us immediately if the person does not wake within a minute, is not breathing normally, or fainting keeps happening.',
    steps:[
      'If someone feels faint, help them lie down and raise their legs, or sit and put their head between their knees.',
      'If they have already fainted and are breathing normally, lay them on their back and raise their legs about 30cm to help blood flow to the brain.',
      'Loosen tight clothing around the neck and give them air and space — do not crowd around them.',
      'Check that they are breathing normally. If they are not breathing normally, begin CPR and call us or emergency services immediately.',
      'Once they come round, keep them lying down and let them recover slowly — do not sit them up too fast or give food or drink right away.',
      'Bring them in for a check-up even after they recover, especially if this has not happened before.']},
  {id:'seizure', title:'Seizures &amp; Convulsions (incl. Fever Fits in Children)', icon:'alert',
    summary:'Someone is having a seizure or convulsion, including a febrile convulsion in a child with fever.',
    redflag:'Call us immediately if a seizure lasts longer than 5 minutes, happens again soon after, or the person is injured, pregnant, or not breathing well afterward.',
    steps:[
      'Stay calm and stay with the person for the whole seizure — do not leave them alone.',
      'Clear the area of anything hard or sharp they could knock into, and put something soft under their head.',
      'Do not hold them down and do not put anything in their mouth.',
      'Time the seizure. Once the shaking stops, gently turn them onto their side into the recovery position to keep their airway clear.',
      'For a child with a fever fit, loosen their clothing and keep the room cool, but do not put them in cold water.',
      'Call or bring them to us as soon as the seizure ends, even if it seems to stop on its own.']},
  {id:'snakebite', title:'Snake Bite', icon:'snake',
    summary:'Someone has been bitten by a snake.',
    redflag:'Every snake bite needs to be seen urgently — call us or come in immediately, even if the person feels fine.',
    steps:[
      'Keep the person calm and as still as possible — moving speeds how fast venom spreads.',
      'Remove any rings, watches or tight clothing near the bite before it swells.',
      'Keep the bitten limb lower than the heart, and immobilize it with a splint if you can, similar to a fracture.',
      'Do not cut the wound, do not try to suck out venom, and do not apply a tight tourniquet or ice.',
      'Note the time of the bite and, if it is safe to do so, remember what the snake looked like — do not waste time trying to catch or kill it.',
      'Call or bring the person to us immediately for antivenom assessment.']},
  {id:'poisoning', title:'Suspected Poisoning', icon:'pill',
    summary:'Someone may have swallowed, inhaled or been exposed to a poisonous or harmful substance.',
    redflag:'Call us immediately with the name of the substance if possible — do not wait for symptoms to appear.',
    steps:[
      'Move the person to fresh air if the poison was inhaled, such as smoke or fumes.',
      'Do not make them vomit unless a health worker specifically tells you to.',
      'If the substance is on the skin or in the eyes, rinse thoroughly with clean water.',
      'Keep the container or packaging of the substance, if there is one, to show our clinicians.',
      'If the person is unconscious but breathing, place them in the recovery position on their side.',
      'Call us or emergency services immediately with as much detail as you can — what, how much, and when.']},
  {id:'not-breathing', title:'Not Breathing (Basic CPR)', icon:'heart',
    summary:'A person is unresponsive and not breathing normally.',
    redflag:'This is always a life-threatening emergency — call us or emergency services immediately, then begin CPR without delay.',
    steps:[
      'Check for a response — tap their shoulders and shout. If there is none, call for help and get someone to phone us or emergency services right away.',
      'Lay the person flat on their back on a firm surface and open their airway by tilting the head back and lifting the chin.',
      'Check for normal breathing for no more than 10 seconds. If they are not breathing normally, start chest compressions immediately.',
      'Place the heel of one hand in the centre of the chest, the other hand on top, and push hard and fast — about 5 to 6cm deep, at a rate of 100 to 120 compressions a minute.',
      'Give 30 compressions, then, if trained, 2 rescue breaths — then continue in cycles of 30:2 without stopping.',
      'Keep going until the person starts breathing normally, trained help takes over, or you genuinely cannot continue.']},
  {id:'pregnancy-emergency', title:'Pregnancy Emergency Warning Signs', icon:'baby',
    summary:'Warning signs during pregnancy or shortly after birth that need urgent attention.',
    redflag:'Come in or call us immediately for any of: heavy vaginal bleeding, severe abdominal pain, a severe headache with blurred vision, convulsions, reduced or no baby movement, waters breaking before term, or a high fever after delivery.',
    steps:[
      'Stay calm and help the mother lie down on her left side, which is safest for her and the baby.',
      'Do not give her anything to eat or drink in case emergency treatment is needed.',
      'Note when the symptoms started and anything else unusual, such as bleeding amount or when the baby last moved.',
      'Call or WhatsApp us straight away with these details so we can prepare for your arrival.',
      'If you cannot reach us and symptoms are severe, go to the nearest facility that can provide emergency obstetric care immediately.',
      'Keep her warm and as comfortable as possible on the way.']}
];

const FAQS = [
  {q:'Do I need an appointment to be seen?', a:'No — we are open 24/7 and walk-ins are always welcome, especially for emergencies. Booking an appointment simply helps us prepare for you in advance.'},
  {q:'What should I bring to an antenatal or general consultation visit?', a:'Bring any previous medical or antenatal records you have, a valid ID, and a list of any medications you are currently taking.'},
  {q:'Do you accept walk-in emergencies at night?', a:'Yes. Emergency Services run 24 hours a day, every day of the year. Call or WhatsApp us on your way so we can be ready.'},
  {q:'Is my information kept confidential?', a:'Yes. All consultations, test results and family planning discussions are kept strictly confidential between you and our clinical team.'},
  {q:'Can I reach the clinic on WhatsApp for non-emergency questions?', a:'Yes — use the WhatsApp button anywhere on this site for questions, feedback or to plan a visit. For emergencies, please call directly as well.'}
];

/* ============ HELPERS ============ */
function waLink(number, text){ return `https://wa.me/${number}?text=${encodeURIComponent(text)}`; }
const WA_NUM = '2347062019538';
function esc(s){ return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
