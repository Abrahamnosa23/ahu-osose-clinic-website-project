/* i18n.js: full Hausa + Pidgin translations. Loaded after data.js, before script.js.
   Extends I18N with full-site keys and provides localized data getters. */
(function(){
if(typeof I18N==='undefined') return;

// ---- UI STRINGS ----
const UI_HA = {
'nav.outreach':'Tallafawa','nav.faq':'Tambayoyi','util.rural':'Samun karkara:','util.lang':'Harshe','util.low':'Ƙarancin data:','util.big':'Babban rubutu:','util.outreach':'Jadawalin tallafi',
'hero.trust1':'Ma’aikata masu kwarewa da kulawa','hero.trust2':'Wuri mai tsabta da aminci','hero.trust3':'Kayan aiki na zamani','hero.trust4':'Hidima mai kyau','hero.trust5':'Lafiyarka, burinmu',
'hero.slide1.alt':'Haihuwa cikin aminci, ungozoma tare da uwa da jariri','hero.slide2.alt':'Asibitin unguwa, iyalai suna shiga asibitinmu mai maraba','hero.slide3.alt':'Kariya ga yara, allurar rigakafi a kan cinyar uwa','hero.slide4.alt':'Kulawa a al’umma, awo, allura da wayar da kai','hero.cap1':'Haihuwa cikin aminci, dare da rana','hero.cap2':'Asibitin unguwa, zuciyar karkara, kulawar zamani','hero.cap3':'Kowane allura, akan lokaci','hero.cap4':'Muna zuwa al’umma','hero.pause':'Dakatar da hotuna','hero.play':'Ci gaba da hotuna',
'home.serv.kicker':'AYYUKANMU','home.serv.title':'Cikakkiyar kulawa, a wuri ɗaya.',
'home.serv.learn':'Ƙarin bayani',
'home.hub.m1t':'Cibiyar Ciki da Haihuwa','home.hub.m1d':'Ƙididdigar ranar haihuwa, jadawalin zuwa asibiti sau 8, taimako kan kuɗin haihuwa, da alamun haɗari, a saukake.',
'home.hub.m1go':'Buɗe cibiyar mata','home.hub.c1t':'Cibiyar Lafiyar Yara da Alluran Rigakafi','home.hub.c1d':'Duba ranakun allura daga ranar haihuwa, alamun haɗari ga jariri, shawara kan girma da abinci.',
'home.hub.c1go':'Buɗe cibiyar yara',
'home.fa.kicker':'JAGORAN AGAJI','home.gal.kicker':'A HOTUNA','home.gal.title':'Kulawa da za ka iya gani.','home.fa.title':'Ka san abin yi, kafin ka iso gare mu.',
'home.fa.desc':'A cikin gaggawar lafiya, mintuna na farko suna da muhimmanci. Jagoranmu kyauta yana nuna matakai masu sauki don shaƙewa, zubar jini, ƙonewa, farfadiya, gaggawar ciki da ƙari, yayin da kake zuwa gare mu.',
'home.fa.open':'Buɗe Jagoran Agaji','home.fa.disclaimer':'Wannan ba ya maye gurbin kulawar gaggawa ba.',
'home.fa.disclaimer2':'Kira ko WhatsApp gare mu koyaushe, ko sabis na gaggawa mafi kusa, don wani abu mai tsanani, kuma fara agaji yayin da ake zuwa.',
'home.visit.kicker':'ZO MU','home.visit.title':'Tuntube mu ta hanyar da ta fi sauƙi gare ka.',
'home.visit.desc':'Kira, WhatsApp, ko zo kai tsaye, Mission City, Auta-Balefi, Karu LGA, Nasarawa State. Muna buɗe kowane awa, kowace rana.',
'home.visit.wa':'WhatsApp gare mu','home.visit.why':'Me yasa iyalai suka zaɓi Ahu-Osose',
'home.visit.w1t':'Kulawa dare da rana','home.visit.w1d':'Sabis na gaggawa ba ya rufewa, dare ko rana.',
'home.visit.w2t':'Ƙungiya mai kulawa da kwarewa','home.visit.w2d':'Ana kula da kowane mara lafiya kamar iyali.',
'home.visit.w3t':'Kayan aiki na zamani da tsabta','home.visit.w3d':'Kayan aiki abin dogaro don ingantaccen bincike da kulawa.',
'crumb.home':'Gida','about.title':'Kulawa daga tushen al’umma.','about.lead':'An gina Asibitin Ahu-Osose akan ra’ayi ɗaya: ingantaccen kulawa ya kamata ya zama na kusa, a samu a kowane lokaci, kuma a mutunta kowane iyali da ya zo.',
'about.mission':'Manufarmu','about.mission.t':'Bayar da kulawa mai inganci ga iyalai a Karu da kewaye, haɗa ƙa’idojin zamani da dumi da amincin al’umma, musamman ga mata, yara, da karkara.',
'about.values':'Dabi’unmu','about.v1':'Kulawa: ana kula da kowane mara lafiya da hankali da mutunci.','about.v2':'Tausayi: muna sauraro da farko, muna kula da mutum, ba cuta kaɗai ba.','about.v3':'Al’umma: muna nan don iyalai da ke kewaye da mu, kowane awa kowace rana.','about.v4':'Aminci: kayan aiki masu tsabta, bayyananniyar yarda, da bayanan sirri ga kowace uwa da yaro.',
'about.protect':'Yadda muke kare mata da yara','about.p1':'Shirin ɗakin haihuwa 24/7 da tantance gaggawa. Gaggawa na gaba.','about.p2':'Shawarwari sirri kan ciki, tsarin iyali, da matasa.','about.p3':'Sakamakon gwaji a rana ɗaya a saukake, da rubutaccen bayani da za ka ajiye.',
'about.reg':'Rajista da ƙa’idoji','about.cert':'Takardun shaida suna nan a wurin karɓa. Ana kula da bayanan marasa lafiya ƙarƙashin Dokar Kare Bayanai ta Najeriya. Duba',
'about.feesbox.t':'Kudade da inshora','about.feesbox.d':'Muna wallafa farashin jagora kuma muna tabbatar da kowane lissafi a rubuce kafin kulawa ba ta gaggawa ba.','about.feesbox.b':'Duba kudade da inshorar da aka karɓa',
'about.pending':'Za a ƙara','about.verified':'An tabbatar',
'servlist.title':'Ayyukanmu','servlist.lead':'Daga ziyarar ciki ta farko zuwa kulawar gaggawa dare da rana, ƙungiyarmu tana tallafa wa iyalinka a kowane mataki.',
'svc.who':'Wannan don wa?','svc.expect':'Abin da za ka samu','svc.know':'Abin sani','svc.plan':'Shirya ciki?','svc.plan.d':'Yi amfani da ƙididdigar ranar haihuwa da jadawalin zuwa.','svc.plan.b':'Buɗe Cibiyar Mata','svc.vax':'Duba ranakun allura','svc.vax.d':'Shigar da ranar haihuwar yaro don cikakken jerin EPI.','svc.vax.b':'Buɗe Cibiyar Yara',
'svc.ready':'Shirya don zuwa?','svc.ready.d':'Yi alƙawari don mu shirya gare ka, ko zo kai tsaye, muna buɗe 24/7.','svc.book':'Yi alƙawarin wannan hidima','svc.ask':'Tambaye mu a WhatsApp','svc.other':'Wasu ayyuka',
'team.title':'Haɗu da waɗanda ke kula da kai','team.lead':'Likitoci, ma’aikaciyar jinya, ungozoma, ma’aikacin dakin gwaji da ma’aikacin lafiyar al’umma waɗanda ke kula da kai da iyalinka, kowace rana.',
'team.safety.t':'Amincinka yana hannunmu 24/7','team.safety.d':'Likita, ma’aikaciyar jinya/ungozoma, da dakin gwaji suna bakin aiki kowane lokaci. Tambaya a wurin karɓa don jadawalin aiki da takardun lasisi.',
'fa.title':'Jagoran Agaji','fa.lead':'Matakai masu sauki don gaggawa gama gari, don ka san abin yi a mintuna na farko.',
'fa.always':'Kira neman taimako da farko koyaushe.','fa.always.d':'Wannan jagora yana tallafa maka har kulawa ta iso, bai maye gurbin ta ba. Don wani abu mai tsanani, kira ko WhatsApp gare mu, ko sabis na gaggawa mafi kusa, nan da nan.',
'fa.when':'Yaushe za a kira mu nan da nan','fa.steps':'Matakan da za a ɗauka','fa.need':'Kana bukatar mu yanzu?','fa.need.d':'Kira ko WhatsApp yayin da ka fara agaji, kowane daƙiƙa na da amfani.','fa.back':'Koma Jagoran Agaji','fa.whats':'WhatsApp gare mu yanzu',
'appt.title':'Yi alƙawari','appt.lead':'Zaɓi rana da lokacin da ya dace maka. Don gaggawa, kar a jira alƙawari. Kira ko WhatsApp gare mu nan da nan.',
'appt.step1':'1. Zaɓi rana','appt.step2':'2. Bayananka','appt.svc':'Hidimar da ake buƙata','appt.sel':'Zaɓi hidima','appt.name':'Cikakken suna','appt.phone':'Lambar waya','appt.notes':'Wani abu da ya kamata mu sani? (na zaɓi)','appt.notes.ph':'Misali: ziyara ta farko, alamomi, likitan da aka fi so...',
'appt.confirm':'Tabbatar da buƙatar alƙawari','appt.subnote':'Mika wa yana aika buƙatarka kai tsaye zuwa WhatsApp don ƙungiyarmu ta tabbatar da ita tare da kai.',
'appt.time':'Lokacin da aka fi so','appt.emg.note':'Ana ganin gaggawa nan da nan, kowane lokaci, ba sai ka jira lokaci ba.',
'appt.alert.date':'Don Allah zaɓi rana a kalanda.','appt.done':'Kusan ka gama, aika buƙatarka','appt.done.d':'Matsa ƙasa don aika waɗannan bayanai zuwa WhatsApp. Ƙungiyarmu za ta tabbatar da alƙawari tare da kai. Ba da data? Yi amfani da SMS.','appt.wa':'Aika ta WhatsApp','appt.sms':'Aika ta SMS (ba sai data ba)',
'contact.title':'Tuntuɓe mu','contact.lead':'Tambayoyi, ra’ayi, ko shirin ziyara, tuntube mu ta hanyar da ta fi sauƙi gare ka.',
'contact.call':'Kira mu','contact.wa':'WhatsApp','contact.wa.d':'Hanya mafi sauri don isa gare mu: matsa don tattaunawa.','contact.email':'Imel gare mu','contact.email.d':'Amsa cikin ranar aiki ɗaya','contact.telegram':'Telegram','contact.soon':'Nan ba da jimawa ba','contact.visit':'Zo gare mu',
'contact.form.t':'Aika mana saƙo','contact.subj':'Game da me?','contact.opt':'Zaɓi ɗaya','contact.opt1':'Tambaya gaba ɗaya','contact.opt2':'Ra’ayi ko ƙorafi','contact.opt3':'Tambaya kan alƙawari','contact.opt4':'Gaggawa: kira maimakon haka',
'contact.name':'Cikakken suna','contact.phone':'Lambar waya','contact.msg':'Saƙonka','contact.send':'Aika saƙo','contact.one':'Akwai mataki ɗaya',
'contact.one.d':'Aika wannan saƙo kai tsaye zuwa WhatsApp don ƙungiyarmu ta gani nan da nan. Ba da data? Yi amfani da SMS.',
'contact.hours.t':'Lokacin buɗewa','contact.hours.d':'Muna buɗe awa 24, kwana 7, har da hutun jama’a. Kulawar gaggawa ba ta tsayawa.',
'contact.before.t':'Kafin ka rubuto','contact.before.d':'Don wani abu na gaggawa, kira ko WhatsApp kai tsaye maimakon jiran amsa a nan, ya fi sauri kuma za a ɗauka nan da nan.',
'contact.priv.t':'Sirrin ka na da muhimmanci','contact.priv.d':'Duk abin da ka raba da mu sirri ne. Karanta',
'faq.title':'Tambayoyin da ake yawan yi',
'fees.title':'Kudade bayyanannu. Babu mamaki.','fees.lead':'Farashin jagora a ƙasa. Ana tabbatar da farashi na ƙarshe a rubuce kafin magani. Tuntube mu a WhatsApp don ainihin ƙididdiga don ziyararka ko haihuwa.',
'fees.emg.t':'Gaggawa da farko, takarda daga baya','fees.emg.d':'Ana ganin gaggawa da na haihuwa nan da nan, dare ko rana. Ana daidaita lissafi bayan an tabbatar da lafiya.',
'fees.note':'Farashi na canzawa da kayayyaki da ƙa’idojin HMO. Koyaushe tabbatar da ƙididdigarka a','fees.or':'ko a wurin karɓa.',
'fees.ins':'Inshora da NHIA','fees.selfpay':'Ba inshora? Barka da zuwa. Marasa inshora suna samun ƙididdiga a rubuce kafin kulawa ba ta gaggawa ba.',
'fees.confirm':'Tabbatar da inshora a WhatsApp','fees.book':'Yi alƙawarin ziyara','fees.bill':'Tuntuɓa don lissafi',
'mat.title':'Ciki mai aminci, haihuwa mai aminci.','mat.lead':'Ziyarar ciki, shirin haihuwa, da bin diddigi bayan haihuwa, ga sababbin uwaye da ƙwararru.',
'mat.book':'Yi alƙawarin ciki','mat.fees':'Kudaden haihuwa',
'mat.edd':'Ƙididdigar ranar haihuwa','mat.lmp':'Ranar farko ta haila ta ƙarshe (LMP)','mat.hint':'EDD = LMP + kwana 280. Zo da LMP ga kowace ziyara.',
'mat.enter':'Shigar da LMP don ganin ranar haihuwa da wace ziyara za a yi.','mat.anc':'Ziyarar ciki 8 (WHO)','mat.plan.t':'Shirin haihuwa','mat.plan.d':'Sami ƙididdigarka da wuri don babu mamaki a mako 34–36.',
'mat.plan.1':'Kudin haihuwa ta al’ada: ana faɗi kafin ranar haihuwa','mat.plan.2':'Ciki + haihuwa tare: ana faɗi a ziyarar rajista','mat.plan.3':'Bincike bayan haihuwa ga uwa + jariri: mako 1–6',
'mat.quote':'Sami ƙididdigar haihuwa','mat.aboutanc':'Game da kulawar ciki',
'mat.danger.t':'Alamun haɗarin ciki: zo yanzu','mat.danger.d':'Zubar jini mai yawa, ciwon kai mai tsanani da matsalar gani, farfadiya, ciwon ciki mai tsanani, ruwan ciki ya karye da wuri, jariri ya daina motsi, zazzabi mai zafi bayan haihuwa.',
'child.title':'Kowane allura. Kowane mataki.','child.lead':'Rigakafi akan jadawalin ƙasa, duba girma, da kulawa mai sauri idan yaro ba shi da lafiya, zo da katin rigakafi kowane lokaci.',
'child.book':'Yi alƙawarin yaro','child.imm':'Hidimar rigakafi','child.vax.t':'Duba ranakun allura','child.dob':'Ranar haihuwar yaro','child.hint':'Muna amfani da tazarar EPI ta Najeriya. Katin da ke asibiti ne ya fi tabbata.',
'child.free':'Alluran EPI na yau da kullum kyauta ne, zo da kati. An rasa allura? Muna cim ma cikin aminci; tuntube mu.',
'child.danger.t':'Alamun haɗari ga jariri: zo yanzu','child.growth.t':'Girma, abinci da ci gaba','child.growth.d':'Tambaya a kowace ziyara game da duba nauyi, shayarwa, abincin gida mai gina jiki, tsutsotsi, da gwajin sickle-cell/genotype. Zo da nauyin da ya gabata don mu zana jadawali.',
'child.nut':'Tambaya kan abinci','child.confirm':'Tabbatar da allura a WhatsApp','child.enter':'Shigar da ranar haihuwa don jerin ranaku.',
'out.title':'Muna zuwa al’ummarka.','out.lead':'Ranaku na mako a asibiti da ziyarar ƙauyuka. Ba da data? Yi amfani da SMS, yana aiki a kowace waya.',
'out.nodata.t':'Ba intanet, babu matsala','out.note':'Ranakun na canzawa lokacin gaggawa ko yaƙin rigakafi. Tabbatar ta SMS/WhatsApp kafin tafiya mai nisa.',
'out.rem.t':'Tunatar da ni ta SMS / WhatsApp','out.rem.d':'Matsa ɗaya yana ƙirƙirar saƙo, kawai matsa aika a wayarka.','out.wa':'Tunatarwa ta WhatsApp','out.sms':'Tunatarwa ta SMS (ba sai data ba)','out.help':'SMS HELP don gaggawa',
'priv.title':'Manufar Sirri','terms.title':'Sharuɗɗan Amfani','misc.other':'Wasu ayyuka','misc.ready.visit':'Shirya don ziyara?','misc.emg.skip':'Tsallake yin alƙawari:',
'misc.callnow':'kira mu yanzu','misc.or.open':'ko buɗe','misc.back':'Koma',
};

const UI_PCM = {
'nav.outreach':'Outreach','nav.faq':'FAQs','util.rural':'Rural access:','util.lang':'Language','util.low':'Low-data:','util.big':'Big text:','util.outreach':'Outreach schedule',
'hero.trust1':'Staff wey sabi and dey care','hero.trust2':'Clean and safe place','hero.trust3':'Modern equipment','hero.trust4':'Friendly service','hero.trust5':'Your health na our priority',
'hero.slide1.alt':'Safe birth, midwife with mama and newborn for our ward','hero.slide2.alt':'Our area clinic, families dey enter our welcoming clinic','hero.slide3.alt':'Protection for pikin, nurse dey vaccinate pikin for mama lap','hero.slide4.alt':'Care for community, check-up and health talk for street','hero.cap1':'Safe birth, day and night','hero.cap2':'Your area clinic, village heart, modern care','hero.cap3':'Every vaccine, on time','hero.cap4':'We dey come meet community','hero.pause':'Pause pictures','hero.play':'Play pictures',
'home.serv.kicker':'OUR SERVICES','home.serv.title':'Complete care, under one roof.',
'home.serv.learn':'Learn more',
'home.hub.m1t':'Belle & Delivery Hub','home.hub.m1d':'Due-date calculator, 8 antenatal visits, delivery-price help, and danger signs, for clear understanding.',
'home.hub.m1go':'Open maternity hub','home.hub.c1t':'Pikin Health & Vaccine Hub','home.hub.c1d':'Check vaccine dates from birth date, newborn danger signs, growth and food advice.',
'home.hub.c1go':'Open pikin hub',
'home.fa.kicker':'FIRST AID GUIDE','home.gal.kicker':'FOR PICTURES','home.gal.title':'Care wey you fit see.','home.fa.title':'Know wetin to do, before you reach us.',
'home.fa.desc':'For health emergency, first minutes na im matter pass. Our free Guide go show you simple steps for choking, bleeding, burns, fits, belle emergency and more, while you dey come meet us.',
'home.fa.open':'Open First Aid Guide','home.fa.disclaimer':'This one no replace emergency care.',
'home.fa.disclaimer2':'Always call or WhatsApp us, or the nearest emergency service, for anything serious, and start first aid as help dey come.',
'home.visit.kicker':'VISIT US','home.visit.title':'Reach us any way wey easy for you.',
'home.visit.desc':'Call, WhatsApp, or just waka enter, Mission City, Auta-Balefi, Karu LGA, Nasarawa State. We open every hour every day.',
'home.visit.wa':'WhatsApp us','home.visit.why':'Why families choose Ahu-Osose',
'home.visit.w1t':'Care round di clock','home.visit.w1d':'Emergency service no dey close, night or day.',
'home.visit.w2t':'Team wey dey care and sabi work','home.visit.w2d':'We go treat every patient like family.',
'home.visit.w3t':'Modern, clean place','home.visit.w3d':'Correct equipment for correct diagnosis and care.',
'crumb.home':'Home','about.title':'Care wey get community root.','about.lead':'We build Ahu-Osose Clinic on top one idea: say quality healthcare suppose feel personal, dey available anytime e needed, and treat every family wey enter our door with dignity.',
'about.mission':'Our mission','about.mission.t':'To give correct primary and maternity healthcare to families for Karu LGA and beyond, mix modern standard with community warmth, with special care for women, pikin, and village families.',
'about.values':'Our values','about.v1':'Care: we go attend to every patient with respect.','about.v2':'Compassion: we dey listen first, we treat person, no be only sickness.','about.v3':'Community: we dey for families around us, every hour every day.','about.v4':'Safety: clean equipment, clear permission, and private record for every mama and pikin.',
'about.protect':'How we dey protect mama and pikin','about.p1':'24/7 delivery-room ready and emergency check. Emergency go enter first.','about.p2':'Private antenatal, family planning, and young people talk.','about.p3':'Same-day lab result wey we go explain for plain language, with paper wey you go keep.',
'about.reg':'Registration & standards','about.cert':'Certificates dey for reception. We dey handle patient data under Nigeria Data Protection Act. See our',
'about.feesbox.t':'Fees & insurance','about.feesbox.d':'We dey publish guide price and we go confirm every bill for paper before care wey no be emergency.','about.feesbox.b':'See fees & insurance wey we accept',
'about.pending':'To be added','about.verified':'Verified',
'servlist.title':'Our services','servlist.lead':'From first belle visit to emergency care wey dey run 24/7, our team go support your family for every stage.',
'svc.who':'Who e be for','svc.expect':'Wetin to expect','svc.know':'Good to know','svc.plan':'You dey plan belle?','svc.plan.d':'Use Maternity Hub due-date calculator and visit list.','svc.plan.b':'Open Maternity Hub','svc.vax':'Check vaccine dates','svc.vax.d':'Put pikin birth date for full EPI list.','svc.vax.b':'Open Pikin Hub',
'svc.ready':'Ready to visit?','svc.ready.d':'Book ahead make we prepare for you, or just waka enter, we open 24/7.','svc.book':'Book this service','svc.ask':'Ask us for WhatsApp','svc.other':'Other services',
'team.title':'Meet people wey dey care for you','team.lead':'The doctors, nurse, midwife, laboratory scientist and community health practitioner wey dey look after you and your family, every day.',
'team.safety.t':'Your safety dey covered 24/7','team.safety.d':'Doctor, nurse/midwife, and lab dey cover every shift. Ask for duty list and licence paper for reception.',
'fa.title':'First Aid Guide','fa.lead':'Clear, simple steps for common emergency, so you go know wetin to do for first minutes.',
'fa.always':'Always call for help first.','fa.always.d':'This guide go support you till professional care land, e no replace am. For anything serious, call or WhatsApp us, or nearest emergency service, sharp-sharp.',
'fa.when':'When to call us sharp-sharp','fa.steps':'Steps to take','fa.need':'You need us now?','fa.need.d':'Call or WhatsApp us as you dey start first aid, every second dey help.','fa.back':'Back to First Aid Guide','fa.whats':'WhatsApp us now',
'appt.title':'Book appointment','appt.lead':'Pick date and time wey good for you. For emergency, abeg no wait for appointment. Call or WhatsApp us now-now.',
'appt.step1':'1. Choose date','appt.step2':'2. Your details','appt.svc':'Service wey you need','appt.sel':'Select service','appt.name':'Full name','appt.phone':'Phone number','appt.notes':'Anything we suppose know? (optional)','appt.notes.ph':'E.g. first visit, wetin you dey feel, doctor wey you like...',
'appt.confirm':'Confirm appointment request','appt.subnote':'To submit go send your request straight to our WhatsApp line make our team confirm am with you.',
'appt.time':'Time wey you like','appt.emg.note':'We dey see emergency now-now, anytime, no need to wait for slot.',
'appt.alert.date':'Abeg choose date for calendar.','appt.done':'E remain small, send your request','appt.done.d':'Tap below to send the details to our WhatsApp line. Our team go confirm your appointment. No data? Use SMS.','appt.wa':'Send via WhatsApp','appt.sms':'Send via SMS (no data needed)',
'contact.title':'Get in touch','contact.lead':'Questions, feedback, or to plan visit, reach us anyhow wey easy for you.',
'contact.call':'Call us','contact.wa':'WhatsApp','contact.wa.d':'Fastest way to reach us: tap to chat.','contact.email':'Email us','contact.email.d':'We go reply inside one working day','contact.telegram':'Telegram','contact.soon':'Coming soon','contact.visit':'Visit us',
'contact.form.t':'Send us message','contact.subj':'Wetin e be about?','contact.opt':'Select one','contact.opt1':'General question','contact.opt2':'Feedback or complain','contact.opt3':'Appointment question','contact.opt4':'Emergency: abeg call instead',
'contact.name':'Full name','contact.phone':'Phone number','contact.msg':'Your message','contact.send':'Send message','contact.one':'One tap remain',
'contact.one.d':'Send this message straight to our WhatsApp line make our team see am now. No data? Use SMS.',
'contact.hours.t':'Opening hours','contact.hours.d':'We open 24 hours, 7 days, including public holiday. Emergency care no dey stop.',
'contact.before.t':'Before you write','contact.before.d':'For anything urgent, call or WhatsApp us direct instead of to wait reply here, e faster and person go pick sharp.',
'contact.priv.t':'Your privacy matter','contact.priv.d':'Anything you share with us na secret. Read our',
'faq.title':'Questions wey people dey ask',
'fees.title':'Clear price. No story.','fees.lead':'Guide price dey below. We go confirm final cost for paper before treatment. Message us for WhatsApp for correct quote for your visit or delivery.',
'fees.emg.t':'Emergency first, paper later','fees.emg.d':'Urgent and belle emergency we go see am now-now, night or day. Bill go settle after we don stable you.',
'fees.note':'Price dey change with market and HMO rule. Always confirm your own quote for','fees.or':'or for reception.',
'fees.ins':'Insurance & NHIA','fees.selfpay':'No insurance? You dey welcome. People wey dey pay themselves go get paper quote before care wey no be emergency.',
'fees.confirm':'Confirm cover for WhatsApp','fees.book':'Book visit','fees.bill':'Contact for billing',
'mat.title':'Safe belle, safe delivery.','mat.lead':'Antenatal visits, delivery plan, and check after born, for new mama and mama wey don born before.',
'mat.book':'Book antenatal visit','mat.fees':'Delivery package & price',
'mat.edd':'Due-date calculator','mat.lmp':'First day of last period (LMP)','mat.hint':'EDD na LMP + 280 days. Carry LMP come every antenatal visit.',
'mat.enter':'Put your LMP to see due date and which visit to book next.','mat.anc':'Your 8 antenatal visits (WHO)','mat.plan.t':'Delivery plan','mat.plan.d':'Collect your own quote early make nothing surprise you for week 34–36.',
'mat.plan.1':'Normal delivery package: quote before due date','mat.plan.2':'Antenatal + delivery together: quote for booking visit','mat.plan.3':'Check after born for mama + pikin: week 1–6',
'mat.quote':'Get delivery quote','mat.aboutanc':'About antenatal care',
'mat.danger.t':'Belle danger signs: come now','mat.danger.d':'Heavy bleeding, serious headache with eye problem, fits, serious belle pain, water break early, pikin stop to move, high fever after delivery.',
'child.title':'Every vaccine. Every milestone.','child.lead':'Vaccine for national schedule, growth check, and fast care when pikin sick, carry vaccine card every time.',
'child.book':'Book pikin visit','child.imm':'Vaccine service','child.vax.t':'Vaccine date checker','child.dob':'Pikin date of birth','child.hint':'We dey use Nigeria EPI spacing. Card for clinic na final record.',
'child.free':'Normal EPI vaccine na free, carry card. Miss dose? We go catch up safely; message us.',
'child.danger.t':'Newborn danger signs : come now','child.growth.t':'Growth, food & development','child.growth.d':'Ask for every visit about weight check, breast milk, correct local food, worm medicine, and sickle-cell/genotype test. Carry old weight make we plot am.',
'child.nut':'Ask about food','child.confirm':'Confirm vaccine for WhatsApp','child.enter':'Put date of birth to list dates.',
'out.title':'We dey come your community.','out.lead':'Weekly clinic days plus village visits. No data? Use SMS, e dey work for any phone.',
'out.nodata.t':'No internet, no wahala','out.note':'Dates fit change for emergency or campaign. Confirm with SMS/WhatsApp before you travel far.',
'out.rem.t':'Remind me with SMS / WhatsApp','out.rem.d':'One tap go create message, just press send for your phone.','out.wa':'WhatsApp reminder','out.sms':'SMS reminder (no data needed)','out.help':'SMS HELP for emergency',
'priv.title':'Privacy Policy','terms.title':'Terms of Use','misc.other':'Other services','misc.ready.visit':'Ready to visit?','misc.emg.skip':'Skip booking:',
'misc.callnow':'call us now','misc.or.open':'or open','misc.back':'Back',
};

I18N.ha = Object.assign({}, I18N.en, UI_HA);
I18N.ha['priv.b1'] = 'Asibitin Ahu-Osose ya kuduri aniyar kare sirrin kowane mara lafiya da mai ziyartar shafin, bisa Dokar Kare Bayanai ta Najeriya (NDPA).';
I18N.ha['priv.b2'] = 'Bayanan da ka bayar ta fom, suna, lambar waya, da saƙo, ana amfani da su ne kawai don amsa maka da shirin ziyararka.';
I18N.ha['priv.b3'] = 'Fom ɗin yana buɗe saƙon WhatsApp/kira don isar da buƙatarka kai tsaye ga ƙungiyarmu. Ba mu sayarwa ko raba bayanka ga wasu ba.';
I18N.ha['priv.b4'] = 'Bayanan asibiti da aka tattara yayin ziyara ana ajiye su amintacce kuma sirri ne, ana bayyana su ne kawai da yardarka ko idan doka ta buƙata.';
I18N.ha['terms.b1'] = 'Wannan shafin yana bayar da bayani game da Asibitin Ahu-Osose da ayyukanta. Yana taimaka maka ka san asibiti kuma ka tuntube mu, bai maye gurbin ganin likita kai tsaye ba.';
I18N.ha['terms.b2'] = 'Jagoran Agaji yana bayar da bayanan agaji na gaba ɗaya don ilimantarwa. Bai maye gurbin kulawar likita, bincike, ko magani ba. Nemi kulawar gaggawa don lamari mai tsanani.';
I18N.ha['terms.b3'] = 'Mika buƙatar alƙawari ta shafin yana aika saƙo ga ƙungiyarmu ta WhatsApp; ba a tabbatar ba sai ma’aikatanmu sun amsa kai tsaye.';
I18N.ha['mat.msg.future'] = 'Wannan LMP na gaba, duba ranar.';
I18N.ha['mat.msg.over'] = 'An riga an wuce ranar haihuwa. Idan ka haihu, yi alƙawarin bincike bayan haihuwa gare ku da jariri.';
I18N.ha['mat.msg.due'] = 'Ranar haihuwa';
I18N.ha['mat.msg.send'] = 'Aika ranaku a WhatsApp';
I18N.pcm = Object.assign({}, I18N.en, UI_PCM);
I18N.pcm['priv.b1'] = 'Ahu-Osose Clinic don promise to protect privacy of every patient and website visitor, under Nigeria Data Protection Act (NDPA).';
I18N.pcm['priv.b2'] = 'Info wey you give for form, name, phone number, and message, na only to answer you and prepare for your visit.';
I18N.pcm['priv.b3'] = 'Form dey open WhatsApp/call message so your request go reach our team direct. We no dey sell or share your info with third party.';
I18N.pcm['priv.b4'] = 'Hospital record wey we collect for visit dey secure and secret, we go share am only with your permission or as law talk.';
I18N.pcm['terms.b1'] = 'This website dey give general info about Ahu-Osose Clinic and services. E dey help you know our clinic and reach us, e no be to replace to see doctor face-to-face.';
I18N.pcm['terms.b2'] = 'First Aid Guide dey give general first-aid info for teaching. E no replace doctor care, diagnosis, or treatment. Find emergency care for serious matter.';
I18N.pcm['terms.b3'] = 'To submit appointment request for website na to send message to our team via WhatsApp; e never confirm until our staff answer you direct.';
I18N.pcm['mat.msg.future'] = 'That LMP dey for future, check date.';
I18N.pcm['mat.msg.over'] = 'Due date don pass. If you don born, book after-born check for you and baby.';
I18N.pcm['mat.msg.due'] = 'Due date';
I18N.pcm['mat.msg.send'] = 'Send dates for WhatsApp';
Object.assign(I18N.en, {
'admin.title':'Staff: request queue','admin.lead':'Saved on this device. Confirm by WhatsApp/SMS, then mark status here. For real multi-device use, connect a backend endpoint.',
'admin.pin.t':'Enter staff PIN','admin.pin.ph':'PIN (default 1234, change it in data.js)','admin.open':'Open queue','admin.wrong':'Wrong PIN. Try again.',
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
'hero.slide1.alt':'Safe birth at Ahu-Osose, midwife with mother and newborn in our maternity ward','hero.slide2.alt':'Care at the rural-urban edge, families arriving at our welcoming clinic in Auta-Balefi','hero.slide3.alt':'Protected childhood, nurse immunizing a toddler on the mother\u2019s lap','hero.slide4.alt':'Care beyond our walls, community outreach, blood-pressure checks and health talks','hero.cap1':'Safe births, day and night','hero.cap2':'Your neighbourhood clinic, rural heart, modern care','hero.cap3':'Every vaccine, on time','hero.cap4':'We come to the community','hero.pause':'Pause slideshow','hero.play':'Play slideshow',
'home.serv.kicker':'OUR SERVICES','home.serv.title':'Complete care, under one roof.','home.serv.learn':'Learn more',
'home.hub.m1t':'Maternity & Delivery Hub','home.hub.m1d':'Due-date calculator, 8 antenatal visits, delivery-cost help, and danger signs, in plain language.','home.hub.m1go':'Open maternity hub',
'home.hub.c1t':'Child Health & Immunization Hub','home.hub.c1d':'Check vaccine dates from the birth date, newborn danger signs, and growth and feeding advice.','home.hub.c1go':'Open child hub',
'home.fa.kicker':'FIRST AID GUIDE','home.gal.kicker':'IN PICTURES','home.gal.title':'Care you can see.','home.fa.title':'Know what to do, before you reach us.',
'home.fa.desc':'In a health emergency, the first minutes matter most. Our free guide shows simple steps for choking, bleeding, burns, seizures, pregnancy emergencies and more, while you make your way to us.',
'home.fa.open':'Open First Aid Guide','home.fa.disclaimer':'This does not replace emergency care.',
'home.fa.disclaimer2':'Always call or WhatsApp us, or the nearest emergency service, for anything serious, and start first aid while help is on the way.',
'home.visit.kicker':'VISIT US','home.visit.title':'Reach us whichever way is easiest for you.',
'home.visit.desc':'Call, WhatsApp, or walk in directly, Mission City, Auta-Balefi, Karu LGA, Nasarawa State. We are open every hour of every day.',
'home.visit.wa':'WhatsApp us','home.visit.why':'Why families choose Ahu-Osose',
'home.visit.w1t':'Care day and night','home.visit.w1d':'Emergency services never close, night or day.',
'home.visit.w2t':'A caring, experienced team','home.visit.w2d':'Every patient is treated like family.',
'home.visit.w3t':'Modern equipment and cleanliness','home.visit.w3d':'Reliable equipment for accurate diagnosis and care.',
'crumb.home':'Home',
'about.title':'Care rooted in community.','about.lead':'Ahu-Osose Clinic was built on one idea: quality healthcare should feel personal, be available whenever it is needed, and treat every family that walks through our door with dignity.',
'about.mission':'Our mission','about.mission.t':'To provide quality primary and maternity healthcare to families in Karu LGA and beyond, combining modern standards with community warmth, especially for women, children, and rural families.',
'about.values':'Our values','about.v1':'Care: every patient is attended to with respect.','about.v2':'Compassion: we listen first; we treat the person, not only the illness.','about.v3':'Community: we are here for the families around us, every hour of every day.','about.v4':'Safety: clean equipment, clear consent, and confidential records for every mother and child.',
'about.protect':'How we protect mothers and children','about.p1':'24/7 delivery-room readiness and emergency triage. Emergencies go first.','about.p2':'Private antenatal, family planning, and youth consultations.','about.p3':'Same-day lab results explained in plain language, with a written report you can keep.',
'about.reg':'Registration & standards','about.cert':'Certificates are displayed at reception. Patient data is handled under the Nigeria Data Protection Act. See our',
'about.feesbox.t':'Fees & insurance','about.feesbox.d':'We publish guide prices and confirm every bill in writing before non-emergency care.','about.feesbox.b':'See fees & accepted insurance',
'about.pending':'Pending','about.verified':'Verified',
'servlist.title':'Our services','servlist.lead':'From the first antenatal visit to 24/7 emergency care, our team supports your family at every stage.',
'svc.who':'Who is this for?','svc.expect':'What to expect','svc.know':'Good to know','svc.plan':'Planning a pregnancy?','svc.plan.d':'Use the Maternity Hub due-date calculator and visit schedule.','svc.plan.b':'Open Maternity Hub',
'svc.vax':'Check vaccine dates','svc.vax.d':'Enter the child\u2019s birth date for the full EPI list.','svc.vax.b':'Open Child Hub',
'svc.ready':'Ready to visit?','svc.ready.d':'Book ahead so we can prepare for you, or just walk in, we are open 24/7.','svc.book':'Book this service','svc.ask':'Ask us on WhatsApp','svc.other':'Other services',
'team.title':'Meet the people who care for you','team.lead':'The doctors, nurse, midwife, laboratory scientist and community health practitioner who look after you and your family, every day.',
'team.safety.t':'Your safety is covered 24/7','team.safety.d':'A doctor, nurse/midwife, and laboratory cover every shift. Ask at reception for the duty roster and licence documents.',
'fa.title':'First Aid Guide','fa.lead':'Clear, simple steps for common emergencies, so you know what to do in the first minutes.',
'fa.always':'Always call for help first.','fa.always.d':'This guide supports you until professional care arrives, it does not replace it. For anything serious, call or WhatsApp us, or the nearest emergency service, immediately.',
'fa.when':'When to call us immediately','fa.steps':'Steps to take','fa.need':'Do you need us now?','fa.need.d':'Call or WhatsApp us as you start first aid, every second helps.','fa.back':'Back to First Aid Guide','fa.whats':'WhatsApp us now',
'appt.title':'Book an appointment','appt.lead':'Choose a day and time that suits you. For emergencies, do not wait for an appointment. Call or WhatsApp us immediately.',
'appt.step1':'1. Choose a date','appt.step2':'2. Your details','appt.svc':'Service needed','appt.sel':'Select a service','appt.name':'Full name','appt.phone':'Phone number',
'appt.notes':'Anything we should know? (optional)','appt.notes.ph':'E.g. first visit, symptoms, preferred clinician...',
'appt.confirm':'Confirm appointment request','appt.subnote':'Submitting sends your request straight to our WhatsApp line so our team can confirm it with you.',
'appt.time':'Preferred time','appt.emg.note':'Emergencies are seen immediately, at any time, no need to wait for a slot.',
'appt.alert.date':'Please choose a date on the calendar.','appt.done':'Almost done, send your request','appt.done.d':'Tap below to send these details to WhatsApp. Our team will confirm your appointment. No data? Use SMS.',
'appt.wa':'Send via WhatsApp','appt.sms':'Send via SMS (no data needed)',
'contact.title':'Get in touch','contact.lead':'Questions, feedback, or to plan a visit, reach us whichever way is easiest for you.',
'contact.call':'Call us','contact.wa':'WhatsApp','contact.wa.d':'The fastest way to reach us: tap to chat.','contact.email':'Email us','contact.email.d':'We reply within one working day',
'contact.telegram':'Telegram','contact.soon':'Coming soon','contact.visit':'Visit us',
'contact.form.t':'Send us a message','contact.subj':'What is it about?','contact.opt':'Select one','contact.opt1':'General question','contact.opt2':'Feedback or complaint','contact.opt3':'Appointment question','contact.opt4':'Emergency: please call instead',
'contact.name':'Full name','contact.phone':'Phone number','contact.msg':'Your message','contact.send':'Send message','contact.one':'One tap remains',
'contact.one.d':'Send this message straight to our WhatsApp line so our team sees it immediately. No data? Use SMS.',
'contact.hours.t':'Opening hours','contact.hours.d':'We are open 24 hours, 7 days, including public holidays. Emergency care never stops.',
'contact.before.t':'Before you write','contact.before.d':'For anything urgent, call or WhatsApp us directly instead of waiting for a reply here, it is faster and someone will respond immediately.',
'contact.priv.t':'Your privacy matters','contact.priv.d':'Anything you share with us is confidential. Read our',
'faq.title':'Frequently asked questions',
'fees.title':'Clear prices. No surprises.','fees.lead':'Guide prices below. The final cost is always confirmed in writing before treatment. Message us on WhatsApp for an exact quote for your visit or delivery.',
'fees.emg.t':'Emergency first, paperwork later','fees.emg.d':'Urgent and maternity emergencies are seen immediately, night or day. Billing is settled after you are stable.',
'fees.note':'Prices change with supplies and HMO rules. Always confirm your own quote on','fees.or':'or at reception.',
'fees.ins':'Insurance & NHIA','fees.selfpay':'No insurance? You are welcome. Self-pay patients receive a written estimate before non-emergency care.',
'fees.confirm':'Confirm cover on WhatsApp','fees.book':'Book a visit','fees.bill':'Billing enquiries',
'mat.title':'Safe pregnancy, safe delivery.','mat.lead':'Antenatal visits, delivery planning, and follow-up after birth, for first-time and experienced mothers.',
'mat.book':'Book antenatal visit','mat.fees':'Delivery package & price','mat.edd':'Due-date calculator','mat.lmp':'First day of last period (LMP)',
'mat.hint':'EDD = LMP + 280 days. Bring your LMP to every antenatal visit.','mat.enter':'Enter your LMP to see the due date and which visit to book next.','mat.anc':'Your 8 antenatal visits (WHO)',
'mat.plan.t':'Delivery plan','mat.plan.d':'Get your own quote early so there are no surprises in weeks 34–36.',
'mat.plan.1':'Normal delivery package: quoted before the due date','mat.plan.2':'Antenatal + delivery together: quoted at the booking visit','mat.plan.3':'Check after birth for mother + baby: weeks 1–6',
'mat.quote':'Get a delivery quote','mat.aboutanc':'About antenatal care',
'mat.danger.t':'Pregnancy danger signs: come now','mat.danger.d':'Heavy bleeding, severe headache with vision problems, seizures, severe abdominal pain, waters breaking early, baby stops moving, high fever after delivery.',
'mat.msg.future':'That LMP is in the future, please check the date.','mat.msg.over':'The due date has passed. If you have delivered, please book a postnatal check for you and your baby.',
'mat.msg.due':'Estimated due date','mat.msg.send':'Send dates on WhatsApp',
'child.title':'Every vaccine. Every milestone.','child.lead':'Vaccines on the national schedule, growth checks, and fast care when a child is unwell, bring the immunization card every time.',
'child.book':'Book a child visit','child.imm':'Immunization service','child.vax.t':'Vaccine date checker','child.dob':'Child\u2019s date of birth',
'child.hint':'We use Nigeria\u2019s EPI spacing. The clinic card is the final record.',
'child.free':'Routine EPI vaccines are free, bring the card. Missed a dose? We catch up safely; message us.',
'child.danger.t':'Newborn danger signs : come now','child.growth.t':'Growth, feeding & development',
'child.growth.d':'Ask at every visit about weight checks, breastfeeding, nutritious local foods, deworming, and sickle-cell/genotype testing. Bring previous weights so we can chart them.',
'child.nut':'Ask about feeding','child.confirm':'Confirm vaccines on WhatsApp','child.enter':'Enter the date of birth to list the dates.',
'out.title':'We come to your community.','out.lead':'Weekly clinic days plus village visits. No data? Use SMS, it works on any phone.',
'out.nodata.t':'No internet, no problem','out.note':'Dates may change during emergencies or campaigns. Confirm by SMS/WhatsApp before travelling far.',
'out.rem.t':'Remind me by SMS / WhatsApp','out.rem.d':'One tap creates the message, just press send on your phone.',
'out.wa':'WhatsApp reminder','out.sms':'SMS reminder (no data needed)','out.help':'SMS HELP for emergencies',
'priv.title':'Privacy Policy',
'priv.b1':'Ahu-Osose Clinic is committed to protecting the privacy of every patient and website visitor, in line with the Nigeria Data Protection Act (NDPA).',
'priv.b2':'Details you share through our forms, name, phone number, and message, are used only to respond to you and prepare for your visit.',
'priv.b3':'Our forms open a WhatsApp message or call so your request reaches our team directly. We never sell or share your information with third parties.',
'priv.b4':'Clinical records collected during a visit are stored securely and kept confidential, shared only with your consent or as required by law.',
'terms.title':'Terms of Use',
'terms.b1':'This website provides general information about Ahu-Osose Clinic and its services. It helps you get to know us and reach us, it does not replace seeing a clinician in person.',
'terms.b2':'Our First Aid Guide gives general first-aid information for education. It does not replace medical care, diagnosis, or treatment. Seek emergency care for anything serious.',
'terms.b3':'Submitting an appointment request through this site sends a message to our team via WhatsApp; it is not confirmed until our staff reply to you directly.',
'misc.other':'Other services','misc.ready.visit':'Ready to visit?','misc.emg.skip':'Skip booking:','misc.callnow':'call us now','misc.or.open':'or open','misc.back':'Back'
});
Object.assign(I18N.ha, {
'admin.title':'Ma’aikata: jerin buƙatu','admin.lead':'An ajiye a wannan na’ura. Tabbatar ta WhatsApp/SMS, sannan sa matsayi a nan.',
'admin.pin.t':'Shigar da PIN na ma’aikata','admin.pin.ph':'PIN (1234, canza a data.js)','admin.open':'Buɗe jerin','admin.wrong':'PIN ba daidai ba. Sake gwada.',
'admin.pending':'Ana jira','admin.confirmed':'An tabbatar','admin.cancelled':'An soke','admin.all':'Duka',
'admin.empty':'Babu buƙatun da aka ajiye a wannan na’ura tukuna.',
'admin.export':'Fitar CSV','admin.clear':'Share ajiya','admin.confirm':'Tabbatar','admin.cancel':'Soke','admin.reopen':'Mayar',
'admin.bookings':'Alƙawura','admin.messages':'Saƙonni','admin.ref':'Ref','admin.when':'Yaushe','admin.who':'Waye','admin.detail':'Bayani',
'admin.saved':'An ajiye a na’ura','admin.synced':'An aika backend','admin.savefail':'An ajiye a na’ura (backend bai kai ba)',
'pay.t':'Biya / ajiya','pay.d':'Biya online ko tura zuwa asusun asibiti. Zo da shaidar biya.',
'pay.online':'Biya online','pay.transfer':'Tura banki','pay.ask':'Tambaya hanyar biya a WhatsApp'
});
Object.assign(I18N.pcm, {
'admin.title':'Staff: request list','admin.lead':'We save am for this device. Confirm with WhatsApp/SMS, then mark status here.',
'admin.pin.t':'Put staff PIN','admin.pin.ph':'PIN (1234, change am for data.js)','admin.open':'Open list','admin.wrong':'PIN no correct. Try again.',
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
laboratory:{name:'Dakin Gwaji',short:'Ingantaccen gwaji mai sauri don tallafa wa kowane bincike da magani.',who:'Duk wanda ke buƙatar gwaji, da takardar likita ko ba tare da ita ba.',expect:'Gwajin zazzabin cizon sauro, typhoid, ƙididdigar jini, ciki, ƙungiyar jini da genotype, da sakamako a saukake.',note:'Yawancin sakamako na fitowa a rana ɗaya.'},
vaccination:{name:'Allura',short:'Allura ga yara da manya daga ƙwararru a wuri mai tsabta da aminci.',who:'Yara akan jadawalin ƙasa, da manya don tafiya ko alluran yau da kullum.',expect:'Ƙaramin tantancewa, allurar, da shawara kan alamun da za a kula da su.',note:'Muna adana allura a sanyi yadda ya kamata.'},
ultrasound:{name:'Na’urar Duba Ciki (Scan)',short:'Scan na ciki, ciki da jiki gaba ɗaya da kayan zamani.',who:'Mata masu ciki da duk wanda ke buƙatar scan na ciki ko jiki.',expect:'Zaman scan mai daɗi, a duba hotuna tare da kai, da rubutaccen rahoto.',note:'Don scan na ciki, zo da mafitsara mai cike da wuri sai an faɗi akasin haka.'},
'family-planning':{name:'Tsarin Iyali',short:'Shawara sirri da hanyoyin tsarin iyali, shirya yau, don gobe mai kyau.',who:'Duk wanda ke so ya tsara, ya jinkirta ko ya hana ciki.',expect:'Tattaunawa sirri kan zaɓuɓɓuka, da taimako don zaɓar da fara hanyar da ta dace.',note:'Duk abin da aka tattauna a nan sirri ne.'},
consultation:{name:'Shawara da Likita',short:'Bincike da magani don cututtukan yau da kullum da masu ɗorewa.',who:'Duk wanda ba shi da lafiya, ko mai fama da hawan jini ko ciwon sukari.',expect:'Cikakkiyar shawara, gwaje-gwaje a wurin, da tsarin magani da ka fahimta.',note:'Don gaggawa, faɗa wa wurin karɓa nan da nan.'},
emergency:{name:'Gaggawa',short:'Kulawar gaggawa 24/7 don haɗari, rashin lafiya kwatsam da gaggawar haihuwa.',who:'Duk wanda ke cikin gaggawa, ba sai alƙawari ba, ko yaushe.',expect:'Kulawa nan da nan dare ko rana. Kira/WhatsApp yayin da kake zuwa kuma amfani da Jagoran Agaji.',note:'Idan ba za ka iya samun mu ba kuma lamari mai haɗari ne, je wurin gaggawa mafi kusa.'}
};
const SVC_PCM = {
immunization:{name:'Immunization',short:'Normal and catch-up vaccine wey dey protect pikin from disease.',who:'Small pikin, children and adult wey never complete dose.',expect:'Quick check, vaccine from trained staff, and updated card to track dose.',note:'Waka enter welcome, or book ahead make we ready.'},
antenatal:{name:'Antenatal Care',short:'Correct care for every stage of belle, for healthy mama and safe delivery.',who:'Women wey get belle or wan get belle, for any stage.',expect:'Regular check, growth and wellness check for you and baby, food and birth-plan advice.',note:'Carry old antenatal record if you get am.'},
laboratory:{name:'Lab',short:'Correct and fast test to support every diagnosis and treatment.',who:'Anybody wey need test, with or without doctor paper.',expect:'Malaria, typhoid, blood count, belle test, blood group and genotype, with result for plain language.',note:'Most results dey ready same day.'},
vaccination:{name:'Vaccination',short:'Vaccine for pikin and adult, from trained staff for safe, clean place.',who:'Pikin for national schedule, and adult for travel or normal vaccine.',expect:'Small check to confirm correct vaccine, the vaccine, and wetin to watch after.',note:'We dey keep cold-chain well-well.'},
ultrasound:{name:'Scan',short:'Belle, belle and general scan with modern machine.',who:'Women wey get belle and anybody wey need belle or general scan.',expect:'Comfortable scan, we go review image with you, and written report wey you go keep.',note:'For belle scan, come with bladder wey full for early belle unless dem talk another thing.'},
'family-planning':{name:'Family Planning',short:'Secret advice and family planning methods, plan today, for better tomorrow.',who:'Anybody wey wan space, plan or stop belle.',expect:'Private talk about options, and help to choose and start method wey fit your life.',note:'Everything here na secret.'},
consultation:{name:'General Consultation',short:'Find sickness and treat am for everyday illness and long sickness.',who:'Anybody wey sick, or dey manage high blood or diabetes.',expect:'Correct talk with doctor, lab test for ground, and treatment plan wey you understand.',note:'For urgent case, tell front desk now-now.'},
emergency:{name:'Emergency',short:'24/7 emergency care for accident, sudden sickness and belle emergency.',who:'Anybody wey dey for emergency, no need appointment, anytime.',expect:'Sharp attention day or night. Call/WhatsApp as you dey come and use First Aid Guide.',note:'If you no fit reach us and e be life matter, go nearest emergency place.'}
};
const FAQ_HA = [
{q:'Shin sai na yi alƙawari kafin a gan ni?',a:'A’a, muna buɗe 24/7 kuma muna karɓar wanda ya zo kai tsaye, musamman gaggawa. Alƙawari yana taimaka mana mu shirya maka.'},
{q:'Me zan zo da shi don ciki ko shawara?',a:'Zo da tsoffin takardun ciki ko lafiya, katin shaida, da jerin magungunan da kake sha.'},
{q:'Kuna karɓar gaggawa da dare?',a:'I, gaggawa tana gudana awa 24 kowace rana. Kira/WhatsApp yayin da kake zuwa don mu shirya.'},
{q:'Shin bayanina sirri ne?',a:'I. Shawara, sakamakon gwaji da tsarin iyali duka sirri ne tsakaninka da ƙungiyar asibiti.'},
{q:'Zan iya tuntubar asibiti a WhatsApp don tambaya?',a:'I, yi amfani da WhatsApp a shafin don tambayoyi ko shirin ziyara. Don gaggawa, kira kai tsaye.'}
];
const FAQ_PCM = [
{q:'I must book before dem go see me?',a:'No, we open 24/7 and walk-in always welcome, especially emergency. To book just help us prepare for you.'},
{q:'Wetin I go carry come for belle or check?',a:'Carry old belle or hospital record, ID, and list of drugs wey you dey take.'},
{q:'Una dey take night emergency?',a:'Yes. Emergency dey run 24 hours every day. Call/WhatsApp as you dey come make we ready.'},
{q:'My info dey secret?',a:'Yes. Talk, test result and family planning na secret between you and our team.'},
{q:'I fit chat clinic for WhatsApp for question?',a:'Yes, use WhatsApp button for question or to plan visit. For emergency, call direct.'}
];
const FEES_HA = [
{group:'Shawara',items:[{name:'Shawara gaba ɗaya (babba / yaro)',price:'Tabbatar a WhatsApp'},{name:'Ziyarar ciki (yau da kullum)',price:'Tabbatar a WhatsApp'},{name:'Binciken gaggawa (24/7)',price:'Lissafi gwargwadon kulawa, tambaya a isowa'}]},
{group:'Haihuwa',items:[{name:'Kudin haihuwa ta al’ada',price:'Ƙididdiga kafin ranar haihuwa'},{name:'Ciki + haihuwa tare',price:'Ƙididdiga a ziyarar rajista'},{name:'Bincike bayan haihuwa (uwa + jariri)',price:'Tabbatar a WhatsApp'}]},
{group:'Scan da gwaje-gwaje',items:[{name:'Scan na ciki',price:'Tabbatar a WhatsApp'},{name:'Zazzabin sauro / typhoid / ƙididdigar jini',price:'Tabbatar a WhatsApp'},{name:'Ƙungiyar jini, genotype, gwajin ciki',price:'Tabbatar a WhatsApp'}]},
{group:'Rigakafi',items:[{name:'Rigakafin yara (jadawalin EPI)',price:'Kyauta, zo da kati'},{name:'Shawara kan tsarin iyali',price:'Tabbatar a WhatsApp'},{name:'Hanyar tsarin iyali',price:'Farashi gwargwadon hanya, tambaya a asibiti'}]}
];
const FEES_PCM = [
{group:'Consultation',items:[{name:'General check (adult / pikin)',price:'Confirm for WhatsApp'},{name:'Antenatal visit (normal)',price:'Confirm for WhatsApp'},{name:'Emergency check (24/7)',price:'Bill as dem treat; ask as you land'}]},
{group:'Delivery',items:[{name:'Normal delivery package',price:'Quote before due date'},{name:'Antenatal + delivery join-body',price:'Quote for booking visit'},{name:'Check after born (mama + pikin)',price:'Confirm for WhatsApp'}]},
{group:'Scan & test',items:[{name:'Belle scan',price:'Confirm for WhatsApp'},{name:'Malaria / typhoid / blood count',price:'Confirm for WhatsApp'},{name:'Blood group, genotype, belle test',price:'Confirm for WhatsApp'}]},
{group:'Prevention',items:[{name:'Pikin vaccine (EPI schedule)',price:'Free, carry card'},{name:'Family planning advice',price:'Confirm for WhatsApp'},{name:'Family planning method',price:'Price depend on method, ask for clinic'}]}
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
'Laboratory Scientist':{role:'Laboratory Scientist',bio:'E dey run malaria, blood-count, belle and normal test with same-day result. Full profile dey come.'},
'Community Health Officer':{role:'Community Health Officer',bio:'E dey arrange antenatal class, vaccine days and community outreach. Full profile dey come.'}
};
const OUT_HA = [
{date:'Kowace Laraba 9am–1pm',place:'Asibiti: Ranar Rigakafi',detail:'Alluran EPI, cim ma waɗanda aka rasa, duba kati. Zo da katin yaro.'},
{date:'Kowace Jumma’a 10am–12pm',place:'Asibiti: Ajin Ciki',detail:'Shirin haihuwa, shayarwa, alamun haɗari, tambayoyi kan kuɗi.'},
{date:'Asabar ta farko kowane wata',place:'Ziyarar Auta-Balefi',detail:'Hawan jini, gwajin sauro, nauyin yara. Za a tabbatar da wuri a WhatsApp/SMS.'},
{date:'A bukata',place:'Taron ƙauye / coci / masallaci',detail:'Gayyace mu don rigakafi, tsabta, ko tsarin iyali. Aika mana rana.'}
];
const OUT_PCM = [
{date:'Every Wednesday 9am–1pm',place:'Clinic: Vaccine Day',detail:'Normal EPI vaccine, catch-up dose, card check. Carry pikin card.'},
{date:'Every Friday 10am–12pm',place:'Clinic: Antenatal Class',detail:'Birth plan, breast milk, danger signs, delivery-price question.'},
{date:'First Saturday monthly',place:'Auta-Balefi community visit',detail:'Blood pressure, malaria test, pikin weight. We go confirm venue for WhatsApp/SMS.'},
{date:'On request',place:'Village / church / mosque talk',detail:'Invite us for vaccine, hygiene, or family planning talk. Message us date.'}
];
const ANC_HA = [
{when:'Ziyarar rajista: da zarar an san ciki',focus:'Tabbatar ciki, ƙungiyar jini, genotype, gwajin HIV/syphilis/HB, rigakafin sauro, an fara shirin haihuwa.'},
{when:'Mako 13–16',focus:'Duba girma, hawan jini, ƙarancin jini, scan idan ana buƙata, shawara kan abinci da sauro.'},
{when:'Mako 20',focus:'Duba girma da motsin jariri, scan inda ya dace, nazarin shirin haihuwa.'},
{when:'Mako 26',focus:'Hawan jini, fitsari, sake duba jini, alamun haihuwa da wuri, jerin kayan haihuwa.'},
{when:'Mako 30',focus:'Girma, matsayi, tabbatar da shirin haihuwa, tsarin sufuri, lambar gaggawa.'},
{when:'Mako 34',focus:'Gwajin ƙarshe, ƙididdigar haihuwa, shirin shayarwa da bayan haihuwa.'},
{when:'Mako 36–40 (mako-mako)',focus:'Bincike mako-mako; motsin jariri, kumburi, ciwon kai ko zubar jini.'},
{when:'Bayan haihuwa: 24h, rana ta 3, mako 1–6',focus:'Zubar jinin uwa, zazzabi da shayarwa da kuma cibiya, ɗumi, ciyarwa da allurar jariri.'}
];
const ANC_PCM = [
{when:'Booking visit: as you know say belle dey',focus:'Confirm belle, blood group, genotype, HIV/syphilis/HB test, malaria prevention, start birth plan.'},
{when:'Week 13–16',focus:'Growth check, blood pressure, blood shortage check, scan if needed, food and mosquito advice.'},
{when:'Week 20',focus:'Baby growth and movement check, scan where needed, review birth plan.'},
{when:'Week 26',focus:'Blood pressure, urine, blood recheck, early-born warning, delivery-bag list.'},
{when:'Week 30',focus:'Growth, position, confirm birth plan, transport plan, emergency number.'},
{when:'Week 34',focus:'Final lab, delivery quote, breast milk and after-born plan.'},
{when:'Week 36–40 (weekly)',focus:'Weekly check; baby movement, swelling, headache or bleeding.'},
{when:'After born: 24h, day 3, week 1–6',focus:'Mama bleeding, fever and breast milk check plus newborn cord, warmth, feeding and vaccine check.'}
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
window.locFirstAidSigns = function(id){
  const lang=L(); if(lang==='en'){ const f=FIRSTAID.find(x=>x.id===id); return (f&&f.signs)?f.signs:[]; }
  const all = (typeof FA_TR_SIGNS!=='undefined') ? FA_TR_SIGNS[lang] : null;
  if(all && all[id]) return all[id];
  const f=FIRSTAID.find(x=>x.id===id); return (f&&f.signs)?f.signs:[];
};
})();

/* ---- First-aid steps: Hausa ---- */
const FA_TR_STEPS_HA = {
choking:['Tambaya "kana shaƙewa?" Idan yana tari sosai, bar shi ya ci gaba da tari. Kar a tsoma baki.','Idan ba ya iya tari, magana ko numfashi, tsaya a bayansa, karkatar da shi gaba, kuma buga baya sau 5 tsakanin kafadu da dugadugan hannu.','Idan bai fita ba, yi matsin ciki sau 5: tsaya a bayansa, yi dunƙule sama da cibiya, kama da ɗayan hannu, kuma ja ciki da sama da ƙarfi.','Maimaita buga baya 5 da matsin ciki 5 har abin ya fita ko mutum ya iya numfashi/tari.','Idan ya sume, kwantar da shi a hankali kuma kira mu nan da nan yayin da ka fara CPR.','Ga jariri ƙasa da shekara 1, yi buga baya da matsin ƙirji a hankali. Kira mu nan da nan don jagora.'],
bleeding:['Wanke hannu ko sa safar hannu idan akwai, don kare kanku.','Cire ko yanke tufafi don ganin rauni, amma bar babban abu da ya makale a ciki.','Danna kai tsaye da ƙarfi da tsabtataccen zane, kuma ci gaba da matsi. Kar a ɗaga don dubawa.','Idan jini ya jika, ƙara zane a sama maimakon cire na farko.','Ɗaga wurin da ya ji rauni sama da matakin zuciya idan zai yiwu, yayin da ake matsi.','Ci gaba da matsi, sa mutum dumi da natsuwa, kuma kira/WhatsApp gare mu yayin da ake matsi.'],
burns:['Nisantar da mutum daga abin da ya ƙone; don wutar lantarki, kashe wuta da farko.','Sanyaya ƙonawa ƙarƙashin ruwan famfo (ba mai sanyi ƙanƙara ba) na minti 10 zuwa 20.','Cire agogo ko tufafi matse kafin kumburi, sai wanda ya manne da fata.','Rufe da zane mai tsabta ko leda. Kar a sa ƙanƙara, man shanu, man goge baki ko kwai.','Kar a fashe kumfa.','Don wani abu da ya wuce ƙaramin ƙonewa, zo ko kira mu nan da nan.'],
fainting:['Idan mutum na jin suma, kwantar da shi kuma ɗaga ƙafafu, ko zaunar da shi ya sunkuyar da kai tsakanin gwiwoyi.','Idan ya riga ya sume kuma yana numfashi, kwantar da shi a baya kuma ɗaga ƙafafu kamar 30cm.','Sake tufafi matse a wuya, ba da iska. Kar a cika mutane a kusa.','Duba numfashi. Idan ba ya numfashi yadda ya kamata, fara CPR kuma kira mu nan da nan.','Da zarar ya farka, bar shi a kwance ya huta. Kar a tayar da shi da sauri ko ba abinci/ruwa nan da nan.','Zo da shi bincike ko bayan ya warke, musamman idan wannan ne karo na farko.'],
seizure:['Natsu kuma zauna tare da mutum. Kar a bar shi shi kaɗai.','Nisantar da abubuwa masu tauri, kuma sa abu mai laushi ƙarƙashin kai.','Kar a riƙe shi kuma kar a sa komai a baki.','Ƙididdige lokaci. Da zarar girgiza ta tsaya, juya shi gefe don hanyar iska ta buɗe.','Ga yaro mai zazzabi, sassauta tufafi da sanyaya ɗaki, amma kar a sa shi cikin ruwan sanyi.','Kira ko zo da shi gare mu da zarar ta tsaya, koda ta tsaya da kanta.'],
snakebite:['Natsar da mutum kuma kada ya motsa. Motsi na sa guba ta yaɗu da sauri.','Cire zobe, agogo ko tufafi matse kusa da cizo kafin kumburi.','Ajiye gaɓar da aka sara ƙasa da matakin zuciya, kuma daure ta kamar karaya idan zai yiwu.','Kar a yanke rauni, kar a tsotsi guba, kuma kar a daure da ƙarfi ko sa ƙanƙara.','Lura da lokacin sara; idan zai yiwu ka tuna da kamannin macijin. Kar a ɓata lokaci don kamawa.','Kira ko zo gare mu nan da nan don maganin guba.'],
poisoning:['Fitar da mutum zuwa iska mai kyau idan ya shaki hayaki.','Kar a sa shi ya amai sai ma’aikacin lafiya ya faɗa.','Idan abu ya taɓa fata ko ido, wanke da ruwa mai tsabta.','Ajiye kwandon abin don nuna wa likitoci.','Idan baya numfashi amma yana suma, kwantar da shi gefe.','Kira mu nan da nan da bayanai: me, nawa, yaushe.'],
'not-breathing':['Duba amsawa. Taɓa kafadu kuma kira. Idan babu amsa, kira taimako kuma sa wani ya kira mu nan da nan.','Kwantar da shi a baya a wuri mai tauri kuma buɗe hanyar iska ta ɗaga kai da haɓa.','Duba numfashi na daƙiƙa 10. Idan ba ya numfashi yadda ya kamata, fara matsin ƙirji nan da nan.','Sanya dugadugan hannu a tsakiyar ƙirji, hannu ɗaya a sama, kuma tura da ƙarfi, kamar 5 zuwa 6cm, sau 100 zuwa 120 a minti.','Yi matsi 30, sannan idan ka iya, numfashi 2, ci gaba da zagaye 30:2.','Ci gaba har ya fara numfashi, ƙwararru su karɓa, ko ba za ka iya ba.'],
'pregnancy-emergency':['Natsu kuma kwantar da uwa gefen hagu, wanda ya fi aminci gare ta da jariri.','Kar a ba ta abinci ko abin sha idan ana buƙatar magani na gaggawa.','Lura da lokacin da alamomi suka fara da abubuwan ban mamaki, kamar jini ko motsin jariri.','Kira/WhatsApp gare mu nan da nan da waɗannan bayanai don mu shirya.','Idan ba za ka iya samun mu ba kuma alamomi masu tsanani ne, je wurin haihuwa mafi kusa nan da nan.','Sa ta dumi kuma cikin kwanciyar hankali a hanya.'],
malaria:['Idan ana zargin zazzabin sauro, yi gwajin jini (RDT) da wuri — a gida ko a asibiti. Kar a yi zato.','Fara maganin zazzabin sauro daidai bayan sakamako mai kyau, bisa umarnin likita. Sha cikakken adadin.','Rage zazzabi: cire tufafi masu yawa, shafa jiki da ruwan ɗumi, kuma ba paracetamol gwargwadon shekaru/nauyi. Kar a nannade yaro mai zazzabi sosai.','Ba ruwa sosai — ruwa, nono ga jarirai, ko ORS idan akwai amai ko gudawa. Fitsari mai duhu alamar haɗari ce.','Ci gaba da sa ido dare. Idan wata alamar haɗari ta bayyana, ko zazzabi ya wuce awa 24 duk da magani, zo gare mu nan da nan.'],
diarrhoea:['Fara maganin ORS nan da nan: narkar da buhun ORS ɗaya a litar ruwa mai tsabta. Ba kaɗan-kaɗan akai-akai — cokali kaɗan kowane minti.','Babu ORS? Haɗa rabin cokalin gishiri da cokali shida na sukari a litar ruwa mai tsabta da aka tafasa. Ya kamata ya ɗanɗana kamar hawaye, ba mai gishiri ba.','Ci gaba da ciyarwa: ci gaba da shayar da jarirai nono, kuma ba yara da manya abinci na yau da kullum. Kar a daina abinci.','Ba yara masu gudawa zinc (10–20mg kullum na kwana 10–14) bisa shawarar ma’aikacin lafiya; yana rage tsawon cuta.','Kar a ba maganin rigakafi ko maganin dakatar da gudawa da kanka. Idan alamomin haɗari sun bayyana, ko gudawa ta wuce kwana 2, zo gare mu nan da nan.'],
asthma:['Zaunar da mutum — kar a kwantar da shi. Natsu kuma kwantar masa da hankali; firgici yana ƙara tsananta numfashi.','Taimaka masa ya yi amfani da maganin shaka (salbutamol): huci 4 ta na’ura, ɗaya bayan ɗaya da numfashi a hankali. Maimaita kowane minti 4 idan ana zuwa asibiti.','Nisanta daga abubuwan da ke jawo hari: hayaki, ƙura, turare mai ƙarfi, hayakin girki. Sake tufafi matse a wuya.','Idan babu maganin shaka, bar mutum a zaune ba tare da motsi ba, kuma kai shi wurin kulawa da sauri — kar a bar shi shi kaɗai.','Bayan hari ya lafa, zo don duba: harin da ke buƙatar maganin shaka fiye da sau biyu a mako na nufin tsarin asma ya kamata ya canza.'],
heatstroke:['Kai mutum zuwa inuwa ko wuri mafi sanyi nan da nan. Kwantar da shi kuma ɗaga ƙafafu kaɗan.','Sanyaya da sauri: cire tufafi masu yawa, yi masa iska, kuma shafa jiki da ruwa mai sanyi — musamman wuya, hammata da cinya.','Idan yana a fadake, ba ruwan sanyi ko ORS kaɗan-kaɗan. Kar a ba giya, abin sha mai zafi ko abin sha mai ƙarfi.','Don ciwon tsoka, huta tsokan kuma jawo shi a hankali yayin sanyaya da shan ruwa.','Idan akwai rudani, suma ko babu gumi duk da zafi, ɗauka a matsayin heatstroke: ci gaba da sanyaya yayin zuwa gare mu nan da nan.'],
dogbite:['Wanke rauni nan da nan da sabulu da ruwa mai gudana na cikakken minti 15. Wannan matakin kaɗai yana kawar da yawancin cutar.','Shafa iodine ko spirit bayan wankewa. Kar a rufe rauni sosai da bandeji a gida.','Kar a shafa barkono, ganye, ko magungunan gargajiya a rauni — ba sa kashe cutar kuma na iya tsananta ciwon.','Lura da kare: na gida ne ko na titi, an yi masa allura ko a’a, kuma ina yake yanzu. Idan zai yiwu, kula da dabbar na kwana 10 ba tare da kashe ta ba.','Zo gare mu ranar nan don allurar rabies da tetanus. Kowane awa na da muhimmanci — fara allura da wuri.'],
fracture:['Bar wurin da ya ji rauni ba tare da motsi ba. Kar a daidaita gaɓa mai lanƙwasa ko tura ƙashi ciki.','Tallafa masa da katako: jarida mai naɗewa, sanda ko kwali a ɗaure sama da ƙasa da karyewa da zane — sosai amma ba sosai ba.','Sanyaya kumburi da abu mai sanyi a nannade da zane na minti 15. Cire zobba, agogo da takalma matse kafin kumburi.','Don buɗaɗɗen rauni a kan karyewa, rufe da zane mai tsabta. Kar a wanke ciki sosai.','Ɗauka — kar a yi tafiya — da mutum zuwa wurin kulawa. Don raunin baya, wuya ko kai, bar shi a kwance ba tare da motsi ba kuma kira mu.'],
nosebleed:['Zauna kuma sunkuyar da kai gaba kaɗan — kar a mayar da kai baya, don jini kada ya shiga makogwaro.','Matse ƙasan hanci mai laushi da babban yatsa da yatsa, kuma riƙe ba tare da dubawa ba na cikakken minti 15.','Tofa jinin da ke baki maimakon haɗiyewa; haɗiyewa na jawo amai.','Bayan ya tsaya, huta na awa ɗaya: kar a busa hanci, kar a taba, abinci mai zafi ko ɗaukar nauyi mai nauyi ranar nan.','Don zuba akai-akai a harmattan, sa ɗan man shafawa a hanci kuma sha ruwa sosai kullum.'],
stroke:['Duba FAST: ce ya yi murmushi (gefe ɗaya ya lanƙwasa?), ya ɗaga hannuwa biyu (ɗaya ya faɗi?), ya maimaita jumla mai sauki (baƙon ko mai wahala?). Alama ɗaya = gaggawa.','Lura da lokacin da alamomi suka fara kuma gaya mana — shi ne ke kayyade maganin da zai yiwu.','Kwantar da mutum a gefe da kai ɗan ɗagawa idan ya sume ko yana amai. Sake tufafi matse.','Kar a ba abinci, ruwa, aspirin, man ja ko wani magani. Kar a jira don "gani idan zai wuce" — je nan da nan.','Bar shi natsuwa kuma ba tare da motsi ba yayin zuwa, kuma kira kafin zuwan ku don mu shirya.'],
heartattack:['Daina kowane aiki kuma zauna ko kwanta nan da nan. Bar mutum natsuwa ba tare da motsi ba — motsi na wahalar da zuciya.','Idan an rubuta masa, taimaka masa ya sha nitroglycerin ko tauna aspirin 300mg — sai dai idan yana rashin jituwa da shi.','Sake tufafi matse kuma buɗe tagogi don iska. Kar ya tuka mota da kansa zuwa asibiti.','Idan ya faɗi kuma bai numfashi ba, fara CPR kuma kira mu nan da nan.','Lura da lokacin da ciwo ya fara da yadda yake ji, kuma zo gare mu ko wurin gaggawa mafi kusa ba tare da jinkiri ba.'],
anaphylaxis:['Yi aiki da sauri: idan yana da allurar adrenaline (EpiPen), yi amfani da ita nan da nan a cinya — ko da ta tufafi.','Kwantar da mutum a baya da ƙafafu sama. Idan yana amai ko wahalar numfashi, juya shi a gefe.','Kira mu nan da nan ko da ya ji daɗi bayan allura — igiyar biyu na zuwa cikin sa’o’i.','Kar a ba abinci, ruwa ko wasu magunguna da baki yayin da martani ke ci gaba.','Bayan ya warke, zo don duba: gano abin da ke jawo hari kuma sami tsari da allura don gaba.'],
lowsugar:['Idan yana a fadake kuma yana iya haɗiyewa: ba sugar mai sauri nan da nan — allunan glucose 3–4, ƙaramin ruwan gwangwani, cokali 3 na sukari ko zuma a ruwa.','Sake dubawa bayan minti 15. Idan har yanzu rawar jiki ko rudani, maimaita sugar mai sauri.','Da zarar ya warke, ba abinci mai ɗorewa — burodi, gyada ko abinci — don kada ya sake faɗuwa.','Idan yana bacci, ruɗe ko ya sume: kar a ba komai da baki. Juya shi a gefe kuma kira mu nan da nan.','Bayan wani lamari mai tsanani, zo don duba magunguna, abinci da maƙasudin sugar don kada ya sake faruwa.'],
ebola:['Kar a taɓa mara lafiya, gadonsa, amainsa ko bayan gidansa da hannu babu safar hannu. Sa safar hannu ko leda idan dole ne a taimaka.','Ware mara lafiya daga wasu a ɗaki daban. Mutum ɗaya kaɗai ya shiga, da safar hannu da takunkumin fuska.','Wanke hannu da sabulu da ruwa bayan kowace hulɗa. Kashe cuta a tufafi da wuraren da suka ɓaci da maganin bleach mai ƙarfi (Jik).','Kar a wanke ko taɓa gawa. Kira hukumomin lafiya don binne lafiya — jana’iza na yaɗa Ebola da sauri.','Kira mu nan da nan don shawara da turawa cibiyar warewa. Waɗanda suka warke na bukatar bin diddigi — tallafa musu ba tare da kyama ba.'],
lassafever:['Ɗauki kowane zazzabi mai ɗorewa da muhimmanci: idan zazzabi ya ci gaba bayan cikakken maganin zazzabin sauro, koma wurin kulawa nan da nan kuma ambaci beraye a gida.','Ajiye abinci da ruwa a kwantena masu murfi, kuma tsaftace kicin da haraba don beraye kada su isa abinci.','Toshe ramukan beraye, sare ciyayi a kusa da gida, kuma zubar da shara nesa da gida. Kuliyoyi na rage beraye.','Kada a shanya abinci a ƙasa a gefen titi inda beraye ke wucewa; shanya a kan tudu kuma rufe shi.','Ma’aikatan jinya da masu kulawa: sa safar hannu da kowane mara lafiya mai zubar jini ko amai, kuma ware waɗanda ake zargi — Lassa na yaɗuwa a asibitoci ma.'],
coronavirus:['Yi gwaji da wuri idan zazzabi, tari, rashin ɗanɗano ko ƙamshi, ko ciwon jiki ya bayyana — da gwajin sauri ko zo asibiti.','Ware kanka a gida aƙalla kwana 5: ɗaki daban, takunkumin fuska kusa da wasu, babu baƙi, da iska mai kyau ta tagogi.','Kula da alamomi: hutu, ruwa sosai, da paracetamol don zazzabi da ciwo. Magungunan rigakafi ba sa maganin ƙwayoyin cuta — kar a nace.','Kula da numfashi sosai ga tsofaffi da masu hawan jini, ciwon sugar ko asma. Numfashin da ke tsananta na bukatar oxygen asibiti.','Hana yaɗuwa: wanke hannu akai-akai, sa takunkumin fuska a cunkoso, ci gaba da alluran rigakafi, kuma buɗe ɗakuna don iska.'],
mpox:['Kar a tozarta ko fashe kuraje. Tsaftace su da sabulu da ruwa, kuma rufe su a hankali don kada su yaɗa.','Ware kanka daga wasu har sai duka ƙorafe sun faɗi sabuwar fata ta fito — guji hulɗar fata, gadon haɗe da jima’i.','Zazzabi da ciwo: hutu, ruwa da paracetamol. Kula da yara sosai — bushewa na kama su da sauri.','Wanke hannu akai-akai kuma wanke tufafi da gadon kwanciya daban a ruwa mai zafi. Sa safar hannu yayin riƙe tufafin da aka yi amfani da su.','Zo gare mu don duba: muna tabbatar da cuta, muna maganin kuraje da suka kamu, kuma muna shawara lokacin da za a iya haɗuwa da wasu.']
};

/* ---- First-aid steps: Pidgin ---- */
const FA_TR_STEPS_PCM = {
choking:['Ask "you dey choke?" If e fit cough well, make e continue. No put hand.','If e no fit cough, talk or breathe, stand for back, bend am front, and hit back 5 times between shoulder with palm.','If e no commot, do 5 belle press: stand for back, make fist above navel, hold with other hand, pull inside and up well.','Repeat 5 back hit and 5 belle press till thing commot or person fit breathe/cough.','If person faint, lay am down gently and call us now as you start CPR.','For baby under 1 year, use gentle back hit and chest press. Call us now for guide.'],
bleeding:['Wash hand or wear glove if e dey, to protect una two.','Remove or cut cloth to see wound, but leave big thing wey enter inside.','Press down strong direct for wound with clean cloth, hold am. No dey open am to check.','If blood soak am, add another cloth on top, no remove first one.','Raise the place pass heart level if e possible, as you dey press.','Keep person warm and calm, dey press, and call/WhatsApp us as you dey press.'],
burns:['Carry person commot from wetin burn am; for light own, off power first.','Cool burn under tap water (no be ice water) for 10 to 20 minutes.','Remove tight cloth or jewel before swelling, unless e gum for skin.','Cover with clean soft cloth. No put ice, butter, toothpaste or egg.','No burst blister.','For anything pass small burn, call or carry person come now.'],
fainting:['If person dey feel faint, lay am down raise leg, or sit put head between knee.','If e don faint and dey breathe, lay am for back raise leg like 30cm make blood go brain.','Loose tight cloth for neck, give air. Make people no gather.','Check breathing. If e no dey breathe well, start CPR and call us now.','As e wake, leave am make e rest. No rush am stand or give food/water now.','Carry am come check even after e recover, especially if na first time.'],
seizure:['Calm down and stay with person. No leave am alone.','Clear hard things around, put soft thing under head.','No hold am down and no put anything for mouth.','Count time. As shaking stop, turn am side make air road open.','For pikin with fever fit, loose cloth and cool room, but no put am for cold water.','Call or carry am come as fit stop, even if e stop alone.'],
snakebite:['Calm person and make e no waka. Movement dey make poison spread fast.','Remove ring, watch or tight cloth near bite before swelling.','Keep bitten hand/leg below heart, tie am like fracture if you fit.','No cut wound, no suck poison, no tie tight rope or put ice.','Note time of bite; if e safe, remember how snake be. No waste time to catch am.','Call or carry person come now for anti-venom.'],
poisoning:['Carry person go fresh air if na smoke e breathe.','No make am vomit unless health worker talk am.','If thing touch skin or eye, wash with clean water well.','Keep container of the thing to show our doctors.','If person faint but dey breathe, lay am for side.','Call us now with full gist: wetin, how much, when.'],
'not-breathing':['Check response. Tap shoulder and shout. If no answer, call help make person call us now.','Lay am flat for back for hard ground and open air road by lift head.','Check breathing for 10 seconds. If e no dey breathe well, start chest press now.','Put palm for middle of chest, other hand on top, push hard, like 5 to 6cm, 100 to 120 times per minute.','Give 30 press, then if you sabi, 2 mouth breath, continue 30:2.','Continue till person breathe, trained help take over, or you no fit again.'],
'pregnancy-emergency':['Calm and lay mama for left side, na im safe pass for her and baby.','No give her food or drink in case dem need do emergency treatment.','Note when sign start and anything strange, like bleeding or when baby last move.','Call/WhatsApp us now with the gist make we prepare.','If you no fit reach us and sign strong, go nearest place wey fit do emergency belle care now.','Keep her warm and comfortable for road.'],
malaria:['If you suspect malaria, do rapid malaria test quick — for house with RDT kit or for clinic. No guess.','Start correct malaria drug only after test show positive, follow pack or health worker instruction. Finish complete dose.','Bring fever down: remove plenty cloth, clean body with lukewarm water, give paracetamol correct dose for age/weight. No wrap pikin wey get fever tight.','Give plenty fluid — water, breast milk for baby, or ORS if vomit or stool dey. Dark or small urine na danger sign.','Dey watch through night. If any danger sign show, or fever pass 24 hours even with drug, come meet us now — serious malaria dey kill quick but hospital fit treat am.'],
diarrhoea:['Start ORS now-now: dissolve one ORS sachet inside one litre clean water. Give small-small often — few spoon every few minutes.','No ORS? Mix half teaspoon salt and six teaspoon sugar inside one litre clean boiled water. E suppose taste like tears, no be salty.','Continue food: continue breast milk for baby, give normal food for pikin and adult. No stop food — body need strength.','Give zinc for pikin wey get stooling (10–20mg daily for 10–14 days) as health worker talk; e dey shorten sickness.','No give antibiotic or drug to stop stool yourself. If danger signs show, or stooling pass 2 days, come meet us now.'],
asthma:['Sit person up — no lay am flat. Calm down and pet am; fear dey make breathing worse.','Help am use blue inhaler (salbutamol): 4 puffs with spacer, one at a time with slow breath. Repeat every 4 minutes if una dey come clinic.','Commot from wetin dey cause am: smoke, dust, strong perfume, cooking smoke. Loose tight cloth for neck.','If no inhaler dey, make person sit still, and carry am go care quick — no leave am alone.','After attack calm down, come for review: attack wey need inhaler more than two times for week mean say asthma plan must change.'],
heatstroke:['Carry person go shade or coolest place now. Lay am down raise leg small.','Cool fast: remove plenty cloth, fan skin, clean full body with cool water — especially neck, armpit and lap.','If e dey awake, give cool water or ORS small-small. No give alcohol, hot drink or energy drink.','For cramp, rest the muscle stretch am gently as you dey cool and give water.','If confusion, faint or no sweat even with heat, treat am as heatstroke: dey cool as una dey come meet us now.'],
dogbite:['Wash wound now with plenty soap and running water for full 15 minutes. This one step dey remove most of the virus.','Put iodine or spirit after wash. No tie wound tight with bandage for house.','No put pepper, herbs or native mixture for wound — dem no dey kill virus and fit make sore worse.','Note the dog: e get owner or na street dog, dem vaccinate am or not, and where e dey now. If e safe, watch the animal for 10 days no kill am.','Come meet us same day for rabies vaccine and tetanus. Every hour dey count — start vaccine early.'],
fracture:['Make the injured part no move at all. No straighten leg wey bend or push bone enter.','Support am with splint: fold newspaper, stick or carton tie above and below break with cloth — firm but no too tight.','Cool swelling with cold thing wrap with cloth for 15 minutes. Remove ring, watch and tight shoe before swelling start.','For open wound on top break, cover loose with clean cloth. No wash deep inside wound.','Carry — no waka — person go care. For back, neck or head injury, leave am flat still and call us arrange transport.'],
nosebleed:['Sit up bend head small front — no tilt head back, make blood no flow enter throat.','Press soft lower nose with thumb and finger, hold no check for full 15 minutes with clock.','Spit blood for mouth no swallow am; to swallow dey cause vomit.','After e stop, rest one hour: no blow nose, no pick nose, hot food or heavy work that day.','For nosebleed wey dey always come for harmattan, keep nose soft with small vaseline dey drink enough water daily.'],
stroke:['Check FAST: make dem smile (one side bend?), raise two hands (one fall?), repeat simple sentence (strange or slur?). Anyone na emergency.','Note correct time signs start tell us — na im decide which hospital treatment fit work.','Lay person for side with head small up if e faint or dey vomit. Loose tight cloth.','No give food, water, aspirin, palm oil or any local mixture. No wait to see if e go pass — go now.','Keep am calm still for road, call ahead make we prepare before una reach.'],
heartattack:['Stop everything sit or lie down now. Keep person still calm — movement dey stress heart.','If doctor don prescribe am, help dem take nitroglycerin or chew 300mg aspirin — unless allergy or dem talk say make dem no take am.','Loose tight cloth open window for air. No drive yourself go hospital.','If dem collapse and no dey breathe, start CPR call us now.','Note when pain start and how e be, come meet us or nearest emergency quick no delay.'],
anaphylaxis:['Act fast: if dem get adrenaline injection (EpiPen), use am now for outer thigh — through cloth dey ok.','Lay person flat with leg up. If dey vomit or hard to breathe, roll am for side.','Call us now even if dem better after injection — second wave dey always follow inside hours.','No give food, water or more drug with mouth as reaction dey continue.','After recovery, come for review: know wetin cause am get plan and injector for next time.'],
lowsugar:['If e dey awake fit swallow: give fast sugar now — 3–4 glucose tablet, small juice box, 3 teaspoon sugar or honey inside water.','Check again after 15 minutes. If shake or confusion still dey, repeat fast sugar.','Once e recover, give food wey dey hold belle — bread, groundnut or meal — make e no fall again.','If sleepy, confuse or faint: no give anything with mouth. Turn am for side call us now.','After any serious episode, come review drug, meal and sugar target make e no happen again.'],
ebola:['No touch sick person, dia bed, vomit or stool with bare hand. Wear glove or nylon for hand if you must help.','Keep sick person separate from odas for different room. Na one person suppose enter, with glove and nose cover.','Wash hand with soap and water after every touch. Kill germ for dirty cloth and ground with strong bleach (Jik).','No wash or touch dead body. Call health people for safe burial — burial dey spread Ebola quick.','Call us now for advice and referral to isolation centre. People wey survive need follow-up — support dem no shame dem.'],
lassafever:['Take every fever wey no gree go serious: if fever continue after complete malaria drug, return go care now and talk say rat dey for house.','Keep food and water for cover wey lock, keep kitchen and compound clean make rat no reach food.','Block rat hole, clear bush round house, throway dirty far from house. Cat dey help reduce rat.','No dry food open for ground for roadside where rat dey pass; dry for raised rack cover am.','Nurse and caregiver: wear glove for every patient wey dey bleed or vomit, isolate suspect case — Lassa dey spread for hospital too.'],
coronavirus:['Test early when fever, cough, loss of taste or smell, or body pain show — use rapid test or come clinic.','Isolate for house at least 5 days: separate room, nose cover near odas, no visitor, good air through window.','Treat sign: rest, plenty water, paracetamol for fever and pain. Antibiotic no dey treat virus — no force am.','Watch breathing well for old people and people with hypertension, diabetes or asthma. Breathing wey dey worse need hospital oxygen.','Stop spread: wash hand often, wear nose cover for crowd, keep vaccine up to date, open room for air.'],
mpox:['No scratch or burst sore. Keep am clean with soap and water, cover am loose make e no spread.','Isolate from odas until all scab fall commot new skin grow — avoid skin touch, shared bed and sex.','Fever and pain: rest, water and paracetamol. Watch pikin well — dem fit dry quick.','Wash hand often wash cloth and bedsheet separate for hot water. Wear glove when you hold used cloth.','Come meet us for review: we confirm sickness, treat sore wey infect, advise when e safe to mix with odas again.']
};
const FA_TR_STEPS = { ha: FA_TR_STEPS_HA, pcm: FA_TR_STEPS_PCM };

/* ---- First-aid recognition signs: Hausa ---- */
const FA_TR_SIGNS_HA = {
choking:['Rashin jin daɗi kwatsam yayin cin abinci — mutum ya kama makogwaro da hannu.','Ba ya iya magana, tari mai ƙarfi, ko numfashi — ko tari mai rauni.','Hayaniya yayin numfashi — ko shiru mai ban tsoro ba tare da iska ba.','Fusca, leɓe ko farce sun yi shudi; firgici a idanu.'],
bleeding:['Jini na gudana ko feshowa daga rauni.','Tufafi, ƙasa ko bandeji suna jika da sauri.','Fata ta yi fari, sanyi da gumi; mutum na jin juwa ko suma.','Bugun zuciya mai sauri tare da rauni — alamar rasa jini mai yawa.'],
burns:['Fata mai ja, mai zafi, mai kumburi bayan zafi, ruwa mai zafi, wuta, sinadari ko wutar lantarki.','Kumfa na fitowa — kar a fashe su.','Faci masu fari, ruwan ƙasa ko baƙi marasa zafi — ƙonewa mai zurfi, zo nan da nan.','Kumburi a kusa da zobba, agogo ko tufafi matse kusa da ƙonawa.'],
fainting:['Fata mai fari, gumi da sanyi tare da juwa, amai ko duhu kafin faɗuwa.','Suma ta ɗan lokaci, yawanci ƙasa da minti ɗaya, tare da bugun jiki mai rauni.','Farkawa da sauri idan an kwantar da shi da ƙafafu sama.','Suma akai-akai, ko rashin farkawa cikin minti ɗaya — kira mu nan da nan.'],
seizure:['Ƙarfi kwatsam, faɗuwa, ko girgizar hannu da ƙafafu da ba a iya dakatarwa.','Idanu sun juya baya, kumfa a baki, wani lokaci harshen ya ciji.','Babu amsawa yayin girgiza, na daƙiƙa zuwa minti.','Bacci mai nauyi ko rudani bayan haka; ga yara, girgiza yayin zazzabi mai zafi.'],
snakebite:['Alamun haƙora biyu ƙanana tare da zafi mai tsanani da kumburi mai yaɗuwa.','Zubar jini daga sara, duhun gani, ko zubar jini daga danko.','Juwa, amai ko wahalar numfashi bayan sara.','An ga maciji a kusa — lura da launinsa da girmansa ba tare da bin sa ba.'],
poisoning:['Akwatin, leda ko kwalba a buɗe a kusa — ajiye shi don mu gani.','Ƙamshin sinadari, kananzir ko hayaki a numfashi ko tufafi.','Ƙonewa a kusa da baki, zubar yawu, amai ko bacci kwatsam.','Ƙananan ko manyan idanu sosai, ko halin ban mamaki bayan cin ko shan abu.'],
'not-breathing':['Babu amsawa ga kira ko taɓa kafada mai ƙarfi.','Ƙirji ba ya tashi da saukowa; babu numfashi a kumatu cikin daƙiƙa 10.','Leɓe, harshe ko farce sun yi shudi ko toka.','Numfashi kaɗan-kaɗan lokaci-lokaci BA numfashi na yau da kullum ba ne — fara CPR.'],
'pregnancy-emergency':['Zubar jini mai yawa daga farji — jika tufa da sauri — yayin ciki ko bayan haihuwa.','Ciwon kai mai tsanani tare da duhun gani ko ganin tabo, ko farfadiya.','Jariri ya rage motsi ko ya daina gaba ɗaya; ruwan ciki ya karye da wuri.','Zazzabi mai zafi, wari mara daɗi, ko ciwon ciki mai tsanani bayan haihuwa.'],
malaria:['Zazzabi mai zafi tare da rawar sanyi, sannan gumi — sau da yawa a zagaye.','Ciwon kai, ciwon jiki da gaɓoɓi, ɗanɗano mai ɗaci da rashin ci.','Amai ko rauni da ke hana mutum aiki na yau da kullum.','Canjin haɗari: rudani, fitsari mai duhu sosai, idanu masu rawaya ko rashin iya sha — zazzabi mai tsanani, zo nan da nan.'],
diarrhoea:['Gudawa mai ruwa sau uku ko fiye a rana.','Ƙishirwa mai tsanani, bushewar baki da harshe, babu ko kaɗan hawaye yayin kuka.','Idanu sun shiga ciki da fitsari kaɗan mai duhu.','Gudawa kamar ruwan shinkafa na nuna kwalara — zo nan da nan.'],
asthma:['Huci ko busa yayin fitar da numfashi.','Takurewar ƙirji da bushewar tari da ke tsananta da dare ko da ƙura da hayaki.','Gajeriyar numfashi yayin magana ko tafiya — jumla na karyewa kalma-ƙalma.','Kafadu na ɗagawa da tsokar wuya na ja don jawo iska.'],
heatstroke:['Gajiyar zafi da farko: gumi mai yawa, ciwon kai, juwa, ciwon tsoka da amai cikin zafi.','Canjin heatstroke: fata mai zafi, bushe, ja BA tare da gumi ba da zafin jiki sama da 40°C.','Rudani, suma ko faɗuwa bayan lokaci a rana, mota ko ɗaki mai zafi.','Farfadiya ko suma cikin zafi — kira mu nan da nan.'],
dogbite:['Alamun haƙora ko rauni mai zubar jini daga kare, biri ko jemage — ko da ƙarami ne.','Ƙaiƙayi ko zafi mai yaɗuwa daga tsohon wurin sara tare da zazzabi.','Dabbar ba ta da gida, ba a yi mata allura ba, tana hali na ban mamaki ko tana zubar da yawu.','Alamomin hauka na ƙarshe — tsoron ruwa, rudani, jijjiga — na nufin lokaci ya kusa ƙarewa: zo ranar sara.'],
fracture:['An ji karyewa lokacin faɗuwa, duka ko hatsari.','Kumburi tare da gaɓa mai lanƙwasa, gajarta ko nakasa da ba a iya amfani da ita.','Zafi mai tsanani da ke tsananta da taɓawa ko motsi kaɗan.','Rashin ji, ko yatsun hannu/ƙafa bayan rauni sun yi sanyi, fari ko shudi.'],
nosebleed:['Jini na ɗigo ko gudana daga hanci ɗaya ko biyu, sau da yawa bayan zafi, taba hanci ko duka.','Jini na gangarowa bayan makogwaro tare da bukatar tofawa.','Zubar da ke dawowa da zarar an saki matsi da wuri.','Zuba akai-akai, ko zubar da sauƙin ɓari a wani wuri — gaya mana.'],
stroke:['Fusca: gefe ɗaya ya lanƙwasa yayin murmushi. Hannu: hannu ɗaya ya faɗi idan aka ɗaga biyu. Magana: kalmomi sun lalace.','Rashin gani kwatsam, gani biyu, ko ciwon kai mafi tsanani a rayuwa.','Juwa kwatsam, rashin daidaito, ko rashin ji a gefe ɗaya.','KOWACE alama daga cikin waɗannan da ta fara kwatsam cutar shanyewa ce har sai an tabbatar da akasin haka.'],
heartattack:['Matsi, nauyi ko ciwo a tsakiyar ƙirji da ya wuce minti 5.','Ciwo ya yaɗu zuwa hannu, wuya, muƙamuƙi, baya ko ciki.','Gumi mai sanyi, amai ko wahalar numfashi kwatsam tare da ciwo.','Ba kamar zafi mai kaifi da ke canzawa da taɓawa ba, ciwon zuciya na jin nauyi da matsi.'],
anaphylaxis:['Cikin minti bayan abinci, magani, cizon kwari ko allura: ƙaiƙayi da kuraje masu yaɗuwa.','Kumburin leɓe, harshe, fusca ko idanu.','Takurewar makogwaro, murya mai kaushi, hayaniya yayin numfashi ko huci.','Juwa, suma ko amai yayin da hawan jini ya sauka.'],
lowsugar:['Ga mai ciwon sugar da ya rasa abinci ko ya sha insulin/magani: rawar jiki da gumi.','Yunwa kwatsam, bugun zuciya mai sauri da fata mai fari.','Duhun gani, ciwon kai da wahalar mai da hankali ko magana a sarari.','Rudani, fushi, bacci ko farfadiya — ba komai da baki, kira mu.'],
ebola:['Zazzabi mai zafi kwatsam tare da rauni mai tsanani, ciwon tsoka, ciwon kai da ciwon makogwaro.','Amai da gudawa, waɗanda za su iya ɗauke da jini; ciwon ciki.','Zubar jini da ba a bayyana ba daga ido, hanci, danko, ko a bayan gida da amai.','Hulɗa da mara lafiya, ruwansa, ko gawa kwanan nan — ko mace-mace a lokaci ɗaya a al’umma.'],
lassafever:['Zazzabin da ya ƙi saukowa bayan kwana 2–3 na cikakken maganin zazzabin sauro.','Ciwon makogwaro da fararen tabo, ciwon ƙirji da amai mai ɗorewa.','Ciwon ciki, zubar jini, ko kumburin fuska da wuya.','Beraye na shiga gida ko ma’ajiyar abinci — alamar asali ta musamman.'],
coronavirus:['Zazzabi tare da bushewar tari, gajiya da ciwon jiki.','Rashin ɗanɗano ko ƙamshi ba tare da toshewar hanci ba.','Ciwon makogwaro, ciwon kai ko gudawa a kwanakin farko.','Juyawar haɗari: wahalar numfashi, matsin ƙirji ko rudani kwana bayan cuta — kira mu.'],
mpox:['Zazzabi da ciwon kai da farko, tare da kumburin ƙwayoyin jiki a wuya ko cinya.','Kuraje da ke tashi, sannan kuraje masu ruwa, sannan ƙorafe — sau da yawa daga fusca.','Ciwon tsoka da baya tare da gajiya mai zurfi.','Kuraje a baki, ido ko al’aura da ke sa cin abinci ko fitsari zafi.']
};

/* ---- First-aid recognition signs: Pidgin ---- */
const FA_TR_SIGNS_PCM = {
choking:['Sudden wahala while dem dey chop — person hold throat with hand.','No fit talk, cough strong, or breathe — or only weak cough.','Noise while breathing — or fearful silence with no air.','Face, lip or nail don blue; fear for eye.'],
bleeding:['Blood dey flow or rush commot from wound.','Cloth, ground or bandage dey soak quick.','Skin don pale, cold and sweat; person dey feel dizzy or faint.','Fast heartbeat with weakness — sign say blood don loss too much.'],
burns:['Red, painful, swollen skin after heat, hot water, fire, chemical or light.','Blister dey form — no burst am.','White, brown or black patch wey no dey pain — deep burn, come now.','Swelling round ring, watch or tight cloth near burn.'],
fainting:['Pale, sweat, cold skin with dizzy, vomit or darkness before fall.','Small faint, usually under one minute, with slow weak pulse.','Quick wake when dem lay am flat with leg up.','Faint wey dey repeat, or no wake inside one minute — call us now.'],
seizure:['Sudden strong body, fall, or shake hand and leg wey dem no fit stop.','Eye roll back, foam for mouth, sometimes tongue bite.','No answer during shake, from seconds to minutes.','Deep sleep or confusion after; for pikin, shake during serious fever.'],
snakebite:['Two small teeth mark with serious pain and swelling wey dey spread.','Bleeding from bite, eye blur, or gum dey bleed.','Dizzy, vomit or hard breathing after bite.','Snake dem see near — note colour and size no chase am.'],
poisoning:['Open container, sachet or bottle near — keep am make we see.','Chemical, kerosene or smoke smell for breath or cloth.','Burn round mouth, spit plenty, vomit or sudden sleep.','Eye too small or too big, or strange behaviour after chop or drink something.'],
'not-breathing':['No answer to shout or strong tap for shoulder.','Chest no dey rise and fall; no breath for cheek inside 10 seconds.','Lip, tongue or nail don blue or grey.','Small gasp once in a while NA NO normal breathing — start CPR.'],
'pregnancy-emergency':['Heavy blood from private part — pad dey soak quick — for belle or after born.','Serious headache with eye blur or spot, or fits.','Baby move less or stop complete; water break early.','Serious fever, smelling discharge, or serious belle pain after delivery.'],
malaria:['Serious fever with shaking cold, then sweat — e dey repeat cycle.','Headache, body and joint pain, bitter mouth no appetite.','Vomit or weakness wey no let person do normal thing.','Danger change: confusion, dark urine well-well, yellow eye or no fit drink — serious malaria, come now.'],
diarrhoea:['Three or more watery stool for day.','Serious thirst, dry mouth and tongue, small or no tear when dem cry.','Eye enter inside and small dark urine.','Rice-water stool mean cholera — come now.'],
asthma:['Whistle or wheeze when dem dey breathe out.','Chest tight and dry cough wey worse for night or with dust and smoke.','Short breath when dem talk or waka — sentence dey break word by word.','Shoulder dey rise neck muscle dey pull to carry air.'],
heatstroke:['Heat tired first: plenty sweat, headache, dizzy, cramp and vomit for heat.','Heatstroke change: hot, dry, red skin with NO sweat body hot pass 40°C.','Confusion, faint or fall after time for sun, traffic or hot room.','Fits or faint for heat — call us now.'],
dogbite:['Teeth mark or torn bleeding wound from dog, monkey or bat — even small one count.','Pain or itch dey spread from old bite place with fever.','Animal na street, no vaccine, dey act strange or dey drop saliva.','Late rabies sign — fear of water, confusion, shake — mean time almost finish: come same day dem bite you.'],
fracture:['Dem hear or feel break time of fall, knock or crash.','Swelling with leg/hand wey bend, short or shape change wey dem no fit use.','Serious pain wey worse with small touch or move.','No feeling, or finger/toe after injury don cold, pale or blue.'],
nosebleed:['Blood dey drop or flow from one or two nostril, often after heat, nose pick or knock.','Blood dey run enter back of throat with need to spit.','Bleeding wey start again once dem release press early.','Bleed wey dey always come, or bleeding with easy bruise for anoda place — tell us.'],
stroke:['Face: one side bend when dem smile. Arm: one arm fall when dem raise two. Talk: word spoil.','Sudden loss of sight, double sight, or worst headache of dia life.','Sudden dizzy, no balance, or one side of body numb.','ANY ONE of these wey start sudden na stroke until dem prove otherwise.'],
heartattack:['Press, heavy or pain for middle of chest wey pass 5 minutes.','Pain spread enter arm, neck, jaw, back or belle.','Cold sweat, vomit or sudden hard breathing with the pain.','No be like sharp pain wey dey change with touch — heart pain deep and heavy.'],
anaphylaxis:['Inside minutes after food, drug, insect sting or injection: itch and full-body rashes.','Lip, tongue, face or eye swell.','Throat tight, voice change, noisy breathing or wheeze.','Dizzy, faint or vomit as blood pressure drop.'],
lowsugar:['For person with diabetes wey miss food or take insulin/drug: shake and sweat.','Sudden hunger, fast heartbeat and pale skin.','Eye blur, headache wahala to focus or talk clear.','Confusion, vex, sleep or fits — give nothing with mouth, call us.'],
ebola:['Sudden serious fever with serious weakness, muscle pain, headache and sore throat.','Vomit and stooling, wey fit get blood; belle pain.','Bleeding wey no clear from eye, nose, gum, or for stool and vomit.','Recent touch of sick person, dia fluid, or dead body — or death for same time for community.'],
lassafever:['Fever wey no gree break after 2–3 days of complete malaria drug.','Sore throat with white patch, chest pain and vomit wey no stop.','Belle pain, bleeding, or face and neck swell.','Rat dey enter house or food store — the classic background clue.'],
coronavirus:['Fever with new dry cough, tiredness and body pain.','Loss of taste or smell without blocked nose.','Sore throat, headache or stooling for early days.','Danger turn: hard breathing, chest press or confusion days inside sickness — call us.'],
mpox:['Fever and headache first, with swollen gland for neck or lap.','Rash wey rise, then blister with water, then scab — often start for face.','Muscle and back pain with deep tiredness.','Sore for mouth, eye or private part wey make chop or urine pain.']
};
const FA_TR_SIGNS = { ha: FA_TR_SIGNS_HA, pcm: FA_TR_SIGNS_PCM };

/* ---- First-aid titles/summaries/red-flags ---- */
const FA_TR_META = {
ha:{
choking:{title:'Shaƙewa',summary:'Mutum ba ya iya numfashi, tari ko magana saboda wani abu ya makale a makogwaro.',redflag:'Kira mu nan da nan idan mutum yayi shudi, ya sume, ko ba ya numfashi kwata-kwata.'},
bleeding:{title:'Zubar Jini Mai Yawa',summary:'Rauni yana zubar da jini mai yawa kuma ana buƙatar dakatar da shi nan da nan.',redflag:'Kira mu nan da nan don raunin da bai daina ba, mai feshin jini, ko mai zurfi sosai.'},
burns:{title:'Ƙonewa',summary:'Fata ta ƙone da zafi, ruwa mai zafi, sinadari ko wutar lantarki.',redflag:'Kira mu nan da nan don ƙonewar fuska, hannu, gabobi, ko wadda ta fi tafin hannu girma, ko mai fari/baƙi.'},
fainting:{title:'Suma',summary:'Mutum ya sume, ko baya amsawa idan aka yi magana da shi.',redflag:'Kira mu nan da nan idan bai farka cikin minti ɗaya ba, ko ba ya numfashi yadda ya kamata.'},
seizure:{title:'Farfadiya (har da na yara masu zazzabi)',summary:'Mutum na fama da farfadiya, har da farfadiyar zazzabi a yara.',redflag:'Kira mu nan da nan idan ta wuce minti 5, ta dawo, ko mutum ya ji rauni, tana da ciki, ko ba ya numfashi sosai.'},
snakebite:{title:'Cizon Maciji',summary:'Maciji ya sari mutum.',redflag:'Kowane cizon maciji na bukatar a gani da gaggawa. Kira mu ko zo nan da nan, koda mutum yana jin daɗi.'},
poisoning:{title:'Guba',summary:'Ana zargin mutum ya haɗiye, ya shaka ko ya taɓa abu mai guba.',redflag:'Kira mu nan da nan da sunan abin idan zai yiwu. Kar a jira alamomi su bayyana.'},
'not-breathing':{title:'Ba Ya Numfashi (CPR)',summary:'Mutum baya amsawa kuma ba ya numfashi yadda ya kamata.',redflag:'Wannan gaggawa ce mai haɗari koyaushe. Kira mu nan da nan, sannan fara CPR ba tare da jinkiri ba.'},
'pregnancy-emergency':{title:'Alamun Haɗarin Ciki',summary:'Alamun haɗari a ciki ko bayan haihuwa da ke buƙatar kulawa da gaggawa.',redflag:'Zo ko kira mu nan da nan don: zubar jini mai yawa, ciwon ciki mai tsanani, ciwon kai da matsalar gani, farfadiya, jariri ya daina motsi, ruwan ciki ya karye da wuri, ko zazzabi bayan haihuwa.'},
malaria:{title:'Zazzabi Mai Tsanani',summary:'Zazzabin cizon sauro ya zama ruwan dare, amma wasu alamomi na nufin ya yi tsanani kuma ana bukatar kulawa cikin gaggawa.',redflag:'Zo ko kira mu nan da nan don: farfadiya, rudani ko suma, rashin iya sha ko shayarwa, amai akai-akai, fitsari mai duhu sosai ko babu, idanu masu launin rawaya, ko rauni mai tsanani.'},
diarrhoea:{title:'Gudawa & Rashin Ruwa',summary:'Gudawa mai ruwa tana fitar da ruwa daga jiki da sauri, musamman ga yara. Mayar da ruwa da wuri na ceton rai.',redflag:'Zo nan da nan don: gudawa mai yawa kamar ruwan shinkafa, jini a bayan gida, amai akai-akai, idanu sun shiga ciki, babu hawaye, ƙishirwa mai tsanani ko rashin iya sha, ko babu fitsari na sa’o’i.'},
asthma:{title:'Harin Asma',summary:'Huci, tari da wahalar numfashi da ke zuwa lokaci-lokaci. Aiki da sauri na buɗe hanyar iska.',redflag:'Kira mu nan da nan idan: leɓe ko farce sun yi shudi, maganin shaka bai taimaka ba cikin minti 15, numfashi ya yi tsanani har mutum ba ya iya magana ko tafiya, ko hari ya ci gaba da dawowa.'},
heatstroke:{title:'Gajiya & Bugun Zafi',summary:'Rana da zafi mai yawa — a gona, cikin mota, ko ɗaki mai zafi — na iya kashe jiki.',redflag:'Kira mu nan da nan don: fata mai zafi ba tare da gumi ba, rudani ko suma, farfadiya, zafin jiki sama da 40°C, ko faɗuwa cikin zafi.'},
dogbite:{title:'Cizon Kare (Haɗarin Hauka)',summary:'Kowane cizon kare na iya ɗauke da cutar hauka, wadda ke kashewa da zarar alamomi sun fara — amma ana iya haneta gaba ɗaya da kulawa da sauri.',redflag:'Zo nan da nan don kowane cizon kare, biri ko jemage — ko da ƙarami ne. Haka nan idan dabbar ta yi kamar mahaukaciya, tana zubar da yawu, ko ba a san ta ba.'},
fracture:{title:'Karyewar Ƙashi & Faɗuwa',summary:'Faɗuwa, hatsari ko duka mai ƙarfi na iya karya ko cire ƙashi. Kula mai kyau na hana ƙarin lalacewa.',redflag:'Zo nan da nan don: gaɓa mai lanƙwasa, ƙashi ya fito ta fata, rashin ji ko sanyi/shudin yatsu bayan rauni, ko raunin kai/baya da rauni ko rudani.'},
nosebleed:{title:'Zuban Jinin Hanci',summary:'Yawancin zuban jinin hanci na da ban tsoro amma yana tsayawa da matsi mai sauki. Bushewar harmattan na jawo shi.',redflag:'Kira mu idan: jini bai tsaya ba bayan minti 20 duk da matsi, hancin biyu suna zubar da jini, zuban ya biyo bayan dukan kai mai ƙarfi, ko zuban na faruwa akai-akai.'},
stroke:{title:'Shanyewar Barin Jiki',summary:'Jijiyar jini ta fashe ko ta toshe a ƙwaƙwalwa. Magani cikin sa’o’i na farko na iya ceton magana, motsi da rai.',redflag:'Kira mu nan da nan — kowane minti na da muhimmanci. FAST: Fuska ta lanƙwasa, Hannu rauni, Magana matsala — Lokaci ya yi kira yanzu.'},
heartattack:{title:'Harin Zuciya',summary:'Matsin ƙirji ko ciwo mai tsanani da zai iya yaɗuwa zuwa hannu, wuya ko muƙamuƙi. Kulawa da sauri na ceton zuciya.',redflag:'Kira mu nan da nan don: matsin ƙirji da ya wuce minti 5, ciwo ya yaɗu zuwa hannu/wuya/muƙamuƙi/baya, gumi mai sanyi, ko wahalar numfashi tare da ciwon ƙirji.'},
anaphylaxis:{title:'Rashin Jituwa Mai Tsanani',summary:'Mummunan martani kwatsam ga abinci, magani, cizon kwari ko allura — kumburi da wahalar numfashi da na iya kashewa cikin minti.',redflag:'Kira mu nan da nan don: kumburin leɓe, harshe ko fuska, takurewar makogwaro, juwa ko suma bayan abinci, magani ko cizo.'},
lowsugar:{title:'Rashin Sugar Jini',summary:'Rashin sugar a jini — daga rashin cin abinci, insulin mai yawa ko maganin ciwon sugar — na jawo rawar jiki, gumi da rudani.',redflag:'Kira mu nan da nan idan: mutum ya ruɗe, yana fushi ko bacci, yana farfadiya, ko ya sume. Kar a tilasta masa abinci ko abin sha.'},
ebola:{title:'Ebola (Zazzabin Zubar Jini)',summary:'Zazzabin zubar jini mai haɗari da ke yaɗuwa ta jini da ruwan jiki. Warewa da kulawa da wuri na ceton rai.',redflag:'Kira mu nan da nan — kar a yi tafiya ko jira a cunkoso — don: zazzabi mai tsanani kwatsam tare da rauni bayan hulɗa da mara lafiya ko gawa, amai ko gudawa da jini, zubar jini daga ido, hanci, danko ko bayan gida, ko mace-mace kwatsam da yawa a al’umma.'},
lassafever:{title:'Zazzabin Lassa',summary:'Zazzabi daga beraye da ya zama ruwan dare a Najeriya, daga abinci da fitsarin beraye ko kashinsu ya ɓata. Magani da wuri a asibiti na aiki sosai.',redflag:'Zo da sauri don: zazzabin da bai sauka ba bayan kwana 2–3 na maganin zazzabin sauro, ciwon makogwaro da fararen tabo, ciwon ƙirji ko ciki, amai, zubar jini, ko kumburin fuska — musamman inda beraye ke shiga gida.'},
coronavirus:{title:'Korona (COVID-19)',summary:'Cuta mai yaɗuwa ta tari, atishawa da kusanci. Yawanci ba ta da tsanani, amma wasu na bukatar iskar oxygen cikin gaggawa.',redflag:'Kira mu nan da nan don: wahalar numfashi, ciwon ƙirji, rudani, leɓe sun yi shudi, ko oxygen ƙasa da 94% idan kana da mita.'},
mpox:{title:'Mpox (Cutar Biri)',summary:'Cuta mai kuraje da zazzabi da kumburin ƙwayoyin jiki da ke yaɗuwa ta kusancin fata. Yawanci mutane na warkewa, amma kuraje na bukatar kulawa.',redflag:'Zo don: sabon kuraje da zazzabi da kumburin ƙwayoyin jiki, kuraje masu zafi a baki, ido ko al’aura, kuraje da suka kamu da cuta, ko kuraje a mace mai ciki ko ƙaramin yaro.'}
},
pcm:{
choking:{title:'Choking',summary:'Person no fit breathe, cough or talk well because something hook for throat.',redflag:'Call us now-now if person don blue, faint, or no dey breathe at all.'},
bleeding:{title:'Serious Bleeding',summary:'Wound dey bleed well-well and dem need stop am now.',redflag:'Call us now for wound wey no wan stop, dey rush blood, or too deep/big.'},
burns:{title:'Burns',summary:'Skin don burn with heat, hot water, chemical or light.',redflag:'Call us now for burn for face, hand, joint or private part, burn big pass palm, or burn wey white or black.'},
fainting:{title:'Fainting',summary:'Person don faint, or no dey answer when you call am or touch shoulder.',redflag:'Call us now if person no wake inside one minute, or no dey breathe well.'},
seizure:{title:'Seizure & Fits (including pikin fever fits)',summary:'Person dey shake/fit, including fever fit for pikin.',redflag:'Call us now if fit pass 5 minutes, happen again, or person wound, get belle, or no dey breathe well.'},
snakebite:{title:'Snake Bite',summary:'Snake don bite person.',redflag:'Every snake bite need urgent look. Call us or come now, even if person dey okay.'},
poisoning:{title:'Poison',summary:'Person don swallow, breathe or touch bad/harmful thing.',redflag:'Call us now with name of the thing if e dey. No wait for sign.'},
'not-breathing':{title:'No Dey Breathe (CPR)',summary:'Person no dey answer and no dey breathe well.',redflag:'This one na life matter always. Call us now, then start CPR sharp.'},
'pregnancy-emergency':{title:'Belle Danger Signs',summary:'Warning signs for belle or after born wey need urgent care.',redflag:'Come or call us now for: heavy bleeding, serious belle pain, serious headache with eye problem, fits, baby no dey move, water break early, or high fever after delivery.'},
malaria:{title:'Serious Malaria',summary:'Malaria dey common, but some signs mean e don turn dangerous and need urgent care.',redflag:'Come or call us now for: convulsion, confusion or sleep wey e no dey wake, e no fit drink or suck breast, vomit many times, urine dark well-well or e no dey urinate, yellow eye, or serious weakness.'},
diarrhoea:{title:'Diarrhoea & No Water for Body',summary:'Pikin stool wey be water dey drain body fast, especially for children. To replace water early dey save life.',redflag:'Come now for: plenty water stool like rice-water, blood for stool, vomit many times, eye enter inside, no tears, thirst well-well or e no fit drink, or no urine for hours.'},
asthma:{title:'Asthma Attack',summary:'Sound for chest, cough and hard breathing wey dey come attack-attack. Quick action dey open airway.',redflag:'Call us now if: lip or nail turn blue/grey, inhaler no help inside 15 minutes, breathing hard sotey person no fit talk or waka, or attack dey always return.'},
heatstroke:{title:'Heat Taya & Heatstroke',summary:'Too much sun and heat — for farm, for traffic, or for hot room — fit shut body down.',redflag:'Call us now for: hot dry skin wey no dey sweat, confusion or faint, fits, body hot pass 40°C, or person collapse for heat.'},
dogbite:{title:'Dog Bite (Rabies Wahala)',summary:'Every dog bite fit carry rabies, wey dey always kill once signs start — but quick care fit prevent am complete.',redflag:'Come now for every dog, monkey or bat bite or scratch — even small one. Also if animal dey act strange, dey drop saliva, or you no know am.'},
fracture:{title:'Broken Bone, Fall & Sprain',summary:'Fall, motor crash or heavy knock fit break bone. Good handling dey prevent more damage.',redflag:'Come now for: leg/hand wey bend, bone show for skin, finger/toe numb or cold/blue after injury, or head/back injury with weakness or confusion.'},
nosebleed:{title:'Nosebleed',summary:'Most nosebleed dey fear person but e dey stop with simple press. Hot dry harmattan air dey cause am.',redflag:'Call us if: blood no stop after 20 minutes even with press, two nostrils dey pour blood, bleeding follow hard knock for head, or nosebleed dey always come.'},
stroke:{title:'Stroke (FAST)',summary:'Vein burst or block for brain. Treatment inside first hours fit save talk, movement and life.',redflag:'Call us now — every minute dey count. Use FAST: Face bend one side, Arm weak, Speech wahala — Time to call now.'},
heartattack:{title:'Heart Attack (Chest Pain)',summary:'Heavy chest pain or press wey fit spread enter arm, neck or jaw. Fast hospital care dey save heart.',redflag:'Call us now for: chest press or pain wey pass 5 minutes, pain spread enter arm/neck/jaw/back, cold sweat, or sudden hard breathing with chest pain.'},
anaphylaxis:{title:'Serious Allergy',summary:'Sudden serious reaction to food, drug, insect sting or injection — swelling and hard breathing wey fit kill in minutes.',redflag:'Call us now for: lip, tongue or face swell, throat tight or noisy breathing, dizzy or faint after food, drug or sting.'},
lowsugar:{title:'Low Blood Sugar',summary:'Sugar low for blood — from miss meal, too much insulin or diabetes drug — dey cause shake, sweat and confusion.',redflag:'Call us now if: person confuse, vex or sleepy, get fits, or faint. No force food or drink enter person wey faint mouth.'},
ebola:{title:'Ebola (Bleeding Fever)',summary:'Rare but deadly bleeding fever wey dey spread through blood and body water. Early isolation and hospital care dey save life.',redflag:'Call us now — no travel or wait for crowd — for: sudden serious fever with weakness after touch sick person or dead body, vomit or stool with blood, bleeding from eye, nose, gum or stool wey no clear, or plenty sudden death for community.'},
lassafever:{title:'Lassa Fever',summary:'Rat fever wey common for Naija, from food wey rat urine or shit spoil. Early hospital treatment dey work well.',redflag:'Come quick for: fever wey no break after 2–3 days of malaria drug, sore throat with white patch, chest or belle pain, vomit, bleeding, or face swell — especially where rat dey enter house.'},
coronavirus:{title:'Corona (COVID-19)',summary:'Sickness wey dey catch through cough, sneeze and close body. Most case mild, but some need oxygen urgent.',redflag:'Call us now for: hard breathing, chest pain or press, confusion, lip don blue, or oxygen below 94% if you get meter.'},
mpox:{title:'Mpox',summary:'Rash sickness with fever and swollen gland wey dey spread through close skin touch. Most people dey recover, but sore need care.',redflag:'Come for: new rash with fever and swollen gland, painful sore for mouth, eye or private part, sore wey don infect, or rash for belle woman or small pikin.'}
}};

/* ---- First-aid browse UI: categories, search, pages ---- */
Object.assign(I18N.en, {
'fa.search':'Find a guide fast','fa.searchph':'Search: bleeding, baby, bite…','fa.signs':'How to recognize it','fa.prev':'Previous','fa.next':'Next','fa.page':'Page','fa.of':'of','fa.guides':'guides','fa.noresult':'No guide matches that search. Try another word, or open the full guide below.','fa.allguides':'Show all guides',
'fa.cat.all':'All','fa.cat.fever':'Fever & Infection','fa.cat.breathing':'Breathing & Choking','fa.cat.injury':'Injury, Burns & Bleeding','fa.cat.bites':'Bites, Stings & Poison','fa.cat.stomach':'Stomach, Water & Heat','fa.cat.emergency':'Heart, Brain & Emergency','fa.cat.chronic':'Allergy & Blood Sugar'
});
Object.assign(I18N.ha, {
'fa.search':'Nemi jagora da sauri','fa.searchph':'Nema: zubar jini, jariri, cizo…','fa.signs':'Yadda za a gane shi','fa.prev':'Baya','fa.next':'Gaba','fa.page':'Shafi','fa.of':'na','fa.guides':'jagorori','fa.noresult':'Ba a sami jagora da ya dace ba. Gwada wata kalma, ko buɗe duka a ƙasa.','fa.allguides':'Nuna duka',
'fa.cat.all':'Duka','fa.cat.fever':'Zazzabi & Cututtuka','fa.cat.breathing':'Numfashi & Shaƙewa','fa.cat.injury':'Rauni, Ƙonewa & Jini','fa.cat.bites':'Cizo & Guba','fa.cat.stomach':'Ciki, Ruwa & Zafi','fa.cat.emergency':'Zuciya, Ƙwaƙwalwa & Gaggawa','fa.cat.chronic':'Allergy & Sugar Jini'
});
Object.assign(I18N.pcm, {
'fa.search':'Find guide quick','fa.searchph':'Find: bleeding, pikin, bite…','fa.signs':'How to know am','fa.prev':'Back','fa.next':'Next','fa.page':'Page','fa.of':'of','fa.guides':'guides','fa.noresult':'No guide match that search. Try another word, or open full list below.','fa.allguides':'Show all',
'fa.cat.all':'All','fa.cat.fever':'Fever & Infection','fa.cat.breathing':'Breathing & Choking','fa.cat.injury':'Injury, Burns & Bleeding','fa.cat.bites':'Bite, Sting & Poison','fa.cat.stomach':'Belle, Water & Heat','fa.cat.emergency':'Heart, Brain & Emergency','fa.cat.chronic':'Allergy & Blood Sugar'
});
