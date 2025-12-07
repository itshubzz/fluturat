export type Language = 'sq' | 'mk' | 'en';

export interface Translations {
  // Navigation
  nav: {
    home: string;
    about: string;
    gallery: string;
    contact: string;
  };
  
  // Common
  common: {
    loading: string;
    close: string;
    viewAll: string;
    readMore: string;
    previous: string;
    next: string;
    photo: string;
    photos: string;
  };
  
  // Hero Section
  hero: {
    festivalName: string;
    subtitle: string;
    location: string;
  };
  
  // Home Page
  home: {
    welcome: string;
    welcomeDescription: string;
    longTradition: string;
    longTraditionDesc: string;
    directedBy: string;
    directedByDesc: string;
    childrenAge: string;
    childrenAgeDesc: string;
    artistic: string;
    artisticDesc: string;
    aboutFestival: string;
    aboutFestivalDesc: string;
    mission: string;
    missionDesc1: string;
    missionDesc2: string;
    annualPerformance: string;
    annualPerformanceDesc: string;
    competition: string;
    competitionDesc: string;
    professionalAwards: string;
    professionalAwardsDesc: string;
    soloPerformance: string;
    soloPerformanceDesc: string;
    groupPerformance: string;
    groupPerformanceDesc: string;
    culturalImpact: string;
    culturalImpactDesc: string;
    yearsTradition: string;
    yearsTraditionDesc: string;
    choir: string;
    choirDesc: string;
    galleryTitle: string;
    galleryDesc: string;
  };
  
  // About Page
  about: {
    title: string;
    subtitle: string;
    history: string;
    historyContent: string;
    purpose: string;
    purposeContent: string;
    structure: string;
    structureContent: string;
    choir: string;
    choirContent: string;
    venue: string;
    venueContent: string;
    director: string;
    directorContent: string;
    criteria: string;
    criteriaContent: string;
    application: string;
    applicationContent: string;
    edition2025: string;
    edition2025Content: string;
    importance: string;
    importanceContent: string;
  };
  
  // Gallery Page
  gallery: {
    title: string;
    subtitle: string;
    viewAllPhotos: string;
    loadingPhotos: string;
  };
  
  // Contact Page
  contact: {
    title: string;
    subtitle: string;
    phoneNumber: string;
    clickToCall: string;
    additionalInfo: string;
    location: string;
  };
  
  // Footer
  footer: {
    festivalName: string;
    location: string;
    rights: string;
  };
  
  // Sponsors
  sponsors: {
    title: string;
    description: string;
    becomeSponsor: string;
  };
}

export const translations: Record<Language, Translations> = {
  sq: {
    nav: {
      home: 'Kryefaqja',
      about: 'Rreth Nesh',
      gallery: 'Galeria',
      contact: 'Kontakti',
    },
    common: {
      loading: 'Duke ngarkuar fotot...',
      close: 'Mbylle',
      viewAll: 'Shiko Të Gjitha Fotot',
      readMore: 'Lexo Më Shumë',
      previous: 'Fotoja e mëparshme',
      next: 'Fotoja tjetër',
      photo: 'Foto',
      photos: 'Fotot',
    },
    hero: {
      festivalName: 'Fluturat',
      subtitle: 'Festivali i Këngës për Fëmijë',
      location: 'Kumanovë',
    },
    home: {
      welcome: 'Mirësevini në Fluturat',
      welcomeDescription: 'Festivali i Këngës për Fëmijë "Fluturat" është një ngjarje kulturore vjetore që mbledh fëmijë nga moshë 5-14 vjeç në një festë muzikore të bukur në Kumanovë. Që nga viti 2009, festivali ka promovuar talentet e reja dhe ka kontribuar në zhvillimin e kulturës muzikore për brezin e ardhshëm.',
      longTradition: 'Traditë e Gjatë',
      longTraditionDesc: 'Që nga viti 2009',
      directedBy: 'Drejtuar nga Ilir Latifi',
      directedByDesc: 'Ekspert i njohur në fushën kulturore',
      childrenAge: 'Fëmijë 5-14 vjeç',
      childrenAgeDesc: 'Mosha e përshtatshme për pjesëmarrje',
      artistic: 'Artistik dhe Konkursues',
      artisticDesc: 'Performanca dhe çmime profesionale',
      aboutFestival: 'Rreth Festivalit',
      aboutFestivalDesc: 'Festivali "Fluturat" organizohet në Shtëpia e Kulturës – Kumanovë dhe ka për qëllim zhvillimin e talentit muzikor të fëmijëve, promovimin e vlerave kulturore dhe edukative, dhe krijimin e një platforme profesionale për performanca dhe konkurs. Festivali përfshin një kor me rreth 50 fëmijë dhe ofron çmime nga një juri profesionale.',
      mission: 'Misioni Ynë',
      missionDesc1: 'Festivali "Fluturat" ka për mision të zhvillojë dhe promovojë talentin muzikor të fëmijëve, duke ofruar një platformë profesionale për performanca dhe konkurs. Përmes kësaj ngjarjeje, ne synojmë të kultivojmë dashurinë për muzikë dhe kulturë tek brezi i ri.',
      missionDesc2: 'Çdo vit, fëmijët kanë mundësinë të shprehin kreativitetin e tyre nëpërmjet këngëve origjinale dhe të marrin pjesë në një eksperiencë edukative dhe artistike të pasur.',
      annualPerformance: 'Performanca Vjetore',
      annualPerformanceDesc: 'Që nga 2009, mijëra fëmijë kanë prezentuar talentet e tyre',
      competition: 'Konkursi dhe Çmimet',
      competitionDesc: 'Festivali organizohet në formën e një konkursi profesional ku një juri me ekspertë vlerëson performancat e fëmijëve bazuar në kriteret e përcaktuara. Pjesëmarrësit më të mirë shpërblehen me çmime dhe njohje, duke motivuar talentet e reja të vazhdojnë rrugën e tyre muzikore.',
      professionalAwards: 'Çmime Profesionale',
      professionalAwardsDesc: 'Shpërblime nga juria eksperte',
      soloPerformance: 'Performanca Solo',
      soloPerformanceDesc: 'Oportunitet për fëmijët individual',
      groupPerformance: 'Performanca në Grup',
      groupPerformanceDesc: 'Bashkëpunim dhe harmonim muzikor',
      culturalImpact: 'Ndikimi Kulturor',
      culturalImpactDesc: 'Festivali "Fluturat" ka kontribuar në zhvillimin e skenës kulturore në Kumanovë dhe rajonin më të gjerë, duke krijuar një traditë të fortë muzikore për brezin e ardhshëm.',
      yearsTradition: '16+ Vjet Traditë',
      yearsTraditionDesc: 'Që nga viti 2009, festivali ka qenë një ngjarje e rëndësishme kulturore që mbledh fëmijë dhe familje nga të gjithë rajonin.',
      choir: 'Kori me 50 Fëmijë',
      choirDesc: 'Kori i festivalit është një nga elementet më të bukura, duke treguar fuqinë e bashkëpunimit dhe harmonisë muzikore.',
      galleryTitle: 'Galeria e Festivalit',
      galleryDesc: 'Shikoni momente të bukura nga edicionet e kaluara',
    },
    about: {
      title: 'Rreth Festivalit',
      subtitle: 'Një traditë e gjatë e muzikës dhe kulturës për fëmijë',
      history: 'Historia e Festivalit',
      historyContent: 'Festivali i Këngës për Fëmijë "Fluturat" u themelua në vitin 2008 dhe organizoi edicionin e parë në vitin 2009. Në këtë edicion të parë, 22 fëmijë prezentuan performanca të tyre muzikore, duke vënë themelet e një tradite të gjatë kulturore që vazhdon edhe sot. Që nga fillimi, festivali ka qenë një platformë e rëndësishme për zhvillimin e talentit muzikor të fëmijëve.',
      purpose: 'Qëllimi dhe Vlerat',
      purposeContent: 'Festivali ka për qëllim kryesor edukimin dhe zhvillimin kulturor të fëmijëve nëpërmjet muzikës. Promovimi i vlerave edukative dhe artistike është në qendër të aktiviteteve të festivalit. Përmes performancave origjinale dhe krijimtarisë muzikore, fëmijët mësojnë rëndësinë e ekspresionit artistik dhe bashkëpunimit.',
      structure: 'Struktura e Festivalit',
      structureContent: 'Festivali përfshin performanca konkurruese të fëmijëve në moshë 5-14 vjeç. Performancat mund të jenë solo ose në grup dhe duhet të përmbajnë këngë origjinale për fëmijë me vlerë edukative dhe artistike. Një juri profesionale vlerëson performancat dhe shpërndan çmime për pjesëmarrësit më të mirë.',
      choir: 'Kori i Festivalit',
      choirContent: 'Festivali "Fluturat" ka një kor të dedikuar me rreth 50 fëmijë që kontribuojnë në atmosferën muzikore të ngjarjes. Kori është një pjesë integrale e identitetit të festivalit dhe tregon rëndësinë e bashkëpunimit dhe harmonisë në muzikë.',
      venue: 'Vendi i Ngjarjes',
      venueContent: 'Festivali organizohet në Shtëpia e Kulturës – Kumanovë, një institucion kulturore që ka qenë shtëpia e shumë ngjarjeve të rëndësishme kulturore në rajon. Ky vend simbolizon angazhimin e qytetit të Kumanovës në promovimin e kulturës dhe arteve.',
      director: 'Drejtuesi: Ilir Latifi',
      directorContent: 'Festivali drejtohet nga Ilir Latifi, një figura e njohur në fushën kulturore dhe muzikore. Me ekspertizë dhe pasion për zhvillimin e talentit të fëmijëve, ai ka kontribuar në rritjen dhe suksesin e kësaj ngjarjeje kulturore të rëndësishme.',
      criteria: 'Kriteret e Përzgjedhjes',
      criteriaContent: 'Pjesëmarrësit duhet të paraqesin këngë origjinale për fëmijë që kanë vlerë edukative dhe artistike. Performancat vlerësohen nga një juri profesionale bazuar në kriteret e përcaktuara, duke siguruar një proces të drejtë dhe transparent.',
      application: 'Procesi i Aplikimit',
      applicationContent: 'Fëmijët në moshë 5-14 vjeç mund të aplikojnë duke paraqitur tekstin e këngës, audio ose video të performancës, dhe të dhënat e kontaktit. Aplikimi bëhet drejtpërdrejt me organizatorët përmes kanaleve zyrtare të komunikimit.',
      edition2025: 'Edicioni 2025',
      edition2025Content: 'Në edicionin e 2025, festivali u organizua më 23 maj dhe u shfaqën performanca konkurruese me shpërndarje çmimesh. Ky edicion vazhdoi traditën e suksesit të festivalit dhe solli suksese të reja muzikore nga fëmijët e talentuar.',
      importance: 'Rëndësia Kulturore',
      importanceContent: 'Festivali "Fluturat" nuk është vetëm një ngjarje muzikore, por një kontribut i rëndësishëm në zhvillimin e kulturës dhe edukimit në Kumanovë. Duke ofruar një platformë profesionale për fëmijët të shprehin talentin e tyre, festivali kontribuon në formimin e brezit të ardhshëm të artistëve dhe kultivimin e dashurisë për muzikë dhe kulturë. Përmes kësaj ngjarjeje, fëmijët mësojnë vlera të rëndësishme si disiplinë, bashkëpunim, kreativitet dhe respekt për traditën kulturore.',
    },
    gallery: {
      title: 'Galeria',
      subtitle: 'Momentet e bukura nga Festivali Fluturat',
      viewAllPhotos: 'Shiko Të Gjitha Fotot',
      loadingPhotos: 'Duke ngarkuar fotot...',
    },
    contact: {
      title: 'Kontakti',
      subtitle: 'Na kontaktoni për informacion shtesë rreth festivalit',
      phoneNumber: 'Numri i Telefonit',
      clickToCall: 'Klikoni numrin për të telefonuar direkt',
      additionalInfo: 'Për informacion shtesë rreth festivalit, ju lutemi na kontaktoni direkt përmes numrit të telefonit të mësipërm.',
      location: 'Lokacioni i Kumanovës',
    },
    footer: {
      festivalName: 'Festivali i Këngës për Fëmijë',
      location: 'Kumanovë, North Macedonia',
      rights: 'Të gjitha të drejtat e rezervuara.',
    },
    sponsors: {
      title: 'Sponsorët Tanë',
      description: 'Falëminderit për mbështetjen tuaj që e bën të mundur këtë festival të bukur për fëmijët',
      becomeSponsor: 'Për të qenë sponsor i Festivalit Fluturat, ju lutemi na kontaktoni',
    },
  },
  mk: {
    nav: {
      home: 'Почетна',
      about: 'За Нас',
      gallery: 'Галерија',
      contact: 'Контакт',
    },
    common: {
      loading: 'Се вчитуваат фотографиите...',
      close: 'Затвори',
      viewAll: 'Види ги сите фотографии',
      readMore: 'Прочитај повеќе',
      previous: 'Претходна фотографија',
      next: 'Следна фотографија',
      photo: 'Фотографија',
      photos: 'Фотографии',
    },
    hero: {
      festivalName: 'Флутурат',
      subtitle: 'Фестивал на песни за деца',
      location: 'Куманово',
    },
    home: {
      welcome: 'Добредојдовте во Флутурат',
      welcomeDescription: 'Фестивалот на песни за деца "Флутурат" е годишен културен настан кој собира деца од 5-14 години на убав музички фестивал во Куманово. Од 2009 година, фестивалот промовира нови таленти и придонесува за развојот на музичката култура за следната генерација.',
      longTradition: 'Долга традиција',
      longTraditionDesc: 'Од 2009 година',
      directedBy: 'Управувано од Илир Латифи',
      directedByDesc: 'Познат експерт во културната област',
      childrenAge: 'Деца 5-14 години',
      childrenAgeDesc: 'Погодна возраст за учество',
      artistic: 'Уметнички и натпреварувачки',
      artisticDesc: 'Професионални перформанси и награди',
      aboutFestival: 'За Фестивалот',
      aboutFestivalDesc: 'Фестивалот "Флутурат" се организира во Културниот дом – Куманово и има за цел развој на музичкиот талент на децата, промовирање на културни и едукативни вредности и создавање на професионална платформа за перформанси и натпревар. Фестивалот вклучува хор со околу 50 деца и нуди награди од професионално жири.',
      mission: 'Нашата мисија',
      missionDesc1: 'Фестивалот "Флутурат" има за мисија да развие и промовира музички талент на децата, нудејќи професионална платформа за перформанси и натпревар. Преку овој настан, ние сакаме да ја негуваме љубовта кон музиката и културата кај младата генерација.',
      missionDesc2: 'Секоја година, децата имаат можност да го изразат својот креативен потенцијал преку оригинални песни и да учествуваат во богато едукативно и уметничко искуство.',
      annualPerformance: 'Годишни перформанси',
      annualPerformanceDesc: 'Од 2009 година, илјадници деца ги презентирале своите таленти',
      competition: 'Натпреварот и наградите',
      competitionDesc: 'Фестивалот се организира во форма на професионален натпревар каде експертско жири ги оценува перформансите на децата врз основа на утврдени критериуми. Најдобрите учесници се наградуваат со награди и признанија, мотивирајќи ги новите таленти да продолжат со својот музички пат.',
      professionalAwards: 'Професионални награди',
      professionalAwardsDesc: 'Награди од експертското жири',
      soloPerformance: 'Соло перформанси',
      soloPerformanceDesc: 'Можност за индивидуални деца',
      groupPerformance: 'Групни перформанси',
      groupPerformanceDesc: 'Соработка и музичка хармонија',
      culturalImpact: 'Културно влијание',
      culturalImpactDesc: 'Фестивалот "Флутурат" придонел за развојот на културната сцена во Куманово и поширокиот регион, создавајќи силна музичка традиција за следната генерација.',
      yearsTradition: '16+ години традиција',
      yearsTraditionDesc: 'Од 2009 година, фестивалот е важен културен настан кој собира деца и семејства од целиот регион.',
      choir: 'Хор со 50 деца',
      choirDesc: 'Хорот на фестивалот е еден од најубавите елементи, покажувајќи ја моќта на соработката и музичката хармонија.',
      galleryTitle: 'Галерија на фестивалот',
      galleryDesc: 'Погледнете ги убавите моменти од претходните изданија',
    },
    about: {
      title: 'За Фестивалот',
      subtitle: 'Долга традиција на музика и култура за деца',
      history: 'Историјата на фестивалот',
      historyContent: 'Фестивалот на песни за деца "Флутурат" е основан во 2008 година и го организирал првото издание во 2009 година. На ова прво издание, 22 деца ги презентирале своите музички перформанси, поставувајќи темели на долга културна традиција која продолжува и денес. Од самиот почеток, фестивалот е важна платформа за развој на музичкиот талент на децата.',
      purpose: 'Целта и вредностите',
      purposeContent: 'Фестивалот има за главна цел едукацијата и културниот развој на децата преку музиката. Промовирањето на едукативни и уметнички вредности е во центарот на активностите на фестивалот. Преку оригинални перформанси и музичка креативност, децата учат за важноста на уметничкиот израз и соработката.',
      structure: 'Структурата на фестивалот',
      structureContent: 'Фестивалот вклучува натпреварувачки перформанси на деца од 5-14 години. Перформансите можат да бидат соло или групни и мора да содржат оригинални песни за деца со едукативна и уметничка вредност. Професионално жири ги оценува перформансите и доделува награди за најдобрите учесници.',
      choir: 'Хорот на фестивалот',
      choirContent: 'Фестивалот "Флутурат" има посветен хор со околу 50 деца кои придонесуваат за музичката атмосфера на настанот. Хорот е интегрален дел од идентитетот на фестивалот и ја покажува важноста на соработката и хармонијата во музиката.',
      venue: 'Местото на настанот',
      venueContent: 'Фестивалот се организира во Културниот дом – Куманово, културна институција која е дом на многу важни културни настани во регионот. Ова место симболизира ангажираност на градот Куманово во промовирањето на културата и уметноста.',
      director: 'Директор: Илир Латифи',
      directorContent: 'Фестивалот се управува од Илир Латифи, позната фигура во културната и музичката област. Со експертиза и страст за развој на талентот на децата, тој придонел за растот и успехот на овој важен културен настан.',
      criteria: 'Критериумите за избор',
      criteriaContent: 'Учесниците мора да презентираат оригинални песни за деца кои имаат едукативна и уметничка вредност. Перформансите се оценуваат од професионално жири врз основа на утврдените критериуми, обезбедувајќи фер и транспарентен процес.',
      application: 'Процесот на апликација',
      applicationContent: 'Децата од 5-14 години можат да аплицираат со презентирање на текстот на песната, аудио или видео на перформансата и контакт податоците. Апликацијата се прави директно со организаторите преку официјалните канали за комуникација.',
      edition2025: 'Изданието 2025',
      edition2025Content: 'На изданието во 2025 година, фестивалот беше организиран на 23 мај и се прикажаа натпреварувачки перформанси со доделување награди. Ова издание ја продолжи традицијата на успех на фестивалот и донесе нови музички успеси од талентираните деца.',
      importance: 'Културното значење',
      importanceContent: 'Фестивалот "Флутурат" не е само музички настан, туку важен придонес во развојот на културата и образованието во Куманово. Нудејќи професионална платформа за децата да го изразат својот талент, фестивалот придонесува за формирањето на следната генерација уметници и негувањето на љубовта кон музиката и културата. Преку овој настан, децата учат важни вредности како дисциплина, соработка, креативност и почит кон културната традиција.',
    },
    gallery: {
      title: 'Галерија',
      subtitle: 'Убавите моменти од Фестивалот Флутурат',
      viewAllPhotos: 'Види ги сите фотографии',
      loadingPhotos: 'Се вчитуваат фотографиите...',
    },
    contact: {
      title: 'Контакт',
      subtitle: 'Контактирајте не за дополнителни информации за фестивалот',
      phoneNumber: 'Телефонски број',
      clickToCall: 'Кликнете на бројот за директно да се јавите',
      additionalInfo: 'За дополнителни информации за фестивалот, ве молиме контактирајте не директно преку горенаведениот телефонски број.',
      location: 'Локацијата на Куманово',
    },
    footer: {
      festivalName: 'Фестивал на песни за деца',
      location: 'Куманово, Северна Македонија',
      rights: 'Сите права се задржани.',
    },
    sponsors: {
      title: 'Нашите спонзори',
      description: 'Ви благодариме за вашата поддршка која го овозможува овој убав фестивал за децата',
      becomeSponsor: 'За да станете спонзор на Фестивалот Флутурат, ве молиме контактирајте не',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      gallery: 'Gallery',
      contact: 'Contact',
    },
    common: {
      loading: 'Loading photos...',
      close: 'Close',
      viewAll: 'View All Photos',
      readMore: 'Read More',
      previous: 'Previous photo',
      next: 'Next photo',
      photo: 'Photo',
      photos: 'Photos',
    },
    hero: {
      festivalName: 'Fluturat',
      subtitle: 'Children\'s Song Festival',
      location: 'Kumanovo',
    },
    home: {
      welcome: 'Welcome to Fluturat',
      welcomeDescription: 'The "Fluturat" Children\'s Song Festival is an annual cultural event that brings together children aged 5-14 for a beautiful music festival in Kumanovo. Since 2009, the festival has promoted new talents and contributed to the development of musical culture for the next generation.',
      longTradition: 'Long Tradition',
      longTraditionDesc: 'Since 2009',
      directedBy: 'Directed by Ilir Latifi',
      directedByDesc: 'Renowned expert in the cultural field',
      childrenAge: 'Children 5-14 years',
      childrenAgeDesc: 'Appropriate age for participation',
      artistic: 'Artistic and Competitive',
      artisticDesc: 'Professional performances and awards',
      aboutFestival: 'About the Festival',
      aboutFestivalDesc: 'The "Fluturat" Festival is organized at the House of Culture – Kumanovo and aims to develop children\'s musical talent, promote cultural and educational values, and create a professional platform for performances and competition. The festival includes a choir with approximately 50 children and offers awards from a professional jury.',
      mission: 'Our Mission',
      missionDesc1: 'The "Fluturat" Festival aims to develop and promote children\'s musical talent by offering a professional platform for performances and competition. Through this event, we seek to cultivate a love for music and culture in the younger generation.',
      missionDesc2: 'Every year, children have the opportunity to express their creativity through original songs and participate in a rich educational and artistic experience.',
      annualPerformance: 'Annual Performance',
      annualPerformanceDesc: 'Since 2009, thousands of children have presented their talents',
      competition: 'Competition and Awards',
      competitionDesc: 'The festival is organized as a professional competition where a jury of experts evaluates children\'s performances based on established criteria. The best participants are rewarded with prizes and recognition, motivating new talents to continue their musical journey.',
      professionalAwards: 'Professional Awards',
      professionalAwardsDesc: 'Awards from expert jury',
      soloPerformance: 'Solo Performance',
      soloPerformanceDesc: 'Opportunity for individual children',
      groupPerformance: 'Group Performance',
      groupPerformanceDesc: 'Collaboration and musical harmony',
      culturalImpact: 'Cultural Impact',
      culturalImpactDesc: 'The "Fluturat" Festival has contributed to the development of the cultural scene in Kumanovo and the wider region, creating a strong musical tradition for the next generation.',
      yearsTradition: '16+ Years Tradition',
      yearsTraditionDesc: 'Since 2009, the festival has been an important cultural event that brings together children and families from throughout the region.',
      choir: 'Choir with 50 Children',
      choirDesc: 'The festival choir is one of the most beautiful elements, showcasing the power of cooperation and musical harmony.',
      galleryTitle: 'Festival Gallery',
      galleryDesc: 'View beautiful moments from past editions',
    },
    about: {
      title: 'About the Festival',
      subtitle: 'A long tradition of music and culture for children',
      history: 'Festival History',
      historyContent: 'The "Fluturat" Children\'s Song Festival was founded in 2008 and organized its first edition in 2009. In this first edition, 22 children presented their musical performances, laying the foundations for a long cultural tradition that continues today. From the beginning, the festival has been an important platform for developing children\'s musical talent.',
      purpose: 'Purpose and Values',
      purposeContent: 'The festival\'s main goal is the education and cultural development of children through music. Promoting educational and artistic values is at the center of the festival\'s activities. Through original performances and musical creativity, children learn the importance of artistic expression and cooperation.',
      structure: 'Festival Structure',
      structureContent: 'The festival includes competitive performances by children aged 5-14. Performances can be solo or group and must contain original children\'s songs with educational and artistic value. A professional jury evaluates the performances and awards prizes to the best participants.',
      choir: 'Festival Choir',
      choirContent: 'The "Fluturat" Festival has a dedicated choir with approximately 50 children who contribute to the musical atmosphere of the event. The choir is an integral part of the festival\'s identity and shows the importance of cooperation and harmony in music.',
      venue: 'Event Venue',
      venueContent: 'The festival is organized at the House of Culture – Kumanovo, a cultural institution that has been home to many important cultural events in the region. This place symbolizes the commitment of the city of Kumanovo to promoting culture and the arts.',
      director: 'Director: Ilir Latifi',
      directorContent: 'The festival is directed by Ilir Latifi, a well-known figure in the cultural and musical field. With expertise and passion for developing children\'s talent, he has contributed to the growth and success of this important cultural event.',
      criteria: 'Selection Criteria',
      criteriaContent: 'Participants must present original children\'s songs that have educational and artistic value. Performances are evaluated by a professional jury based on established criteria, ensuring a fair and transparent process.',
      application: 'Application Process',
      applicationContent: 'Children aged 5-14 can apply by submitting the song text, audio or video of the performance, and contact information. Applications are made directly with the organizers through official communication channels.',
      edition2025: '2025 Edition',
      edition2025Content: 'In the 2025 edition, the festival was organized on May 23 and featured competitive performances with award distribution. This edition continued the festival\'s tradition of success and brought new musical achievements from talented children.',
      importance: 'Cultural Importance',
      importanceContent: 'The "Fluturat" Festival is not just a musical event, but an important contribution to the development of culture and education in Kumanovo. By offering a professional platform for children to express their talent, the festival contributes to shaping the next generation of artists and cultivating a love for music and culture. Through this event, children learn important values such as discipline, cooperation, creativity, and respect for cultural tradition.',
    },
    gallery: {
      title: 'Gallery',
      subtitle: 'Beautiful moments from the Fluturat Festival',
      viewAllPhotos: 'View All Photos',
      loadingPhotos: 'Loading photos...',
    },
    contact: {
      title: 'Contact',
      subtitle: 'Contact us for additional information about the festival',
      phoneNumber: 'Phone Number',
      clickToCall: 'Click the number to call directly',
      additionalInfo: 'For additional information about the festival, please contact us directly via the phone number above.',
      location: 'Location of Kumanovo',
    },
    footer: {
      festivalName: 'Children\'s Song Festival',
      location: 'Kumanovo, North Macedonia',
      rights: 'All rights reserved.',
    },
    sponsors: {
      title: 'Our Sponsors',
      description: 'Thank you for your support that makes this beautiful festival for children possible',
      becomeSponsor: 'To become a sponsor of the Fluturat Festival, please contact us',
    },
  },
};

