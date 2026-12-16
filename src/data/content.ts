import type { FaqItem, GalleryProject, ServiceItem, TestimonialItem } from '@/i18n/types';

/**
 * Owner-editable public catalogue data.
 * Phase 8 provides the CMS / Git-based workflow so the owner can publish/unpublish
 * services, gallery projects (only with permissionConfirmed: true), testimonials,
 * and FAQs without touching layout or application code.
 *
 * IMPORTANT COMPLIANCE RULE:
 * - Zero fabricated customer photos or testimonials are included.
 * - Canvas stretching is explicitly NOT offered.
 */

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-wooden-frames',
    slug: 'custom-wooden-frames',
    quoteCategoryKey: 'Artwork',
    order: 1,
    active: true,
    title: {
      en: 'Custom Wooden Frames',
      sn: 'Mafuremu Emuti Akagadzirirwa Iwe',
      snReviewStatus: 'pending_human_review',
    },
    shortDescription: {
      en: 'Bespoke wooden frames manufactured to your exact dimensions or standard A4 to A0 sizes.',
      sn: 'Mafuremu emuti akagadzirwa zvakanaka zvichienderana nehukuru hwaunoda kana saizi dzeA4 kusvika kuA0.',
      snReviewStatus: 'pending_human_review',
    },
    fullDescription: {
      en: 'Frameworkz manufactures custom wooden frames tailored to the proportions and character of each piece. Available in standard A4, A3, A2, A1, and A0 formats as well as custom dimensions confirmed during quotation.',
      sn: 'Frameworkz inogadzira mafuremu emuti zvichienderana nechinhu chaunoda kuchengetedza. Tinogadzira saizi dzeA4, A3, A2, A1, neA0 pamwe nehukuru hwakasarudzika hunobvumiranwa pakupa mutengo.',
      snReviewStatus: 'pending_human_review',
    },
    benefits: {
      en: [
        'Hand-finished wooden craftsmanship tailored to your piece',
        'Standard A4–A0 presets and custom measurements (cm or inches)',
        'Individual quotation with clear specifications before production',
      ],
      sn: [
        'Mabasa emuti akagadzirwa nehunyanzvi nekuchenjerera',
        'Saizi dzeA4–A0 pamwe nehukuru hwaunozvisarudzira (cm kana inches)',
        'Mutengo wakajeka uye tsanangudzo yekugadzira usati wabhadhara',
      ],
    },
    confirmedOptions: {
      en: ['Standard sizes: A4, A3, A2, A1, A0', 'Custom dimensions quoted individually'],
      sn: ['Saizi dzakajairwa: A4, A3, A2, A1, A0', 'Hukuru hwakasarudzika hunopiwa mutengo wega'],
    },
  },
  {
    id: 'photography-framing',
    slug: 'photography-framing',
    quoteCategoryKey: 'Photograph',
    order: 2,
    active: true,
    title: {
      en: 'Photography Framing',
      sn: 'Kufurema Mifananidzo',
      snReviewStatus: 'pending_human_review',
    },
    shortDescription: {
      en: 'Clean, enduring wooden presentation for family portraits, weddings, graduations, and studio prints.',
      sn: 'Kuchengetedza nekushongedza mifananidzo yemhuri, yemichato, yekupedza chikoro, uye yemastudio.',
      snReviewStatus: 'pending_human_review',
    },
    fullDescription: {
      en: 'Turn cherished personal photographs and fine-art prints into display-ready pieces. We guide you on sizing and presentation via WhatsApp before preparing your quotation.',
      sn: 'Shandura mifananidzo yako inokosha kuita zvishongo zvinogara zvakanaka pamadziro. Tinokubatsira pakusarudza saizi nemafuremu paWhatsApp tisati takupa mutengo.',
      snReviewStatus: 'pending_human_review',
    },
    benefits: {
      en: [
        'Suited to single keepsake portraits or coordinated wall sets',
        'Measurement help available if you are unsure of your print size',
        'Usually completed in up to 3 business days or less after deposit',
      ],
      sn: [
        'Zvakakodzera mufananidzo mumwe chete kana yakawanda yemadziro',
        'Rubatsiro rwekuyera kana usina chokwadi chesaizi',
        'Kazhinji zvinopera mukati memazuva matatu ebasa kana zvishoma mushure medeposit',
      ],
    },
    confirmedOptions: {
      en: ['Single photos & multi-photo sets', 'A4 to A0 or custom print sizes'],
      sn: ['Mufananidzo mumwe kana mizhinji', 'Saizi dzeA4 kusvika kuA0 kana dzakasarudzika'],
    },
  },
  {
    id: 'artwork-framing',
    slug: 'artwork-framing',
    quoteCategoryKey: 'Artwork',
    order: 3,
    active: true,
    title: {
      en: 'Artwork & Painting Framing',
      sn: 'Kufurema Mifananidzo yeUnyanzvi neMapendi',
      snReviewStatus: 'pending_human_review',
    },
    shortDescription: {
      en: 'Thoughtful wooden framing for illustrations, paper prints, sketches, and completed paintings.',
      sn: 'Mafuremu emuti akagadzirirwa mapendi, mifananidzo yakadhirowewa, uye mabasa eunyanzvi.',
      snReviewStatus: 'pending_human_review',
    },
    fullDescription: {
      en: 'Designed for artists, collectors, and interior spaces across Zimbabwe. Share photos and dimensions of your artwork on WhatsApp so we can recommend and quote the right frame build. Note: Frameworkz does not offer canvas stretching.',
      sn: 'Yakagadzirirwa vanyori vemifananidzo, vanochengeta unyanzvi, nevashongedzi vedzimba muZimbabwe. Tumira mufananidzo nehukuru paWhatsApp kuti tikubatsire. Cherechedza: Hatigadziri kana kukweva machira ecanvas (no canvas stretching).',
      snReviewStatus: 'pending_human_review',
    },
    benefits: {
      en: [
        'Respects the visual balance and edges of original artwork',
        'Supports individual collectors and exhibiting artists',
        'Clear exclusion disclosure: canvas stretching is not offered',
      ],
      sn: [
        'Inochengetedza runako uye mipendero yebasa reunyanzvi',
        'Inobatsira munhu mumwe nemumwe pamwe nevanyori vanoratidzira mabasa',
        'Zvakajeka: hatikwevi macanvas (canvas stretching)',
      ],
    },
    confirmedOptions: {
      en: ['Paintings (un-stretched/ready works), illustrations & fine prints', 'Canvas stretching NOT offered'],
      sn: ['Mapendi akagadzirira uye mifananidzo', 'Canvas stretching haiitwi'],
    },
  },
  {
    id: 'certificate-framing',
    slug: 'certificate-framing',
    quoteCategoryKey: 'Certificate',
    order: 4,
    active: true,
    title: {
      en: 'Certificate & Award Framing',
      sn: 'Kufurema Zvitupa neMibairo',
      snReviewStatus: 'pending_human_review',
    },
    shortDescription: {
      en: 'Crisp, dignified frames for degrees, professional licences, academic awards, and citations.',
      sn: 'Mafuremu akachena uye anoremekedzeka ezvitupa zvedzidzo, marezinesi ebasa, uye mibairo.',
      snReviewStatus: 'pending_human_review',
    },
    fullDescription: {
      en: 'Protect and present milestone achievements cleanly at home, in offices, or across schools and institutions. Standard A4 and A3 sizes are popular for certificates, alongside custom sizing.',
      sn: 'Chengetedza uye ratidza kubudirira kwako mudzimba, mumahofisi, kana muzvikoro. Saizi dzeA4 neA3 dzinonyanya kushandiswa pazvitupa, pamwe nesaizi dzakasarudzika.',
      snReviewStatus: 'pending_human_review',
    },
    benefits: {
      en: [
        'Ideal for single diplomas or bulk institutional award runs',
        'Standard A4 and A3 dimensions ready to quote quickly',
        'Consistent finish across multiple office or graduation frames',
      ],
      sn: [
        'Zvakanakira chitupa chimwe chete kana mibairo yakawanda yezvikoro nemahofisi',
        'Saizi dzeA4 neA3 dzakajeka pakupiwa mutengo nekukasika',
        'Chitarisiko chakafanana pamafuremu mazhinji',
      ],
    },
    confirmedOptions: {
      en: ['Standard A4, A3 & custom document sizes', 'Single or institutional bulk quantities'],
      sn: ['Saizi dzeA4, A3 kana dzakasarudzika', 'Chimwe chete kana zvakawanda'],
    },
  },
  {
    id: 'jersey-memorabilia-framing',
    slug: 'jersey-memorabilia-framing',
    quoteCategoryKey: 'Jersey',
    order: 5,
    active: true,
    title: {
      en: 'Jersey & Memorabilia Framing',
      sn: 'Kufurema Majesi neZvinhu Zvekuyeuka',
      snReviewStatus: 'pending_human_review',
    },
    shortDescription: {
      en: 'Dedicated custom wooden framing for sports jerseys, medals, keepsakes, and club memorabilia.',
      sn: 'Mafuremu akagadzirirwa majesi emitambo, menduru, uye zvinhu zvinokosha zvemakirabhu.',
      snReviewStatus: 'pending_human_review',
    },
    fullDescription: {
      en: 'Preserve signed shirts, match jerseys, medals, and meaningful memorabilia in tailored wooden frames. Each memorabilia job is assessed individually for depth, mounting approach, and completion timing.',
      sn: 'Chengetedza majesi akasainwa, menduru, uye zvinhu zvinokosha mumafuremu emuti akagadzirirwa zvakakodzera. Basa rega rega rinoongororwa kuti rapiwe mutengo nenguva yakakodzera.',
      snReviewStatus: 'pending_human_review',
    },
    benefits: {
      en: [
        'Tailored sizing to suit full jerseys and keepsake items',
        'Personal guidance via WhatsApp on layout and measurements',
        'Suitable for individuals, schools, and sports clubs',
      ],
      sn: [
        'Hukuru hwakagadzirirwa majesi akazara nezvimwe zvinhu',
        'Mazano paWhatsApp pamusoro pemamire nekuenzanisa',
        'Zvakakodzera vanhu, zvikoro, nemakirabhu emitambo',
      ],
    },
    confirmedOptions: {
      en: ['Sports jerseys, medals & memorabilia', 'Individually quoted scope & completion date'],
      sn: ['Majesi emitambo, menduru nezvimwe zvekuyeuka', 'Mutengo nenguva yekupedza zvinobvumiranwa'],
    },
  },
  {
    id: 'mounting',
    slug: 'mounting',
    quoteCategoryKey: 'Mounting',
    order: 6,
    active: true,
    title: {
      en: 'Mounting',
      sn: 'Kuisa Mount (Mounting)',
      snReviewStatus: 'pending_human_review',
    },
    shortDescription: {
      en: 'Professional mounting to support, centre, and visually elevate prints, photos, and certificates.',
      sn: 'Basa rekuisa mount kuti mufananidzo kana chitupa chimire zvakanaka uye chive nechitarisiko chepamusoro.',
      snReviewStatus: 'pending_human_review',
    },
    fullDescription: {
      en: 'Mounting provides breathing room around artwork and keeps paper items flat and neatly positioned inside the frame. Available as part of a new custom frame or a dedicated service enquiry.',
      sn: 'Kuisa mount kunopa mufananidzo nzvimbo yakanaka uye kunoita kuti pepa rigare rakatwasanuka mukati mefuremu. Unogona kukumbira izvi pamwe nefuremu idzva kana zvega.',
      snReviewStatus: 'pending_human_review',
    },
    benefits: {
      en: [
        'Enhances visual focus and gallery presentation',
        'Helps keep prints and certificates positioned cleanly',
        'Assessed alongside your item type and frame size',
      ],
      sn: [
        'Kunoita kuti mufananidzo unyatsoonekwa zvakanaka',
        'Kunobatsira kuti mapepa agare akarongeka',
        'Kunoongororwa pamwe chete nesaizi yefuremu yako',
      ],
    },
    confirmedOptions: {
      en: ['Included in custom frame quotes or requested separately'],
      sn: ['Inosanganisirwa mumutengo wefuremu kana kukumbirwa yega'],
    },
  },
  {
    id: 'glass-replacement',
    slug: 'glass-replacement',
    quoteCategoryKey: 'Glass replacement',
    order: 7,
    active: true,
    title: {
      en: 'Glass Replacement',
      sn: 'Kutsiva Girazi reFuremu',
      snReviewStatus: 'pending_human_review',
    },
    shortDescription: {
      en: 'Careful replacement of cracked or damaged frame glass so cherished pieces remain protected.',
      sn: 'Kutsiva girazi rakatsemuka kana kukuvara kuti zvinhu zvako zvichengetedzeke zvakare.',
      snReviewStatus: 'pending_human_review',
    },
    fullDescription: {
      en: 'If an existing frame has broken or scratched glass, Frameworkz can assess the frame dimensions and replace the glass cleanly without discarding a frame you love.',
      sn: 'Kana furemu yako iine girazi rakaputsika kana kukwenywa, Frameworkz inogona kuyera nekutsiva girazi racho zvakanaka pasina kurasa furemu yako.',
      snReviewStatus: 'pending_human_review',
    },
    benefits: {
      en: [
        'Extends the life of treasured existing frames',
        'Measured and quoted to the exact frame rebate size',
        'Coordinated via Vassan Building collection or agreed delivery',
      ],
      sn: [
        'Kunobatsira kuti furemu dzako dzekare dzirambe dzichishanda',
        'Kunooyerwa nekupiwa mutengo zvichienderana nehukuru hwefuremu',
        'Unogona kuunza nekutora kuVassan Building nekuronga',
      ],
    },
    confirmedOptions: {
      en: ['Replacement glass cut to quoted frame dimensions'],
      sn: ['Girazi idzva rinosikwa zvichienderana nehukuru hwefuremu'],
    },
  },
  {
    id: 'frame-restoration',
    slug: 'frame-restoration',
    quoteCategoryKey: 'Frame restoration',
    order: 8,
    active: true,
    title: {
      en: 'Frame Restoration',
      sn: 'Kugadziridza Mafuremu Ekare',
      snReviewStatus: 'pending_human_review',
    },
    shortDescription: {
      en: 'Assessment and repair of worn, loosened, or older wooden frames worth preserving.',
      sn: 'Kuongorora nekugadziridza mafuremu emuti akasakara kana kunyungudika kuti ave matsva zvakare.',
      snReviewStatus: 'pending_human_review',
    },
    fullDescription: {
      en: 'Older or sentimental wooden frames can often be restored rather than replaced. Send clear photos of the frame condition and joints on WhatsApp for an individual assessment and quotation.',
      sn: 'Mafuremu emuti akare kana ane ndangariro dzakakosha anogona kugadziridzwa panzvimbo pekuarasa. Tumira mifananidzo yakajeka yefuremu paWhatsApp kuti tiongorore uye tikupe mutengo.',
      snReviewStatus: 'pending_human_review',
    },
    benefits: {
      en: [
        'Preserves sentimental or vintage wooden frames',
        'Honest upfront assessment before committing to work',
        'Can be paired with glass replacement or fresh mounting',
      ],
      sn: [
        'Kunochengetedza mafuremu akare anokosha',
        'Kuongororwa kwakajeka tisati tatanga basa',
        'Kunogona kufambirana nekutsiva girazi kana kuisa mount nyowani',
      ],
    },
    confirmedOptions: {
      en: ['Assessed individually from photos and inspection'],
      sn: ['Kunoongororwa kubva pamifananidzo nekuona furemu'],
    },
  },
  {
    id: 'corporate-bulk-framing',
    slug: 'corporate-bulk-framing',
    quoteCategoryKey: 'Corporate / Bulk',
    order: 9,
    active: true,
    title: {
      en: 'Corporate & Bulk Framing',
      sn: 'Kufurema kweMakambani neZvakawanda',
      snReviewStatus: 'pending_human_review',
    },
    shortDescription: {
      en: 'Coordinated multi-frame production for businesses, schools, churches, photographers, and events.',
      sn: 'Kugadzirwa kwemafuremu akawanda emakambani, zvikoro, machechi, vatori vemifananidzo, nezviitiko.',
      snReviewStatus: 'pending_human_review',
    },
    fullDescription: {
      en: 'Whether you need 10 staff certificates or 100 framed pieces for an exhibition, institution, or office rollout, our dedicated For Businesses flow captures quantities, deadlines, and fulfilment needs in one structured WhatsApp brief.',
      sn: 'Ungava uchida mafuremu gumi ezvitupa zvevashandi kana zana remabhizinesi, zvikoro, kana zviratidzwa, nzira yedu yeFor Businesses inotora huwandu, zuva raunoda, uye nzvimbo yekutumira kamwe chete.',
      snReviewStatus: 'pending_human_review',
    },
    benefits: {
      en: [
        'Consistent sizing and finish across multi-item orders',
        'Agreed production timeline tailored to order volume',
        'Dedicated corporate quotation workflow via WhatsApp',
      ],
      sn: [
        'Chitarisiko chakafanana pamafuremu akawanda',
        'Nguva yekupedza basa inobvumiranwa zvichienderana nehuwandu',
        'Nzira yakarongwa yekukumbira mutengo wemakambani paWhatsApp',
      ],
    },
    confirmedOptions: {
      en: ['Repeated standard sizes or mixed custom schedules', 'Dedicated corporate quote brief'],
      sn: ['Saizi dzakafanana kana dzakasiyana', 'Chikumbiro chakarongeka chemabhizinesi'],
    },
  },
  {
    id: 'delivery-and-installation',
    slug: 'delivery-and-installation',
    quoteCategoryKey: 'Delivery & Installation',
    order: 10,
    active: true,
    title: {
      en: 'Delivery & Installation',
      sn: 'Kutumira neKuisa paMadziro',
      snReviewStatus: 'pending_human_review',
    },
    shortDescription: {
      en: 'Arranged collection at Vassan Building, Harare CBD, nationwide Zimbabwe delivery, and quoted installation.',
      sn: 'Kutora nekuronga kuVassan Building, Harare CBD, kutumira muZimbabwe yose, uye kuisa pamadziro kana zvabvumiranwa.',
      snReviewStatus: 'pending_human_review',
    },
    fullDescription: {
      en: 'Collect finished frames by arrangement at Vassan Building, Harare CBD (collection point only, not a walk-in shop), or request nationwide delivery across Zimbabwe. Delivery charges depend on destination and are confirmed in your quotation; installation is quoted separately unless explicitly confirmed for your job.',
      sn: 'Tora mafuremu ako nekuronga kuVassan Building, Harare CBD (nzvimbo yekutora chete, kwete chitoro chekupinda chero nguva), kana kukumbira kutumirwa munyika yose. Mutengo wekutumira unotsanangurwa muchikumbiro zvichienderana nenzvimbo, uye kuisa pamadziro kunopiwa mutengo wega.',
      snReviewStatus: 'pending_human_review',
    },
    benefits: {
      en: [
        'Clear Harare CBD arranged collection option',
        'Nationwide Zimbabwe delivery quoted transparently per destination',
        'Installation enquiries handled directly in your quotation',
      ],
      sn: [
        'Nzvimbo yakajeka yekutora nekuronga muHarare CBD',
        'Kutumira muZimbabwe yose nemutengo unotsanangurwa zvichienderana nenzvimbo',
        'Kuisa pamadziro kunokumbirwa zvakajeka mumutengo',
      ],
    },
    confirmedOptions: {
      en: ['Arranged collection: Vassan Building, Harare CBD', 'Nationwide delivery & optional quoted installation'],
      sn: ['Kutora nekuronga: Vassan Building, Harare CBD', 'Kutumira munyika yose nekuisa pamadziro kana zvakumbirwa'],
    },
  },
];

/**
 * Gallery projects dataset.
 * Per PRD FR-04 & Section 6 (Page 3): Only publish genuine Frameworkz pieces
 * with confirmed publication permission (`permissionConfirmed: true`).
 * Empty by default until the owner uploads approved photographs via CMS/repo.
 */
export const GALLERY_PROJECTS: GalleryProject[] = [];

/**
 * Approved testimonials dataset.
 * Per PRD FR-16: Only publish testimonials with recorded owner permission.
 * Empty by default until approved testimonials are entered in CMS/repo.
 */
export const TESTIMONIALS: TestimonialItem[] = [];

export const FAQS: FaqItem[] = [
  {
    id: 'sizes-offered',
    category: 'sizing',
    order: 1,
    active: true,
    featuredOnHome: true,
    question: {
      en: 'What frame sizes do you offer?',
      sn: 'Ndedzipi saizi dzemafuremu dzamunogadzira?',
      snReviewStatus: 'pending_human_review',
    },
    answer: {
      en: 'Frameworkz manufactures wooden frames in standard A4, A3, A2, A1, and A0 sizes, and we also accept custom dimension requests in centimetres or inches.',
      sn: 'Frameworkz inogadzira mafuremu emuti musaizi dzeA4, A3, A2, A1, neA0, uye tinogamuchira zvikumbiro zvehukuru hwakasarudzika mumasendimita (cm) kana mainches.',
      snReviewStatus: 'pending_human_review',
    },
  },
  {
    id: 'custom-sizes',
    category: 'sizing',
    order: 2,
    active: true,
    featuredOnHome: false,
    question: {
      en: 'Do you make custom-sized frames if I am unsure of my measurements?',
      sn: 'Munogadzira mafuremu ehukuru hwakasarudzika kana ndisingazivi kuyera?',
      snReviewStatus: 'pending_human_review',
    },
    answer: {
      en: 'Yes. You can enter width and height in centimetres or inches in our Quote Studio, or choose "I need help measuring" so we can guide you on WhatsApp before confirming your quote.',
      sn: 'Hongu. Unogona kuisa hupamhi nehurefu muQuote Studio yedu, kana kusarudza "Ndinoda rubatsiro pakuyera" kuti tikubatsire paWhatsApp tisati takupa mutengo.',
      snReviewStatus: 'pending_human_review',
    },
  },
  {
    id: 'items-framed',
    category: 'services',
    order: 3,
    active: true,
    featuredOnHome: true,
    question: {
      en: 'What items can you frame?',
      sn: 'Zvinhu zvipi zvamunokwanisa kufurema?',
      snReviewStatus: 'pending_human_review',
    },
    answer: {
      en: 'We frame photographs, paintings, certificates, sports jerseys, artwork, memorabilia, and other suitable personal or professional items.',
      sn: 'Tinofurema mifananidzo, mapendi, zvitupa, majesi emitambo, mabasa eunyanzvi, zvinhu zvekuyeuka, nezvimwe zvakakodzera.',
      snReviewStatus: 'pending_human_review',
    },
  },
  {
    id: 'canvas-stretching',
    category: 'services',
    order: 4,
    active: true,
    featuredOnHome: true,
    question: {
      en: 'Do you offer canvas stretching?',
      sn: 'Munokweva machira ecanvas (canvas stretching) here?',
      snReviewStatus: 'pending_human_review',
    },
    answer: {
      en: 'No. Frameworkz does not offer canvas stretching. We specialise in custom wooden frames, mounting, glass replacement, frame restoration, corporate/bulk framing, delivery, and installation.',
      sn: 'Kwete. Frameworkz haikwevi machira ecanvas. Tinonyanya kugadzira mafuremu emuti, kuisa mount, kutsiva girazi, kugadziridza mafuremu ekare, kufurema kwemakambani, kutumira, nekuisa pamadziro.',
      snReviewStatus: 'pending_human_review',
    },
  },
  {
    id: 'jersey-framing',
    category: 'services',
    order: 5,
    active: true,
    featuredOnHome: false,
    question: {
      en: 'Do you frame sports jerseys and memorabilia?',
      sn: 'Munofurema majesi emitambo nezvinhu zvekuyeuka here?',
      snReviewStatus: 'pending_human_review',
    },
    answer: {
      en: 'Yes. We offer custom wooden framing for sports jerseys, medals, and keepsakes. Send a photo of your item via WhatsApp after building your quote request so we can confirm the best layout and quote.',
      sn: 'Hongu. Tinofurema majesi emitambo, menduru, nezvinhu zvinokosha. Tumira mufananidzo wechinhu chako paWhatsApp mushure mekugadzira chikumbiro chako kuti tione zvakakodzera.',
      snReviewStatus: 'pending_human_review',
    },
  },
  {
    id: 'glass-and-restoration',
    category: 'services',
    order: 6,
    active: true,
    featuredOnHome: false,
    question: {
      en: 'Do you offer glass replacement and frame restoration?',
      sn: 'Munotsiva girazi nekugadziridza mafuremu ekare here?',
      snReviewStatus: 'pending_human_review',
    },
    answer: {
      en: 'Yes. We replace damaged frame glass and restore suitable existing wooden frames. Share clear photos of the frame on WhatsApp so we can assess its condition and prepare an individual quotation.',
      sn: 'Hongu. Tinotsiva girazi rakakuvara uye tinogadziridza mafuremu emuti ekare akakodzera. Tumira mifananidzo yakajeka yefuremu paWhatsApp kuti tiongorore uye tikupe mutengo.',
      snReviewStatus: 'pending_human_review',
    },
  },
  {
    id: 'how-to-quote',
    category: 'process',
    order: 7,
    active: true,
    featuredOnHome: false,
    question: {
      en: 'How do I get a quotation?',
      sn: 'Ndinoita sei kuti ndiwane mutengo?',
      snReviewStatus: 'pending_human_review',
    },
    answer: {
      en: 'Use our Quote Studio (or the For Businesses form for bulk orders) to enter your item type, size, quantity, town, and fulfilment preference. It prepares a structured WhatsApp message to 071 924 5537, where you can attach a reference photo for an individual quotation.',
      sn: 'Shandisa Quote Studio yedu (kana fomu reFor Businesses kumabasa akawanda) kuisa rudzi rwechinhu, saizi, huwandu, guta, nenzira yekutora. Ichagadzira shoko rakarongeka rekuWhatsApp ku071 924 5537 kwaunogona kuwedzera mufananidzo.',
      snReviewStatus: 'pending_human_review',
    },
  },
  {
    id: 'how-much-cost',
    category: 'pricing-payments',
    order: 8,
    active: true,
    featuredOnHome: true,
    question: {
      en: 'How much do frames cost?',
      sn: 'Mafuremu anoita marii?',
      snReviewStatus: 'pending_human_review',
    },
    answer: {
      en: 'Every job is quoted individually based on dimensions, materials, requested services, and quantity. Because every custom piece differs, we do not publish fixed automatic price estimates on the website.',
      sn: 'Basa rega rega rinopiwa mutengo waro zvichienderana nehukuru, zvinhu zvinoshandiswa, basa rinodiwa, uye huwandu. Naizvozvo hatinyori mitengo yakafanogadzirwa pawebsite.',
      snReviewStatus: 'pending_human_review',
    },
  },
  {
    id: 'deposit-and-payments',
    category: 'pricing-payments',
    order: 9,
    active: true,
    featuredOnHome: true,
    question: {
      en: 'Do you require a deposit, and what payment methods do you accept?',
      sn: 'Munoda deposit here, uye munogamuchira nzira dzipi dzekubhadhara?',
      snReviewStatus: 'pending_human_review',
    },
    answer: {
      en: 'Yes. Once you accept your quotation, a 50% deposit is required and verified before production begins. The remaining 50% is paid upon collection or delivery. We accept Cash, EcoCash, and InnBucks (verified directly by the owner; there is no online card gateway).',
      sn: 'Hongu. Kana wabvuma mutengo, unotanga wabhadhara 50% deposit inoongororwa tisati tatanga kugadzira. Imwe 50% inobhadharwa pakutora kana pakutumirwa. Tinogamuchira Cash, EcoCash, neInnBucks.',
      snReviewStatus: 'pending_human_review',
    },
  },
  {
    id: 'production-time',
    category: 'process',
    order: 10,
    active: true,
    featuredOnHome: false,
    question: {
      en: 'How long does production take?',
      sn: 'Kugadzira kunotora nguva yakareba sei?',
      snReviewStatus: 'pending_human_review',
    },
    answer: {
      en: 'Production usually takes up to three business days or less after your 50% deposit is verified and final specifications are confirmed. Complex, restoration, or bulk jobs may require a separately agreed completion date confirmed in your quotation.',
      sn: 'Kugadzira kazhinji kunotora mazuva matatu ebasa kana zvishoma mushure mekunge deposit ye50% yaongororwa nezvakabvumiranwa zvatsinhirwa. Mabasa akakura kana akawanda anogona kuva nezuva rakabvumiranwa mumutengo.',
      snReviewStatus: 'pending_human_review',
    },
  },
  {
    id: 'nationwide-delivery',
    category: 'delivery-collection',
    order: 11,
    active: true,
    featuredOnHome: false,
    question: {
      en: 'Do you deliver outside Harare?',
      sn: 'Munotumira kunze kweHarare here?',
      snReviewStatus: 'pending_human_review',
    },
    answer: {
      en: 'Yes. Nationwide delivery across Zimbabwe is available by arrangement. Delivery fees depend on your destination and are confirmed in your quotation before you accept. Installation is quoted separately unless confirmed for your job.',
      sn: 'Hongu. Kutumira munyika yose yeZimbabwe kunowanikwa nekuronga. Mutengo wekutumira unoenderana nenzvimbo yaunogara uye unotsanangurwa mumutengo wako usati wabvuma.',
      snReviewStatus: 'pending_human_review',
    },
  },
  {
    id: 'where-to-collect',
    category: 'delivery-collection',
    order: 12,
    active: true,
    featuredOnHome: true,
    question: {
      en: 'Where can I collect my finished frame? Do you have a walk-in shop?',
      sn: 'Ndinotorera kupi furemu yangu yapera? Mune chitoro chekupinda here?',
      snReviewStatus: 'pending_human_review',
    },
    answer: {
      en: 'Frameworkz operates online-first and does not have a public physical retail shop. Finished frames can be collected strictly by prior arrangement at Vassan Building, Harare CBD.',
      sn: 'Frameworkz inoshanda paonline uye haina chitoro chekuti vanhu vangopinda chero nguva. Mafuremu apedzwa anotorwa nekuronga chete paVassan Building, Harare CBD.',
      snReviewStatus: 'pending_human_review',
    },
  },
];

export const CONTENT_SERIES = [
  {
    id: 'frame-it-friday',
    name: 'Frame It Friday',
    en: 'One photograph, artwork, memory, or achievement worth framing — celebrating the finished frame and its story.',
    sn: 'Mufananidzo mumwe, basa reunyanzvi, kana ndangariro yakafurema nemutori wayo.',
    ctaEn: 'Have something similar? Craft your frame',
    ctaSn: 'Une chakadai here? Kumbira mutengo',
  },
  {
    id: 'before-and-after',
    name: 'Before / After',
    en: 'Comparing the unframed original piece and the finished presentation (shared only with customer permission).',
    sn: 'Kuenzanisa chinhu chisati chafuremwa uye chapedzwa (nemvumo yemuridzi chete).',
    ctaEn: 'Send your item details via WhatsApp',
    ctaSn: 'Tumira ruzivo rwechinhu chako paWhatsApp',
  },
  {
    id: 'behind-the-frame',
    name: 'Behind the Frame',
    en: 'Wood preparation, careful measuring, mitre assembly, mounting, and final workshop inspection.',
    sn: 'Kugadzirira muti, kuyera zvakanaka, kubatanidza, uye kuongorora kwekupedzisira.',
    ctaEn: 'Explore our framing services',
    ctaSn: 'Ona mabasa edu ekufurema',
  },
  {
    id: 'frame-guide',
    name: 'Frame Guide',
    en: 'Practical guidance on A4–A0 sizes, measuring accurately, mount proportions, and frame care.',
    sn: 'Mazano pamusoro pesaizi dzeA4–A0, kuyera zvakanaka, nekuchengeta mafuremu.',
    ctaEn: 'Need help measuring? Ask Frameworkz',
    ctaSn: 'Unoda rubatsiro pakuyera? Bvunza Frameworkz',
  },
  {
    id: 'client-camera',
    name: 'Client Camera',
    en: 'Finished frames displayed in Zimbabwean homes and offices — published strictly with client consent.',
    sn: 'Mafuremu apedzwa akaiswa mudzimba nemumahofisi muZimbabwe — nemvumo chete.',
    ctaEn: 'Explore our gallery',
    ctaSn: 'Ona mafuremu edu',
  },
  {
    id: 'business-showcase',
    name: 'Business Showcase',
    en: 'Multi-frame installations for companies, schools, churches, clubs, and exhibitions.',
    sn: 'Mafuremu akawanda emakambani, zvikoro, machechi, makirabhu, nezviratidzwa.',
    ctaEn: 'Request a corporate quotation',
    ctaSn: 'Kumbira mutengo wemabhizinesi',
  },
] as const;
