// ═══════════════════════════════════════════════════════════════
//  Human Upgrade — data/content.js
//
//  ŠIS IR GALVENAIS SATURA FAILS!
//  Vari droši rediģēt tekstus, aprakstus, jautājumus un bilžu ceļus.
// ═══════════════════════════════════════════════════════════════

const CATEGORIES = [
  {
    key: 'spiritual',
    num: '01',
    name: 'Spiritual',
    sub: 'DVĒSELES ATTĪSTĪBA',
    tagline: 'Klusums, jēga un saikne ar kaut ko lielāku par ikdienas troksni.',
    bg: '#060b18',
    accent: '#7aa7ff',
    accentRgb: '122, 167, 255',
    image: 'images/spiritual_v2.webp',
    bgImage: 'images/spiritual_v2.webp',
    items: [
      {
        icon: '🌀',
        iconKey: 'meditation',
        iconImg: 'images/icons/meditation.webp',
        title: 'Meditācija',
        desc: 'Ikdienas klusuma prakse — 10–30 min, lai iepazītu sevi un nomierinātu prāta troksni.',
        prompt: 'Aizver acis uz 5 minūtēm šodien un vienkārši vēro savu elpu bez vērtēšanas.'
      },
      {
        icon: '🍄',
        iconKey: 'psychedelic',
        iconImg: 'images/icons/psychedelic.webp',
        title: 'Psihedēliskā pieredze',
        desc: 'Apzināts brauciens ar mushroom vai citiem augiem — dziļai perspektīvas maiņai un sevis izziņai.',
        prompt: 'Skaidrs nodoms, droša vide un integrācija pēc pieredzes ir svarīgāka par pašu lidojumu.'
      },
      {
        icon: '💬',
        iconKey: 'dialogue',
        iconImg: 'images/icons/dialogue.webp',
        title: 'Spirituālas sarunas',
        desc: 'Dziļas pārrunas par dzīvi, dvēseli, jēgu un to, kas paliek pāri aiz ārējām lomām.',
        prompt: 'Uzdod kādam tuviniekam šonedēļ jautājumu, par kuru ikdienā parasti nerunā.'
      },
      {
        icon: '🎬',
        iconKey: 'cinema',
        iconImg: 'images/icons/cinema.webp',
        title: 'Izglītojošie video',
        desc: 'Dokumentālfilmas un lekcijas par apziņu, filosofiju un dvēseles evolūciju.',
        prompt: 'Aizstāj 30 minūtes bezmērķīgas skrollēšanas ar vienu dziļu lekciju vai dokumentālo stāstu.'
      },
      {
        icon: '📿',
        iconKey: 'ritual',
        iconImg: 'images/icons/ritual.webp',
        title: 'Rituāli & prakse',
        desc: 'Personīgi rituāli — svece, pateicība, enerģētiskā tīrīšana un dienas nodoma ielikšana.',
        prompt: 'Izveido savu 3 minūšu rīta vai vakara rituālu, kas iezemē un atgādina par būtisko.'
      },
      {
        icon: '🌿',
        iconKey: 'nature',
        iconImg: 'images/icons/nature.webp',
        title: 'Daba & klusums',
        desc: 'Laiks dabā bez telefona, novērojot mežu, vēju un esot pilnībā klātesošam.',
        prompt: 'Dodies 20 minūšu pastaigā bez austiņām — klausies tikai mežu, ūdeni un savus soļus.'
      }
    ]
  },
  {
    key: 'emotional',
    num: '02',
    name: 'Emotional',
    sub: 'EMOCIJU PASAULE',
    tagline: 'Spēja sajust pilnā spektrā, nosaukt vārdā un nebaidīties būt patiesam.',
    bg: '#11061c',
    accent: '#c78cff',
    accentRgb: '199, 140, 255',
    image: 'images/emotional_v2.webp',
    bgImage: 'images/emotional_v2.webp',
    items: [
      {
        icon: '🗣',
        iconKey: 'sharing',
        iconImg: 'images/icons/sharing.webp',
        title: 'Dalīšanās',
        desc: 'Runāt atklāti par savām sajūtām ar uzticamu cilvēku bez maskām un aizsardzības.',
        prompt: 'Pasaki kādam uzticamam cilvēkam, kā Tu patiesībā šodien jūties — nevis tikai "viss kārtībā".'
      },
      {
        icon: '📓',
        iconKey: 'journal',
        iconImg: 'images/icons/journal.webp',
        title: 'Jūtu dienasgrāmata',
        desc: 'Ikdienas rakstīšana — ko sajutu, kas to izraisīja, un kā ķermenis uz to reaģēja.',
        prompt: 'Pieraksti 3 teikumus par spēcīgāko šodienas emociju un to, ko tā mēģināja pasargāt.'
      },
      {
        icon: '🪞',
        iconKey: 'mirror',
        iconImg: 'images/icons/mirror.webp',
        title: 'Spoguļošanās',
        desc: 'Mācīties atpazīt emocijas un citu cilvēku iedarbinātos trigerus, pirms tie pārņem stūri.',
        prompt: 'Kad nākamreiz kāds Tevi aizkaitina, pajautā: kādu manu paša daļu šis spogulis rāda?'
      },
      {
        icon: '🤝',
        iconKey: 'therapy',
        iconImg: 'images/icons/therapy.webp',
        title: 'Terapija vai koučings',
        desc: 'Profesionāla palīdzība emocionālo bloku atrisināšanā un veselīgu robežu veidošanā.',
        prompt: 'Atbalsta lūgšana ir drosmes, nevis vājuma pazīme — pārskati, kur noderētu skats no malas.'
      },
      {
        icon: '🎭',
        iconKey: 'art',
        iconImg: 'images/icons/art.webp',
        title: 'Mākslas terapija',
        desc: 'Gleznošana, mūzika, rakstīšana vai brīva kustība kā izjūtu kanāls bez vārdiem.',
        prompt: 'Ieslēdz vienu skaņdarbu un ļauj rokai vai ķermenim izteikt sajūtu bez loģikas filtra.'
      },
      {
        icon: '❤',
        iconKey: 'vulnerability',
        iconImg: 'images/icons/vulnerability.webp',
        title: 'Ievainojamība',
        desc: 'Ļaut sevi redzēt tādu, kāds esi — patiesums pret sevi un drosme sirds atvērtībai.',
        prompt: 'Kurā situācijā Tu šobrīd liec bruņas, lai gan patiesībā vēlies tuvību vai sapratni?'
      }
    ]
  },
  {
    key: 'intellectual',
    num: '03',
    name: 'Intellectual',
    sub: 'PRĀTA ATTĪSTĪBA',
    tagline: 'Skaidra domāšana, zinātkāre un spēja savienot sarežģītas sistēmas vienā bildē.',
    bg: '#04120c',
    accent: '#4de39e',
    accentRgb: '77, 227, 158',
    image: 'images/intellectual_v2.webp',
    bgImage: 'images/intellectual_v2.webp',
    items: [
      {
        icon: '🧠',
        iconKey: 'anatomy',
        iconImg: 'images/icons/anatomy.webp',
        title: 'Cilvēka uzbūve',
        desc: 'Kā strādā smadzenes, nervu sistēma, neirotransmiteri un hormoni aiz mūsu lēmumiem.',
        prompt: 'Izpēti vienu ieradumu caur dopamīna vai kortizola prizmu — bioloģija izskaidro ļoti daudz.'
      },
      {
        icon: '🌍',
        iconKey: 'systems',
        iconImg: 'images/icons/systems.webp',
        title: 'Pasaules mehānismi',
        desc: 'Ekonomika, tehnoloģijas, vēsture un fizika — kā pasaule patiesībā ir sakārtota.',
        prompt: 'Izvēlies vienu aktuālu notikumu un mēģini atrast tā pirmsākumu 10–30 gadus atpakaļ.'
      },
      {
        icon: '📚',
        iconKey: 'reading',
        iconImg: 'images/icons/reading.webp',
        title: 'Lasīšana',
        desc: 'Grāmatas, esejas un zinātniski pētījumi, kas paplašina vārdu krājumu un domāšanas horizontu.',
        prompt: 'Izlasi šovakar vismaz 10 lappuses grāmatas, kas liek apstāties un padomāt.'
      },
      {
        icon: '🎧',
        iconKey: 'podcasts',
        iconImg: 'images/icons/podcasts.webp',
        title: 'Podkāsti & lekcijas',
        desc: 'Filosofija, psiholoģija, zinātne un spēcīgu domātāju sarunas austiņās ceļā.',
        prompt: 'Pēc labas sarunas noklausīšanās pieraksti vienu ideju, ar kuru gribi paeksperimentēt.'
      },
      {
        icon: '♟',
        iconKey: 'critical',
        iconImg: 'images/icons/critical.webp',
        title: 'Kritiskā domāšana',
        desc: 'Argumentācija, loģika un savu kognitīvo aizspriedumu pamanīšana reāllaikā.',
        prompt: 'Atrodi vienu pārliecību, kurai šobrīd tici uz 100%, un godīgi pameklē pretargumentus.'
      },
      {
        icon: '✍',
        iconKey: 'synthesis',
        iconImg: 'images/icons/synthesis.webp',
        title: 'Rakstīšana & sintēze',
        desc: 'Apstrādāt uzzināto — pieraksti, esejas un ideju kartes, kas pārvērš zināšanas skaidrībā.',
        prompt: 'Paskaidro vienu sarežģītu tēmu 3 vienkāršos teikumos tā, it kā stāstītu draugam.'
      }
    ]
  },
  {
    key: 'physical',
    num: '04',
    name: 'Physical',
    sub: 'ĶERMEŅA IEPAZĪŠANA',
    tagline: 'Vitalitāte, spēks, elpa un cieņa pret ķermeni kā savu vienīgo mājvietu.',
    bg: '#160508',
    accent: '#ff6e7a',
    accentRgb: '255, 110, 122',
    image: 'images/physical_v2.webp',
    bgImage: 'images/physical_v2.webp',
    items: [
      {
        icon: '🔥',
        iconKey: 'energy',
        iconImg: 'images/icons/energy.webp',
        title: 'Kundalini & enerģija',
        desc: 'Elpošanas prakses, kundalini joga un dzīvības enerģijas apzināta modināšana ķermenī.',
        prompt: 'Pamēģini 3 minūtes dziļu, ritmisku elpošanu no rīta un sajūti, kā mainās ķermeņa siltums.'
      },
      {
        icon: '🌹',
        iconKey: 'sensuality',
        iconImg: 'images/icons/sensuality.webp',
        title: 'Seksuālā pašizzināšana',
        desc: 'Sava ķermeņa, jutīguma, vēlmju un radošās dzīvības enerģijas apzināta izpēte.',
        prompt: 'Vēro ķermeņa sajūtas lēnāk un ar lielāku klātbūtni, atbrīvojoties no steigas un spriedzes.'
      },
      {
        icon: '🧘',
        iconKey: 'yoga',
        iconImg: 'images/icons/yoga.webp',
        title: 'Joga',
        desc: 'Hatha, yin vai vinyāsa — kustība savienojumā ar elpu kā aktīva ķermeņa meditācija.',
        prompt: 'Izstaipi mugurkaulu un gurnus 10 minūtes — ķermenis glabā visu, ko prāts ir aizmirsis.'
      },
      {
        icon: '💪',
        iconKey: 'strength',
        iconImg: 'images/icons/strength.webp',
        title: 'Gym & spēks',
        desc: 'Spēka treniņi, funkcionālā izturība un fiziskā disciplīna ilgtermiņa jaudai.',
        prompt: 'Konsekvence vienmēr uzvar varonību — šodien pietiek ar vienu kvalitatīvu treniņu.'
      },
      {
        icon: '🏃',
        iconKey: 'cardio',
        iconImg: 'images/icons/cardio.webp',
        title: 'Fiziskās aktivitātes',
        desc: 'Skriešana, peldēšana, sports un kustība svaigā gaisā sirds un plaušu brīvībai.',
        prompt: 'Iz kustini ķermeni līdz vieglam pulsa kāpumam — kustība ātri attīra sastrēgušas domas.'
      },
      {
        icon: '🛁',
        iconKey: 'recovery',
        iconImg: 'images/icons/recovery.webp',
        title: 'Ķermeņa rituāli',
        desc: 'Aukstā duša, pirts, masāža, uzturs un kvalitatīvs miegs pilnvērtīgai atjaunošanai.',
        prompt: 'Izslēdz ekrānus 45 minūtes pirms miega un ļauj nervu sistēmai mierīgi pāriet naktī.'
      }
    ]
  }
];
