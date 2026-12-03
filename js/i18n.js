/* i18n.js — full Hausa + Pidgin translations. Loaded after data.js, before script.js.
   Extends I18N with full-site keys and provides localized data getters. */
(function(){
if(typeof I18N==='undefined') return;

// ---- UI STRINGS ----
const UI_HA = {
'nav.outreach':'Tallafawa','nav.faq':'Tambayoyi','util.rural':'Samun karkara:','util.lang':'Harshe','util.low':'Ƙarancin data:','util.big':'Babban rubutu:','util.outreach':'Jadawalin tallafi',
'hero.trust1':'Ma’aikata masu kwarewa da kulawa','hero.trust2':'Wuri mai tsabta da aminci','hero.trust3':'Kayan aiki na zamani','hero.trust4':'Hidima mai kyau','hero.trust5':'Lafiyarka, burinmu',
'hero.slide1.alt':'Haihuwa cikin aminci — ungozoma tare da uwa da jariri','hero.slide2.alt':'Asibitin unguwa — iyalai suna shiga asibitinmu mai maraba','hero.slide3.alt':'Kariya ga yara — allurar rigakafi a kan cinyar uwa','hero.slide4.alt':'Kulawa a al’umma — awo, allura da wayar da kai','hero.cap1':'Haihuwa cikin aminci, dare da rana','hero.cap2':'Asibitin unguwa — zuciyar karkara, kulawar zamani','hero.cap3':'Kowane allura, akan lokaci','hero.cap4':'Muna zuwa al’umma','hero.pause':'Dakatar da hotuna','hero.play':'Ci gaba da hotuna',
'home.serv.kicker':'AYYUKANMU','home.serv.title':'Cikakkiyar kulawa, a wuri ɗaya.',
'home.serv.learn':'Ƙarin bayani',
'home.hub.m1t':'Cibiyar Ciki da Haihuwa','home.hub.m1d':'Ƙididdigar ranar haihuwa, jadawalin zuwa asibiti sau 8, taimako kan kuɗin haihuwa, da alamun haɗari — a saukake.',
'home.hub.m1go':'Buɗe cibiyar mata','home.hub.c1t':'Cibiyar Lafiyar Yara da Alluran Rigakafi','home.hub.c1d':'Duba ranakun allura daga ranar haihuwa, alamun haɗari ga jariri, shawara kan girma da abinci.',
'home.hub.c1go':'Buɗe cibiyar yara',
'home.fa.kicker':'JAGORAN AGAJI','home.gal.kicker':'A HOTUNA','home.gal.title':'Kulawa da za ka iya gani.','home.fa.title':'Ka san abin yi, kafin ka iso gare mu.',
'home.fa.desc':'A cikin gaggawar lafiya, mintuna na farko suna da muhimmanci. Jagoranmu kyauta yana nuna matakai masu sauki don shaƙewa, zubar jini, ƙonewa, farfadiya, gaggawar ciki da ƙari — yayin da kake zuwa gare mu.',
'home.fa.open':'Buɗe Jagoran Agaji','home.fa.disclaimer':'Wannan ba ya maye gurbin kulawar gaggawa ba.',
'home.fa.disclaimer2':'Kira ko WhatsApp gare mu koyaushe — ko sabis na gaggawa mafi kusa — don wani abu mai tsanani, kuma fara agaji yayin da ake zuwa.',
'home.visit.kicker':'ZO MU','home.visit.title':'Tuntube mu ta hanyar da ta fi sauƙi gare ka.',
'home.visit.desc':'Kira, WhatsApp, ko zo kai tsaye — Mission City, Auta-Balefi, Karu LGA, Nasarawa State. Muna buɗe kowane awa, kowace rana.',
'home.visit.wa':'WhatsApp gare mu','home.visit.why':'Me yasa iyalai suka zaɓi Ahu-Osose',
'home.visit.w1t':'Kulawa dare da rana','home.visit.w1d':'Sabis na gaggawa ba ya rufewa, dare ko rana.',
'home.visit.w2t':'Ƙungiya mai kulawa da kwarewa','home.visit.w2d':'Ana kula da kowane mara lafiya kamar iyali.',
'home.visit.w3t':'Kayan aiki na zamani da tsabta','home.visit.w3d':'Kayan aiki abin dogaro don ingantaccen bincike da kulawa.',
'crumb.home':'Gida','about.title':'Kulawa daga tushen al’umma.','about.lead':'An gina Asibitin Ahu-Osose akan ra’ayi ɗaya: ingantaccen kulawa ya kamata ya zama na kusa, a samu a kowane lokaci, kuma a mutunta kowane iyali da ya zo.',
'about.mission':'Manufarmu','about.mission.t':'Bayar da kulawa mai inganci ga iyalai a Karu da kewaye — haɗa ƙa’idojin zamani da dumi da amincin al’umma, musamman ga mata, yara, da karkara.',
'about.values':'Dabi’unmu','about.v1':'Kulawa — ana kula da kowane mara lafiya da hankali da mutunci.','about.v2':'Tausayi — muna sauraro da farko, muna kula da mutum, ba cuta kaɗai ba.','about.v3':'Al’umma — muna nan don iyalai da ke kewaye da mu, kowane awa kowace rana.','about.v4':'Aminci — kayan aiki masu tsabta, bayyananniyar yarda, da bayanan sirri ga kowace uwa da yaro.',
'about.protect':'Yadda muke kare mata da yara','about.p1':'Shirin ɗakin haihuwa 24/7 da tantance gaggawa — gaggawa na gaba.','about.p2':'Shawarwari sirri kan ciki, tsarin iyali, da matasa.','about.p3':'Sakamakon gwaji a rana ɗaya a saukake, da rubutaccen bayani da za ka ajiye.',
'about.reg':'Rajista da ƙa’idoji','about.cert':'Takardun shaida suna nan a wurin karɓa. Ana kula da bayanan marasa lafiya ƙarƙashin Dokar Kare Bayanai ta Najeriya. Duba',
'about.feesbox.t':'Kudade da inshora','about.feesbox.d':'Muna wallafa farashin jagora kuma muna tabbatar da kowane lissafi a rubuce kafin kulawa ba ta gaggawa ba.','about.feesbox.b':'Duba kudade da inshorar da aka karɓa',
'about.pending':'Za a ƙara','about.verified':'An tabbatar',
'servlist.title':'Ayyukanmu','servlist.lead':'Daga ziyarar ciki ta farko zuwa kulawar gaggawa dare da rana, ƙungiyarmu tana tallafa wa iyalinka a kowane mataki.',
'svc.who':'Wannan don wa?','svc.expect':'Abin da za ka samu','svc.know':'Abin sani','svc.plan':'Shirya ciki?','svc.plan.d':'Yi amfani da ƙididdigar ranar haihuwa da jadawalin zuwa.','svc.plan.b':'Buɗe Cibiyar Mata','svc.vax':'Duba ranakun allura','svc.vax.d':'Shigar da ranar haihuwar yaro don cikakken jerin EPI.','svc.vax.b':'Buɗe Cibiyar Yara',
'svc.ready':'Shirya don zuwa?','svc.ready.d':'Yi alƙawari don mu shirya gare ka, ko zo kai tsaye — muna buɗe 24/7.','svc.book':'Yi alƙawarin wannan hidima','svc.ask':'Tambaye mu a WhatsApp','svc.other':'Wasu ayyuka',
'team.title':'Haɗu da waɗanda ke kula da kai','team.lead':'Ana wallafa sunaye, hotuna, da lambobin rajista da yardar ma’aikata. Matsayi da tsaro a ƙasa suna nuna wanda ke kula da kai yau.',
'team.safety.t':'Amincinka yana hannunmu 24/7','team.safety.d':'Likita, ma’aikaciyar jinya/ungozoma, da dakin gwaji suna bakin aiki kowane lokaci. Tambaya a wurin karɓa don jadawalin aiki da takardun lasisi.',
'fa.title':'Jagoran Agaji','fa.lead':'Matakai masu sauki don gaggawa gama gari — don ka san abin yi a mintuna na farko.',
'fa.always':'Kira neman taimako da farko koyaushe.','fa.always.d':'Wannan jagora yana tallafa maka har kulawa ta iso — bai maye gurbin ta ba. Don wani abu mai tsanani, kira ko WhatsApp gare mu, ko sabis na gaggawa mafi kusa, nan da nan.',
'fa.when':'Yaushe za a kira mu nan da nan','fa.steps':'Matakan da za a ɗauka','fa.need':'Kana bukatar mu yanzu?','fa.need.d':'Kira ko WhatsApp yayin da ka fara agaji — kowane daƙiƙa na da amfani.','fa.back':'Koma Jagoran Agaji','fa.whats':'WhatsApp gare mu yanzu',
'appt.title':'Yi alƙawari','appt.lead':'Zaɓi rana da lokacin da ya dace maka. Don gaggawa, kar a jira alƙawari — kira ko WhatsApp gare mu nan da nan.',
'appt.step1':'1. Zaɓi rana','appt.step2':'2. Bayananka','appt.svc':'Hidimar da ake buƙata','appt.sel':'Zaɓi hidima','appt.name':'Cikakken suna','appt.phone':'Lambar waya','appt.notes':'Wani abu da ya kamata mu sani? (na zaɓi)','appt.notes.ph':'Misali: ziyara ta farko, alamomi, likitan da aka fi so...',
'appt.confirm':'Tabbatar da buƙatar alƙawari','appt.subnote':'Mika wa yana aika buƙatarka kai tsaye zuwa WhatsApp don ƙungiyarmu ta tabbatar da ita tare da kai.',
'appt.time':'Lokacin da aka fi so','appt.emg.note':'Ana ganin gaggawa nan da nan, kowane lokaci — ba sai ka jira lokaci ba.',
'appt.alert.date':'Don Allah zaɓi rana a kalanda.','appt.done':'Kusan ka gama — aika buƙatarka','appt.done.d':'Matsa ƙasa don aika waɗannan bayanai zuwa WhatsApp. Ƙungiyarmu za ta tabbatar da alƙawari tare da kai. Ba da data? Yi amfani da SMS.','appt.wa':'Aika ta WhatsApp','appt.sms':'Aika ta SMS (ba sai data ba)',
'contact.title':'Tuntuɓe mu','contact.lead':'Tambayoyi, ra’ayi, ko shirin ziyara — tuntube mu ta hanyar da ta fi sauƙi gare ka.',
'contact.call':'Kira mu','contact.wa':'WhatsApp','contact.wa.d':'Hanya mafi sauri don isa gare mu — matsa don tattaunawa.','contact.email':'Imel gare mu','contact.email.d':'Amsa cikin ranar aiki ɗaya','contact.telegram':'Telegram','contact.soon':'Nan ba da jimawa ba','contact.visit':'Zo gare mu',
'contact.form.t':'Aika mana saƙo','contact.subj':'Game da me?','contact.opt':'Zaɓi ɗaya','contact.opt1':'Tambaya gaba ɗaya','contact.opt2':'Ra’ayi ko ƙorafi','contact.opt3':'Tambaya kan alƙawari','contact.opt4':'Gaggawa — kira maimakon haka',
'contact.name':'Cikakken suna','contact.phone':'Lambar waya','contact.msg':'Saƙonka','contact.send':'Aika saƙo','contact.one':'Akwai mataki ɗaya',
'contact.one.d':'Aika wannan saƙo kai tsaye zuwa WhatsApp don ƙungiyarmu ta gani nan da nan. Ba da data? Yi amfani da SMS.',
'contact.hours.t':'Lokacin buɗewa','contact.hours.d':'Muna buɗe awa 24, kwana 7 — har da hutun jama’a. Kulawar gaggawa ba ta tsayawa.',
'contact.before.t':'Kafin ka rubuto','contact.before.d':'Don wani abu na gaggawa, kira ko WhatsApp kai tsaye maimakon jiran amsa a nan — ya fi sauri kuma za a ɗauka nan da nan.',
'contact.priv.t':'Sirrin ka na da muhimmanci','contact.priv.d':'Duk abin da ka raba da mu sirri ne. Karanta',
'faq.title':'Tambayoyin da ake yawan yi',
'fees.title':'Kudade bayyanannu. Babu mamaki.','fees.lead':'Farashin jagora a ƙasa. Ana tabbatar da farashi na ƙarshe a rubuce kafin magani. Tuntube mu a WhatsApp don ainihin ƙididdiga don ziyararka ko haihuwa.',
'fees.emg.t':'Gaggawa da farko, takarda daga baya','fees.emg.d':'Ana ganin gaggawa da na haihuwa nan da nan, dare ko rana. Ana daidaita lissafi bayan an tabbatar da lafiya.',
'fees.note':'Farashi na canzawa da kayayyaki da ƙa’idojin HMO. Koyaushe tabbatar da ƙididdigarka a','fees.or':'ko a wurin karɓa.',
'fees.ins':'Inshora da NHIA','fees.selfpay':'Ba inshora? Barka da zuwa. Marasa inshora suna samun ƙididdiga a rubuce kafin kulawa ba ta gaggawa ba.',
'fees.confirm':'Tabbatar da inshora a WhatsApp','fees.book':'Yi alƙawarin ziyara','fees.bill':'Tuntuɓa don lissafi',
'mat.title':'Ciki mai aminci, haihuwa mai aminci.','mat.lead':'Ziyarar ciki, shirin haihuwa, da bin diddigi bayan haihuwa — ga sababbin uwaye da ƙwararru.',
'mat.book':'Yi alƙawarin ciki','mat.fees':'Kudaden haihuwa',
'mat.edd':'Ƙididdigar ranar haihuwa','mat.lmp':'Ranar farko ta haila ta ƙarshe (LMP)','mat.hint':'EDD = LMP + kwana 280. Zo da LMP ga kowace ziyara.',
'mat.enter':'Shigar da LMP don ganin ranar haihuwa da wace ziyara za a yi.','mat.anc':'Ziyarar ciki 8 (WHO)','mat.plan.t':'Shirin haihuwa','mat.plan.d':'Sami ƙididdigarka da wuri don babu mamaki a mako 34–36.',
'mat.plan.1':'Kudin haihuwa ta al’ada — ana faɗi kafin ranar haihuwa','mat.plan.2':'Ciki + haihuwa tare — ana faɗi a ziyarar rajista','mat.plan.3':'Bincike bayan haihuwa ga uwa + jariri — mako 1–6',
'mat.quote':'Sami ƙididdigar haihuwa','mat.aboutanc':'Game da kulawar ciki',
'mat.danger.t':'Alamun haɗarin ciki — zo yanzu','mat.danger.d':'Zubar jini mai yawa, ciwon kai mai tsanani da matsalar gani, farfadiya, ciwon ciki mai tsanani, ruwan ciki ya karye da wuri, jariri ya daina motsi, zazzabi mai zafi bayan haihuwa.',
'child.title':'Kowane allura. Kowane mataki.','child.lead':'Rigakafi akan jadawalin ƙasa, duba girma, da kulawa mai sauri idan yaro ba shi da lafiya — zo da katin rigakafi kowane lokaci.',
'child.book':'Yi alƙawarin yaro','child.imm':'Hidimar rigakafi','child.vax.t':'Duba ranakun allura','child.dob':'Ranar haihuwar yaro','child.hint':'Muna amfani da tazarar EPI ta Najeriya. Katin da ke asibiti ne ya fi tabbata.',
'child.free':'Alluran EPI na yau da kullum kyauta ne — zo da kati. An rasa allura? Muna cim ma cikin aminci; tuntube mu.',
'child.danger.t':'Alamun haɗari ga jariri — zo yanzu','child.growth.t':'Girma, abinci da ci gaba','child.growth.d':'Tambaya a kowace ziyara game da duba nauyi, shayarwa, abincin gida mai gina jiki, tsutsotsi, da gwajin sickle-cell/genotype. Zo da nauyin da ya gabata don mu zana jadawali.',
'child.nut':'Tambaya kan abinci','child.confirm':'Tabbatar da allura a WhatsApp','child.enter':'Shigar da ranar haihuwa don jerin ranaku.',
'out.title':'Muna zuwa al’ummarka.','out.lead':'Ranaku na mako a asibiti da ziyarar ƙauyuka. Ba da data? Yi amfani da SMS — yana aiki a kowace waya.',
'out.nodata.t':'Ba intanet, babu matsala','out.note':'Ranakun na canzawa lokacin gaggawa ko yaƙin rigakafi. Tabbatar ta SMS/WhatsApp kafin tafiya mai nisa.',
'out.rem.t':'Tunatar da ni ta SMS / WhatsApp','out.rem.d':'Matsa ɗaya yana ƙirƙirar saƙo — kawai matsa aika a wayarka.','out.wa':'Tunatarwa ta WhatsApp','out.sms':'Tunatarwa ta SMS (ba sai data ba)','out.help':'SMS HELP don gaggawa',
'priv.title':'Manufar Sirri','terms.title':'Sharuɗɗan Amfani','misc.other':'Wasu ayyuka','misc.ready.visit':'Shirya don ziyara?','misc.emg.skip':'Tsallake yin alƙawari —',
'misc.callnow':'kira mu yanzu','misc.or.open':'ko buɗe','misc.back':'Koma',
};

const UI_PCM = {
'nav.outreach':'Outreach','nav.faq':'FAQs','util.rural':'Rural access:','util.lang':'Language','util.low':'Low-data:','util.big':'Big text:','util.outreach':'Outreach schedule',
'hero.trust1':'Staff wey sabi and dey care','hero.trust2':'Clean and safe place','hero.trust3':'Modern equipment','hero.trust4':'Friendly service','hero.trust5':'Your health na our priority',
'hero.slide1.alt':'Safe birth — midwife with mama and newborn for our ward','hero.slide2.alt':'Our area clinic — families dey enter our welcoming clinic','hero.slide3.alt':'Protection for pikin — nurse dey vaccinate pikin for mama lap','hero.slide4.alt':'Care for community — check-up and health talk for street','hero.cap1':'Safe birth, day and night','hero.cap2':'Your area clinic — village heart, modern care','hero.cap3':'Every vaccine, on time','hero.cap4':'We dey come meet community','hero.pause':'Pause pictures','hero.play':'Play pictures',
'home.serv.kicker':'OUR SERVICES','home.serv.title':'Complete care, under one roof.',
'home.serv.learn':'Learn more',
'home.hub.m1t':'Belle & Delivery Hub','home.hub.m1d':'Due-date calculator, 8 antenatal visits, delivery-price help, and danger signs — for clear understanding.',
'home.hub.m1go':'Open maternity hub','home.hub.c1t':'Pikin Health & Vaccine Hub','home.hub.c1d':'Check vaccine dates from birth date, newborn danger signs, growth and food advice.',
'home.hub.c1go':'Open pikin hub',
'home.fa.kicker':'FIRST AID GUIDE','home.gal.kicker':'FOR PICTURES','home.gal.title':'Care wey you fit see.','home.fa.title':'Know wetin to do, before you reach us.',
'home.fa.desc':'For health emergency, first minutes na im matter pass. Our free Guide go show you simple steps for choking, bleeding, burns, fits, belle emergency and more — while you dey come meet us.',
'home.fa.open':'Open First Aid Guide','home.fa.disclaimer':'This one no replace emergency care.',
'home.fa.disclaimer2':'Always call or WhatsApp us — or the nearest emergency service — for anything serious, and start first aid as help dey come.',
'home.visit.kicker':'VISIT US','home.visit.title':'Reach us any way wey easy for you.',
'home.visit.desc':'Call, WhatsApp, or just waka enter — Mission City, Auta-Balefi, Karu LGA, Nasarawa State. We open every hour every day.',
'home.visit.wa':'WhatsApp us','home.visit.why':'Why families choose Ahu-Osose',
'home.visit.w1t':'Care round di clock','home.visit.w1d':'Emergency service no dey close, night or day.',
'home.visit.w2t':'Team wey dey care and sabi work','home.visit.w2d':'We go treat every patient like family.',
'home.visit.w3t':'Modern, clean place','home.visit.w3d':'Correct equipment for correct diagnosis and care.',
'crumb.home':'Home','about.title':'Care wey get community root.','about.lead':'We build Ahu-Osose Clinic on top one idea: say quality healthcare suppose feel personal, dey available anytime e needed, and treat every family wey enter our door with dignity.',
'about.mission':'Our mission','about.mission.t':'To give correct primary and maternity healthcare to families for Karu LGA and beyond — mix modern standard with community warmth, with special care for women, pikin, and village families.',
'about.values':'Our values','about.v1':'Care — we go attend to every patient with respect.','about.v2':'Compassion — we dey listen first, we treat person, no be only sickness.','about.v3':'Community — we dey for families around us, every hour every day.','about.v4':'Safety — clean equipment, clear permission, and private record for every mama and pikin.',
'about.protect':'How we dey protect mama and pikin','about.p1':'24/7 delivery-room ready and emergency check — emergency go enter first.','about.p2':'Private antenatal, family planning, and young people talk.','about.p3':'Same-day lab result wey we go explain for plain language, with paper wey you go keep.',
'about.reg':'Registration & standards','about.cert':'Certificates dey for reception. We dey handle patient data under Nigeria Data Protection Act. See our',
'about.feesbox.t':'Fees & insurance','about.feesbox.d':'We dey publish guide price and we go confirm every bill for paper before care wey no be emergency.','about.feesbox.b':'See fees & insurance wey we accept',
'about.pending':'To be added','about.verified':'Verified',
'servlist.title':'Our services','servlist.lead':'From first belle visit to emergency care wey dey run 24/7, our team go support your family for every stage.',
'svc.who':'Who e be for','svc.expect':'Wetin to expect','svc.know':'Good to know','svc.plan':'You dey plan belle?','svc.plan.d':'Use Maternity Hub due-date calculator and visit list.','svc.plan.b':'Open Maternity Hub','svc.vax':'Check vaccine dates','svc.vax.d':'Put pikin birth date for full EPI list.','svc.vax.b':'Open Pikin Hub',
'svc.ready':'Ready to visit?','svc.ready.d':'Book ahead make we prepare for you, or just waka enter — we open 24/7.','svc.book':'Book this service','svc.ask':'Ask us for WhatsApp','svc.other':'Other services',
'team.title':'Meet people wey dey care for you','team.lead':'We dey publish names, photos, and council numbers with staff permission. Role and cover below show who dey look after you today.',
'team.safety.t':'Your safety dey covered 24/7','team.safety.d':'Doctor, nurse/midwife, and lab dey cover every shift. Ask for duty list and licence paper for reception.',
'fa.title':'First Aid Guide','fa.lead':'Clear, simple steps for common emergency — so you go know wetin to do for first minutes.',
'fa.always':'Always call for help first.','fa.always.d':'This guide go support you till professional care land — e no replace am. For anything serious, call or WhatsApp us, or nearest emergency service, sharp-sharp.',
'fa.when':'When to call us sharp-sharp','fa.steps':'Steps to take','fa.need':'You need us now?','fa.need.d':'Call or WhatsApp us as you dey start first aid — every second dey help.','fa.back':'Back to First Aid Guide','fa.whats':'WhatsApp us now',
'appt.title':'Book appointment','appt.lead':'Pick date and time wey good for you. For emergency, abeg no wait for appointment — call or WhatsApp us now-now.',
'appt.step1':'1. Choose date','appt.step2':'2. Your details','appt.svc':'Service wey you need','appt.sel':'Select service','appt.name':'Full name','appt.phone':'Phone number','appt.notes':'Anything we suppose know? (optional)','appt.notes.ph':'E.g. first visit, wetin you dey feel, doctor wey you like...',
'appt.confirm':'Confirm appointment request','appt.subnote':'To submit go send your request straight to our WhatsApp line make our team confirm am with you.',
'appt.time':'Time wey you like','appt.emg.note':'We dey see emergency now-now, anytime — no need to wait for slot.',
'appt.alert.date':'Abeg choose date for calendar.','appt.done':'E remain small — send your request','appt.done.d':'Tap below to send the details to our WhatsApp line. Our team go confirm your appointment. No data? Use SMS.','appt.wa':'Send via WhatsApp','appt.sms':'Send via SMS (no data needed)',
'contact.title':'Get in touch','contact.lead':'Questions, feedback, or to plan visit — reach us anyhow wey easy for you.',
'contact.call':'Call us','contact.wa':'WhatsApp','contact.wa.d':'Fastest way to reach us — tap to chat.','contact.email':'Email us','contact.email.d':'We go reply inside one working day','contact.telegram':'Telegram','contact.soon':'Coming soon','contact.visit':'Visit us',
'contact.form.t':'Send us message','contact.subj':'Wetin e be about?','contact.opt':'Select one','contact.opt1':'General question','contact.opt2':'Feedback or complain','contact.opt3':'Appointment question','contact.opt4':'Emergency — abeg call instead',
'contact.name':'Full name','contact.phone':'Phone number','contact.msg':'Your message','contact.send':'Send message','contact.one':'One tap remain',
'contact.one.d':'Send this message straight to our WhatsApp line make our team see am now. No data? Use SMS.',
'contact.hours.t':'Opening hours','contact.hours.d':'We open 24 hours, 7 days — including public holiday. Emergency care no dey stop.',
'contact.before.t':'Before you write','contact.before.d':'For anything urgent, call or WhatsApp us direct instead of to wait reply here — e faster and person go pick sharp.',
'contact.priv.t':'Your privacy matter','contact.priv.d':'Anything you share with us na secret. Read our',
'faq.title':'Questions wey people dey ask',
'fees.title':'Clear price. No story.','fees.lead':'Guide price dey below. We go confirm final cost for paper before treatment. Message us for WhatsApp for correct quote for your visit or delivery.',
'fees.emg.t':'Emergency first, paper later','fees.emg.d':'Urgent and belle emergency we go see am now-now, night or day. Bill go settle after we don stable you.',
'fees.note':'Price dey change with market and HMO rule. Always confirm your own quote for','fees.or':'or for reception.',
'fees.ins':'Insurance & NHIA','fees.selfpay':'No insurance? You dey welcome. People wey dey pay themselves go get paper quote before care wey no be emergency.',
'fees.confirm':'Confirm cover for WhatsApp','fees.book':'Book visit','fees.bill':'Contact for billing',
'mat.title':'Safe belle, safe delivery.','mat.lead':'Antenatal visits, delivery plan, and check after born — for new mama and mama wey don born before.',
'mat.book':'Book antenatal visit','mat.fees':'Delivery package & price',
'mat.edd':'Due-date calculator','mat.lmp':'First day of last period (LMP)','mat.hint':'EDD na LMP + 280 days. Carry LMP come every antenatal visit.',
'mat.enter':'Put your LMP to see due date and which visit to book next.','mat.anc':'Your 8 antenatal visits (WHO)','mat.plan.t':'Delivery plan','mat.plan.d':'Collect your own quote early make nothing surprise you for week 34–36.',
'mat.plan.1':'Normal delivery package — quote before due date','mat.plan.2':'Antenatal + delivery together — quote for booking visit','mat.plan.3':'Check after born for mama + pikin — week 1–6',
'mat.quote':'Get delivery quote','mat.aboutanc':'About antenatal care',
'mat.danger.t':'Belle danger signs — come now','mat.danger.d':'Heavy bleeding, serious headache with eye problem, fits, serious belle pain, water break early, pikin stop to move, high fever after delivery.',
'child.title':'Every vaccine. Every milestone.','child.lead':'Vaccine for national schedule, growth check, and fast care when pikin sick — carry vaccine card every time.',
'child.book':'Book pikin visit','child.imm':'Vaccine service','child.vax.t':'Vaccine date checker','child.dob':'Pikin date of birth','child.hint':'We dey use Nigeria EPI spacing. Card for clinic na final record.',
'child.free':'Normal EPI vaccine na free — carry card. Miss dose? We go catch up safely; message us.',
'child.danger.t':'Newborn danger signs — come now','child.growth.t':'Growth, food & development','child.growth.d':'Ask for every visit about weight check, breast milk, correct local food, worm medicine, and sickle-cell/genotype test. Carry old weight make we plot am.',
'child.nut':'Ask about food','child.confirm':'Confirm vaccine for WhatsApp','child.enter':'Put date of birth to list dates.',
'out.title':'We dey come your community.','out.lead':'Weekly clinic days plus village visits. No data? Use SMS — e dey work for any phone.',
'out.nodata.t':'No internet, no wahala','out.note':'Dates fit change for emergency or campaign. Confirm with SMS/WhatsApp before you travel far.',
'out.rem.t':'Remind me with SMS / WhatsApp','out.rem.d':'One tap go create message — just press send for your phone.','out.wa':'WhatsApp reminder','out.sms':'SMS reminder (no data needed)','out.help':'SMS HELP for emergency',
'priv.title':'Privacy Policy','terms.title':'Terms of Use','misc.other':'Other services','misc.ready.visit':'Ready to visit?','misc.emg.skip':'Skip booking —',
'misc.callnow':'call us now','misc.or.open':'or open','misc.back':'Back',
};

I18N.ha = Object.assign({}, I18N.en, UI_HA);
I18N.ha['priv.b1'] = 'Asibitin Ahu-Osose ya kuduri aniyar kare sirrin kowane mara lafiya da mai ziyartar shafin, bisa Dokar Kare Bayanai ta Najeriya (NDPA).';
I18N.ha['priv.b2'] = 'Bayanan da ka bayar ta fom — suna, lambar waya, da saƙo — ana amfani da su ne kawai don amsa maka da shirin ziyararka.';
I18N.ha['priv.b3'] = 'Fom ɗin yana buɗe saƙon WhatsApp/kira don isar da buƙatarka kai tsaye ga ƙungiyarmu. Ba mu sayarwa ko raba bayanka ga wasu ba.';
I18N.ha['priv.b4'] = 'Bayanan asibiti da aka tattara yayin ziyara ana ajiye su amintacce kuma sirri ne, ana bayyana su ne kawai da yardarka ko idan doka ta buƙata.';
I18N.ha['terms.b1'] = 'Wannan shafin yana bayar da bayani game da Asibitin Ahu-Osose da ayyukanta. Yana taimaka maka ka san asibiti kuma ka tuntube mu — bai maye gurbin ganin likita kai tsaye ba.';
I18N.ha['terms.b2'] = 'Jagoran Agaji yana bayar da bayanan agaji na gaba ɗaya don ilimantarwa. Bai maye gurbin kulawar likita, bincike, ko magani ba. Nemi kulawar gaggawa don lamari mai tsanani.';
I18N.ha['terms.b3'] = 'Mika buƙatar alƙawari ta shafin yana aika saƙo ga ƙungiyarmu ta WhatsApp; ba a tabbatar ba sai ma’aikatanmu sun amsa kai tsaye.';
I18N.ha['mat.msg.future'] = 'Wannan LMP na gaba — duba ranar.';
I18N.ha['mat.msg.over'] = 'An riga an wuce ranar haihuwa. Idan ka haihu, yi alƙawarin bincike bayan haihuwa gare ku da jariri.';
I18N.ha['mat.msg.due'] = 'Ranar haihuwa';
I18N.ha['mat.msg.send'] = 'Aika ranaku a WhatsApp';
I18N.pcm = Object.assign({}, I18N.en, UI_PCM);
I18N.pcm['priv.b1'] = 'Ahu-Osose Clinic don promise to protect privacy of every patient and website visitor, under Nigeria Data Protection Act (NDPA).';
I18N.pcm['priv.b2'] = 'Info wey you give for form — name, phone number, and message — na only to answer you and prepare for your visit.';
I18N.pcm['priv.b3'] = 'Form dey open WhatsApp/call message so your request go reach our team direct. We no dey sell or share your info with third party.';
I18N.pcm['priv.b4'] = 'Hospital record wey we collect for visit dey secure and secret, we go share am only with your permission or as law talk.';
I18N.pcm['terms.b1'] = 'This website dey give general info about Ahu-Osose Clinic and services. E dey help you know our clinic and reach us — e no be to replace to see doctor face-to-face.';
I18N.pcm['terms.b2'] = 'First Aid Guide dey give general first-aid info for teaching. E no replace doctor care, diagnosis, or treatment. Find emergency care for serious matter.';
I18N.pcm['terms.b3'] = 'To submit appointment request for website na to send message to our team via WhatsApp; e never confirm until our staff answer you direct.';
I18N.pcm['mat.msg.future'] = 'That LMP dey for future — check date.';
I18N.pcm['mat.msg.over'] = 'Due date don pass. If you don born, book after-born check for you and baby.';
I18N.pcm['mat.msg.due'] = 'Due date';
I18N.pcm['mat.msg.send'] = 'Send dates for WhatsApp';
Object.assign(I18N.en, {
'admin.title':'Staff — request queue','admin.lead':'Saved on this device. Confirm by WhatsApp/SMS, then mark status here. For real multi-device use, connect a backend endpoint.',
'admin.pin.t':'Enter staff PIN','admin.pin.ph':'PIN (default 1234 — change it in data.js)','admin.open':'Open queue','admin.wrong':'Wrong PIN — try again.',
'admin.pending':'Pending','admin.confirmed':'Confirmed','admin.cancelled':'Cancelled','admin.all':'All',
'admin.empty':'No saved requests yet on this device. New bookings and messages will appear here.',
'admin.export':'Export CSV','admin.clear':'Clear saved','admin.confirm':'Confirm','admin.cancel':'Cancel','admin.reopen':'Reopen',
'admin.bookings':'Bookings','admin.messages':'Messages','admin.ref':'Ref','admin.when':'When','admin.who':'Who','admin.detail':'Detail',
'admin.saved':'Saved locally','admin.synced':'Sent to backend','admin.savefail':'Saved on device (backend not reachable)',
'pay.t':'Pay / deposit','pay.d':'Pay online or transfer to the clinic account. Bring your receipt or reference to your visit.',
'pay.online':'Pay online','pay.transfer':'Bank transfer','pay.ask':'Ask for payment link on WhatsApp'
});
/* ---- English base (default language): full-site UI strings.
   data.js ships only the core en keys; everything below completes
   English so t() never falls back to raw keys. */
Object.assign(I18N.en, {
'nav.outreach':'Outreach','nav.faq':'FAQs','util.rural':'Rural access:','util.lang':'Language','util.low':'Low-data:','util.big':'Large text:','util.outreach':'Outreach schedule',
'hero.trust1':'Experienced & caring staff','hero.trust2':'Safe, clean environment','hero.trust3':'Modern equipment','hero.trust4':'Friendly service','hero.trust5':'Your health, our priority',
'hero.slide1.alt':'Safe birth at Ahu-Osose — midwife with mother and newborn in our maternity ward','hero.slide2.alt':'Care at the rural-urban edge — families arriving at our welcoming clinic in Auta-Balefi','hero.slide3.alt':'Protected childhood — nurse immunizing a toddler on the mother\u2019s lap','hero.slide4.alt':'Care beyond our walls — community outreach, blood-pressure checks and health talks','hero.cap1':'Safe births, day and night','hero.cap2':'Your neighbourhood clinic — rural heart, modern care','hero.cap3':'Every vaccine, on time','hero.cap4':'We come to the community','hero.pause':'Pause slideshow','hero.play':'Play slideshow',
'home.serv.kicker':'OUR SERVICES','home.serv.title':'Complete care, under one roof.','home.serv.learn':'Learn more',
'home.hub.m1t':'Maternity & Delivery Hub','home.hub.m1d':'Due-date calculator, 8 antenatal visits, delivery-cost help, and danger signs — in plain language.','home.hub.m1go':'Open maternity hub',
'home.hub.c1t':'Child Health & Immunization Hub','home.hub.c1d':'Check vaccine dates from the birth date, newborn danger signs, and growth and feeding advice.','home.hub.c1go':'Open child hub',
'home.fa.kicker':'FIRST AID GUIDE','home.gal.kicker':'IN PICTURES','home.gal.title':'Care you can see.','home.fa.title':'Know what to do, before you reach us.',
'home.fa.desc':'In a health emergency, the first minutes matter most. Our free guide shows simple steps for choking, bleeding, burns, seizures, pregnancy emergencies and more — while you make your way to us.',
'home.fa.open':'Open First Aid Guide','home.fa.disclaimer':'This does not replace emergency care.',
'home.fa.disclaimer2':'Always call or WhatsApp us — or the nearest emergency service — for anything serious, and start first aid while help is on the way.',
'home.visit.kicker':'VISIT US','home.visit.title':'Reach us whichever way is easiest for you.',
'home.visit.desc':'Call, WhatsApp, or walk in directly — Mission City, Auta-Balefi, Karu LGA, Nasarawa State. We are open every hour of every day.',
'home.visit.wa':'WhatsApp us','home.visit.why':'Why families choose Ahu-Osose',
'home.visit.w1t':'Care day and night','home.visit.w1d':'Emergency services never close, night or day.',
'home.visit.w2t':'A caring, experienced team','home.visit.w2d':'Every patient is treated like family.',
'home.visit.w3t':'Modern equipment and cleanliness','home.visit.w3d':'Reliable equipment for accurate diagnosis and care.',
'crumb.home':'Home',
'about.title':'Care rooted in community.','about.lead':'Ahu-Osose Clinic was built on one idea: quality healthcare should feel personal, be available whenever it is needed, and treat every family that walks through our door with dignity.',
'about.mission':'Our mission','about.mission.t':'To provide quality primary and maternity healthcare to families in Karu LGA and beyond — combining modern standards with community warmth, especially for women, children, and rural families.',
'about.values':'Our values','about.v1':'Care — every patient is attended to with respect.','about.v2':'Compassion — we listen first; we treat the person, not only the illness.','about.v3':'Community — we are here for the families around us, every hour of every day.','about.v4':'Safety — clean equipment, clear consent, and confidential records for every mother and child.',
'about.protect':'How we protect mothers and children','about.p1':'24/7 delivery-room readiness and emergency triage — emergencies go first.','about.p2':'Private antenatal, family planning, and youth consultations.','about.p3':'Same-day lab results explained in plain language, with a written report you can keep.',
'about.reg':'Registration & standards','about.cert':'Certificates are displayed at reception. Patient data is handled under the Nigeria Data Protection Act. See our',
'about.feesbox.t':'Fees & insurance','about.feesbox.d':'We publish guide prices and confirm every bill in writing before non-emergency care.','about.feesbox.b':'See fees & accepted insurance',
'about.pending':'Pending','about.verified':'Verified',
'servlist.title':'Our services','servlist.lead':'From the first antenatal visit to 24/7 emergency care, our team supports your family at every stage.',
'svc.who':'Who is this for?','svc.expect':'What to expect','svc.know':'Good to know','svc.plan':'Planning a pregnancy?','svc.plan.d':'Use the Maternity Hub due-date calculator and visit schedule.','svc.plan.b':'Open Maternity Hub',
'svc.vax':'Check vaccine dates','svc.vax.d':'Enter the child\u2019s birth date for the full EPI list.','svc.vax.b':'Open Child Hub',
'svc.ready':'Ready to visit?','svc.ready.d':'Book ahead so we can prepare for you, or just walk in — we are open 24/7.','svc.book':'Book this service','svc.ask':'Ask us on WhatsApp','svc.other':'Other services',
'team.title':'Meet the people who care for you','team.lead':'Names, photos, and registration numbers are published with staff consent. Roles and cover below show who looks after you today.',
'team.safety.t':'Your safety is covered 24/7','team.safety.d':'A doctor, nurse/midwife, and laboratory cover every shift. Ask at reception for the duty roster and licence documents.',
'fa.title':'First Aid Guide','fa.lead':'Clear, simple steps for common emergencies — so you know what to do in the first minutes.',
'fa.always':'Always call for help first.','fa.always.d':'This guide supports you until professional care arrives — it does not replace it. For anything serious, call or WhatsApp us, or the nearest emergency service, immediately.',
'fa.when':'When to call us immediately','fa.steps':'Steps to take','fa.need':'Do you need us now?','fa.need.d':'Call or WhatsApp us as you start first aid — every second helps.','fa.back':'Back to First Aid Guide','fa.whats':'WhatsApp us now',
'appt.title':'Book an appointment','appt.lead':'Choose a day and time that suits you. For emergencies, do not wait for an appointment — call or WhatsApp us immediately.',
'appt.step1':'1. Choose a date','appt.step2':'2. Your details','appt.svc':'Service needed','appt.sel':'Select a service','appt.name':'Full name','appt.phone':'Phone number',
'appt.notes':'Anything we should know? (optional)','appt.notes.ph':'E.g. first visit, symptoms, preferred clinician...',
'appt.confirm':'Confirm appointment request','appt.subnote':'Submitting sends your request straight to our WhatsApp line so our team can confirm it with you.',
'appt.time':'Preferred time','appt.emg.note':'Emergencies are seen immediately, at any time — no need to wait for a slot.',
'appt.alert.date':'Please choose a date on the calendar.','appt.done':'Almost done — send your request','appt.done.d':'Tap below to send these details to WhatsApp. Our team will confirm your appointment. No data? Use SMS.',
'appt.wa':'Send via WhatsApp','appt.sms':'Send via SMS (no data needed)',
'contact.title':'Get in touch','contact.lead':'Questions, feedback, or to plan a visit — reach us whichever way is easiest for you.',
'contact.call':'Call us','contact.wa':'WhatsApp','contact.wa.d':'The fastest way to reach us — tap to chat.','contact.email':'Email us','contact.email.d':'We reply within one working day',
'contact.telegram':'Telegram','contact.soon':'Coming soon','contact.visit':'Visit us',
'contact.form.t':'Send us a message','contact.subj':'What is it about?','contact.opt':'Select one','contact.opt1':'General question','contact.opt2':'Feedback or complaint','contact.opt3':'Appointment question','contact.opt4':'Emergency — please call instead',
'contact.name':'Full name','contact.phone':'Phone number','contact.msg':'Your message','contact.send':'Send message','contact.one':'One tap remains',
'contact.one.d':'Send this message straight to our WhatsApp line so our team sees it immediately. No data? Use SMS.',
'contact.hours.t':'Opening hours','contact.hours.d':'We are open 24 hours, 7 days — including public holidays. Emergency care never stops.',
'contact.before.t':'Before you write','contact.before.d':'For anything urgent, call or WhatsApp us directly instead of waiting for a reply here — it is faster and someone will respond immediately.',
'contact.priv.t':'Your privacy matters','contact.priv.d':'Anything you share with us is confidential. Read our',
'faq.title':'Frequently asked questions',
'fees.title':'Clear prices. No surprises.','fees.lead':'Guide prices below. The final cost is always confirmed in writing before treatment. Message us on WhatsApp for an exact quote for your visit or delivery.',
'fees.emg.t':'Emergency first, paperwork later','fees.emg.d':'Urgent and maternity emergencies are seen immediately, night or day. Billing is settled after you are stable.',
'fees.note':'Prices change with supplies and HMO rules. Always confirm your own quote on','fees.or':'or at reception.',
'fees.ins':'Insurance & NHIA','fees.selfpay':'No insurance? You are welcome. Self-pay patients receive a written estimate before non-emergency care.',
'fees.confirm':'Confirm cover on WhatsApp','fees.book':'Book a visit','fees.bill':'Billing enquiries',
'mat.title':'Safe pregnancy, safe delivery.','mat.lead':'Antenatal visits, delivery planning, and follow-up after birth — for first-time and experienced mothers.',
'mat.book':'Book antenatal visit','mat.fees':'Delivery package & price','mat.edd':'Due-date calculator','mat.lmp':'First day of last period (LMP)',
'mat.hint':'EDD = LMP + 280 days. Bring your LMP to every antenatal visit.','mat.enter':'Enter your LMP to see the due date and which visit to book next.','mat.anc':'Your 8 antenatal visits (WHO)',
'mat.plan.t':'Delivery plan','mat.plan.d':'Get your own quote early so there are no surprises in weeks 34–36.',
'mat.plan.1':'Normal delivery package — quoted before the due date','mat.plan.2':'Antenatal + delivery together — quoted at the booking visit','mat.plan.3':'Check after birth for mother + baby — weeks 1–6',
'mat.quote':'Get a delivery quote','mat.aboutanc':'About antenatal care',
'mat.danger.t':'Pregnancy danger signs — come now','mat.danger.d':'Heavy bleeding, severe headache with vision problems, seizures, severe abdominal pain, waters breaking early, baby stops moving, high fever after delivery.',
'mat.msg.future':'That LMP is in the future — please check the date.','mat.msg.over':'The due date has passed. If you have delivered, please book a postnatal check for you and your baby.',
'mat.msg.due':'Estimated due date','mat.msg.send':'Send dates on WhatsApp',
'child.title':'Every vaccine. Every milestone.','child.lead':'Vaccines on the national schedule, growth checks, and fast care when a child is unwell — bring the immunization card every time.',
'child.book':'Book a child visit','child.imm':'Immunization service','child.vax.t':'Vaccine date checker','child.dob':'Child\u2019s date of birth',
'child.hint':'We use Nigeria\u2019s EPI spacing. The clinic card is the final record.',
'child.free':'Routine EPI vaccines are free — bring the card. Missed a dose? We catch up safely; message us.',
'child.danger.t':'Newborn danger signs — come now','child.growth.t':'Growth, feeding & development',
'child.growth.d':'Ask at every visit about weight checks, breastfeeding, nutritious local foods, deworming, and sickle-cell/genotype testing. Bring previous weights so we can chart them.',
'child.nut':'Ask about feeding','child.confirm':'Confirm vaccines on WhatsApp','child.enter':'Enter the date of birth to list the dates.',
'out.title':'We come to your community.','out.lead':'Weekly clinic days plus village visits. No data? Use SMS — it works on any phone.',
'out.nodata.t':'No internet, no problem','out.note':'Dates may change during emergencies or campaigns. Confirm by SMS/WhatsApp before travelling far.',
'out.rem.t':'Remind me by SMS / WhatsApp','out.rem.d':'One tap creates the message — just press send on your phone.',
'out.wa':'WhatsApp reminder','out.sms':'SMS reminder (no data needed)','out.help':'SMS HELP for emergencies',
'priv.title':'Privacy Policy',
'priv.b1':'Ahu-Osose Clinic is committed to protecting the privacy of every patient and website visitor, in line with the Nigeria Data Protection Act (NDPA).',
'priv.b2':'Details you share through our forms — name, phone number, and message — are used only to respond to you and prepare for your visit.',
'priv.b3':'Our forms open a WhatsApp message or call so your request reaches our team directly. We never sell or share your information with third parties.',
'priv.b4':'Clinical records collected during a visit are stored securely and kept confidential, shared only with your consent or as required by law.',
'terms.title':'Terms of Use',
'terms.b1':'This website provides general information about Ahu-Osose Clinic and its services. It helps you get to know us and reach us — it does not replace seeing a clinician in person.',
'terms.b2':'Our First Aid Guide gives general first-aid information for education. It does not replace medical care, diagnosis, or treatment. Seek emergency care for anything serious.',
'terms.b3':'Submitting an appointment request through this site sends a message to our team via WhatsApp; it is not confirmed until our staff reply to you directly.',
'misc.other':'Other services','misc.ready.visit':'Ready to visit?','misc.emg.skip':'Skip booking —','misc.callnow':'call us now','misc.or.open':'or open','misc.back':'Back'
});
Object.assign(I18N.ha, {
'admin.title':'Ma’aikata — jerin buƙatu','admin.lead':'An ajiye a wannan na’ura. Tabbatar ta WhatsApp/SMS, sannan sa matsayi a nan.',
'admin.pin.t':'Shigar da PIN na ma’aikata','admin.pin.ph':'PIN (1234 — canza a data.js)','admin.open':'Buɗe jerin','admin.wrong':'PIN ba daidai ba — sake gwada.',
'admin.pending':'Ana jira','admin.confirmed':'An tabbatar','admin.cancelled':'An soke','admin.all':'Duka',
'admin.empty':'Babu buƙatun da aka ajiye a wannan na’ura tukuna.',
'admin.export':'Fitar CSV','admin.clear':'Share ajiya','admin.confirm':'Tabbatar','admin.cancel':'Soke','admin.reopen':'Mayar',
'admin.bookings':'Alƙawura','admin.messages':'Saƙonni','admin.ref':'Ref','admin.when':'Yaushe','admin.who':'Waye','admin.detail':'Bayani',
'admin.saved':'An ajiye a na’ura','admin.synced':'An aika backend','admin.savefail':'An ajiye a na’ura (backend bai kai ba)',
'pay.t':'Biya / ajiya','pay.d':'Biya online ko tura zuwa asusun asibiti. Zo da shaidar biya.',
'pay.online':'Biya online','pay.transfer':'Tura banki','pay.ask':'Tambaya hanyar biya a WhatsApp'
});
Object.assign(I18N.pcm, {
'admin.title':'Staff — request list','admin.lead':'We save am for this device. Confirm with WhatsApp/SMS, then mark status here.',
'admin.pin.t':'Put staff PIN','admin.pin.ph':'PIN (1234 — change am for data.js)','admin.open':'Open list','admin.wrong':'PIN no correct — try again.',
'admin.pending':'Dey wait','admin.confirmed':'Don confirm','admin.cancelled':'Don cancel','admin.all':'All',
'admin.empty':'No saved request for this device yet.',
'admin.export':'Export CSV','admin.clear':'Clear saved','admin.confirm':'Confirm','admin.cancel':'Cancel','admin.reopen':'Reopen',
'admin.bookings':'Bookings','admin.messages':'Messages','admin.ref':'Ref','admin.when':'When','admin.who':'Who','admin.detail':'Detail',
'admin.saved':'Save for device','admin.synced':'Don send to backend','admin.savefail':'Save for device (backend no reach)',
'pay.t':'Pay / deposit','pay.d':'Pay online or transfer to clinic account. Carry your receipt come.',
'pay.online':'Pay online','pay.transfer':'Bank transfer','pay.ask':'Ask for payment link for WhatsApp'
});
})();

/* ---- Localized data ---- */
(function(){
function L(){ try{ return localStorage.getItem('ahu-lang')||'en'; }catch(e){ return 'en'; } }
const SVC_HA = {
immunization:{name:'Rigakafi',short:'Rigakafi na yau da kullum wanda ke kare yaro daga cuta.',who:'Jarirai, yara da manya waɗanda aka rasa allura.',expect:'Bincike kaɗan, allurar daga ƙwararru, da sabunta katin rigakafi.',note:'Zo ba tare da alƙawari ba, ko yi alƙawari don mu shirya.'},
antenatal:{name:'Kulawar Ciki',short:'Cikakkiyar kulawa a kowane mataki na ciki, ga uwa lafiya da haihuwa mai aminci.',who:'Mata masu ciki ko masu shirin ciki, a kowane mataki.',expect:'Bincike akai-akai, duba girma da lafiyar uwa da jariri, shawara kan abinci da shirin haihuwa.',note:'Zo da tsoffin takardun ciki idan akwai.'},
laboratory:{name:'Dakin Gwaji',short:'Ingantaccen gwaji mai sauri don tallafa wa kowane bincike da magani.',who:'Duk wanda ke buƙatar gwaji — da takardar likita ko ba tare da ita ba.',expect:'Gwajin zazzabin cizon sauro, typhoid, ƙididdigar jini, ciki, ƙungiyar jini da genotype, da sakamako a saukake.',note:'Yawancin sakamako na fitowa a rana ɗaya.'},
vaccination:{name:'Allura',short:'Allura ga yara da manya daga ƙwararru a wuri mai tsabta da aminci.',who:'Yara akan jadawalin ƙasa, da manya don tafiya ko alluran yau da kullum.',expect:'Ƙaramin tantancewa, allurar, da shawara kan alamun da za a kula da su.',note:'Muna adana allura a sanyi yadda ya kamata.'},
ultrasound:{name:'Na’urar Duba Ciki (Scan)',short:'Scan na ciki, ciki da jiki gaba ɗaya da kayan zamani.',who:'Mata masu ciki da duk wanda ke buƙatar scan na ciki ko jiki.',expect:'Zaman scan mai daɗi, a duba hotuna tare da kai, da rubutaccen rahoto.',note:'Don scan na ciki, zo da mafitsara mai cike da wuri sai an faɗi akasin haka.'},
'family-planning':{name:'Tsarin Iyali',short:'Shawara sirri da hanyoyin tsarin iyali — shirya yau, don gobe mai kyau.',who:'Duk wanda ke so ya tsara, ya jinkirta ko ya hana ciki.',expect:'Tattaunawa sirri kan zaɓuɓɓuka, da taimako don zaɓar da fara hanyar da ta dace.',note:'Duk abin da aka tattauna a nan sirri ne.'},
consultation:{name:'Shawara da Likita',short:'Bincike da magani don cututtukan yau da kullum da masu ɗorewa.',who:'Duk wanda ba shi da lafiya, ko mai fama da hawan jini ko ciwon sukari.',expect:'Cikakkiyar shawara, gwaje-gwaje a wurin, da tsarin magani da ka fahimta.',note:'Don gaggawa, faɗa wa wurin karɓa nan da nan.'},
emergency:{name:'Gaggawa',short:'Kulawar gaggawa 24/7 don haɗari, rashin lafiya kwatsam da gaggawar haihuwa.',who:'Duk wanda ke cikin gaggawa — ba sai alƙawari ba, ko yaushe.',expect:'Kulawa nan da nan dare ko rana. Kira/WhatsApp yayin da kake zuwa kuma amfani da Jagoran Agaji.',note:'Idan ba za ka iya samun mu ba kuma lamari mai haɗari ne, je wurin gaggawa mafi kusa.'}
};
const SVC_PCM = {
immunization:{name:'Immunization',short:'Normal and catch-up vaccine wey dey protect pikin from disease.',who:'Small pikin, children and adult wey never complete dose.',expect:'Quick check, vaccine from trained staff, and updated card to track dose.',note:'Waka enter welcome, or book ahead make we ready.'},
antenatal:{name:'Antenatal Care',short:'Correct care for every stage of belle, for healthy mama and safe delivery.',who:'Women wey get belle or wan get belle, for any stage.',expect:'Regular check, growth and wellness check for you and baby, food and birth-plan advice.',note:'Carry old antenatal record if you get am.'},
laboratory:{name:'Lab',short:'Correct and fast test to support every diagnosis and treatment.',who:'Anybody wey need test — with or without doctor paper.',expect:'Malaria, typhoid, blood count, belle test, blood group and genotype, with result for plain language.',note:'Most results dey ready same day.'},
vaccination:{name:'Vaccination',short:'Vaccine for pikin and adult, from trained staff for safe, clean place.',who:'Pikin for national schedule, and adult for travel or normal vaccine.',expect:'Small check to confirm correct vaccine, the vaccine, and wetin to watch after.',note:'We dey keep cold-chain well-well.'},
ultrasound:{name:'Scan',short:'Belle, belle and general scan with modern machine.',who:'Women wey get belle and anybody wey need belle or general scan.',expect:'Comfortable scan, we go review image with you, and written report wey you go keep.',note:'For belle scan, come with bladder wey full for early belle unless dem talk another thing.'},
'family-planning':{name:'Family Planning',short:'Secret advice and family planning methods — plan today, for better tomorrow.',who:'Anybody wey wan space, plan or stop belle.',expect:'Private talk about options, and help to choose and start method wey fit your life.',note:'Everything here na secret.'},
consultation:{name:'General Consultation',short:'Find sickness and treat am for everyday illness and long sickness.',who:'Anybody wey sick, or dey manage high blood or diabetes.',expect:'Correct talk with doctor, lab test for ground, and treatment plan wey you understand.',note:'For urgent case, tell front desk now-now.'},
emergency:{name:'Emergency',short:'24/7 emergency care for accident, sudden sickness and belle emergency.',who:'Anybody wey dey for emergency — no need appointment, anytime.',expect:'Sharp attention day or night. Call/WhatsApp as you dey come and use First Aid Guide.',note:'If you no fit reach us and e be life matter, go nearest emergency place.'}
};
const FAQ_HA = [
{q:'Shin sai na yi alƙawari kafin a gan ni?',a:'A’a — muna buɗe 24/7 kuma muna karɓar wanda ya zo kai tsaye, musamman gaggawa. Alƙawari yana taimaka mana mu shirya maka.'},
{q:'Me zan zo da shi don ciki ko shawara?',a:'Zo da tsoffin takardun ciki ko lafiya, katin shaida, da jerin magungunan da kake sha.'},
{q:'Kuna karɓar gaggawa da dare?',a:'I, gaggawa tana gudana awa 24 kowace rana. Kira/WhatsApp yayin da kake zuwa don mu shirya.'},
{q:'Shin bayanina sirri ne?',a:'I. Shawara, sakamakon gwaji da tsarin iyali duka sirri ne tsakaninka da ƙungiyar asibiti.'},
{q:'Zan iya tuntubar asibiti a WhatsApp don tambaya?',a:'I — yi amfani da WhatsApp a shafin don tambayoyi ko shirin ziyara. Don gaggawa, kira kai tsaye.'}
];
const FAQ_PCM = [
{q:'I must book before dem go see me?',a:'No — we open 24/7 and walk-in always welcome, especially emergency. To book just help us prepare for you.'},
{q:'Wetin I go carry come for belle or check?',a:'Carry old belle or hospital record, ID, and list of drugs wey you dey take.'},
{q:'Una dey take night emergency?',a:'Yes. Emergency dey run 24 hours every day. Call/WhatsApp as you dey come make we ready.'},
{q:'My info dey secret?',a:'Yes. Talk, test result and family planning na secret between you and our team.'},
{q:'I fit chat clinic for WhatsApp for question?',a:'Yes — use WhatsApp button for question or to plan visit. For emergency, call direct.'}
];
const FEES_HA = [
{group:'Shawara',items:[{name:'Shawara gaba ɗaya (babba / yaro)',price:'Tabbatar a WhatsApp'},{name:'Ziyarar ciki (yau da kullum)',price:'Tabbatar a WhatsApp'},{name:'Binciken gaggawa (24/7)',price:'Lissafi gwargwadon kulawa — tambaya a isowa'}]},
{group:'Haihuwa',items:[{name:'Kudin haihuwa ta al’ada',price:'Ƙididdiga kafin ranar haihuwa'},{name:'Ciki + haihuwa tare',price:'Ƙididdiga a ziyarar rajista'},{name:'Bincike bayan haihuwa (uwa + jariri)',price:'Tabbatar a WhatsApp'}]},
{group:'Scan da gwaje-gwaje',items:[{name:'Scan na ciki',price:'Tabbatar a WhatsApp'},{name:'Zazzabin sauro / typhoid / ƙididdigar jini',price:'Tabbatar a WhatsApp'},{name:'Ƙungiyar jini, genotype, gwajin ciki',price:'Tabbatar a WhatsApp'}]},
{group:'Rigakafi',items:[{name:'Rigakafin yara (jadawalin EPI)',price:'Kyauta — zo da kati'},{name:'Shawara kan tsarin iyali',price:'Tabbatar a WhatsApp'},{name:'Hanyar tsarin iyali',price:'Farashi gwargwadon hanya — tambaya a asibiti'}]}
];
const FEES_PCM = [
{group:'Consultation',items:[{name:'General check (adult / pikin)',price:'Confirm for WhatsApp'},{name:'Antenatal visit (normal)',price:'Confirm for WhatsApp'},{name:'Emergency check (24/7)',price:'Bill as dem treat — ask as you land'}]},
{group:'Delivery',items:[{name:'Normal delivery package',price:'Quote before due date'},{name:'Antenatal + delivery join-body',price:'Quote for booking visit'},{name:'Check after born (mama + pikin)',price:'Confirm for WhatsApp'}]},
{group:'Scan & test',items:[{name:'Belle scan',price:'Confirm for WhatsApp'},{name:'Malaria / typhoid / blood count',price:'Confirm for WhatsApp'},{name:'Blood group, genotype, belle test',price:'Confirm for WhatsApp'}]},
{group:'Prevention',items:[{name:'Pikin vaccine (EPI schedule)',price:'Free — carry card'},{name:'Family planning advice',price:'Confirm for WhatsApp'},{name:'Family planning method',price:'Price depend on method — ask for clinic'}]}
];
const TEAM_HA = {
'Lead Physician':{role:'Babban Likita',bio:'Babban likita mai kula da lafiya gaba ɗaya, binciken haɗarin ciki da gaggawa. Cikakken bayani na zuwa da lambobin rajista.'},
'Matron / Head Nurse':{role:'Babbar Ma’aikaciyar Jinya',bio:'Tana jagorantar aikin jinya, shirin ɗakin haihuwa da aiki 24/7. Cikakken bayani na zuwa.'},
'Laboratory Scientist':{role:'Ma’aikacin Dakin Gwaji',bio:'Yana gudanar da gwajin sauro, jini, ciki da sauransu da sakamako a rana ɗaya. Cikakken bayani na zuwa.'},
'Community Health Officer':{role:'Jami’in Lafiyar Al’umma',bio:'Yana shirya ajin ciki, ranakun rigakafi da tallafi ga al’umma. Cikakken bayani na zuwa.'}
};
const TEAM_PCM = {
'Lead Physician':{role:'Head Doctor',bio:'Main doctor for general care, belle risk check and emergency cover. Full profile dey come with registration details.'},
'Matron / Head Nurse':{role:'Head Nurse',bio:'She dey lead nursing, delivery-room ready and 24/7 shift. Full profile dey come.'},
'Laboratory Scientist':{role:'Lab Scientist',bio:'E dey run malaria, blood-count, belle and normal test with same-day result. Full profile dey come.'},
'Community Health Officer':{role:'Community Health Officer',bio:'E dey arrange antenatal class, vaccine days and community outreach. Full profile dey come.'}
};
const OUT_HA = [
{date:'Kowace Laraba 9am–1pm',place:'Asibiti — Ranar Rigakafi',detail:'Alluran EPI, cim ma waɗanda aka rasa, duba kati. Zo da katin yaro.'},
{date:'Kowace Jumma’a 10am–12pm',place:'Asibiti — Ajin Ciki',detail:'Shirin haihuwa, shayarwa, alamun haɗari, tambayoyi kan kuɗi.'},
{date:'Asabar ta farko kowane wata',place:'Ziyarar Auta-Balefi',detail:'Hawan jini, gwajin sauro, nauyin yara. Za a tabbatar da wuri a WhatsApp/SMS.'},
{date:'A bukata',place:'Taron ƙauye / coci / masallaci',detail:'Gayyace mu don rigakafi, tsabta, ko tsarin iyali. Aika mana rana.'}
];
const OUT_PCM = [
{date:'Every Wednesday 9am–1pm',place:'Clinic — Vaccine Day',detail:'Normal EPI vaccine, catch-up dose, card check. Carry pikin card.'},
{date:'Every Friday 10am–12pm',place:'Clinic — Antenatal Class',detail:'Birth plan, breast milk, danger signs, delivery-price question.'},
{date:'First Saturday monthly',place:'Auta-Balefi community visit',detail:'Blood pressure, malaria test, pikin weight. We go confirm venue for WhatsApp/SMS.'},
{date:'On request',place:'Village / church / mosque talk',detail:'Invite us for vaccine, hygiene, or family planning talk. Message us date.'}
];
const ANC_HA = [
{when:'Ziyarar rajista — da zarar an san ciki',focus:'Tabbatar ciki, ƙungiyar jini, genotype, gwajin HIV/syphilis/HB, rigakafin sauro, an fara shirin haihuwa.'},
{when:'Mako 13–16',focus:'Duba girma, hawan jini, ƙarancin jini, scan idan ana buƙata, shawara kan abinci da sauro.'},
{when:'Mako 20',focus:'Duba girma da motsin jariri, scan inda ya dace, nazarin shirin haihuwa.'},
{when:'Mako 26',focus:'Hawan jini, fitsari, sake duba jini, alamun haihuwa da wuri, jerin kayan haihuwa.'},
{when:'Mako 30',focus:'Girma, matsayi, tabbatar da shirin haihuwa, tsarin sufuri, lambar gaggawa.'},
{when:'Mako 34',focus:'Gwajin ƙarshe, ƙididdigar haihuwa, shirin shayarwa da bayan haihuwa.'},
{when:'Mako 36–40 (mako-mako)',focus:'Bincike mako-mako — motsin jariri, kumburi, ciwon kai ko zubar jini.'},
{when:'Bayan haihuwa — 24h, rana ta 3, mako 1–6',focus:'Zubar jinin uwa, zazzabi da shayarwa da kuma cibiya, ɗumi, ciyarwa da allurar jariri.'}
];
const ANC_PCM = [
{when:'Booking visit — as you know say belle dey',focus:'Confirm belle, blood group, genotype, HIV/syphilis/HB test, malaria prevention, start birth plan.'},
{when:'Week 13–16',focus:'Growth check, blood pressure, blood shortage check, scan if needed, food and mosquito advice.'},
{when:'Week 20',focus:'Baby growth and movement check, scan where needed, review birth plan.'},
{when:'Week 26',focus:'Blood pressure, urine, blood recheck, early-born warning, delivery-bag list.'},
{when:'Week 30',focus:'Growth, position, confirm birth plan, transport plan, emergency number.'},
{when:'Week 34',focus:'Final lab, delivery quote, breast milk and after-born plan.'},
{when:'Week 36–40 (weekly)',focus:'Weekly check — baby movement, swelling, headache or bleeding.'},
{when:'After born — 24h, day 3, week 1–6',focus:'Mama bleeding, fever and breast milk check plus newborn cord, warmth, feeding and vaccine check.'}
];
const NB_HA = ['Ba ya shan nono ko yana amai','Numfashi mai sauri ko wahala, ƙirji na shiga ciki','Zazzabi ko jiki yayi sanyi','Ido/jiki yayi yellow, cibiya ja, kumbura ko ƙarni','Farfadiya, laushi ko bacci mai yawa, ba fitsari da yawa'];
const NB_PCM = ['E no dey suck well or dey vomit everything','Fast or hard breathing, chest dey enter inside','Fever or body too cold','Yellow eye/body for early days, cord red, swell, smell','Fits, too weak or too sleepy, e no dey urinate well'];

function locArr(base, map){ const lang=L(); if(lang==='en') return base; const m = map[lang]; if(!m) return base; return base.map(x=>{ const o=m[x.id||x.q||x.group||x.when||x.role||x.place||x.name]; return o?Object.assign({},x,o):x; }); }
window.locServices = function(){ const lang=L(); if(lang==='en') return SERVICES; const map = lang==='ha'?SVC_HA:SVC_PCM; return SERVICES.map(s=>Object.assign({},s,map[s.id]||{})); };
window.locFaqs = function(){ const lang=L(); if(lang==='ha') return FAQ_HA; if(lang==='pcm') return FAQ_PCM; return FAQS; };
window.locFees = function(){ const lang=L(); if(lang==='ha') return FEES_HA; if(lang==='pcm') return FEES_PCM; return FEES; };
window.locTeam = function(){ const lang=L(); if(lang==='en') return TEAM; const map = lang==='ha'?TEAM_HA:TEAM_PCM; return TEAM.map(x=>Object.assign({},x,map[x.role]||{})); };
window.locOutreach = function(){ return (L()==='ha'?OUT_HA:L()==='pcm'?OUT_PCM:OUTREACH); };
window.locAnc = function(){ return (L()==='ha'?ANC_HA:L()==='pcm'?ANC_PCM:ANC_CONTACTS); };
window.locNewborn = function(){ return (L()==='ha'?NB_HA:L()==='pcm'?NB_PCM:NEWBORN_DANGER); };
window.locFirstAidMeta = function(){
  const lang=L(); if(lang==='en') return FIRSTAID;
  const meta = (typeof FA_TR_META!=='undefined') ? FA_TR_META[lang] : null;
  if(!meta) return FIRSTAID;
  return FIRSTAID.map(f=>Object.assign({},f,meta[f.id]||{}));
};
window.locFirstAidSteps = function(id){
  const lang=L(); if(lang==='en'){ const f=FIRSTAID.find(x=>x.id===id); return f?f.steps:[]; }
  const all = (typeof FA_TR_STEPS!=='undefined') ? FA_TR_STEPS[lang] : null;
  if(all && all[id]) return all[id];
  const f=FIRSTAID.find(x=>x.id===id); return f?f.steps:[];
};
})();

/* ---- First-aid steps: Hausa ---- */
const FA_TR_STEPS_HA = {
choking:['Tambaya "kana shaƙewa?" Idan yana tari sosai, bar shi ya ci gaba da tari — kar a tsoma baki.','Idan ba ya iya tari, magana ko numfashi, tsaya a bayansa, karkatar da shi gaba, kuma buga baya sau 5 tsakanin kafadu da dugadugan hannu.','Idan bai fita ba, yi matsin ciki sau 5: tsaya a bayansa, yi dunƙule sama da cibiya, kama da ɗayan hannu, kuma ja ciki da sama da ƙarfi.','Maimaita buga baya 5 da matsin ciki 5 har abin ya fita ko mutum ya iya numfashi/tari.','Idan ya sume, kwantar da shi a hankali kuma kira mu nan da nan yayin da ka fara CPR.','Ga jariri ƙasa da shekara 1, yi buga baya da matsin ƙirji a hankali — kira mu nan da nan don jagora.'],
bleeding:['Wanke hannu ko sa safar hannu idan akwai, don kare kanku.','Cire ko yanke tufafi don ganin rauni, amma bar babban abu da ya makale a ciki.','Danna kai tsaye da ƙarfi da tsabtataccen zane, kuma ci gaba da matsi — kar a ɗaga don dubawa.','Idan jini ya jika, ƙara zane a sama maimakon cire na farko.','Ɗaga wurin da ya ji rauni sama da matakin zuciya idan zai yiwu, yayin da ake matsi.','Ci gaba da matsi, sa mutum dumi da natsuwa, kuma kira/WhatsApp gare mu yayin da ake matsi.'],
burns:['Nisantar da mutum daga abin da ya ƙone; don wutar lantarki, kashe wuta da farko.','Sanyaya ƙonawa ƙarƙashin ruwan famfo (ba mai sanyi ƙanƙara ba) na minti 10 zuwa 20.','Cire agogo ko tufafi matse kafin kumburi, sai wanda ya manne da fata.','Rufe da zane mai tsabta ko leda — kar a sa ƙanƙara, man shanu, man goge baki ko kwai.','Kar a fashe kumfa.','Don wani abu da ya wuce ƙaramin ƙonewa, zo ko kira mu nan da nan.'],
fainting:['Idan mutum na jin suma, kwantar da shi kuma ɗaga ƙafafu, ko zaunar da shi ya sunkuyar da kai tsakanin gwiwoyi.','Idan ya riga ya sume kuma yana numfashi, kwantar da shi a baya kuma ɗaga ƙafafu kamar 30cm.','Sake tufafi matse a wuya, ba da iska — kar a cika mutane a kusa.','Duba numfashi. Idan ba ya numfashi yadda ya kamata, fara CPR kuma kira mu nan da nan.','Da zarar ya farka, bar shi a kwance ya huta — kar a tayar da shi da sauri ko ba abinci/ruwa nan da nan.','Zo da shi bincike ko bayan ya warke, musamman idan wannan ne karo na farko.'],
seizure:['Natsu kuma zauna tare da mutum — kar a bar shi shi kaɗai.','Nisantar da abubuwa masu tauri, kuma sa abu mai laushi ƙarƙashin kai.','Kar a riƙe shi kuma kar a sa komai a baki.','Ƙididdige lokaci. Da zarar girgiza ta tsaya, juya shi gefe don hanyar iska ta buɗe.','Ga yaro mai zazzabi, sassauta tufafi da sanyaya ɗaki, amma kar a sa shi cikin ruwan sanyi.','Kira ko zo da shi gare mu da zarar ta tsaya, koda ta tsaya da kanta.'],
snakebite:['Natsar da mutum kuma kada ya motsa — motsi na sa guba ta yaɗu da sauri.','Cire zobe, agogo ko tufafi matse kusa da cizo kafin kumburi.','Ajiye gaɓar da aka sara ƙasa da matakin zuciya, kuma daure ta kamar karaya idan zai yiwu.','Kar a yanke rauni, kar a tsotsi guba, kuma kar a daure da ƙarfi ko sa ƙanƙara.','Lura da lokacin sara; idan zai yiwu ka tuna da kamannin macijin — kar a ɓata lokaci don kamawa.','Kira ko zo gare mu nan da nan don maganin guba.'],
poisoning:['Fitar da mutum zuwa iska mai kyau idan ya shaki hayaki.','Kar a sa shi ya amai sai ma’aikacin lafiya ya faɗa.','Idan abu ya taɓa fata ko ido, wanke da ruwa mai tsabta.','Ajiye kwandon abin don nuna wa likitoci.','Idan baya numfashi amma yana suma, kwantar da shi gefe.','Kira mu nan da nan da bayanai — me, nawa, yaushe.'],
'not-breathing':['Duba amsawa — taɓa kafadu kuma kira. Idan babu amsa, kira taimako kuma sa wani ya kira mu nan da nan.','Kwantar da shi a baya a wuri mai tauri kuma buɗe hanyar iska ta ɗaga kai da haɓa.','Duba numfashi na daƙiƙa 10. Idan ba ya numfashi yadda ya kamata, fara matsin ƙirji nan da nan.','Sanya dugadugan hannu a tsakiyar ƙirji, hannu ɗaya a sama, kuma tura da ƙarfi — kamar 5 zuwa 6cm, sau 100 zuwa 120 a minti.','Yi matsi 30, sannan idan ka iya, numfashi 2 — ci gaba da zagaye 30:2.','Ci gaba har ya fara numfashi, ƙwararru su karɓa, ko ba za ka iya ba.'],
'pregnancy-emergency':['Natsu kuma kwantar da uwa gefen hagu, wanda ya fi aminci gare ta da jariri.','Kar a ba ta abinci ko abin sha idan ana buƙatar magani na gaggawa.','Lura da lokacin da alamomi suka fara da abubuwan ban mamaki, kamar jini ko motsin jariri.','Kira/WhatsApp gare mu nan da nan da waɗannan bayanai don mu shirya.','Idan ba za ka iya samun mu ba kuma alamomi masu tsanani ne, je wurin haihuwa mafi kusa nan da nan.','Sa ta dumi kuma cikin kwanciyar hankali a hanya.']
};

/* ---- First-aid steps: Pidgin ---- */
const FA_TR_STEPS_PCM = {
choking:['Ask "you dey choke?" If e fit cough well, make e continue — no put hand.','If e no fit cough, talk or breathe, stand for back, bend am front, and hit back 5 times between shoulder with palm.','If e no commot, do 5 belle press: stand for back, make fist above navel, hold with other hand, pull inside and up well.','Repeat 5 back hit and 5 belle press till thing commot or person fit breathe/cough.','If person faint, lay am down gently and call us now as you start CPR.','For baby under 1 year, use gentle back hit and chest press — call us now for guide.'],
bleeding:['Wash hand or wear glove if e dey, to protect una two.','Remove or cut cloth to see wound, but leave big thing wey enter inside.','Press down strong direct for wound with clean cloth, hold am — no dey open am to check.','If blood soak am, add another cloth on top, no remove first one.','Raise the place pass heart level if e possible, as you dey press.','Keep person warm and calm, dey press, and call/WhatsApp us as you dey press.'],
burns:['Carry person commot from wetin burn am; for light own, off power first.','Cool burn under tap water (no be ice water) for 10 to 20 minutes.','Remove tight cloth or jewel before swelling, unless e gum for skin.','Cover with clean soft cloth — no put ice, butter, toothpaste or egg.','No burst blister.','For anything pass small burn, call or carry person come now.'],
fainting:['If person dey feel faint, lay am down raise leg, or sit put head between knee.','If e don faint and dey breathe, lay am for back raise leg like 30cm make blood go brain.','Loose tight cloth for neck, give air — make people no gather.','Check breathing. If e no dey breathe well, start CPR and call us now.','As e wake, leave am make e rest — no rush am stand or give food/water now.','Carry am come check even after e recover, especially if na first time.'],
seizure:['Calm down and stay with person — no leave am alone.','Clear hard things around, put soft thing under head.','No hold am down and no put anything for mouth.','Count time. As shaking stop, turn am side make air road open.','For pikin with fever fit, loose cloth and cool room, but no put am for cold water.','Call or carry am come as fit stop, even if e stop alone.'],
snakebite:['Calm person and make e no waka — movement dey make poison spread fast.','Remove ring, watch or tight cloth near bite before swelling.','Keep bitten hand/leg below heart, tie am like fracture if you fit.','No cut wound, no suck poison, no tie tight rope or put ice.','Note time of bite; if e safe, remember how snake be — no waste time to catch am.','Call or carry person come now for anti-venom.'],
poisoning:['Carry person go fresh air if na smoke e breathe.','No make am vomit unless health worker talk am.','If thing touch skin or eye, wash with clean water well.','Keep container of the thing to show our doctors.','If person faint but dey breathe, lay am for side.','Call us now with full gist — wetin, how much, when.'],
'not-breathing':['Check response — tap shoulder and shout. If no answer, call help make person call us now.','Lay am flat for back for hard ground and open air road by lift head.','Check breathing for 10 seconds. If e no dey breathe well, start chest press now.','Put palm for middle of chest, other hand on top, push hard — like 5 to 6cm, 100 to 120 times per minute.','Give 30 press, then if you sabi, 2 mouth breath — continue 30:2.','Continue till person breathe, trained help take over, or you no fit again.'],
'pregnancy-emergency':['Calm and lay mama for left side, na im safe pass for her and baby.','No give her food or drink in case dem need do emergency treatment.','Note when sign start and anything strange, like bleeding or when baby last move.','Call/WhatsApp us now with the gist make we prepare.','If you no fit reach us and sign strong, go nearest place wey fit do emergency belle care now.','Keep her warm and comfortable for road.']
};
const FA_TR_STEPS = { ha: FA_TR_STEPS_HA, pcm: FA_TR_STEPS_PCM };

/* ---- First-aid titles/summaries/red-flags ---- */
const FA_TR_META = {
ha:{
choking:{title:'Shaƙewa',summary:'Mutum ba ya iya numfashi, tari ko magana saboda wani abu ya makale a makogwaro.',redflag:'Kira mu nan da nan idan mutum yayi shudi, ya sume, ko ba ya numfashi kwata-kwata.'},
bleeding:{title:'Zubar Jini Mai Yawa',summary:'Rauni yana zubar da jini mai yawa kuma ana buƙatar dakatar da shi nan da nan.',redflag:'Kira mu nan da nan don raunin da bai daina ba, mai feshin jini, ko mai zurfi sosai.'},
burns:{title:'Ƙonewa',summary:'Fata ta ƙone da zafi, ruwa mai zafi, sinadari ko wutar lantarki.',redflag:'Kira mu nan da nan don ƙonewar fuska, hannu, gabobi, ko wadda ta fi tafin hannu girma, ko mai fari/baƙi.'},
fainting:{title:'Suma',summary:'Mutum ya sume, ko baya amsawa idan aka yi magana da shi.',redflag:'Kira mu nan da nan idan bai farka cikin minti ɗaya ba, ko ba ya numfashi yadda ya kamata.'},
seizure:{title:'Farfadiya (har da na yara masu zazzabi)',summary:'Mutum na fama da farfadiya, har da farfadiyar zazzabi a yara.',redflag:'Kira mu nan da nan idan ta wuce minti 5, ta dawo, ko mutum ya ji rauni, tana da ciki, ko ba ya numfashi sosai.'},
snakebite:{title:'Cizon Maciji',summary:'Maciji ya sari mutum.',redflag:'Kowane cizon maciji na bukatar a gani da gaggawa — kira mu ko zo nan da nan, koda mutum yana jin daɗi.'},
poisoning:{title:'Guba',summary:'Ana zargin mutum ya haɗiye, ya shaka ko ya taɓa abu mai guba.',redflag:'Kira mu nan da nan da sunan abin idan zai yiwu — kar a jira alamomi su bayyana.'},
'not-breathing':{title:'Ba Ya Numfashi (CPR)',summary:'Mutum baya amsawa kuma ba ya numfashi yadda ya kamata.',redflag:'Wannan gaggawa ce mai haɗari koyaushe — kira mu nan da nan, sannan fara CPR ba tare da jinkiri ba.'},
'pregnancy-emergency':{title:'Alamun Haɗarin Ciki',summary:'Alamun haɗari a ciki ko bayan haihuwa da ke buƙatar kulawa da gaggawa.',redflag:'Zo ko kira mu nan da nan don: zubar jini mai yawa, ciwon ciki mai tsanani, ciwon kai da matsalar gani, farfadiya, jariri ya daina motsi, ruwan ciki ya karye da wuri, ko zazzabi bayan haihuwa.'}
},
pcm:{
choking:{title:'Choking',summary:'Person no fit breathe, cough or talk well because something hook for throat.',redflag:'Call us now-now if person don blue, faint, or no dey breathe at all.'},
bleeding:{title:'Serious Bleeding',summary:'Wound dey bleed well-well and dem need stop am now.',redflag:'Call us now for wound wey no wan stop, dey rush blood, or too deep/big.'},
burns:{title:'Burns',summary:'Skin don burn with heat, hot water, chemical or light.',redflag:'Call us now for burn for face, hand, joint or private part, burn big pass palm, or burn wey white or black.'},
fainting:{title:'Fainting',summary:'Person don faint, or no dey answer when you call am or touch shoulder.',redflag:'Call us now if person no wake inside one minute, or no dey breathe well.'},
seizure:{title:'Seizure & Fits (including pikin fever fits)',summary:'Person dey shake/fit, including fever fit for pikin.',redflag:'Call us now if fit pass 5 minutes, happen again, or person wound, get belle, or no dey breathe well.'},
snakebite:{title:'Snake Bite',summary:'Snake don bite person.',redflag:'Every snake bite need urgent look — call us or come now, even if person dey okay.'},
poisoning:{title:'Poison',summary:'Person don swallow, breathe or touch bad/harmful thing.',redflag:'Call us now with name of the thing if e dey — no wait for sign.'},
'not-breathing':{title:'No Dey Breathe (CPR)',summary:'Person no dey answer and no dey breathe well.',redflag:'This one na life matter always — call us now, then start CPR sharp.'},
'pregnancy-emergency':{title:'Belle Danger Signs',summary:'Warning signs for belle or after born wey need urgent care.',redflag:'Come or call us now for: heavy bleeding, serious belle pain, serious headache with eye problem, fits, baby no dey move, water break early, or high fever after delivery.'}
}};
