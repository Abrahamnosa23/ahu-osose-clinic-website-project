/* =====================================================
   data.js: site content and icon library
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
   Decorative spots photos can't cover, so they stay aria-hidden; the text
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
    who:'Anyone who needs a diagnostic test, with or without a referral from one of our doctors.',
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
    short:'Confidential counselling and a range of family planning methods, plan today, for a better tomorrow.',
    who:'Anyone who wants to space, plan or prevent a pregnancy, married or unmarried.',
    expect:'A private, judgement-free conversation about your options, and support choosing and starting a method that fits your life.',
    note:'Everything discussed here stays confidential.'},
  {id:'consultation', name:'General Consultation', icon:'stetho',
    short:'Diagnosis and treatment for everyday illnesses and ongoing conditions.',
    who:'Anyone feeling unwell, or managing an ongoing condition like hypertension or diabetes.',
    expect:'A thorough consultation with a clinician, any needed lab tests arranged on the spot, and a treatment plan you understand before you leave.',
    note:'For anything urgent, tell our front desk immediately. You will be seen without delay.'},
  {id:'emergency', name:'Emergency Services', icon:'ambulance',
    short:'24/7 emergency care for accidents, sudden illness and obstetric emergencies.',
    who:'Anyone facing a medical emergency. No appointment needed, ever.',
    expect:'Immediate attention from our team, day or night. Call or WhatsApp us on your way so we can prepare, and use our First Aid Guide for what to do right now.',
    note:'If you cannot reach us and the situation is life-threatening, go to the nearest emergency facility immediately.'}
];

const CLINIC = {
  email: 'care@ahuososeclinic.ng',
  emailNote: 'We reply within one working day. For urgent care, please call instead of emailing.',
  licenseStatus: 'Licensed private clinic & maternity in Karu LGA. Certificate numbers are published below as issued.'
};

const BACKEND = {
  formEndpoint: '',
  endpointNote: 'Optional: paste a Formspree/Web3Forms/your-API POST URL here. When empty, requests are saved on this device only.',
  adminPin: '1234',
  paystackLink: '',
  flutterwaveLink: '',
  bankDetails: 'To be added: bank name, account number, account name for transfers'
};

const LICENSES = [
  {body:'Nasarawa State Ministry of Health: facility licence', value:'To be added: certificate to be displayed at reception', status:'pending'},
  {body:'Medical & Dental Council of Nigeria (MDCN): supervising physician', value:'To be added', status:'pending'},
  {body:'Nursing & Midwifery Council of Nigeria: matron / midwives', value:'To be added', status:'pending'},
  {body:'Corporate Affairs Commission (CAC): business registration', value:'To be added', status:'pending'}
];

/* Team roster: names and positions exactly as supplied.
   Photos live in assets/team-*.jpg (renamed from the uploaded
   "Name - Position.jpeg" files for safe URLs). */
const TEAM = [
  {name:'Dr. Courage Paul Ozemenbhoya', role:'Managing Director', dept:'Leadership', photo:'assets/team-chief-medical-director.jpg'},
  {name:'Juliet Omoh Ozemenbhoya', role:'Medical Director', dept:'Medical Leadership', photo:'assets/team-medical-director.jpg'},
  {name:'Blessing Ugwu', role:'Registered Nurse', dept:'Nursing & Patient Care', photo:'assets/team-registered-nurse.jpg'},
  {name:'Adeleke Cecilia Funmilayo', role:'Midwife', dept:'Maternity & Antenatal', photo:'assets/team-midwife.jpg'},
  {name:'Deborah Pam', role:'Laboratory Scientist', dept:'Diagnostics', photo:'assets/team-lab-scientist.jpg'},
  {name:'To be confirmed', role:'Community Health Practitioner', dept:'Community Health', photo:'assets/team-community-health.jpg'}
];

const FEES = [
  {group:'Consultation', items:[
    {name:'General consultation (adult / child)', price:'Confirm on WhatsApp'},
    {name:'Antenatal visit (routine)', price:'Confirm on WhatsApp'},
    {name:'Emergency review (24/7)', price:'Billed by care given; ask on arrival'}
  ]},
  {group:'Maternity', items:[
    {name:'Delivery package, normal (SVD)', price:'Quote before due date'},
    {name:'Antenatal + delivery bundle', price:'Quote at booking visit'},
    {name:'Postnatal check (mother + baby)', price:'Confirm on WhatsApp'}
  ]},
  {group:'Scans & tests', items:[
    {name:'Obstetric ultrasound', price:'Confirm on WhatsApp'},
    {name:'Malaria / typhoid / full blood count', price:'Confirm on WhatsApp'},
    {name:'Blood group, genotype, pregnancy test', price:'Confirm on WhatsApp'}
  ]},
  {group:'Prevention', items:[
    {name:'Routine childhood immunization (EPI schedule)', price:'Free per national schedule. Bring card.'},
    {name:'Family planning counselling', price:'Confirm on WhatsApp'},
    {name:'Family planning method / consumable', price:'Priced by method. Ask in clinic.'}
  ]}
];

const INSURANCE = {
  nhia: 'We support NHIA enrollees subject to HMO referral rules. Message us your HMO and enrollee ID before your visit so we can confirm cover.',
  hmos: ['NHIA', 'To be added: list your accepted HMOs here'],
  selfPay: 'No insurance? You are welcome. Self-pay patients get a written estimate before non-emergency care.'
};

const EPI_SCHEDULE = [
  {at:'Birth', dayOffset:0, vaccines:['BCG', 'OPV 0', 'Hepatitis B 0']},
  {at:'6 weeks', dayOffset:42, vaccines:['OPV 1', 'Penta 1 (DPT + HepB + Hib)', 'PCV 1']},
  {at:'10 weeks', dayOffset:70, vaccines:['OPV 2', 'Penta 2', 'PCV 2']},
  {at:'14 weeks', dayOffset:98, vaccines:['OPV 3', 'Penta 3', 'PCV 3', 'IPV']},
  {at:'9 months', dayOffset:274, vaccines:['Measles 1', 'Yellow Fever', 'Meningitis A']},
  {at:'12 months', dayOffset:365, vaccines:['Measles 2', 'Vitamin A']},
  {at:'15 months (catch-up check)', dayOffset:456, vaccines:['Confirm card. Catch up any missed doses.']}
];

const ANC_CONTACTS = [
  {when:'Booking visit: as soon as pregnancy is known', focus:'Confirm pregnancy, blood group, genotype, HIV/syphilis/HB screening, malaria prevention, birth plan started.'},
  {when:'13–16 weeks', focus:'Growth check, blood pressure, anaemia check, ultrasound if needed, nutrition and malaria counselling.'},
  {when:'20 weeks (anomaly window)', focus:'Fetal growth and movement review, ultrasound where indicated, birth-preparedness review.'},
  {when:'26 weeks', focus:'Blood pressure, urine, anaemia recheck, preterm warning signs, delivery-kit checklist.'},
  {when:'30 weeks', focus:'Growth, position, birth-plan confirmation, transport plan, emergency contact check.'},
  {when:'34 weeks', focus:'Final labs, delivery-package quote, postnatal and breastfeeding plan.'},
  {when:'36–40 weeks (weekly)', focus:'Weekly review until delivery; movement counts, swelling, headache or bleeding checks.'},
  {when:'After birth: 24h, day 3, weeks 1–6', focus:'Mother bleeding, fever and breastfeeding checks plus newborn cord, warmth, feeding and vaccine checks.'}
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

/* Full-screen cinema intro: 4 unique scenes for Ahu-Osose:
   1 clinic at the rural/urban edge, 2 safe maternity, 3 immunization, 4 outreach.
   Alt text via i18n keys. Captions via hero.capN keys. */
const HERO_SLIDES = [
  {src:'assets/hero-cinema-2.jpg', altKey:'hero.slide1.alt', capKey:'hero.cap1'},
  {src:'assets/hero-cinema-1.jpg', altKey:'hero.slide2.alt', capKey:'hero.cap2'},
  {src:'assets/hero-cinema-3.jpg', altKey:'hero.slide3.alt', capKey:'hero.cap3'},
  {src:'assets/hero-cinema-4.jpg', altKey:'hero.slide4.alt', capKey:'hero.cap4'}
];

/* Site photography: every card and page pairs text with a photo.
   Edit paths here: pages and cards pick them up automatically. */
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
  team:'assets/hero-outreach.jpg',
  fees:'assets/hero-clinic.jpg',
  appointments:'assets/photo-antenatal.jpg',
  contact:'assets/hero-clinic.jpg',
  firstAid:'assets/hero-outreach.jpg'
};

const OUTREACH = [
  {date:'Every Wednesday 9am–1pm', place:'Clinic: Immunization Day', detail:'Routine EPI vaccines, catch-up doses, card checks. Bring the child health card.'},
  {date:'Every Friday 10am–12pm', place:'Clinic: Antenatal Class', detail:'Birth planning, breastfeeding, danger signs, delivery-package questions.'},
  {date:'First Saturday monthly', place:'Auta-Balefi community visit', detail:'Blood pressure, malaria tests, child weights. Venue confirmed on WhatsApp/SMS.'},
  {date:'On request', place:'Village / church / mosque health talk', detail:'Invite us for immunization, hygiene, or family-planning talks. Message us a date.'}
];

const I18N = {
  en: {
    'nav.home':'Home','nav.about':'About','nav.services':'Services','nav.mothers':'Mothers','nav.children':'Children','nav.fees':'Fees & Insurance','nav.firstaid':'First Aid','nav.team':'Our Team','nav.appts':'Appointments','nav.contact':'Contact',
    'hero.badge':'Open 24/7, every day, all year',
    'hero.title':'Healthy families,<br>brighter futures.',
    'hero.lead':'Ahu-Osose (Power of God) Clinic and Maternity offers warm, thorough primary and maternity care in Auta-Balefi, Karu LGA, with a team that treats every visit like family.',
    'hero.book':'Book an appointment','hero.firstaid':'Get first-aid help now',
    'hub.kicker':'MOTHERS & CHILDREN FIRST','hub.title':'Built for safe births and healthy kids.',
    'emg.title':'This is an emergency','emg.text':'Skip booking. Call us now or open our First Aid Guide.'
  },
  ha: {
    'nav.home':'Gida','nav.about':'Dangane da mu','nav.services':'Ayyuka','nav.mothers':'Mata Masu Juna biyu','nav.children':'Yara','nav.fees':'Kudade & Inshora','nav.firstaid':'Agajin Gaggawa','nav.team':'Ma’aikatanmu','nav.appts':'Alƙawari','nav.contact':'Tuntuɓe mu',
    'hero.badge':'A bude 24/7, kowace rana',
    'hero.title':'Iyalai masu lafiya,<br>makoma mai haske.',
    'hero.lead':'Asibitin Ahu-Osose yana ba da kulawa mai kyau ga mata masu juna biyu da yara a Auta-Balefi, Karu, muna kula da kowa kamar iyali.',
    'hero.book':'Yi alƙawari','hero.firstaid':'Taimakon gaggawa yanzu',
    'hub.kicker':'MATA DA YARA NA FARKO','hub.title':'An gina don haihuwa mai aminci da yara masu lafiya.',
    'emg.title':'Wannan gaggawa ne','emg.text':'Kar a jira alƙawari. Kira mu yanzu ko buɗe jagorar agaji.'
  },
  pcm: {
    'nav.home':'Home','nav.about':'About Us','nav.services':'Services','nav.mothers':'Mama Dem','nav.children':'Pikin Dem','nav.fees':'Price & Insurance','nav.firstaid':'First Aid','nav.team':'Our Team','nav.appts':'Book Visit','nav.contact':'Contact Us',
    'hero.badge':'We open 24/7, every day',
    'hero.title':'Healthy family,<br>beta future.',
    'hero.lead':'Ahu-Osose Clinic dey give beta care for mama and pikin for Auta-Balefi, Karu, we go treat you like family.',
    'hero.book':'Book visit','hero.firstaid':'Get first-aid help now',
    'hub.kicker':'MAMA AND PIKIN FIRST','hub.title':'We build am for safe born and healthy pikin.',
    'emg.title':'Na emergency be this','emg.text':'No wait for booking. Call us now or open First Aid Guide.'
  }
};
function t(key){ const lang = (typeof localStorage!=='undefined' && localStorage.getItem('ahu-lang')) || 'en'; const pack = I18N[lang] || I18N.en; return pack[key] || I18N.en[key] || key; }
function getLang(){ try{ return localStorage.getItem('ahu-lang') || 'en'; }catch(e){ return 'en'; } }

const FIRSTAID = [
  {id:'choking', signs:['Sudden distress while eating — the person grabs at the throat.','Cannot speak, cough strongly, or breathe — or only a weak, wheezy cough.','Noisy, high-pitched breathing — or frightening silence with no air moving.','Face, lips or nails turning blue; panic in the eyes.'], title:'Choking', icon:'lungs', cat:'breathing',
    summary:'Someone cannot breathe, cough or speak properly after something got stuck in their throat.',
    redflag:'Call us or emergency services immediately if the person turns blue, loses consciousness, or cannot breathe at all.',
    steps:[
      'Ask "are you choking?" If they can cough forcefully, encourage them to keep coughing. Do not interfere.',
      'If they cannot cough, speak or breathe, stand behind them, lean them forward, and give 5 firm back blows between the shoulder blades with the heel of your hand.',
      'If that does not clear it, give 5 abdominal thrusts: stand behind them, make a fist above the navel, grasp it with your other hand, and pull sharply inward and upward.',
      'Alternate 5 back blows and 5 abdominal thrusts until the object comes out or the person can breathe or cough normally.',
      'If the person becomes unconscious, lower them to the ground gently and call us or emergency services immediately while you begin basic CPR.',
      'For a baby under 1 year, use gentle back blows and chest thrusts instead of abdominal thrusts. Call us immediately for guidance.']},
  {id:'bleeding', signs:['Blood flowing steadily or spurting from a wound.','Clothes, ground or bandages soaking through quickly.','Skin going pale, cold and sweaty; the person feels dizzy or faint.','A fast heartbeat with weakness — signs of losing too much blood.'], title:'Severe Bleeding', icon:'drop', cat:'injury',
    summary:'A wound is bleeding heavily and needs to be controlled right away.',
    redflag:'Call us immediately for any wound that will not stop bleeding, spurts blood, or is very deep or large.',
    steps:[
      'Wash your hands or put on gloves if available, to protect both of you.',
      'Remove or cut clothing to see the wound clearly, but leave any large embedded object in place.',
      'Press down firmly and directly on the wound with a clean cloth or bandage, and keep steady pressure. Do not keep lifting it to check.',
      'If blood soaks through, add more cloth on top rather than removing the first layer.',
      'Raise the injured area above the level of the heart if possible, while continuing pressure.',
      'Keep the person warm, still and calm, and call or WhatsApp us or emergency services while you continue applying pressure.']},
  {id:'burns', signs:['Red, painful, swollen skin after heat, hot liquid, fire, chemicals or electricity.','Blisters forming — do not burst them.','White, brown or black patches that feel painless — a deep burn, come at once.','Swelling around jewellery, watches or tight clothes near the burn.'], title:'Burns', icon:'flame', cat:'injury',
    summary:'Skin has been burned by heat, hot liquid, chemicals or electricity.',
    redflag:'Call us immediately for any burn on the face, hands, joints or genitals, any burn larger than the person\'s palm, or any burn that looks white, charred or leathery.',
    steps:[
      'Move the person away from the source of the burn and, for electrical burns, make sure the power is off first.',
      'Cool the burn under cool (not ice-cold) running water for 10 to 20 minutes.',
      'Gently remove any tight clothing or jewellery near the burn before it swells, unless it is stuck to the skin.',
      'Cover loosely with a clean, non-fluffy cloth or cling film. Do not use ice, butter, toothpaste or raw egg on a burn.',
      'Do not burst any blisters.',
      'For anything beyond a small, minor burn, call or bring the person to us right away.']},
  {id:'fainting', signs:['Pale, sweaty, cold skin with dizziness, nausea or vision going dark just before falling.','A brief blackout, usually under a minute, with a slow, weak pulse.','Quick recovery when lying flat with legs raised.','Repeated faints, or no waking within a minute — call us at once.'], title:'Fainting &amp; Unconsciousness', icon:'alert', cat:'emergency',
    summary:'Someone has fainted, or is unresponsive when you speak to them or touch their shoulder.',
    redflag:'Call us immediately if the person does not wake within a minute, is not breathing normally, or fainting keeps happening.',
    steps:[
      'If someone feels faint, help them lie down and raise their legs, or sit and put their head between their knees.',
      'If they have already fainted and are breathing normally, lay them on their back and raise their legs about 30cm to help blood flow to the brain.',
      'Loosen tight clothing around the neck and give them air and space. Do not crowd around them.',
      'Check that they are breathing normally. If they are not breathing normally, begin CPR and call us or emergency services immediately.',
      'Once they come round, keep them lying down and let them recover slowly. Do not sit them up too fast or give food or drink right away.',
      'Bring them in for a check-up even after they recover, especially if this has not happened before.']},
  {id:'seizure', signs:['Sudden stiffening, falling, or jerking of arms and legs that cannot be stopped.','Eyes rolling back, frothing at the mouth, sometimes a bitten tongue.','No response during the shaking, lasting seconds to a few minutes.','Deep sleep or confusion afterwards; in children, shaking during a high fever.'], title:'Seizures &amp; Convulsions (incl. Fever Fits in Children)', icon:'alert', cat:'emergency',
    summary:'Someone is having a seizure or convulsion, including a febrile convulsion in a child with fever.',
    redflag:'Call us immediately if a seizure lasts longer than 5 minutes, happens again soon after, or the person is injured, pregnant, or not breathing well afterward.',
    steps:[
      'Stay calm and stay with the person for the whole seizure. Do not leave them alone.',
      'Clear the area of anything hard or sharp they could knock into, and put something soft under their head.',
      'Do not hold them down and do not put anything in their mouth.',
      'Time the seizure. Once the shaking stops, gently turn them onto their side into the recovery position to keep their airway clear.',
      'For a child with a fever fit, loosen their clothing and keep the room cool, but do not put them in cold water.',
      'Call or bring them to us as soon as the seizure ends, even if it seems to stop on its own.']},
  {id:'snakebite', signs:['Two small fang marks with sharp pain and fast-spreading swelling.','Bleeding from the bite, blurred vision, or bleeding gums.','Dizziness, vomiting or difficulty breathing after the bite.','A snake seen nearby — note its colours and size without chasing it.'], title:'Snake Bite', icon:'snake', cat:'bites',
    summary:'Someone has been bitten by a snake.',
    redflag:'Every snake bite needs to be seen urgently. Call us or come in immediately, even if the person feels fine.',
    steps:[
      'Keep the person calm and as still as possible. Moving speeds how fast venom spreads.',
      'Remove any rings, watches or tight clothing near the bite before it swells.',
      'Keep the bitten limb lower than the heart, and immobilize it with a splint if you can, similar to a fracture.',
      'Do not cut the wound, do not try to suck out venom, and do not apply a tight tourniquet or ice.',
      'Note the time of the bite and, if it is safe to do so, remember what the snake looked like. Do not waste time trying to catch or kill it.',
      'Call or bring the person to us immediately for antivenom assessment.']},
  {id:'poisoning', signs:['An open container, sachet or bottle nearby — keep it for us to see.','Smell of chemicals, kerosene or fumes on breath or clothes.','Burns around the mouth, drooling, vomiting or sudden drowsiness.','Very small or very large pupils, or strange behaviour after eating or drinking something.'], title:'Suspected Poisoning', icon:'pill', cat:'bites',
    summary:'Someone may have swallowed, inhaled or been exposed to a poisonous or harmful substance.',
    redflag:'Call us immediately with the name of the substance if possible. Do not wait for symptoms to appear.',
    steps:[
      'Move the person to fresh air if the poison was inhaled, such as smoke or fumes.',
      'Do not make them vomit unless a health worker specifically tells you to.',
      'If the substance is on the skin or in the eyes, rinse thoroughly with clean water.',
      'Keep the container or packaging of the substance, if there is one, to show our clinicians.',
      'If the person is unconscious but breathing, place them in the recovery position on their side.',
      'Call us or emergency services immediately with as much detail as you can: what, how much, and when.']},
  {id:'not-breathing', signs:['No response to shouting or a firm tap on the shoulder.','Chest not rising and falling; no breath felt on your cheek over 10 seconds.','Lips, tongue or nails turning blue or grey.','Gasping only now and then is NOT normal breathing — start CPR.'], title:'Not Breathing (Basic CPR)', icon:'heart', cat:'breathing',
    summary:'A person is unresponsive and not breathing normally.',
    redflag:'This is always a life-threatening emergency. Call us or emergency services immediately, then begin CPR without delay.',
    steps:[
      'Check for a response. Tap their shoulders and shout. If there is none, call for help and get someone to phone us or emergency services right away.',
      'Lay the person flat on their back on a firm surface and open their airway by tilting the head back and lifting the chin.',
      'Check for normal breathing for no more than 10 seconds. If they are not breathing normally, start chest compressions immediately.',
      'Place the heel of one hand in the centre of the chest, the other hand on top, and push hard and fast, about 5 to 6cm deep, at a rate of 100 to 120 compressions a minute.',
      'Give 30 compressions, then, if trained, 2 rescue breaths, then continue in cycles of 30:2 without stopping.',
      'Keep going until the person starts breathing normally, trained help takes over, or you genuinely cannot continue.']},
  {id:'pregnancy-emergency', signs:['Heavy vaginal bleeding — soaking pads quickly — during pregnancy or after birth.','Severe headache with blurred vision or seeing spots, or a fit.','The baby moving less or stopping entirely; waters breaking long before the due date.','High fever, foul-smelling discharge, or severe stomach pain after delivery.'], title:'Pregnancy Emergency Warning Signs', icon:'baby', cat:'emergency',
    summary:'Warning signs during pregnancy or shortly after birth that need urgent attention.',
    redflag:'Come in or call us immediately for any of: heavy vaginal bleeding, severe abdominal pain, a severe headache with blurred vision, convulsions, reduced or no baby movement, waters breaking before term, or a high fever after delivery.',
    steps:[
      'Stay calm and help the mother lie down on her left side, which is safest for her and the baby.',
      'Do not give her anything to eat or drink in case emergency treatment is needed.',
      'Note when the symptoms started and anything else unusual, such as bleeding amount or when the baby last moved.',
      'Call or WhatsApp us straight away with these details so we can prepare for your arrival.',
      'If you cannot reach us and symptoms are severe, go to the nearest facility that can provide emergency obstetric care immediately.',
      'Keep her warm and as comfortable as possible on the way.']},
  {id:'malaria', signs:['High fever with shaking chills, then sweating — often in repeating cycles.','Headache, body and joint pains, bitter taste and loss of appetite.','Vomiting or weakness that keeps the person from normal activity.','Warning change: confusion, very dark urine, yellow eyes or inability to drink — severe malaria, come at once.'], title:'Severe Malaria (Emergency Signs)', icon:'drop', cat:'fever',
    summary:'Malaria is common, but some signs mean it has turned dangerous and needs urgent hospital care.',
    redflag:'Come in or call us immediately for: convulsions, confusion or unconsciousness, inability to drink or breastfeed, repeated vomiting, very dark or no urine, yellow eyes, or severe weakness.',
    steps:[
      'If malaria is suspected, do a rapid malaria test as soon as possible — at home with an RDT kit or at the clinic. Do not guess.',
      'Start the correct antimalarial only after a positive test, following the pack or health worker instructions. Finish the full course.',
      'Bring fever down: remove extra clothes, sponge with lukewarm water, and give paracetamol in the right dose for age and weight. Never wrap a feverish child tightly.',
      'Give plenty of fluids — water, breastmilk for babies, or ORS if there is vomiting or diarrhoea. Dark or very little urine is a danger sign.',
      'Keep watching through the night. If any red-flag sign appears, or fever lasts more than 24 hours despite treatment, come to us immediately — severe malaria kills quickly but is treatable in hospital.']},
  {id:'diarrhoea', signs:['Three or more loose, watery stools in a day.','Strong thirst, dry mouth and tongue, few or no tears when crying.','Sunken eyes and very little dark urine.','Rice-water stools (pale, watery with white flecks) suggest cholera — come at once.'], title:'Diarrhoea & Dehydration (incl. Cholera Signs)', icon:'wave', cat:'stomach',
    summary:'Frequent watery stool drains the body fast, especially in children. Replacing fluid early saves lives.',
    redflag:'Come in immediately for: many watery stools like rice-water, blood in stool, repeated vomiting, sunken eyes, no tears, great thirst or inability to drink, or no urine for hours.',
    steps:[
      'Start oral rehydration solution (ORS) at once: dissolve one ORS sachet in one litre of clean water. Give small sips often — a few spoonfuls every few minutes.',
      'No ORS? Mix half a teaspoon of salt and six teaspoons of sugar in one litre of clean boiled water. It should taste like tears, not salty.',
      'Keep feeding: continue breastfeeding babies, and give normal food to children and adults. Do not stop food — the body needs strength.',
      'Give zinc to children with diarrhoea (10–20mg daily for 10–14 days) as a health worker advises; it shortens the illness.',
      'Do not give antibiotics or anti-diarrhoea tablets on your own. If red-flag signs appear, or diarrhoea lasts more than 2 days, come to us immediately.']},
  {id:'asthma', signs:['Whistling or wheezing sound when breathing out.','Tight chest and a dry cough that worsens at night or with dust and smoke.','Short breath when talking or walking — sentences break into single words.','Shoulders heaving and neck muscles straining to pull air in.'], title:'Asthma Attack', icon:'lungs', cat:'breathing',
    summary:'Wheezing, coughing and difficulty breathing that comes in attacks. Quick action opens the airways.',
    redflag:'Call us immediately if: lips or nails turn blue or grey, the reliever inhaler does not help within 15 minutes, breathing is so hard the person cannot speak or walk, or attacks keep returning.',
    steps:[
      'Sit the person upright — never lay them flat. Stay calm and reassure them; panic tightens breathing further.',
      'Help them use their blue reliever inhaler (salbutamol): 4 puffs through a spacer, one puff at a time with slow breaths. Repeat every 4 minutes if needed on the way to care.',
      'Move away from triggers: smoke, dust, strong perfume, cooking fumes. Loosen tight clothing around the neck.',
      'If there is no inhaler, keep the person sitting upright and still, and get them to care fast — do not leave them alone.',
      'After the attack settles, come for a review: attacks needing the reliever more than twice a week mean the asthma plan must change.']},
  {id:'heatstroke', signs:['Heat exhaustion first: heavy sweating, headache, dizziness, cramps and nausea in the heat.','Heatstroke change: hot, dry, red skin with NO sweating and body temperature above 40°C.','Confusion, fainting or collapse after time in sun, traffic or a hot room.','Fits or unconsciousness in the heat — call us immediately.'], title:'Heat Exhaustion & Heatstroke', icon:'flame', cat:'stomach',
    summary:'Too much sun and heat — on the farm, in traffic, or in a hot room — can shut the body down.',
    redflag:'Call us immediately for: hot dry skin with no sweating, confusion or fainting, fits, body temperature above 40°C, or collapse in the heat.',
    steps:[
      'Move the person to shade or the coolest place at once. Lay them down and raise the legs slightly.',
      'Cool fast: remove extra clothes, fan the skin, and sponge the whole body with cool water — especially neck, armpits and groin.',
      'If awake and alert, give cool water or ORS in small sips. Do not give alcohol, hot drinks or energy drinks.',
      'For cramps, rest the muscle and stretch it gently while cooling and drinking fluids.',
      'If there is confusion, fainting or no sweating despite the heat, treat it as heatstroke: keep cooling during transport and come to us immediately.']},
  {id:'dogbite', signs:['Teeth marks or a torn, bleeding wound from a dog, monkey or bat — even a small scratch counts.','Tingling, itching or pain spreading from an old bite site with fever.','The animal is stray, unvaccinated, acting strangely or drooling.','Late rabies signs — fear of water, confusion, spasms — mean it is almost too late: come the same day as the bite.'], title:'Dog Bite (Rabies Risk)', icon:'alert', cat:'bites',
    summary:'Every dog bite can carry rabies, which is almost always fatal once symptoms start — but fully preventable with quick care.',
    redflag:'Come in immediately for every dog, monkey or bat bite or scratch — even small ones. Also if the animal acted strangely, drooled, or is unknown.',
    steps:[
      'Wash the wound at once with plenty of soap and running water for a full 15 minutes. This single step removes most of the virus.',
      'Apply iodine or spirit after washing. Do not close the wound tightly with bandage or stitches at home.',
      'Do not apply pepper, herbs or traditional mixtures to the wound — they do not kill the virus and can worsen infection.',
      'Note the dog: owned or stray, vaccinated or not, and where it is now. If safe, watch the animal for 10 days without killing it.',
      'Come to us the same day for rabies vaccine assessment and tetanus cover. Every hour counts — start vaccines as early as possible.']},
  {id:'fracture', signs:['A snap heard or felt at the moment of a fall, knock or crash.','Swelling with a bent, shortened or deformed limb that cannot be used.','Sharp pain that worsens with the slightest touch or movement.','Numbness, or fingers or toes beyond the injury turning cold, pale or blue.'], title:'Broken Bones, Falls & Sprains', icon:'shieldCheck', cat:'injury',
    summary:'A fall, crash or heavy knock can break or dislocate a bone. Good handling prevents further damage.',
    redflag:'Come in immediately for: a bent or deformed limb, bone showing through skin, numbness or cold or blue fingers or toes beyond the injury, or a head or back injury with weakness or confusion.',
    steps:[
      'Keep the injured part completely still. Do not straighten a bent limb or push a bone back in.',
      'Support it with a splint: a folded newspaper, stick or cardboard tied above and below the break with cloth — firm but not tight.',
      'Cool swelling with a cloth-wrapped cold object for 15 minutes. Remove rings, watches and tight shoes before swelling starts.',
      'For an open wound over the break, cover loosely with a clean cloth. Do not wash deep inside the wound.',
      'Carry — do not walk — the person to care. For back, neck or head injury, keep them flat and still and call us to arrange transport.']},
  {id:'nosebleed', signs:['Blood dripping or flowing from one or both nostrils, often after heat, nose-picking or a knock.','Blood trickling down the back of the throat with a need to spit.','Bleeding that restarts the moment pressure is released too early.','Frequent bleeds, or bleeding with easy bruising elsewhere — tell us.'], title:'Nosebleed', icon:'drop', cat:'injury',
    summary:'Most nosebleeds look scary but stop with simple pressure. Hot dry harmattan air is a common trigger.',
    redflag:'Call us if: bleeding lasts more than 20 minutes despite pressure, both nostrils pour blood, bleeding follows a hard knock to the head, or nosebleeds happen often or with easy bruising.',
    steps:[
      'Sit upright and lean the head slightly forward — never tilt back, so blood does not flow down the throat.',
      'Pinch the soft lower part of the nose shut with thumb and finger, and hold without checking for 15 full minutes by the clock.',
      'Spit out blood in the mouth rather than swallowing; swallowing causes vomiting.',
      'After it stops, rest for an hour: no blowing or picking the nose, no hot food and no heavy lifting for the day.',
      'For frequent bleeds in harmattan, keep the nose moist with a little petroleum jelly and drink enough water daily.']},
  {id:'stroke', signs:['Face: one side droops when smiling. Arm: one arm drifts down when both are raised. Speech: words slur or sound strange.','Sudden vision loss, double vision, or the worst headache of their life.','Sudden dizziness, loss of balance, or one-sided numbness.','Any ONE of these starting suddenly is a stroke until proven otherwise.'], title:'Stroke (FAST)', icon:'clock', cat:'emergency',
    summary:'A burst or blocked vessel in the brain. Treatment in the first hours can save speech, movement and life.',
    redflag:'Call us immediately — every minute counts. Use FAST: Face drooping, Arm weakness, Speech difficulty — Time to call now.',
    steps:[
      'Check FAST: ask them to smile (does one side droop?), raise both arms (does one drift down?), repeat a simple sentence (strange or slurred?). Any one sign is an emergency.',
      'Note the exact time symptoms started and tell us — it decides which hospital treatment is possible.',
      'Lay the person on their side with the head slightly raised if unconscious or vomiting. Loosen tight clothing.',
      'Do not give food, water, aspirin, palm oil or any local mixture. Do not wait to "see if it passes" — go at once.',
      'Keep them calm and still during transport, and call ahead so we prepare before you arrive.']},
  {id:'heartattack', signs:['Pressure, heaviness, squeezing or pain in the centre of the chest lasting more than 5 minutes.','Pain spreading to the arm, neck, jaw, back or stomach.','Cold sweat, nausea or sudden breathlessness with the discomfort.','Unlike sharp pinpoint pain that changes with touch, heart pain feels deep and crushing.'], title:'Heart Attack (Chest Pain)', icon:'heart', cat:'emergency',
    summary:'Crushing chest pain or pressure that may spread to the arm, neck or jaw. Fast hospital care saves heart muscle.',
    redflag:'Call us immediately for: chest pressure, heaviness or pain lasting more than 5 minutes, pain spreading to arm, neck, jaw or back, cold sweat, or sudden breathlessness with chest discomfort.',
    steps:[
      'Stop all activity and sit or lie down at once. Keep the person still and calm — movement strains the heart.',
      'If prescribed, help them take their nitroglycerin or chew 300mg aspirin — unless allergic or told never to take it.',
      'Loosen tight clothing and open windows for air. Do not let them drive themselves to hospital.',
      'If they collapse and stop breathing normally, start CPR and call us immediately.',
      'Note when the pain started and what it feels like, and come to us or the nearest emergency unit without delay.']},
  {id:'anaphylaxis', signs:['Within minutes of a food, drug, insect sting or injection: itching and widespread hives.','Swelling of the lips, tongue, face or eyelids.','Throat tightness, hoarse voice, noisy breathing or wheezing.','Dizziness, fainting or vomiting as blood pressure drops.'], title:'Severe Allergy (Anaphylaxis)', icon:'syringe', cat:'chronic',
    summary:'A sudden severe reaction to food, drugs, insect stings or injections — swelling, hives and breathing trouble that can kill in minutes.',
    redflag:'Call us immediately for: swelling of lips, tongue or face, throat tightness or noisy breathing, dizziness or fainting after a food, drug or sting, or widespread hives with vomiting.',
    steps:[
      'Act fast: if they carry an adrenaline auto-injector (EpiPen), use it at once into the outer thigh — through clothing is fine.',
      'Lay the person flat with legs raised. If vomiting or struggling to breathe, roll them onto their side.',
      'Call us immediately even if they feel better after the injection — a second wave often follows within hours.',
      'Do not give food, water or more drugs by mouth while the reaction continues.',
      'After recovery, come for review: identify the trigger and get an action plan and injector for next time.']},
  {id:'lowsugar', signs:['In a person with diabetes who missed a meal or took insulin or drugs: shaking and sweating.','Sudden hunger, fast heartbeat and pale skin.','Blurred vision, headache and difficulty concentrating or speaking clearly.','Confusion, aggression, drowsiness or fits — give nothing by mouth, call us.'], title:'Low Blood Sugar (Diabetes Emergency)', icon:'pill', cat:'chronic',
    summary:'Too little sugar in the blood — from missed meals, too much insulin or diabetes drugs — causes shaking, sweating and confusion.',
    redflag:'Call us immediately if: the person is confused, aggressive or drowsy, has fits, or is unconscious. Never force food or drink into an unconscious person.',
    steps:[
      'If awake and able to swallow: give fast sugar at once — 3–4 glucose tablets, a small box of juice, or 3 teaspoons of sugar or honey in water.',
      'Recheck after 15 minutes. If still shaky or confused, repeat the fast sugar.',
      'Once recovered, give a longer-lasting snack — bread, groundnuts or a meal — to stop it dropping again.',
      'If drowsy, confused or unconscious: give nothing by mouth. Turn them onto their side and call us immediately.',
      'After any severe episode, come for a review of drugs, meals and sugar targets so it does not happen again.']},
  {id:'ebola', signs:['Sudden high fever with intense weakness, muscle pain, headache and sore throat.','Vomiting and diarrhoea, which may contain blood; stomach pain.','Unexplained bleeding from eyes, nose, gums, or in stool and vomit.','A recent touch of a sick person, their fluids, or a dead body — or deaths around the same time in the community.'], title:'Ebola (Bleeding Fever Signs)', icon:'alert', cat:'fever',
    summary:'A rare but deadly bleeding fever that spreads through blood and body fluids. Early isolation and hospital care save lives.',
    redflag:'Call us immediately — do not travel or wait in crowded places — for: sudden high fever with severe weakness after contact with a sick person or dead body, vomiting or diarrhoea with blood, unexplained bleeding from eyes, nose, gums or stool, or many sudden deaths in the community.',
    steps:[
      'Do not touch the sick person, their bedding, vomit or stool with bare hands. Wear gloves or plastic bags on your hands if you must help.',
      'Keep the sick person apart from others in a separate room. Only one caregiver should go in, wearing gloves and a mask.',
      'Wash hands with soap and water after every contact. Disinfect soiled clothes and surfaces with strong bleach solution (Jik).',
      'Do not wash or touch dead bodies. Call health authorities for safe burial — funerals spread Ebola fast.',
      'Call us immediately for advice and referral to an isolation centre. Survivors need follow-up care — support them without stigma.']},
  {id:'lassafever', signs:['Fever that refuses to break after 2–3 days of full malaria treatment.','Sore throat with white patches, chest pain and persistent vomiting.','Stomach pain, bleeding, or swelling of the face and neck.','Rats entering the house or food store — the classic background clue.'], title:'Lassa Fever', icon:'drop', cat:'fever',
    summary:'A rat-spread fever common in Nigeria, from food contaminated by rat urine or droppings. Early hospital treatment works well.',
    redflag:'Come in quickly for: fever that does not break after 2–3 days of malaria treatment, sore throat with white patches, chest or stomach pain, vomiting, bleeding, or swelling of the face — especially where rats enter the house.',
    steps:[
      'Treat every persistent fever seriously: if fever continues after full malaria treatment, return to care at once and mention rats in the house.',
      'Store food and water in sealed containers, and keep the kitchen and compound clean so rats cannot reach food.',
      'Block rat holes, clear bushes around the house, and dispose of refuse far from the home. Cats help reduce rats.',
      'Avoid drying food openly on the ground along roadsides where rats pass; sun-dry on raised racks and cover it.',
      'Nurses and caregivers: wear gloves with every patient who bleeds or vomits, and isolate suspected cases — Lassa spreads in hospitals too.']},
  {id:'coronavirus', signs:['Fever with a new dry cough, tiredness and body aches.','Loss of taste or smell without a blocked nose.','Sore throat, headache or diarrhoea in the early days.','Warning turn: breathlessness, chest pressure or confusion days into the illness — call us.'], title:'Coronavirus (COVID-19)', icon:'lungs', cat:'fever',
    summary:'A contagious illness that spreads through coughs, sneezes and close contact. Most cases are mild, but some need oxygen urgently.',
    redflag:'Call us immediately for: difficulty breathing or shortness of breath, chest pain or pressure, confusion, lips turning blue, or oxygen level below 94% if you have a meter.',
    steps:[
      'Test early when fever, cough, loss of taste or smell, or body pains appear — use a rapid test or come to the clinic.',
      'Isolate at home for at least 5 days: separate room, mask around others, no visitors, and good airflow through windows.',
      'Treat symptoms: rest, plenty of fluids, and paracetamol for fever and pains. Antibiotics do not treat viruses — do not demand them.',
      'Watch breathing closely in older people and those with hypertension, diabetes or asthma. Worsening breathlessness needs hospital oxygen.',
      'Prevent spread: wash hands often, wear masks in crowded places, keep vaccines up to date, and ventilate rooms.']},
  {id:'mpox', signs:['Fever and headache first, with swollen glands in the neck or groin.','A rash that becomes raised bumps, then blisters with pus, then scabs — often starting on the face.','Muscle and back pain with deep tiredness.','Sores in the mouth, eyes or private parts that make eating or urinating painful.'], title:'Mpox (Monkeypox)', icon:'shieldCheck', cat:'fever',
    summary:'A rash illness with fever and swollen glands that spreads through close skin contact. Most people recover, but sores need care.',
    redflag:'Come in for: a new rash with fever and swollen glands, painful sores in the mouth, eyes or private parts, sores that look infected (yellow crust, spreading redness), or rash in a pregnant woman or small child.',
    steps:[
      'Do not scratch or burst the sores. Keep them clean with soap and water, and cover them loosely to avoid spreading.',
      'Isolate from others until all scabs fall off and fresh skin forms — avoid skin contact, shared bedding and sexual contact.',
      'Fever and pain: rest, fluids and paracetamol. Watch children closely — they can dehydrate faster.',
      'Wash hands often and wash clothes and bedding separately in hot water. Wear gloves when handling used linen.',
      'Come to us for review: we confirm the diagnosis, treat infected sores, and advise when it is safe to mix with others again.']}
];

/* First-aid browse categories (labels via t('fa.cat.<id>')). */
const FA_CATS = ['all','fever','breathing','injury','bites','stomach','emergency','chronic'];

const FAQS = [
  {q:'Do I need an appointment to be seen?', a:'No, we are open 24/7 and walk-ins are always welcome, especially for emergencies. Booking an appointment simply helps us prepare for you in advance.'},
  {q:'What should I bring to an antenatal or general consultation visit?', a:'Bring any previous medical or antenatal records you have, a valid ID, and a list of any medications you are currently taking.'},
  {q:'Do you accept walk-in emergencies at night?', a:'Yes. Emergency Services run 24 hours a day, every day of the year. Call or WhatsApp us on your way so we can be ready.'},
  {q:'Is my information kept confidential?', a:'Yes. All consultations, test results and family planning discussions are kept strictly confidential between you and our clinical team.'},
  {q:'Can I reach the clinic on WhatsApp for non-emergency questions?', a:'Yes, use the WhatsApp button anywhere on this site for questions, feedback or to plan a visit. For emergencies, please call directly as well.'}
];

/* ============ HELPERS ============ */
function waLink(number, text){ return `https://wa.me/${number}?text=${encodeURIComponent(text)}`; }
const WA_NUM = '2347062019538';
function esc(s){ return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
