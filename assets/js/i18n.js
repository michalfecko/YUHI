/* yuhi — translations
   Each key maps to { sk, en }. Elements use:
     data-i18n="key"            -> textContent
     data-i18n-html="key"       -> innerHTML (for <em>, <br> etc.)
     data-i18n-attr="attr:key;attr2:key2" -> attributes
*/
window.YUHI_I18N = {
  /* ---- meta ---- */
  "meta.home.title": { sk: "yuhi — fotoštúdio v Bratislave", en: "yuhi — photo studio in Bratislava" },
  "meta.home.desc": {
    sk: "yuhi je fotoštúdio na Tomášikovej 26 v Bratislave. Cykloráma, rovná stena, papierové pozadia a zázemie pre celý tím. Rezervácie 24/7.",
    en: "yuhi is a photo studio at Tomášikova 26, Bratislava. Cyclorama, flat wall, paper backdrops and space for the whole crew. Bookable 24/7."
  },
  "meta.services.title": { sk: "Služby — yuhi", en: "Services — yuhi" },
  "meta.services.desc": {
    sk: "Set dizajn, produkčná asistencia, kompletná produkcia a catering vo fotoštúdiu yuhi.",
    en: "Set design, production assistance, full production and catering at yuhi photo studio."
  },
  "meta.equipment.title": { sk: "Vybavenie — yuhi", en: "Equipment — yuhi" },
  "meta.equipment.desc": {
    sk: "Vybavenie fotoštúdia yuhi: priestor na fotenie, MUAH a styling, grip a modifikátory.",
    en: "Equipment at yuhi photo studio: shooting space, MUAH and styling, grip and modifiers."
  },
  "meta.contact.title": { sk: "Kontakt — yuhi", en: "Contact — yuhi" },
  "meta.contact.desc": {
    sk: "yuhi, Tomášikova 26, Bratislava. +421 944 747 799, info@yuhi.sk.",
    en: "yuhi, Tomášikova 26, Bratislava. +421 944 747 799, info@yuhi.sk."
  },

  /* ---- shared ---- */
  "a11y.skip": { sk: "Preskočiť na obsah", en: "Skip to content" },
  "a11y.menu": { sk: "Otvoriť menu", en: "Open menu" },
  "a11y.home": { sk: "yuhi — domov", en: "yuhi — home" },
  "a11y.lang": { sk: "Jazyk", en: "Language" },
  "nav.studio": { sk: "Štúdio", en: "Studio" },
  "nav.services": { sk: "Služby", en: "Services" },
  "nav.equipment": { sk: "Vybavenie", en: "Equipment" },
  "nav.contact": { sk: "Kontakt", en: "Contact" },
  "cta.book": { sk: "Rezervovať", en: "Book now" },
  "cta.book.subject": { sk: "Rezervácia štúdia", en: "Studio booking" },

  "footer.visit": { sk: "Adresa", en: "Visit" },
  "footer.contact": { sk: "Kontakt", en: "Contact" },
  "footer.social": { sk: "Sociálne siete", en: "Social" },
  "footer.office": { sk: "Kancelária Po–Pi 9:00–16:00", en: "Office Mon–Fri 9:00–16:00" },
  "footer.booking": { sk: "Štúdio 24/7", en: "Studio 24/7" },
  "footer.rights": { sk: "Všetky práva vyhradené.", en: "All rights reserved." },


  "ctabar.text": { sk: "Rezervujte si štúdio kedykoľvek.", en: "Book the studio any time." },
  "ctabar.facts": { sk: "30 € / h bez DPH · min. 2 h · parkovanie v cene", en: "€30 / h excl. VAT · min. 2 h · parking included" },

  /* ---- home ---- */
  "home.hero.title": { sk: "Fotoštúdio a kreatívny priestor", en: "Photo studio and creative space" },
  "home.hero.lead": { sk: "Cykloráma, rovná stena a papierové pozadia na 119 m² v Bratislave. Prenájom od 30 € / h, otvorené nonstop.", en: "A cyclorama, a flat wall and paper backdrops across 119 m² in Bratislava. From €30 / h, open around the clock." },
  "home.hero.spaces": { sk: "Pozrieť priestory", en: "See the spaces" },
  "home.hero.tag.open": { sk: "Otvorené 24/7", en: "Open 24/7" },


  "reel.label": { sk: "Priestory na fotenie", en: "Shooting spaces" },
  "home.hero.alt": { sk: "Cykloráma v štúdiu yuhi so svetlami Godox a Nanlite", en: "The cyclorama at yuhi studio with Godox and Nanlite lights" },
  "space.cyc.alt": { sk: "Biela cykloráma so závesom", en: "White cyclorama with a curtain" },
  "space.cycblue.alt": { sk: "Cykloráma nasvietená modrým svetlom", en: "The cyclorama lit in blue" },
  "showcase.wall.alt": { sk: "Čiernobiely portrét muža na stoličke pri bielej stene", en: "Black-and-white portrait of a man on a chair against a white wall" },
  "space.wall.alt": { sk: "Rovná biela stena v štúdiu yuhi", en: "Plain white wall at yuhi studio" },
  "showcase.cyc.alt": { sk: "Čiernobiely portrét na bielej cykloráme", en: "Black-and-white portrait on the white cyclorama" },
  "showcase.lit.alt": { sk: "Portrét na cykloráme nasvietenej modrým svetlom", en: "Portrait on the cyclorama lit in blue" },
  "showcase.paper.alt": { sk: "Portrét v bielom obleku na čiernom papierovom pozadí", en: "Portrait in a white suit on a black paper backdrop" },
  "space.cyc.title": { sk: "Cykloráma", en: "Cyclorama" },
  "space.wall.title": { sk: "Rovná stena", en: "Flat wall" },
  "space.paper.title": { sk: "Papierové pozadia", en: "Paper backdrops" },
  "space.cyc.text": {
    sk: "Biela nekonečná stena so zaobleným prechodom do podlahy. Bez rohov a bez horizontu, takže subjekt pôsobí, akoby sa vznášal. Ideálna pre módu, produkty, tanec a pohyb.",
    en: "A white infinity wall with a curved sweep into the floor. No corners and no horizon, so your subject seems to float. Made for fashion, products, dance and movement."
  },
  "space.wall.text": {
    sk: "Čistá omietnutá stena hneď pri veľkých oknách. Mäkké bočné denné svetlo pre portréty, editoriál a rozhovory. Zatemňovacie rolety z nej za pár sekúnd urobia tmavý set.",
    en: "A clean plaster wall right by the large windows. Soft side daylight for portraits, editorial and interviews. Blackout blinds turn it into a dark set in seconds."
  },
  "space.paper.text": {
    sk: "Papierové pozadia na rýchlu zmenu nálady setu, od jemných neutrálnych tónov po výrazné farby. Vhodné pre produkty, portréty aj kampane. Ponuku farieb priebežne rozširujeme.",
    en: "Paper backdrops for a quick change of mood, from soft neutrals to bold colours. Great for products, portraits and campaigns. We keep adding new colours."
  },

  "home.lounge.cta": { sk: "Celé vybavenie", en: "Full equipment list" },

  "home.services.title": { sk: "Ďalšie služby", en: "Other services" },

  /* ---- equipment showcase (home) ---- */
  "kit.nanlite": { sk: "Nanlite FC-500B", en: "Nanlite FC-500B" },
  "kit.cat.flash": { sk: "Blesk", en: "Flash" },
  "kit.stands": { sk: "Stojany na svetlá", en: "Light stands" },
  "kit.godox.v": { sk: "Blesk + ovládač", en: "Flash + controller" },
  "kit.modifiers.v": { sk: "Octa 140 a 90, strip box, odrazné dosky", en: "Octa 140 and 90, strip box, reflectors" },
  "kit.muah.v": { sk: "Denné + regulovateľné svetlo", en: "Daylight + adjustable light" },
  "kit.blackout.v": { sk: "Úplné zatemnenie", en: "Full blackout" },
  "kit.steamer": { sk: "Naparovač na odevy", en: "Garment steamer" },
  "space.paper.alt": { sk: "Čierne papierové pozadie na stojanoch", en: "Black paper backdrop on stands" },
  "works.3.name": { sk: "Poslednýkrát – Kristína Debnárová x Andrej Urminský", en: "Poslednýkrát – Kristína Debnárová x Andrej Urminský" },
  "works.3.play": { sk: "Prehrať video: Poslednýkrát – Kristína Debnárová x Andrej Urminský", en: "Play video: Poslednýkrát – Kristína Debnárová x Andrej Urminský" },
  "works.3.alt": { sk: "Záber z videa Poslednýkrát – speváčka pri mikrofóne a gitarista", en: "Still from Poslednýkrát – a singer at the microphone and a guitarist" },
  "works.4.name": { sk: "Fotenie Burnout – Lenka Libjaková, Janka Kovalčíková", en: "Burnout photoshoot – Lenka Libjaková, Janka Kovalčíková" },
  "works.4.open": { sk: "Otvoriť fotky: Burnout – Lenka Libjaková, Janka Kovalčíková", en: "Open photos: Burnout – Lenka Libjaková, Janka Kovalčíková" },
  "works.4.alt": { sk: "Dve ženy v ružovom a červenom oblečení ležia na bielej podlahe", en: "Two women in pink and red outfits lying on a white floor" },
  "plan.size.total": { sk: "Celková plocha", en: "Total area" },
  "plan.size.total.v": { sk: "119 m²", en: "119 m²" },
  "kit.godox": { sk: "Godox DP600 III-V", en: "Godox DP600 III-V" },
  "kit.modifiers": { sk: "Modifikátory", en: "Modifiers" },
  "kit.blackout": { sk: "Zatemňovacie závesy", en: "Blackout curtains" },
  "kit.cat.light": { sk: "Svetlo", en: "Light" },
  "kit.soon": { sk: "Čoskoro", en: "Coming soon" },
  "kit.cat.grip": { sk: "Grip", en: "Grip" },
  "kit.cat.space": { sk: "Priestor", en: "Space" },
  "kit.cat.muah": { sk: "MUAH", en: "MUAH" },
  "kit.cat.styling": { sk: "Styling", en: "Styling" },

  /* ---- crew base (home) ---- */
  "crew.title": { sk: "Zázemie pre celý tím", en: "A base for the whole crew" },
  "crew.photo.alt": { sk: "Lounge štúdia yuhi s pohovkou, kreslami a stolíkom", en: "The yuhi lounge with a sofa, armchairs and a coffee table" },
  "crew.base.title": { sk: "Lounge", en: "Lounge" },
  "crew.base.text": { sk: "Samostatná miestnosť hneď vedľa štúdia, oddelená dvojitými dverami.", en: "A separate room right next to the studio, behind double doors." },
  "crew.base.v": { sk: "4,5 × 7 m", en: "4.5 × 7 m" },
  "crew.kitchen.title": { sk: "Kuchynka", en: "Kitchen" },
  "crew.kitchen.text": { sk: "Káva, občerstvenie a miesto na catering počas celého dňa.", en: "Coffee, snacks and room for catering all day long." },
  "crew.lounge.title": { sk: "Lounge", en: "Lounge" },
  "crew.seating.title": { sk: "Sedenie pre klientov", en: "Client seating" },
  "crew.lounge.text": { sk: "Pohovka, kreslá a stolík, kde môžu klienti v pokoji sledovať fotenie.", en: "A sofa, armchairs and a table where clients can follow the shoot in peace." },
  "crew.fitting.title": { sk: "Kabínka na prezlečenie", en: "Fitting room" },
  "crew.fitting.text": { sk: "Súkromie na prezlečenie, šatník a skrine na osobné veci.", en: "Privacy for changing, a wardrobe and cabinets for personal belongings." },

  /* ---- projects slideshow (home) ---- */
  "works.title": { sk: "Projekty", en: "Projects" },
  "works.label": { sk: "Projekty zo štúdia", en: "Projects from the studio" },
  "works.1.name": { sk: "Videoklip: Claudia – Kvet (KALI RECORDS)", en: "Music video: Claudia – Kvet (KALI RECORDS)" },
  "works.1.play": { sk: "Prehrať video: Claudia – Kvet", en: "Play video: Claudia – Kvet" },
  "works.1.alt": { sk: "Záber z videoklipu Claudia – Kvet", en: "Still from the music video Claudia – Kvet" },
  "works.2.name": { sk: "Live Music Video: Spaceboyi – Nezáleží mi na ničom", en: "Live music video: Spaceboyi – Nezáleží mi na ničom" },
  "works.2.play": { sk: "Prehrať video: Spaceboyi – Nezáleží mi na ničom", en: "Play video: Spaceboyi – Nezáleží mi na ničom" },
  "works.2.alt": { sk: "Záber z live music videa Spaceboyi – Nezáleží mi na ničom", en: "Still from the live music video Spaceboyi – Nezáleží mi na ničom" },
  "lightbox.label": { sk: "Projekt", en: "Project" },
  "lightbox.close": { sk: "Zavrieť", en: "Close" },
  "lightbox.prev": { sk: "Predchádzajúca fotka", en: "Previous photo" },
  "lightbox.next": { sk: "Ďalšia fotka", en: "Next photo" },

  /* ---- pricing (home) ---- */
  "price.title": { sk: "Cenník", en: "Pricing" },
  "price.rent": { sk: "Prenájom štúdia", en: "Studio hire" },
  "price.vat": { sk: "bez DPH", en: "excl. VAT" },
  "price.min.title": { sk: "Minimálne 2 hodiny", en: "Minimum 2 hours" },
  "price.min.text": { sk: "Štúdio si môžete rezervovať najmenej na dve hodiny.", en: "The studio can be booked for at least two hours." },
  "price.cal.title": { sk: "Dostupnosť", en: "Availability" },
  "price.cal.text": { sk: 'Pozrite si <a class="price__link" href="#" data-embed="" data-title="Dostupnosť štúdia yuhi">voľné termíny</a> v našom kalendári.', en: "Check <a class=\"price__link\" href=\"#\" data-embed=\"\" data-title=\"yuhi studio availability\">available dates</a> in our calendar." },
  "price.note": { sk: "Cena zahŕňa prenájom priestoru, štandardné vybavenie a parkovanie. Cenu ďalších služieb a techniky nad rámec štandardného balíka určíme individuálne podľa vašich požiadaviek.", en: "The rate includes the space, standard equipment and parking. Other services and equipment beyond the standard package are priced separately, depending on your requirements." },

  /* ---- technical details ---- */
  "tech.title": { sk: "Technické parametre", en: "Technical details" },
  "tech.door": { sk: "Vjazd pre dodávky", en: "Van access" },
  "tech.door.v": { sk: "Cez garáž", en: "Through the garage" },
  "tech.lift.v": { sk: "Na veľké produkcie", en: "For large-scale productions" },
  "tech.wifi.v": { sk: "Bezplatné Wi-Fi pre hostí", en: "Free guest Wi-Fi" },
  "tech.parking.v": { sk: "Zdarma pre jedno auto", en: "Free for one car" },
  "tech.lift": { sk: "Výťah", en: "Lift" },
  "tech.sound": { sk: "Ozvučenie", en: "Sound system" },
  "tech.sound.v": { sk: "Hi-Fi a Bluetooth", en: "Hi-Fi and Bluetooth" },
  "tech.power": { sk: "Elektrina", en: "Power" },
  "tech.power.v": { sk: "Samostatné okruhy", en: "Separate circuits" },
  "tech.blackout": { sk: "Zatemnenie", en: "Blackout" },
  "tech.blackout.v": { sk: "Rolety a závesy", en: "Blinds and curtains" },
  "tech.access": { sk: "Prístup", en: "Access" },
  "tech.access.v": { sk: "Nonstop 24/7", en: "24/7" },
  "tech.wifi": { sk: "Wi-Fi", en: "Wi-Fi" },
  "tech.parking": { sk: "Parkovanie", en: "Parking" },
  "tech.tba": { sk: "doplníme", en: "to be confirmed" },

  /* ---- floor plan ---- */
  "plan.title": { sk: "Pôdorys", en: "Floor plan" },
  "plan.alt": { sk: "Pôdorys štúdia yuhi", en: "Floor plan of yuhi studio" },
  "plan.floor": { sk: "Priestor na fotenie", en: "Shooting floor" },
  "plan.fitting": { sk: "Kabínka na prezlečenie", en: "Fitting room" },
  "plan.kitchen": { sk: "Kuchynka", en: "Kitchen" },
  "plan.storage": { sk: "Úložné priestory", en: "Storage" },
  "plan.entry": { sk: "Hlavný vstup", en: "Main entrance" },
  "plan.dim.lounge": { sk: "4,5 m", en: "4.5 m" },
  "plan.dim.studio": { sk: "12,5 m", en: "12.5 m" },
  "plan.size.studio": { sk: "Štúdio", en: "Studio" },
  "plan.size.studio.v": { sk: "12,5 × 7 m · 87,5 m²", en: "12.5 × 7 m · 87.5 m²" },
  "plan.size.lounge": { sk: "Lounge", en: "Lounge" },
  "plan.size.lounge.v": { sk: "4,5 × 7 m · 31,5 m²", en: "4.5 × 7 m · 31.5 m²" },
  "plan.desks": { sk: "Pracovné stoly", en: "Desks" },
  "plan.lounge": { sk: "Lounge pre klientov", en: "Client lounge" },

  /* ---- FAQ ---- */
  "faq.title": { sk: "Časté otázky", en: "FAQ" },
  "faq.text": { sk: "Nenašli ste odpoveď? Napíšte nám na <a href=\"mailto:info@yuhi.sk\">info@yuhi.sk</a> alebo cez <a href=\"https://wa.me/421944747799\" target=\"_blank\" rel=\"noopener\">WhatsApp</a>.", en: "Can't find an answer? Email us at <a href=\"mailto:info@yuhi.sk\">info@yuhi.sk</a> or message us on <a href=\"https://wa.me/421944747799\" target=\"_blank\" rel=\"noopener\">WhatsApp</a>." },
  "faq.q1": { sk: "Ako si rezervujem štúdio?", en: "How do I book the studio?" },
  "faq.q1.a": {
    sk: "Napíšte na <a href=\"mailto:info@yuhi.sk\">info@yuhi.sk</a>, cez <a href=\"https://wa.me/421944747799\" target=\"_blank\" rel=\"noopener\">WhatsApp</a> alebo zavolajte na <a href=\"tel:+421944747799\">+421 944 747 799</a>. Uveďte dátum, čas, počet ľudí a typ projektu a my vám termín potvrdíme.",
    en: "Email <a href=\"mailto:info@yuhi.sk\">info@yuhi.sk</a>, message us on <a href=\"https://wa.me/421944747799\" target=\"_blank\" rel=\"noopener\">WhatsApp</a> or call <a href=\"tel:+421944747799\">+421 944 747 799</a>. Let us know the date, time, crew size and type of project, and we'll confirm your slot."
  },
  "faq.q2": { sk: "Kedy si môžem štúdio prenajať?", en: "When can I hire the studio?" },
  "faq.q2.a": {
    sk: "Štúdio je k dispozícii nonstop, 24 hodín denne, 7 dní v týždni. Kancelária je otvorená v pracovné dni od 9:00 do 16:00.",
    en: "The studio is available 24/7. Our office is open on weekdays from 9:00 to 16:00."
  },
  "faq.q3": { sk: "Koľko stojí prenájom?", en: "How much does it cost?" },
  "faq.q3.a": {
    sk: "Základná cena je 30 € za hodinu bez DPH. Ďalšie poplatky počítame zvlášť – napíšte nám a dozviete sa viac.",
    en: "The base rate is €30 per hour excluding VAT. Any additional fees are calculated separately – get in touch to find out more."
  },
  "faq.q4": { sk: "Čo je v cene prenájmu?", en: "What's included in the hire?" },
  "faq.q4.a": {
    sk: "Prenájom priestoru vrátane lounge, štandardné vybavenie uvedené vyššie a parkovanie.",
    en: "The space, the lounge, the standard kit listed above and parking."
  },
  "faq.q5": { sk: "Môžem si priniesť vlastnú techniku?", en: "Can I bring my own kit?" },
  "faq.q5.a": {
    sk: "Áno. Štúdio má samostatné elektrické okruhy. Ak plánujete väčšiu svetelnú zostavu, dajte nám vedieť vopred.",
    en: "Yes. The studio has separate electrical circuits. If you're planning a large lighting setup, let us know in advance."
  },
  "faq.q6": { sk: "Pomôžete aj s produkciou?", en: "Can you help with production?" },
  "faq.q6.a": {
    sk: "Áno. Pripravíme set, doplníme tím o asistentov, zabezpečíme catering alebo prevezmeme celú produkciu. Viac na stránke <a href=\"sluzby.html\">Služby</a>.",
    en: "Yes. We can build your set, add assistants to your crew, arrange catering or run the whole production. More on our <a href=\"sluzby.html\">Services</a> page."
  },
  "faq.q7": { sk: "Kde štúdio nájdem?", en: "Where is the studio?" },
  "faq.q7.a": {
    sk: "Na Tomášikovej 26 v Bratislave. Mapu a navigáciu nájdete na stránke <a href=\"kontakt.html\">Kontakt</a>.",
    en: "At Tomášikova 26 in Bratislava. You'll find a map and directions on our <a href=\"kontakt.html\">Contact</a> page."
  },

  /* ---- services ---- */
  "svc.set.title": { sk: "Set dizajn a príprava", en: "Set design & preparation" },
  "svc.set.short": { sk: "Pripravíme set podľa vášho moodboardu ešte pred príchodom tímu.", en: "We build the set from your moodboard before the crew arrives." },
  "svc.set.text": {
    sk: "Pošlite nám moodboard alebo referencie a set pripravíme ešte pred vaším príchodom. Postaráme sa o pozadia, rekvizity, nábytok aj farebné ladenie, aby ste mohli začať fotiť hneď.",
    en: "Send us a moodboard or references and we'll have the set ready before you arrive. We take care of backdrops, props, furniture and colour styling, so you can start shooting straight away."
  },
  "svc.set.t1": { sk: "Pozadia", en: "Backdrops" },
  "svc.set.t2": { sk: "Rekvizity", en: "Props" },
  "svc.set.t3": { sk: "Stavba setu", en: "Set build" },
  "svc.set.t4": { sk: "Upratanie po fotení", en: "Strike & clean-up" },

  "svc.assist.title": { sk: "Produkčná asistencia", en: "Production assistance" },
  "svc.assist.short": { sk: "Asistenti, osvetľovači a ďalšie roly podľa potrieb vášho dňa.", en: "Assistants, lighting techs and other roles, whatever your day needs." },
  "svc.assist.text": {
    sk: "Doplníme váš tím o ľudí, ktorí štúdio poznajú: asistenta fotografa, osvetľovača, runnera, stylistu či vizážistu – podľa toho, čo si váš deň vyžaduje.",
    en: "We'll add people who know the studio to your crew: a photo assistant, lighting tech, runner, stylist or make-up artist – whatever your day calls for."
  },
  "svc.assist.t1": { sk: "Asistent fotografa", en: "Photo assistant" },
  "svc.assist.t2": { sk: "Osvetľovač", en: "Lighting tech" },
  "svc.assist.t3": { sk: "Runner", en: "Runner" },
  "svc.assist.t4": { sk: "Styling a MUAH", en: "Styling & MUAH" },

  "svc.full.title": { sk: "Kompletná produkcia", en: "Full production" },
  "svc.full.short": { sk: "Od konceptu po odovzdanie. Jeden kontakt pre celé natáčanie.", en: "From concept to delivery. One contact for the whole shoot." },
  "svc.full.text": {
    sk: "Prevezmeme celú produkciu od konceptu cez casting, plánovanie a fotenie až po odovzdanie výstupov. Vy máte jeden kontakt, my sa postaráme o zvyšok.",
    en: "We take on the whole production, from concept through casting, planning and the shoot to final delivery. You get one point of contact; we handle the rest."
  },
  "svc.full.t1": { sk: "Koncept", en: "Concept" },
  "svc.full.t2": { sk: "Casting", en: "Casting" },
  "svc.full.t3": { sk: "Plánovanie", en: "Scheduling" },
  "svc.full.t4": { sk: "Postprodukcia", en: "Post-production" },

  "svc.cater.title": { sk: "Catering", en: "Catering" },
  "svc.cater.short": { sk: "Káva, občerstvenie a obedy pre celý tím priamo v štúdiu.", en: "Coffee, snacks and lunch for the whole crew, right in the studio." },
  "svc.cater.text": {
    sk: "Dlhý deň na sete ide lepšie s dobrým jedlom. Zabezpečíme kávu, občerstvenie aj obedy pre celý tím vrátane špeciálnych diét.",
    en: "A long day on set goes better with good food. We'll arrange coffee, snacks and lunch for the whole crew, dietary needs included."
  },
  "svc.cater.t1": { sk: "Káva a nápoje", en: "Coffee & drinks" },
  "svc.cater.t2": { sk: "Občerstvenie", en: "Snacks" },
  "svc.cater.t3": { sk: "Obedy", en: "Lunch" },
  "svc.cater.t4": { sk: "Špeciálne diéty", en: "Dietary options" },

  "services.lead": {
    sk: "Štúdio si môžete prenajať samostatne alebo k nemu pridať čokoľvek z našich služieb. Ceny pripravíme na mieru podľa rozsahu.",
    en: "Hire the studio on its own, or add any of our services. We quote each job based on its scope."
  },
  "services.quote.title": { sk: "Ponuka na mieru", en: "A tailored quote" },
  "services.ask": { sk: "Vyžiadať ponuku", en: "Request a quote" },
  "services.ask.subject": { sk: "Dopyt — služby", en: "Enquiry — services" },

  /* ---- equipment ---- */
  "eq.space.title": { sk: "Priestor na fotenie", en: "Shooting space" },
  "eq.space.i1": { sk: "Samostatné elektrické okruhy", en: "Separate electrical circuits" },
  "eq.space.i1.note": { sk: "istenie doplníme", en: "rating to be confirmed" },
  "eq.space.i2": { sk: "Koľajnice a závesy na bokoch a na cykloráme", en: "Curtain rails and curtains on the sides and the cyclorama" },
  "eq.space.i3": { sk: "Zatemňovacie rolety a závesy", en: "Blackout blinds and curtains" },
  "eq.muah.title": { sk: "MUAH a styling", en: "MUAH & styling" },
  "eq.muah.i1": { sk: "Parný čistič na odevy", en: "Clothes steamer" },
  "eq.muah.i2": { sk: "Make-up stanica s osvetlením", en: "Make-up station with lighting" },
  "eq.muah.i3": { sk: "Make-up stanica pri dennom svetle", en: "Daylight make-up station" },
  "eq.muah.i4": { sk: "Sušič na vlasy", en: "Hairdryer" },
  "eq.grip.title": { sk: "Grip a modifikátory", en: "Grip & modifiers" },
  "eq.grip.i1": { sk: "C-stojany", en: "C-stands" },
  "eq.grip.i2": { sk: "Junior stojany", en: "Junior stands" },
  "eq.grip.i3": { sk: "Boom rameno", en: "Boom arm" },
  "eq.more": {
    sk: "Svetlá, modifikátory a ďalšie vybavenie čoskoro doplníme. Potrebujete niečo konkrétne? Napíšte nám a radi to zabezpečíme.",
    en: "Lights, modifiers and more kit coming soon. Need something specific? Drop us a line and we'll sort it."
  },
  "eq.more.title": { sk: "Potrebujete niečo navyše?", en: "Need something extra?" },
  "eq.ask": { sk: "Napísať nám", en: "Get in touch" },
  "eq.ask.subject": { sk: "Otázka k vybaveniu", en: "Equipment question" },

  /* ---- contact ---- */
  "contact.address.note": { sk: "Bratislava, Slovensko", en: "Bratislava, Slovakia" },
  "contact.directions": { sk: "Navigovať", en: "Get directions" },
  "contact.phone": { sk: "Telefón", en: "Phone" },
  "contact.general": { sk: "Všeobecné otázky", en: "General enquiries" },
  "contact.office": { sk: "Kancelária", en: "Office" },
  "contact.office.v": { sk: "Po–Pi · 9:00–16:00", en: "Mon–Fri · 9:00–16:00" },
  "contact.studio": { sk: "Štúdio na rezerváciu", en: "Studio bookings" },
  "contact.studio.v": { sk: "Nonstop · 24/7", en: "Open · 24/7" },
  "contact.book.title": { sk: "Rezervujte si štúdio", en: "Book the studio" },
  "contact.book.text": {
    sk: "Do e-mailu uveďte dátum, čas, počet ľudí a typ projektu. Ozveme sa s potvrdením termínu.",
    en: "Include the date, time, crew size and type of project. We'll get back to you to confirm."
  },
  "contact.map": { sk: "Mapa — yuhi, Tomášikova 26, Bratislava", en: "Map — yuhi, Tomášikova 26, Bratislava" }
};
