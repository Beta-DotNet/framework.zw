export const sn = {
  locale: 'sn' as const,
  langLabel: 'Shona (Draft)',
  switchToLabel: 'English',
  switchToCode: 'EN',

  brand: {
    name: 'Frameworkz',
    tagline: 'Nyaya yega yega inokodzera furemu.',
    proposedNote: 'Chishona chakagadzirwa — chakamirira kuongororwa nemuridzi (pending human review).',
    onlineFirst: 'Studio yemuZimbabwe inogadzira mafuremu emuti paonline munyika yose.',
    collectionPointShort: 'Kutora nekuronga kuVassan Building, Harare CBD (hakuna chitoro chekupinda chero nguva).',
  },

  nav: {
    home: 'Kumba',
    services: 'Mabasa Edu',
    gallery: 'Mifananidzo',
    forBusinesses: 'Zvemabhizinesi',
    about: 'Nezvedu',
    delivery: 'Kutumira neKutora',
    howItWorks: 'Mashandiro Edu',
    faq: 'Mibvunzo',
    contact: 'Taura Nesu',
    requestQuote: 'Kumbira Mutengo',
    menuOpen: 'Vhura menyu',
    menuClose: 'Vhara menyu',
    skipToContent: 'Enda kuchikamu chikuru',
  },

  cta: {
    requestQuote: 'Kumbira Mutengo',
    exploreWork: 'Ona Mabasa Edu',
    viewServices: 'Ona Zvatinoita',
    chatWithUs: 'Taura Nesu paWhatsApp',
    whatsappLabel: 'Taura paWhatsApp',
    corporateQuote: 'Kumbira Mutengo weKambani',
    howItWorks: 'Ona Mashandiro Edu',
  },

  hero: {
    eyebrow: 'Studio yeMafuremu eMuti muZimbabwe • Yakatangwa 2026',
    headline: 'Furema nguva dzinokosha.',
    subheadline:
      'Mafuremu emuti epamusoro, akagadzirirwa kuchengetedza ndangariro dzako, mabasa eunyanzvi, zvitupa, nezvimwe zvinokosha. Tinoshandira Zimbabwe yose nekutora nekuronga muHarare CBD.',
  },

  carousel: {
    eyebrow: 'Hunyanzvi neKuyera',
    title: 'Saizi dzeA4 kusvika kuA0 nehukuru hwakasarudzika',
    subtitle:
      'Mifananidzo chaiyo yemabasa eFrameworkz ichaiswa pano kana yatenderwa nemuridzi. Pazasi pane gwara redu resaizi nemafuremu.',
    prev: 'Dzokera kumashure',
    next: 'Enda mberi',
    slides: [
      {
        badge: 'Saizi dzeFuremu',
        title: 'Saizi dzeA4 kusvika kuA0 neDzakasarudzika',
        caption: 'Mafuremu emuti akagadzirwa zvakanaka musaizi dzeA4, A3, A2, A1, A0, kana zvichienderana nekuyera kwako.',
        diagram: 'sizes',
      },
      {
        badge: 'Hunyanzvi',
        title: 'Muti Wakanaka neKuisa Mount Zvakachena',
        caption: 'Makona emuti akabatanidzwa zvakasimba, girazi rekuchengetedza, uye mount inoenderana nechinhu chako.',
        diagram: 'joinery',
      },
      {
        badge: 'Mifananidzo yeMabasa',
        title: 'Mifananidzo Chaiyo Yakamirira Mvumo',
        caption: 'Mifananidzo yemabasa eFrameworkz ine mvumo yevatengi chete ndiyo inoratidzwa pano.',
        diagram: 'portfolio-notice',
      },
    ],
  },

  trust: {
    eyebrow: 'Zvibvumirano Zvedu Zvebasa',
    items: [
      { label: 'Mhando', value: 'Mafuremu emuti' },
      { label: 'Saizi', value: 'A4 kusvika kuA0 + dzimwe' },
      { label: 'Nzvimbo', value: 'Zimbabwe yose' },
      { label: 'Kubhadhara', value: '50% deposit pakutanga' },
      { label: 'Nguva yeBasa', value: 'Kazhinji ≤ mazuva 3 ebasa' },
    ],
    footnote:
      'Zuva rekupedza basa rinotsinhirwa mumutengo wega wega. Mutengo wekutumira unoenderana nenzvimbo uye unoziviswa usati wabvuma.',
  },

  home: {
    servicesEyebrow: 'Zvatinoita',
    servicesTitle: 'Mafuremu emuti akagadzirirwa chinhu chega chega chinokosha',
    servicesIntro:
      'Kubva pamufananidzo mumwe wemhuri kusvika kumafuremu mazhinji emakambani. Cherechedza: Frameworkz haikwevi machira ecanvas (no canvas stretching).',
    howEyebrow: 'Nzira Yakajeka yeKuodha',
    howTitle: 'Kubva pakukumbira mutengo kusvika pakutora furemu',
    featuredEyebrow: 'Mabasa Akasarudzwa neInstagram',
    featuredTitle: 'Mifananidzo chaiyo nenyaya dzeFrameworkz',
    testimonialsEyebrow: 'Mashoko eVatengi',
    testimonialsTitle: 'Zvakataurwa nevatengi vakatendera',
    testimonialsEmptyTitle: 'Mashoko evatengi akamirira mvumo yakanyorwa',
    testimonialsEmptyBody:
      'Frameworkz inoratidza mashoko evatengi chete kana mvumo yavo yekushambadzira yanyorwa zvakajeka (PRD FR-16 / OD-13).',
    faqEyebrow: 'Mibvunzo Inowanzo Bvunzwa',
    faqTitle: 'Mhinduro dzakajeka usati wakumbira mutengo',
    faqCta: 'Verenga Mibvunzo Yose',
  },

  howItWorksSteps: [
    {
      step: '01',
      title: 'Isa Zvaunoda',
      body: 'Sarudza rudzi rwechinhu, saizi yeA4–A0 kana hukuru hwako, huwandu, nenzvimbo muQuote Studio.',
    },
    {
      step: '02',
      title: 'Wana Mutengo Wako',
      body: 'Tumira chikumbiro chako paWhatsApp (pamwe nemufananidzo). Tichatsinhira zvido, mutengo, nekutumira.',
    },
    {
      step: '03',
      title: 'Bvuma & Bhadhara 50% Deposit',
      body: 'Bvuma mutengo uye ubhadhare 50% deposit neCash, EcoCash, kana InnBucks kuti toongorora tobva tatanga.',
    },
    {
      step: '04',
      title: 'Kugadzira Furemu',
      body: 'Kugadzira kunotanga chete kana deposit yaongororwa. Kazhinji kunotora mazuva matatu ebasa kana zvishoma.',
    },
    {
      step: '05',
      title: 'Kutora kana Kutumirwa',
      body: 'Tinokuzivisa kana zvapera. Tora nekuronga kuVassan Building, Harare CBD, kana kutumirwa munyika yose.',
    },
    {
      step: '06',
      title: 'Bhadhara 50% Yasara',
      body: 'Bhadhara imwe 50% yasara pakutora kana pakutumirwa.',
    },
  ],

  about: {
    eyebrow: 'NezveFrameworkz',
    title: 'Yakavakirwa muZimbabwe kuti nyaya yega yega ive nechitarisiko chinogara.',
    originTitle: 'Yakatangwa muna 2026',
    originBody:
      'Frameworkz yakatangwa muna 2026 sestudio yemuZimbabwe inoshanda paonline ichigadzira mafuremu emuti. Chinangwa chedu ndechekuti ndangariro dzinokosha, zvitupa, nemabasa eunyanzvi zvifuremwe zvakanaka pasina kunetsa.',
    missionLabel: 'Chinangwa Chedu (Proposed)',
    mission:
      'Kushandura ndangariro dzinokosha, kubudirira, nemabasa eunyanzvi kuita zvishongo zvinogara nemafuremu emuti akagadzirwa zvakanaka uye basa rakavimbika.',
    visionLabel: 'Chiono Chedu (Proposed)',
    vision:
      'Kuva zita rinonyanya kuvimbwa muZimbabwe mukugadzira mafuremu emuti epamusoro, richizivikanwa nehunyanzvi, rubatsiro rwemuridzi, uye kuwanikwa munyika yose.',
    valuesTitle: 'Hwaro Hwebasa Redu',
    values: [
      { title: 'Hunyanzvi neKururama', body: 'Kuyera zvakanaka, kushandisa zvinhu zvakanaka, uye kubata basa rega rega nekuchenjerera.' },
      { title: 'Ndangariro Dzinokosha', body: 'Kuremekedza kukosha kwechinhu chega chega chinounzwa kwatiri.' },
      { title: 'Mhando Yepamusoro', body: 'Kutarisa kusimba, kunaka, uye kugara kwenguva refu pane kungodzikisa mutengo.' },
      { title: 'Rubatsiro Rwakananga', body: 'Kubatsira vatengi paWhatsApp pakusarudza saizi, mount, kana furemu.' },
      { title: 'Kuvimbika neKujeka', body: 'Kupa mutengo wakajeka, kutsanangura 50% deposit, nekuzivisa zvokutora kana kutumira.' },
      { title: 'Kutevedza Nguva', body: 'Kutaura zuva chairo rekupedza uye kutanga basa mushure medeposit chete.' },
      { title: 'Kugadzira Zvinoenderana Newe', body: 'Kugadzirira furemu imwe neimwe zvichienderana nechinhu chako.' },
    ],
  },

  gallery: {
    eyebrow: 'Mabasa Edu',
    title: 'Mifananidzo yeFrameworkz',
    subtitle: 'Mabasa echokwadi emafuremu emuti: mifananidzo, unyanzvi, zvitupa, majesi, mabasa emakambani, nekugadziridza.',
    filters: {
      all: 'Mabasa Ose',
      photographs: 'Mifananidzo',
      artwork: 'Unyanzvi',
      certificates: 'Zvitupa',
      'jerseys-memorabilia': 'Majesi neZvekuyeuka',
      corporate: 'Makambani',
      restoration: 'Kugadziridza',
    },
    emptyTitle: 'Mifananidzo Yakabvumidzwa neMuridzi Haisati Yaiswa',
    emptyBody:
      'Kutevedza mutemo wedu wechokwadi nekuchengetedza vatengi, Frameworkz haiisi mifananidzo yekunyepedzera. Kana muridzi aisa mifananidzo chaiyo ine mvumo, ichaonekwa pano.',
    emptyCta: 'Tevera @frame_workz.zw paInstagram',
  },

  delivery: {
    eyebrow: 'Kutumira neKutora',
    title: 'Kutora nekuronga muHarare CBD nekutumira munyika yose yeZimbabwe',
    collectionTitle: 'Kutora Nekuronga — Vassan Building, Harare CBD',
    collectionBody:
      'Frameworkz inoshanda paonline chete uye haina chitoro chekupinda chero nguva. Kana basa rako rapera, unokwanisa kutora nekuronga paVassan Building, Harare CBD. Nzvimbo chaiyo nenguva zvinopihwa pachivande kana maronga.',
    nationwideTitle: 'Kutumira Munyika Yose yeZimbabwe',
    nationwideBody:
      'Tinoronga kutumira kumaguta ose muZimbabwe. Sezvo mutengo wekutumira uchisiyana zvichienderana nenzvimbo nehukuru, mutengo chaiwo unotsinhirwa mumutengo wako usati wabvuma.',
    feePendingNotice:
      'Chikumbiro chakajeka (OD-08): Mutengo wekutumira wakajeka uchaziviswa chete kana mari yacho (currency) nenzvimbo zvatsinhirwa nemuridzi.',
    installationTitle: 'Kuisa paMadziro (Installation)',
    installationBody:
      'Kuisa pamadziro kunogona kukumbirwa kudzimba kana kumahofisi. Mutengo wacho hausanganisirwi otomatiki; unopiwa mutengo wega kana zvabvumiranwa.',
  },

  quoteStudio: {
    eyebrow: 'Quote Studio',
    title: 'Gadzira chikumbiro chako chemutengo',
    subtitle:
      'Pindura mibvunzo mishoma pazasi kuti ugadzire shoko rakarongeka reWhatsApp. Hapana ruzivo runochengetwa padatabase yewebsite.',
    steps: [
      'Chinhu',
      'Saizi',
      'Huwandu',
      'Basa',
      'Zvaunoda',
      'Nzvimbo',
      'Kutora/Kutumira',
      'Mamwe Mashoko',
      'Tarisa & Tumira',
    ],
    canvasWarning: 'Yeuka: Frameworkz haikwevi machira ecanvas (no canvas stretching).',
    privacyGateTitle: 'Usati wavhura WhatsApp',
    privacyGateBody:
      'Nekuenda kuWhatsApp (071 924 5537), uri kusarudza kutumira ruzivo urwu kuFrameworkz kuti upewe mutengo. Hapana mifananidzo kana ruzivo runochengetwa pawebsite iyi. Yeuka kuwedzera mufananidzo wechinhu chako mukati meWhatsApp.',
    whatsappFallback:
      'Kana WhatsApp ikatadza kuvhurika, kopa shoko riri pamusoro uritumire ku071 924 5537.',
    noAutoClaim:
      'Kuvhura WhatsApp kunogadzira shoko chete—chikumbiro chinotumirwa kana wadzvanya Send muWhatsApp.',
  },

  corporate: {
    eyebrow: 'ZveMakambani neMasangano',
    title: 'Mafuremu akawanda emakambani, zvikoro, machechi, nemakirabhu',
    subtitle:
      'Nzira yakarongeka yemahofisi, zvikoro, machechi, makirabhu emitambo, vatori vemifananidzo, nevashongedzi vedzimba muZimbabwe.',
    benefits: [
      'Chitarisiko chakafanana pamafuremu mazhinji ezvitupa kana mibairo',
      'Saizi dzakafanana (A4–A0) kana hukuru hwakasiyana-siyana',
      'Kujeka pakubhadhara 50% deposit uye 50% pakutora kana kutumirwa',
      'Kutumira munyika yose nekuisa pamadziro kana zvakumbirwa',
    ],
    formTitle: 'Gadzira Chikumbiro cheKambani cheWhatsApp',
    formSubtitle:
      'Zadza fomu iri pazasi kuti ugadzire shoko rakarongeka mubrowser rako usati watumira kuFrameworkz paWhatsApp.',
  },

  contact: {
    eyebrow: 'Taura Nesu',
    title: 'Bata Frameworkz zvakananga',
    subtitle: 'WhatsApp ndiyo nzira yedu huru yemitengo nerubatsiro. Taura nesu kana uchida kubatsirwa nekuyera kana zvekufurema.',
  },

  footer: {
    quickLinks: 'Mapeji',
    serviceLinks: 'Mabasa Edu',
    legalLinks: 'Mitemo neKuchengetedzwa',
    contactTitle: 'Kubata Nesu',
    collectionNote: 'Kutora nekuronga chete paVassan Building, Harare CBD. Hakuna chitoro chekupinda chero nguva.',
    copyright: '© 2026 Frameworkz. Zimbabwe.',
    shonaNotice: 'Chishona chiri pano chakagadzirwa pachikumbiro chekuongororwa (pending human review).',
  },
};
