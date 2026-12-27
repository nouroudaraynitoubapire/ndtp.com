/* ==========================================================================
   LISTE DES AUDIOS (page Écouter)
   Pour en ajouter un :
     1) mettre le fichier mp3 dans le dossier  audio/
     2) ajouter UNE ligne ci-dessous (la liste se trie toute seule : titre, puis sous-titre)
   Aucune nouvelle page à créer.
   seconds = durée en secondes (approximative : elle sert à l'affichage avant le chargement)
   ========================================================================== */
window.AUDIOS = [
  { id: "al-hamdou-lilahi-lazi-khalbi-hada-kurel-2-nourou-darayni-18-safar", title: "Al Hamdou Lilahi Lazi Khalbi Hada", subtitle: "Kurel 2 Nourou Darayni · 18 Safar", file: "audio/al-hamdou-lilahi-lazi-khalbi-hada-kurel-2-nourou-darayni-18-safar.mp3", seconds: 1734 },
  { id: "al-hamdou-lilahi-lazi-khalbi-hada-kurel-2-nourou-darayni-laylatul-qadr-2026", title: "Al Hamdou Lilahi Lazi Khalbi Hada", subtitle: "Kurel 2 Nourou Darayni · Laylatul Qadr 2026", file: "audio/al-hamdou-lilahi-lazi-khalbi-hada-kurel-2-nourou-darayni-laylatul-qadr-2026.mp3", seconds: 1324 },
  { id: "anabtou-kurel-2-nourou-darayni-laylatul-qadr-2026", title: "Anabtou", subtitle: "Kurel 2 Nourou Darayni · Laylatul Qadr 2026", file: "audio/anabtou-kurel-2-nourou-darayni-laylatul-qadr-2026.mp3", seconds: 446 },
  { id: "dadjou-magal-yi-magal-2026", title: "Dadjou Magal Yi", subtitle: "Magal 2026", file: "audio/dadjou-magal-yi-magal-2026.mp3", seconds: 422 },
  { id: "halaman-kurel-1-nourou-darayni-laylatul-qadr-2026", title: "Halaman", subtitle: "Kurel 1 Nourou Darayni · Laylatul Qadr 2026", file: "audio/halaman-kurel-1-nourou-darayni-laylatul-qadr-2026.mp3", seconds: 462 },
  { id: "hozou-birabikoum-kurel-3-nourou-darayni", title: "Hozou Birabikoum", subtitle: "Kurel 3 Nourou Darayni", file: "audio/hozou-birabikoum-kurel-3-nourou-darayni.mp3", seconds: 431 },
  { id: "hozou-birabikoum-kurel-3-nourou-darayni-18-safar", title: "Hozou Birabikoum", subtitle: "Kurel 3 Nourou Darayni · 18 Safar", file: "audio/hozou-birabikoum-kurel-3-nourou-darayni-18-safar.mp3", seconds: 417 },
  { id: "ikfini-kurel-miftahul-khouyour-ndiobenne-magal-2026-17-safar", title: "Ikfini", subtitle: "Kurel Miftahul Khouyour (Ndiobenne) · Magal 2026 · 17 Safar", file: "audio/ikfini-kurel-miftahul-khouyour-ndiobenne-magal-2026-17-safar.mp3", seconds: 760 },
  { id: "jazbu-kurel-1-laylatoul-xadar-2026-partie-1", title: "Jazbu", subtitle: "Kurel 1 Nourou Darayni · Laylatul Qadr 2026 · partie 1 sur 2", file: "audio/jazbu-kurel-1-laylatoul-xadar-2026-partie-1.mp3", seconds: 2232 },
  { id: "jazbu-kurel-1-laylatoul-xadar-2026-partie-2", title: "Jazbu", subtitle: "Kurel 1 Nourou Darayni · Laylatul Qadr 2026 · partie 2 sur 2", file: "audio/jazbu-kurel-1-laylatoul-xadar-2026-partie-2.mp3", seconds: 2231 },
  { id: "jazbu-kurel-1-nourou-darayni-magal-2026-18-safar-soxna-fatdja-partie-1", title: "Jazbu", subtitle: "Kurel 1 Nourou Darayni · Magal 2026 · 18 Safar · Soxna Fatdja · partie 1 sur 2", file: "audio/jazbu-kurel-1-nourou-darayni-magal-2026-18-safar-soxna-fatdja-partie-1.mp3", seconds: 2153 },
  { id: "jazbu-kurel-1-nourou-darayni-magal-2026-18-safar-soxna-fatdja-partie-2", title: "Jazbu", subtitle: "Kurel 1 Nourou Darayni · Magal 2026 · 18 Safar · Soxna Fatdja · partie 2 sur 2", file: "audio/jazbu-kurel-1-nourou-darayni-magal-2026-18-safar-soxna-fatdja-partie-2.mp3", seconds: 2152 },
  { id: "koulou-mahamidi-kurel-3-nourou-darayni-magal-2026-17-safar", title: "Koulou Mahamidi", subtitle: "Kurel 3 Nourou Darayni · Magal 2026 · 17 Safar", file: "audio/koulou-mahamidi-kurel-3-nourou-darayni-magal-2026-17-safar.mp3", seconds: 399 },
  { id: "kurel-miftahoul-mouna-prestation-magal-2026-17-safar-1", title: "Kurel Miftahoul Mouna", subtitle: "Prestation · Magal 2026 · 17 Safar (1)", file: "audio/kurel-miftahoul-mouna-prestation-magal-2026-17-safar-1.mp3", seconds: 260 },
  { id: "kurel-miftahoul-mouna-prestation-magal-2026-17-safar-2", title: "Kurel Miftahoul Mouna", subtitle: "Prestation · Magal 2026 · 17 Safar (2)", file: "audio/kurel-miftahoul-mouna-prestation-magal-2026-17-safar-2.mp3", seconds: 392 },
  { id: "kurel-miftahul-khouyour-ndiobenne-prestation-extrait-court-17-safar", title: "Kurel Miftahul Khouyour (Ndiobenne)", subtitle: "Prestation (extrait court) · 17 Safar", file: "audio/kurel-miftahul-khouyour-ndiobenne-prestation-extrait-court-17-safar.mp3", seconds: 102 },
  { id: "kurel-miftahul-khouyour-ndiobenne-prestation-17-safar", title: "Kurel Miftahul Khouyour (Ndiobenne)", subtitle: "Prestation · 17 Safar", file: "audio/kurel-miftahul-khouyour-ndiobenne-prestation-17-safar.mp3", seconds: 388 },
  { id: "lirabin-khaforin-kurel-3-nourou-darayni", title: "Lirabin Khaforin", subtitle: "Kurel 3 Nourou Darayni", file: "audio/lirabin-khaforin-kurel-3-nourou-darayni.mp3", seconds: 705 },
  { id: "lirabin-khaforin-kurel-3-nourou-darayni-magal-2026-17-safar", title: "Lirabin Khaforin", subtitle: "Kurel 3 Nourou Darayni · Magal 2026 · 17 Safar", file: "audio/lirabin-khaforin-kurel-3-nourou-darayni-magal-2026-17-safar.mp3", seconds: 735 },
  { id: "lirabin-khaforin-kurel-3-nourou-darayni-touba-pire", title: "Lirabin Khaforin", subtitle: "Kurel 3 Nourou Darayni · Touba Pire", file: "audio/lirabin-khaforin-kurel-3-nourou-darayni-touba-pire.mp3", seconds: 692 },
  { id: "madal-mouna-kurel-2-nourou-darayni-magal-2026-18-safar", title: "Madal Mouna", subtitle: "Kurel 2 Nourou Darayni · Magal 2026 · 18 Safar", file: "audio/madal-mouna-kurel-2-nourou-darayni-magal-2026-18-safar.mp3", seconds: 588 },
  { id: "madal-xabirou-lisanou-choukri-kurel-1-nourou-darayni-18-safar", title: "Madal Xabirou – Lisanou Choukri", subtitle: "Kurel 1 Nourou Darayni · 18 Safar", file: "audio/madal-xabirou-lisanou-choukri-kurel-1-nourou-darayni-18-safar.mp3", seconds: 513 },
  { id: "madal-xabirou-lisanou-choukri-kurel-1-nourou-darayni-laylatul-qadr-2026", title: "Madal Xabirou – Lisanou Choukri", subtitle: "Kurel 1 Nourou Darayni · Laylatul Qadr 2026", file: "audio/madal-xabirou-lisanou-choukri-kurel-1-nourou-darayni-laylatul-qadr-2026.mp3", seconds: 422 },
  { id: "madal-xabirou-lisanou-choukri-kurel-3-nourou-darayni-18-safar", title: "Madal Xabirou – Lisanou Choukri", subtitle: "Kurel 3 Nourou Darayni · 18 Safar", file: "audio/madal-xabirou-lisanou-choukri-kurel-3-nourou-darayni-18-safar.mp3", seconds: 475 },
  { id: "madal-xabirou-lisanou-choukri-kurel-miftahul-khouyour-ndiobenne-magal-2026-17-safar", title: "Madal Xabirou – Lisanou Choukri", subtitle: "Kurel Miftahul Khouyour (Ndiobenne) · Magal 2026 · 17 Safar", file: "audio/madal-xabirou-lisanou-choukri-kurel-miftahul-khouyour-ndiobenne-magal-2026-17-safar.mp3", seconds: 374 },
  { id: "mahatal-lakha-ani-kurel-3-nourou-darayni", title: "Mahatal Lakha Ani", subtitle: "Kurel 3 Nourou Darayni", file: "audio/mahatal-lakha-ani-kurel-3-nourou-darayni.mp3", seconds: 344 },
  { id: "mahatal-lakha-ani-kurel-3-nourou-darayni-17-safar", title: "Mahatal Lakha Ani", subtitle: "Kurel 3 Nourou Darayni · 17 Safar", file: "audio/mahatal-lakha-ani-kurel-3-nourou-darayni-17-safar.mp3", seconds: 345 },
  { id: "mahatal-lakha-ani-kurel-3-nourou-darayni-18-safar", title: "Mahatal Lakha Ani", subtitle: "Kurel 3 Nourou Darayni · 18 Safar", file: "audio/mahatal-lakha-ani-kurel-3-nourou-darayni-18-safar.mp3", seconds: 344 },
  { id: "mawahibou-extrait-kurel-1-nourou-darayni-magal-2026-18-safar", title: "Mawahibou (extrait)", subtitle: "Kurel 1 Nourou Darayni · Magal 2026 · 18 Safar", file: "audio/mawahibou-extrait-kurel-1-nourou-darayni-magal-2026-18-safar.mp3", seconds: 1068 },
  { id: "midadi-kurel-1-nourou-darayni-laylatul-qadr-2026", title: "Midadi", subtitle: "Kurel 1 Nourou Darayni · Laylatul Qadr 2026", file: "audio/midadi-kurel-1-nourou-darayni-laylatul-qadr-2026.mp3", seconds: 1309 },
  { id: "radiass-s-bassirou-gueye-magal-2026", title: "Radiass", subtitle: "S. Bassirou Gueye · Magal 2026", file: "audio/radiass-s-bassirou-gueye-magal-2026.mp3", seconds: 256 },
  { id: "radiass-s-mbaye-sall", title: "Radiass", subtitle: "S. Mbaye Sall", file: "audio/radiass-s-mbaye-sall.mp3", seconds: 646 },
  { id: "radiass-s-mbaye-sall-magal-2026", title: "Radiass", subtitle: "S. Mbaye Sall · Magal 2026", file: "audio/radiass-s-mbaye-sall-magal-2026.mp3", seconds: 743 },
  { id: "radiass-s-mbaye-thiaw-magal-2026", title: "Radiass", subtitle: "S. Mbaye Thiaw · Magal 2026", file: "audio/radiass-s-mbaye-thiaw-magal-2026.mp3", seconds: 1350 },
  { id: "tawbatou-kurel-2-nourou-darayni-magal-2025", title: "Tawbatou", subtitle: "Kurel 2 Nourou Darayni · Magal 2025", file: "audio/tawbatou-kurel-2-nourou-darayni-magal-2025.mp3", seconds: 1423 },
  { id: "touhfatou-kurel-1-nourou-darayni-magal-2026-18-safar", title: "Touhfatou", subtitle: "Kurel 1 Nourou Darayni · Magal 2026 · 18 Safar", file: "audio/touhfatou-kurel-1-nourou-darayni-magal-2026-18-safar.mp3", seconds: 549 },
  { id: "wadiaba-hamdoul-khalikhi-kurel-2-nourou-darayni-18-safar", title: "Wadiaba Hamdoul Khalikhi", subtitle: "Kurel 2 Nourou Darayni · 18 Safar", file: "audio/wadiaba-hamdoul-khalikhi-kurel-2-nourou-darayni-18-safar.mp3", seconds: 523 },
  { id: "wadiaba-hamdoul-khalikhi-kurel-2-nourou-darayni-laylatul-qadr-2026", title: "Wadiaba Hamdoul Khalikhi", subtitle: "Kurel 2 Nourou Darayni · Laylatul Qadr 2026", file: "audio/wadiaba-hamdoul-khalikhi-kurel-2-nourou-darayni-laylatul-qadr-2026.mp3", seconds: 505 },
  { id: "wadjahtou-kouliyaza-kurel-1-nourou-darayni-magal-2026-18-safar", title: "Wadjahtou Kouliyaza", subtitle: "Kurel 1 Nourou Darayni · Magal 2026 · 18 Safar", file: "audio/wadjahtou-kouliyaza-kurel-1-nourou-darayni-magal-2026-18-safar.mp3", seconds: 499 },
  { id: "wadjahtou-lilahi-hamdan-kurel-3-nourou-darayni-magal-2026-18-safar", title: "Wadjahtou Lilahi Hamdan", subtitle: "Kurel 3 Nourou Darayni · Magal 2026 · 18 Safar", file: "audio/wadjahtou-lilahi-hamdan-kurel-3-nourou-darayni-magal-2026-18-safar.mp3", seconds: 333 },
  { id: "wakana-hakhan-kurel-1-nourou-darayni-laylatul-qadr-2026", title: "Wakana Hakhan", subtitle: "Kurel 1 Nourou Darayni · Laylatul Qadr 2026", file: "audio/wakana-hakhan-kurel-1-nourou-darayni-laylatul-qadr-2026.mp3", seconds: 1394 },
  { id: "yassidi-kurel-3-nourou-darayni", title: "Yassidi", subtitle: "Kurel 3 Nourou Darayni", file: "audio/yassidi-kurel-3-nourou-darayni.mp3", seconds: 374 },
  { id: "yassidi-kurel-3-nourou-darayni-18-safar", title: "Yassidi", subtitle: "Kurel 3 Nourou Darayni · 18 Safar", file: "audio/yassidi-kurel-3-nourou-darayni-18-safar.mp3", seconds: 336 }
];
window.AUDIOS.sort((a, b) => a.title.localeCompare(b.title, "fr") || a.subtitle.localeCompare(b.subtitle, "fr"));
