import type { PrayerTopic } from '../../types/prayer'

export const existingTopics: PrayerTopic[] = [
  {
    id: 'thanksgiving',
    title: 'Thanksgiving',
    titleKiswahili: 'Shukrani',
    category: 'Praise & Worship',
    tags: ['gratitude', 'thanksgiving', 'praise', 'worship', 'blessing'],
    bibleReferences: [
      {
        book: 'Psalm',
        chapter: 100,
        verse: '4',
        text: 'Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name.',
        translation: 'KJV',
      },
      {
        book: '1 Thessalonians',
        chapter: 5,
        verse: '18',
        text: 'In every thing give thanks: for this is the will of God in Christ Jesus concerning you.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'Thanksgiving is the act of gratefully acknowledging what God has done for us. It is not dependent on our circumstances but on our trust in God\'s goodness and faithfulness. Scripture calls us to give thanks in every situation, not just when things go well. A thankful heart keeps us close to God and helps us see His hand at work in our lives.',
    kiswahiliExplanation:
      'Shukrani ni kutambua kwa moyo wa fadhili yote ambacho Mungu amefanya kwa ajili yetu. Haitegemei hali zetu za maisha, bali imani yetu katika wema na uaminifu wa Mungu. Maandiko yanatuita kushukuru katika kila hali, si tu pale mambo yanapokwenda vizuri. Moyo wa shukrani hutuweka karibu na Mungu, na hutusaidia kuona mkono Wake unapotenda katika maisha yetu.',
    prayerEnglish:
      'Heavenly Father, I come before You with a heart full of gratitude. Thank You for the gift of life, for Your mercy that is new every morning, and for Your faithfulness that never fails. Thank You for provision, protection, and the people You have placed in my life. Help me to never take Your blessings for granted, and to worship You in all circumstances. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Baba wa mbinguni, nakuja mbele Yako na moyo wa shukrani. Asante kwa kipawa cha uhai, kwa rehema Yako inayohuishwa kila asubuhi, na kwa uaminifu Wako usiokoma. Asante kwa riziki, ulinzi, na watu ulioweka katika maisha yangu. Nisaidie nisichukulie baraka Zako kwa urahisi, na kukuabudu katika hali zote. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Now Thank We All Our God',
      author: 'Martin Rinkart, translated by Catherine Winkworth',
      year: 1636,
      source: 'Public domain (Rinkart, c. 1636; Winkworth translation, The Chorale Book for England, 1863)',
      lyrics:
        'Now thank we all our God, with heart and hands and voices,\nWho wondrous things has done, in Whom this world rejoices;\nWho from our mothers\' arms has blessed us on our way\nWith countless gifts of love, and still is ours today.\n\nO may this bounteous God through all our life be near us,\nWith ever joyful hearts and blessed peace to cheer us;\nAnd keep us in His grace, and guide us when perplexed,\nAnd free us from all ills in this world and the next.',
    },
    hymnKiswahili: {
      title: 'Bwana Asifiwe',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Bwana asifiwe, kwa wema wake wote,\nMioyo yetu imejaa furaha;\nTunakushukuru, Mungu wa upendo,\nUpenzi wako ni wa milele.',
    },
    blessing:
      'May the Lord bless you and keep you, and may your heart overflow with gratitude for all His goodness. (Based on Numbers 6:24–26)',
    practicalGuidance: [
      'Start each day by naming three specific things you are thankful for — this trains the mind toward gratitude.',
      'Keep a gratitude journal to record God\'s faithfulness over time.',
      'Thank God not only for blessings but also for challenges that have shaped your faith.',
      'Share your thanksgiving with others; testimony encourages the whole body of Christ.',
      'Make thankfulness a daily practice, not just a seasonal event.',
    ],
    shortPrayer:
      'Heavenly Father, I come before You with a heart full of gratitude. Thank You for the gift of life, for Your mercy that is new every morning, and for Your faithfulness that never fails.',
    extendedPrayer:
      'Heavenly Father, before I ask for anything, I come to give You thanks. You are the Giver of every good and perfect gift, and every blessing I enjoy came from Your generous hand. Thank You for the breath in my lungs, the beating of my heart, and the new morning You have granted me once again.\n\nI thank You for Your mercy that is new every morning and Your faithfulness that reaches to the clouds. When I was faithless, You remained faithful. When I wandered, You sought me and brought me home. You have never once failed to keep Your word, and Your love has followed me all the days of my life.\n\nThank You, Lord, for the people You have placed in my life — family who have prayed for me, friends who have carried me, and even strangers who have shown Your kindness in small and unexpected ways. Thank You for the church, the family of God, where I have received encouragement, correction, and companionship on the way.\n\nFather, I confess how easily I take Your blessings for granted. I notice what is missing far more often than I notice what You have given. Forgive my grumbling spirit, and teach me the discipline of gratitude. Let thanksgiving become the rhythm of my heart, not an occasional act of politeness.\n\nI thank You, too, for the trials You have allowed, for the lessons I could not have learned any other way. You have worked all things together for good, and even my losses have become places where I found You near. You turned my mourning into dancing and my weeping into testimony.\n\nSo today I choose to enter Your gates with thanksgiving and Your courts with praise. I will bless Your name at all times, and Your praise shall continually be in my mouth. May my whole life be a thank-offering to You, until the day I stand before Your throne and join the endless song of the grateful. In Jesus\' name, Amen.',
    reflectionQuestion: 'What specific blessing will you thank God for today?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Rinkart c. 1636; Winkworth translation 1863). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
    },
  },
  {
    id: 'worship',
    title: 'Worship',
    titleKiswahili: 'Ibada',
    category: 'Praise & Worship',
    tags: ['worship', 'praise', 'holiness', 'adoration', 'spirit'],
    bibleReferences: [
      {
        book: 'John',
        chapter: 4,
        verse: '24',
        text: 'God is a Spirit: and they that worship him must worship him in spirit and in truth.',
        translation: 'KJV',
      },
      {
        book: 'Psalm',
        chapter: 95,
        verse: '6',
        text: 'O come, let us worship and bow down: let us kneel before the LORD our maker.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'Worship is the response of our hearts to who God is — His holiness, His love, and His greatness. It is more than singing hymns; it includes our attitude, our obedience, and the way we live our lives. True worship flows from a heart that knows God and desires to honour Him above all else.',
    kiswahiliExplanation:
      'Ibada ni majibu ya mioyo yetu kwa Mungu aliye — utakatifu Wake, upendo Wake, na utukufu Wake. Ni zaidi ya kuimba nyimbo takatifu; inajumuisha mtazamo wetu, utii wetu, na njia tunayoishi maisha yetu. Ibada ya kweli hutoka katika moyo unayemjua Mungu na unayemtaka kumtukuza kuliko kila kitu kingine.',
    prayerEnglish:
      'Lord God, I bow before You in worship today. You are holy, mighty, and worthy of all praise. I offer You my life as an act of worship. May my words, my thoughts, and my actions honour You this day. Help me to worship You not only with my lips but with my whole life. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Mungu, ninasujudu mbele Yako kwa ibada leo. Wewe ni mtakatifu, mwenye nguvu, na anastahili sifa zote. Nakutoa maisha yangu kama sadaka ya ibada. Maneno yangu, mawazo yangu, na matendo yangu yakukudhishe leo. Nisaidie kukuabudu sio tu kwa midomo bali na maisha yangu yote. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Holy, Holy, Holy! Lord God Almighty',
      author: 'Reginald Heber',
      year: 1827,
      source: 'Public domain, published in Hymns Written and Adapted to the Weekly Church Service of the Year (1827)',
      lyrics:
        'Holy, holy, holy! Lord God Almighty!\nEarly in the morning our song shall rise to Thee;\nHoly, holy, holy! Merciful and mighty!\nGod in three Persons, blessed Trinity!\n\nHoly, holy, holy! All the saints adore Thee,\nCasting down their golden crowns around the glassy sea;\nCherubim and seraphim falling down before Thee,\nWhich wert, and art, and evermore shalt be.',
    },
    hymnKiswahili: {
      title: 'Mtakatifu, Mtakatifu',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Mtakatifu, mtakatifu, Bwana Mungu wa nguvu,\nTunakuabudu asubuhi na jioni;\nMtakatifu, mtakatifu, mwenye huruma na nguvu,\nMungu wa utukufu, tunakusujudia.',
    },
    blessing:
      'May you know the presence of God in your worship, and may His glory fill your heart as you bow before Him. (Based on Psalm 22:3)',
    practicalGuidance: [
      'Set apart daily time to be still before God in prayer and praise.',
      'Read a psalm aloud as an act of worship — the Psalms were written to be sung and prayed.',
      'Worship is not about feelings alone; choose to praise God even when you do not feel like it.',
      'Live a life of integrity, as obedience is itself an act of worship (1 Samuel 15:22).',
      'Let worship shape your character, not just your Sunday morning routine.',
    ],
    shortPrayer:
      'Lord God, I bow before You in worship today. You are holy, mighty, and worthy of all praise.',
    extendedPrayer:
      'Lord God, I come to worship You this day. Before I bring my requests, I bring my reverence. You are the King eternal, immortal, invisible, the only wise God, and You alone are worthy to receive glory and honour and power.\n\nYou created all things, and by You all things hold together. The heavens declare Your glory, and the earth is full of Your riches. Yet in Your mercy, You have called me, a creature of dust, to know You, to love You, and to come boldly into Your presence through the blood of Jesus.\n\nForgive me, Father, for the times my worship has been shallow, the times I have honoured You with my lips while my heart was far away. Forgive the moments I sought my own pleasure, my own comfort, and my own glory rather than Yours. Create in me a clean heart, and renew a right spirit within me.\n\nI offer You my life as a living sacrifice. Take my words, and let them speak truth; take my thoughts, and make them obedient to Christ; take my hands, my time, my resources, and my relationships, and let all of them serve Your kingdom. Let my work be worship, my rest be worship, and my serving be worship.\n\nLord, teach me to worship You in spirit and in truth — not relying on feelings, forms, or music, but on the truth of who You are revealed in Your Word and the inward work of Your Holy Spirit. When I do not feel like praising You, remind me that You remain the same, worthy of praise in my brightest days and my darkest nights.\n\nAs I go through this day, let every ordinary act become an offering. May my whole life be a continual act of worship, acceptable to You through Jesus Christ, to whom be glory for ever and ever. Amen.',
    reflectionQuestion: 'In what practical way can you offer your everyday life as an act of worship to God this week?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Heber, 1827). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
    },
  },
  {
    id: 'healing-sickness',
    title: 'Healing & Sickness',
    titleKiswahili: 'Uponyaji na Ugonjwa',
    category: 'Personal Crisis',
    tags: ['healing', 'sickness', 'health', 'faith', 'suffering'],
    bibleReferences: [
      {
        book: 'James',
        chapter: 5,
        verse: '15',
        text: 'And the prayer of faith shall save the sick, and the Lord shall raise him up; and if he have committed sins, they shall be forgiven him.',
        translation: 'KJV',
      },
      {
        book: 'Psalm',
        chapter: 103,
        verse: '3',
        text: 'Who forgiveth all thine iniquities; who healeth all thy diseases.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'God is called the LORD who heals (Exodus 15:26), and throughout Scripture He shows His care for the sick. While healing is not always instant or physical in the way we expect, God promises to be with us in our suffering and to work all things for good. Prayer, faith, and community are all part of how God brings healing to His people.',
    kiswahiliExplanation:
      'Mungu anaitwa BWANA aponyaye (Kutoka 15:26), na katika Maandiko yote anaonyesha hanga lake kwa wanaougua. Ingawa uponyaji si daima wa papo hapo au wa kimwili kama tunavyotarajia, Mungu anatuahidi kuwa yu pamoja nasi katika mateso yetu, na kwamba anafanya vitu vyote vifanye kwa mema. Sala, imani, na jumuiya ya waumini ni sehemu ya njia Mungu anayoponya watu Wake.',
    prayerEnglish:
      'Lord Jesus, I bring this sickness before You, trusting that You are the Great Physician. You know every detail of this condition. I ask for healing in Your mercy and according to Your will. Give strength where there is weakness, peace where there is fear, and hope where there is despair. Whether healing comes slowly or suddenly, may Your presence be felt throughout. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Yesu, ninaleta ugonjwa huu mbele Yako, nikiamini kwamba Wewe ni Daktari Mkuu. Unajua kila undani wa hali hii. Nakuomba uponyaji kwa huruma Yako na kadri ya mapenzi Yako. Toa nguvu mahali ambapo kuna udhaifu, amani mahali pa hofu, na tumaini mahali pa kukata tamaa. Uwepo Wako utambulike katika hali yote. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'What a Friend We Have in Jesus',
      author: 'Joseph M. Scriven',
      year: 1855,
      source: 'Public domain (written 1855; published in Social Hymns, 1865)',
      lyrics:
        'What a friend we have in Jesus,\nAll our sins and griefs to bear!\nWhat a privilege to carry\nEverything to God in prayer!\nO what peace we often forfeit,\nO what needless pain we bear,\nAll because we do not carry\nEverything to God in prayer!\n\nHave we trials and temptations?\nIs there trouble anywhere?\nWe should never be discouraged,\nTake it to the Lord in prayer.\nCan we find a friend so faithful\nWho will all our sorrows share?\nJesus knows our every weakness,\nTake it to the Lord in prayer.',
    },
    hymnKiswahili: {
      title: 'Yesu Ni Rafiki Yangu',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Yesu ni rafiki yangu, anayebeba huzuni zangu,\nNina upendeleo wa kwenda kwa Mungu kwa sala;\nAmani ninayoipoteza, maumivu ninayoyabeba,\nYote yangeepukwa kwa sala kwa Mungu wangu.',
    },
    blessing:
      'May the Lord strengthen you on your sickbed, and in your illness restore you to health. (Based on Psalm 41:3)',
    practicalGuidance: [
      'Pray specifically and honestly about the sickness — God welcomes your honest cries.',
      'Ask your church community to pray with you; there is power in united prayer.',
      'Seek qualified medical care as well as prayer — medicine is a gift from God.',
      'Read Psalms of lament (like Psalm 22 or Psalm 88) to know you are not alone in suffering.',
      'Trust God\'s timing; healing may come in ways and at a time you do not expect.',
    ],
    shortPrayer:
      'Lord Jesus, I bring this sickness before You, trusting that You are the Great Physician. You know every detail of this condition.',
    extendedPrayer:
      'Lord Jesus, Great Physician, I come to You in time of sickness. You went about doing good and healing all who were oppressed, and You are the same yesterday, today, and forever. I bring this body, this mind, and this spirit to You, asking for Your healing touch.\n\nYou know every detail of this condition — every symptom, every fear, every night without rest, every question without an answer. Nothing about this illness surprises You, and nothing about it is beyond Your power. As You touched lepers, opened blind eyes, and raised the paralyzed, I ask You to stretch out Your hand now.\n\nI pray for strength where there is weakness, energy where there is exhaustion, peace where there is anxious fear, and hope where there is despair. Calm the racing thoughts that come in the long hours of illness, and let Your presence fill the room. Be near to the one who suffers, and to those who love and watch and wait.\n\nFather, I ask for wisdom for every doctor, nurse, and caregiver involved in this care. Guide their hands, their decisions, and their words. Thank You for the gift of medicine; let skill and mercy work together for full recovery.\n\nI trust You even where I do not understand. Your ways are higher than my ways, and Your thoughts than my thoughts. Whether healing comes suddenly, slowly, or in ways I did not expect — even in the deeper healing of the heart and soul — I believe You are good and that You are working all things together for good.\n\nUntil the day when there is no more sickness, no more pain, and no more tears, I hold on to Your promise that nothing can separate me from Your love. Whether in weakness or in strength, let my life magnify You. In Jesus\' name, Amen.',
    reflectionQuestion: 'How can you invite God into your suffering rather than waiting until you feel better to pray?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Scriven, 1855). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
    },
  },
  {
    id: 'protection',
    title: 'Protection',
    titleKiswahili: 'Ulinzi',
    category: 'Personal Crisis',
    tags: ['protection', 'safety', 'refuge', 'trust', 'angels'],
    bibleReferences: [
      {
        book: 'Psalm',
        chapter: 91,
        verse: '11',
        text: 'For he shall give his angels charge over thee, to keep thee in all thy ways.',
        translation: 'KJV',
      },
      {
        book: 'Proverbs',
        chapter: 18,
        verse: '10',
        text: 'The name of the LORD is a strong tower: the righteous runneth into it, and is safe.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'God is a shield and a refuge for those who trust in Him. His protection does not always mean that nothing bad will happen, but that He is with us in every danger and that His purposes will not be thwarted. We can live with courage because our lives are in His hands.',
    kiswahiliExplanation:
      'Mungu ni ngao na makimbilio kwa wanaomwamini. Ulinzi Wake hauanishi daima kuwa chochote kibaya hakitatokea, bali kwamba Yeye yu pamoja nasi katika kila hatari, na kwamba makusudi Yake hayatafungwa. Tunaweza kuishi kwa ujasiri, kwa sababu maisha yetu yumo mikononi Mwake.',
    prayerEnglish:
      'Lord God, I ask for Your protection today — over my home, my family, my coming and going. Guard me from physical danger, from evil schemes, and from spiritual attack. Be my strong tower and my refuge. Help me not to live in fear, but in the confidence that my life is hidden in Christ. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Mungu, ninakuomba ulinzi Wako leo — juu ya nyumba yangu, familia yangu, kutoka na kurudi kwangu. Ninda mbali na hatari za kimwili, njama za uovu, na mashambulizi ya kiroho. Kuwa ngome yangu na makimbilio yangu. Nisaidie asiishi katika hofu, bali katika imara kwamba maisha yangu yamefichwa katika Kristo. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'A Mighty Fortress Is Our God',
      author: 'Martin Luther, translated by Frederick H. Hedge',
      year: 1529,
      source: 'Public domain (Luther, c. 1529; Hedge translation, 1853)',
      lyrics:
        'A mighty fortress is our God, a bulwark never failing;\nOur helper He, amid the flood of mortal ills prevailing:\nFor still our ancient foe doth seek to work us woe;\nHis craft and power are great, and armed with cruel hate,\nOn earth is not his equal.\n\nDid we in our own strength confide, our striving would be losing,\nWere not the right Man on our side, the Man of God\'s own choosing.\nDost ask who that may be? Christ Jesus, it is He;\nLord Sabaoth His Name, from age to age the same,\nAnd He must win the battle.',
    },
    hymnKiswahili: {
      title: 'Mungu Ni Ngome Yangu',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Mungu ni ngome yangu, nguvu isiyoshindwa,\nNi msaada wangu katika taabu na machafuko;\nAdui wa zamani anatafuta kunidhuru,\nLakini Bwana ananilinda kwa mkono wake.',
    },
    blessing:
      'May the Lord watch over your going out and your coming in, from this time forth and even for evermore. (Based on Psalm 121:8)',
    practicalGuidance: [
      'Begin each day with a prayer of dedication, placing yourself under God\'s protection.',
      'Take practical steps for safety — wisdom and prayer work together.',
      'Do not let fear control your decisions; bring fears to God and cast them on Him (1 Peter 5:7).',
      'Pray Psalm 91 regularly as a declaration of trust in God\'s protection.',
      'Pray for the protection of your family and those you love.',
    ],
    shortPrayer:
      'Lord God, I ask for Your protection today — over my home, my family, my coming and going. Guard me from physical danger, from evil schemes, and from spiritual attack.',
    extendedPrayer:
      'Heavenly Father, my refuge and my fortress, I take shelter under Your wings today. You are my God, in whom I trust, and I commit to Your keeping this day myself, my household, and all that concerns me.\n\nKeep me, Lord, in my going out and my coming in. Guard my body from accident and injury; guard my home from intrusion and harm; guard my family wherever they are. Command Your angels concerning me, to keep me in all my ways, and let no plague come near my dwelling.\n\nFather, I ask for protection not only of the body but of the heart and mind. Guard my eyes from what would defile them, my ears from lies and gossip, and my thoughts from anxiety and darkness. Protect my relationships from strife, my reputation from slander, and my path from the snares laid by the enemy.\n\nYou are my strong tower; the righteous run into it and are safe. When fear knocks at my door, let faith answer. When danger threatens, remind me that my life is hidden with Christ in God, and that nothing can touch me except what first passes through Your hands.\n\nI pray too for those in dangerous places — the persecuted believer, the traveller, the night worker, and the child walking home alone. Cover them, Lord. And teach me to pair my prayers with wisdom: to lock my doors, drive with care, and take prudent counsel, for You have given me a sound mind and not a spirit of fear.\n\nI will say of the Lord, He is my refuge and my fortress. I will trust and not be afraid, for the Lord God is my strength and my song. Keep me in perfect peace, my mind stayed on You, today and always. In Jesus\' name, Amen.',
    reflectionQuestion: 'What area of your life are you trying to protect through worry rather than through prayer?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Luther c. 1529; Hedge translation 1853). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
    },
  },
  {
    id: 'deliverance',
    title: 'Deliverance',
    titleKiswahili: 'Ukombozi',
    category: 'Spiritual Battle',
    tags: ['deliverance', 'freedom', 'bondage', 'captive', 'liberation'],
    bibleReferences: [
      {
        book: 'Psalm',
        chapter: 34,
        verse: '17',
        text: 'The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.',
        translation: 'KJV',
      },
      {
        book: 'Luke',
        chapter: 4,
        verse: '18',
        text: 'The Spirit of the Lord is upon me, because he hath anointed me to preach the gospel to the poor; he hath sent me to heal the brokenhearted, to preach deliverance to the captives, and recovering of sight to the blind, to set at liberty them that are bruised.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'Jesus came to set the captives free. Deliverance speaks of freedom from bondage — whether that is addiction, sinful patterns, oppression, or spiritual darkness. God\'s power is greater than any chain that holds us, and in Christ we have been given authority to walk in freedom. Deliverance is not a one-time event but an ongoing walk in the Spirit.',
    kiswahiliExplanation:
      'Yesu alikuja kuwakomboa wafungwa. Ukombozi unaumaanisha uhuru kutoka kwenye kifungo — iwe ni uraibu, mifumo ya dhambi, ukandamizaji, au giza la kiroho. Nguvu ya Mungu ni kubwa kuliko kila mnyororo unaotushikilia, na katika Kristo tumepewa mamlaka ya kutembea katika uhuru. Ukombozi si tukio la mara moja tu, bali safari endelevu ya kutembea katika Roho.',
    prayerEnglish:
      'Lord Jesus, I cry out to You for deliverance from every bondage in my life. Break every chain that holds me back from walking fully in Your will. Set me free from sin, from fear, from harmful patterns, and from any spiritual oppression. I declare that greater is He that is in me than he that is in the world. Lead me into the freedom that is mine in Christ. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Yesu, ninalia kwa ajili ya ukombozi kutoka kwa kila kifungo katika maisha yangu. Vunja kila mnyororo unaonizuia kutembea kikamilifu katika mapenzi Yako. Niweke huru kutoka kwa dhambi, hofu, tabia za kudhuru, na ukandamizaji wowote wa kiroho. Natathmini kwamba mkubwa zaidi yule aliye ndani yangu kuliko yule aliye ulimwenguni. Niongoze katika uhuru ulio wangu katika Kristo. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'O For a Thousand Tongues to Sing',
      author: 'Charles Wesley',
      year: 1739,
      source: 'Public domain, published in Hymns and Sacred Poems (1739)',
      lyrics:
        'O for a thousand tongues to sing my great Redeemer\'s praise,\nThe glories of my God and King, the triumphs of His grace!\nMy gracious Master and my God, assist me to proclaim,\nTo spread through all the earth abroad the honors of Thy name.\n\nJesus! the name that charms our fears,\nThat bids our sorrows cease;\n\'Tis music in the sinner\'s ears,\n\'Tis life, and health, and peace.',
    },
    hymnKiswahili: {
      title: 'Yesu Amenifungua',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Yesu amenifungua, minyororo imevunjwa,\nNimeokolewa kwa damu yake tukufu;\nSitashindwa tena, Bwana ndiye nguvu yangu,\nNatembea katika uhuru wake milele.',
    },
    blessing:
      'May the Lord break every chain and lead you into the glorious freedom of the children of God. (Based on Romans 8:21)',
    practicalGuidance: [
      'Confess any known sin openly before God; unconfessed sin gives the enemy a foothold.',
      'Fill your mind with God\'s Word daily — truth drives out deception and darkness.',
      'Seek accountability with a trusted, mature Christian.',
      'Pray in community; some chains are broken in the context of corporate prayer.',
      'Walk in the freedom you have been given — do not return to old bondages (Galatians 5:1).',
    ],
    shortPrayer:
      'Lord Jesus, I cry out to You for deliverance from every bondage in my life. Break every chain that holds me back from walking fully in Your will.',
    extendedPrayer:
      'Lord Jesus, You came to proclaim liberty to the captives and the opening of the prison to them that are bound. Today I cry out to You for deliverance, for I cannot free myself. The chains are real, and my own strength has failed again and again.\n\nI name before You the bondages that hold me — the sin that so easily besets me, the habits that shackle, the fears that paralyse, and the wounds of the past that still speak lies over my life. Search me, O God, and know my heart; try me and know my thoughts, and lead me in the way everlasting.\n\nBy Your blood and in Your name I renounce every chain. You disarmed the rulers and authorities and made a show of them openly on the cross. What You have loosed, no one can bind. So I declare freedom over my mind, my body, my will, and my emotions.\n\nLord, fill every empty place that deliverance opens up. When the house is swept and empty, let the Holy Spirit come and dwell there in fullness, so the old bondage finds no way back. Give me hunger for Your Word, delight in Your presence, and a life so occupied with You that there is no room left for the old chains.\n\nI ask for grace to walk in freedom daily. Deliverance is not one prayer but a daily walk — taking up my cross, resisting the devil so that he flees, staying accountable to trusted brothers and sisters, and fleeing temptation while clinging to You. Keep me from turning back to old bondages, for freedom is what Christ has made me for.\n\nHe whom the Son sets free is free indeed. I receive that freedom today, and I will use it to serve You in righteousness and love. Where the Spirit of the Lord is, there is liberty, and Your Spirit lives in me. In Jesus\' name, Amen.',
    reflectionQuestion: 'What specific bondage or harmful pattern are you ready to bring before God and renounce today?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Wesley, 1739). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
    },
  },
  {
    id: 'spiritual-warfare',
    title: 'Spiritual Warfare',
    titleKiswahili: 'Vita vya Kiroho',
    category: 'Spiritual Battle',
    tags: ['spiritual warfare', 'armour of God', 'prayer', 'resistance', 'authority'],
    bibleReferences: [
      {
        book: 'Ephesians',
        chapter: 6,
        verse: '12',
        text: 'For we wrestle not against flesh and blood, but against principalities, against powers, against the rulers of the darkness of this world, against spiritual wickedness in high places.',
        translation: 'KJV',
      },
      {
        book: 'Ephesians',
        chapter: 6,
        verse: '13',
        text: 'Wherefore take unto you the whole armour of God, that ye may be able to withstand in the evil day, and having done all, to stand.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'The Christian life involves a real spiritual conflict against unseen forces of evil. God has equipped every believer with spiritual armour — truth, righteousness, faith, salvation, the Word, and prayer. We fight not in our own strength but in the authority that Christ has already won through His death and resurrection. Victory belongs to those who stand firm in Christ.',
    kiswahiliExplanation:
      'Maisha ya Kikristo yana ushindani halisi wa kiroho dhidi ya nguvu za uovu zisizoonekana. Mungu amewavika kila mwumini silaha za kiroho — ukweli, haki, imani, wokovu, Neno, na sala. Hatupigi vita kwa nguvu zetu wenyewe, bali kwa mamlaka ambayo Kristo tayari aliishinda kwa kifo chake na ufufuo wake. Ushindi ni wa wanaosimama imara katika Kristo.',
    prayerEnglish:
      'Lord God, I put on the full armour of God today. I stand in truth, righteousness, and faith. I take up the shield of faith to extinguish every flaming arrow of the enemy. I declare that no weapon formed against me shall prosper. Strengthen me to stand firm, to resist the devil, and to walk in the authority given to me in Christ Jesus. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Mungu, ninavaaa silaha kamili ya Mungu leo. Nasimama katika ukweli, haki, na imani. Nachukua ngao ya imani kuzima kila mshale wa moto wa adui. Natathmini kwamba hakuna silaha iliyoundwa dhidi yangu itakayofanikiwa. Nipe nguvu kusimama imara, kupinga shetani, na kutembea katika mamlaka niliyopewa katika Kristo Yesu. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Stand Up, Stand Up for Jesus',
      author: 'George Duffield Jr.',
      year: 1858,
      source: 'Public domain, published 1858 (in memoriam Rev. Dudley Tyng)',
      lyrics:
        'Stand up, stand up for Jesus, ye soldiers of the cross;\nLift high His royal banner, it must not suffer loss.\nFrom victory unto victory His army shall He lead,\nTill every foe is vanquished, and Christ is Lord indeed.\n\nStand up, stand up for Jesus, the trumpet call obey;\nForth to the mighty conflict, in this His glorious day.\nYe that are brave, now serve Him against unnumbered foes;\nLet courage rise with danger, and strength to strength oppose.',
    },
    hymnKiswahili: {
      title: 'Simama Imara kwa Yesu',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Simama imara kwa Yesu, mpiganaji wa msalaba,\nInua bendera yake tukufu juu mbinguni;\nKutoka ushindi hadi ushindi, yeye ataongoza jeshi,\nHadi kila adui atashindwa, na Kristo ndiye Bwana.',
    },
    blessing:
      'May the God of peace crush Satan under your feet shortly. The grace of our Lord Jesus Christ be with you. (Romans 16:20, KJV)',
    practicalGuidance: [
      'Put on the armour of God (Ephesians 6:14–18) through daily prayer and Scripture.',
      'Know your identity in Christ — the enemy targets uncertainty and self-doubt.',
      'Pray in the Spirit, with all kinds of prayer and petition (Ephesians 6:18).',
      'Guard what you allow into your mind through media, relationships, and habits.',
      'Do not fight alone — engage your church community in prayer and accountability.',
    ],
    shortPrayer:
      'Lord God, I put on the full armour of God today. I stand in truth, righteousness, and faith.',
    extendedPrayer:
      'Heavenly Father, before the battles of this day begin, I take my stand in the armour You have provided. I fasten the belt of truth around my waist; I refuse to fight on the enemy\'s ground of lies and half-truths, and I submit every thought to the truth of Your Word.\n\nI put on the breastplate of righteousness — not my own righteousness, which is as filthy rags, but the righteousness You have given me in Christ. Guard my heart, the wellspring of life, from the accusations and condemnation that the enemy hurls against me.\n\nI fit my feet with the readiness of the gospel of peace. Where You send me today, let me carry peace and not strife. I take up the shield of faith to extinguish the flaming arrows of doubt, fear, and temptation, and I raise the helmet of salvation to guard my mind, my imagination, and my identity in You.\n\nI take the sword of the Spirit, which is the Word of God. Teach me to wield it as You did in the wilderness — not in my own authority, but with the written and living Word. And having put on the whole armour, let me remain praying always, with all prayer and supplication in the Spirit, watching with all perseverance.\n\nFather, I remember that my struggle is not against flesh and blood. The difficult person, the opposing crowd, the frustrating circumstance — these are not my true enemies. Keep me from warring against people, and give me discernment to see the real conflict, so that my weapons are spiritual and not carnal.\n\nI do not fight for victory but from it; Christ has already disarmed the rulers and authorities and triumphed over them on the cross. So, having done all, I stand. Resist the devil in me today, Lord, and cause him to flee. Strengthen my hands for the battle, and let me stand firm until the day breaks and the shadows flee away. In Jesus\' name, Amen.',
    reflectionQuestion: 'Which piece of the armour of God do you most need to consciously put on today, and why?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Duffield, 1858). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
    },
  },
  {
    id: 'family',
    title: 'Family',
    titleKiswahili: 'Familia',
    category: 'Family & Relationships',
    tags: ['family', 'home', 'unity', 'children', 'love'],
    bibleReferences: [
      {
        book: 'Joshua',
        chapter: 24,
        verse: '15',
        text: 'And if it seem evil unto you to serve the LORD, choose you this day whom ye will serve; whether the gods which your fathers served that were on the other side of the flood, or the gods of the Amorites, in whose land ye dwell: but as for me and my house, we will serve the LORD.',
        translation: 'KJV',
      },
      {
        book: 'Psalm',
        chapter: 128,
        verse: '3',
        text: 'Thy wife shall be as a fruitful vine by the sides of thine house: thy children like olive plants round about thy table.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'The family is one of God\'s greatest gifts and one of the first institutions He established. Family relationships — however imperfect — are places where we learn love, patience, forgiveness, and faithfulness. God cares deeply about the health of our families and invites us to bring every family need to Him in prayer.',
    kiswahiliExplanation:
      'Familia ni mojawapo ya zawadi kubwa za Mungu, na miongoni mwa taasisi za kwanza alizoziweka. Mahusiano ya familia — hata yakiwa si kamili — ni mahali tunapojifunza upendo, subira, msamaha, na uaminifu. Mungu anajali sana afya ya familia zetu, na anatuita kumletea kila hitaji la familia yetu katika sala.',
    prayerEnglish:
      'Heavenly Father, I bring my family before You today. Unite our hearts in love and in faith. Protect every member from harm. Heal any broken relationships and restore what has been damaged. Help us to serve one another with patience and kindness. May our home be a place of peace, prayer, and Your presence. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Baba wa mbinguni, ninaleta familia yangu mbele Yako leo. Unganisha mioyo yetu katika upendo na imani. Linda kila mwanafamilia kutokana na madhara. Ponya mahusiano yoyote yaliyovunjika na urudishe kilichoharibika. Tusaidie kutumikiana kwa uvumilivu na upole. Nyumba yetu iwe mahali pa amani, sala, na uwepo Wako. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Blest Be the Tie That Binds',
      author: 'John Fawcett',
      year: 1782,
      source: 'Public domain, published in Fawcett\'s Hymns (1782)',
      lyrics:
        'Blest be the tie that binds\nOur hearts in Christian love;\nThe fellowship of kindred minds\nIs like to that above.\n\nBefore our Father\'s throne\nWe pour our ardent prayers;\nOur fears, our hopes, our aims are one,\nOur comforts and our cares.',
    },
    hymnKiswahili: {
      title: 'Familia ya Mungu',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Familia ya Mungu, umoja wa upendo,\nTunashirikiana katika imani na furaha;\nKila mmoja analeta nguvu zake tofauti,\nPamoja tunakaa katika neema ya Bwana.',
    },
    blessing:
      'May the Lord bless your household and cause all who dwell in it to know His peace and love. (Based on Psalm 128:1–4)',
    practicalGuidance: [
      'Pray together as a family regularly — even a short family prayer time builds faith.',
      'Prioritise quality time with family members, not just shared space.',
      'Forgive quickly within the family; bitterness destroys what love has built.',
      'Read the Bible with your children and explain faith in simple, honest terms.',
      'Serve together as a family — shared acts of service strengthen bonds.',
    ],
    shortPrayer:
      'Heavenly Father, I bring my family before You today. Unite our hearts in love and in faith.',
    extendedPrayer:
      'Heavenly Father, You set the solitary in families, and You have given us to one another. Today I bring my whole family before You — each member by name, each one known to You better than to me. I thank You for the gift of our home, imperfect as it is, and for every bond of love You have woven between us.\n\nLord, I pray for healing where our family is hurting. Where words have wounded, bring gentle restoration. Where silence has grown between us, give someone the courage to speak love first. Root out every bitterness before it grows, and teach us to forgive one another quickly, as You in Christ forgave us.\n\nI pray especially for the children of our family. Guard their hearts while they are still soft, give them faith that is their own and not merely borrowed, and let them see in us a living picture of Your kindness. Where any member has wandered from the faith, draw them home with cords of love.\n\nFather, let our home be a house of prayer and a place of peace. Set a guard over our door and our table, and let our conversation be full of grace. Where the world brings stress and noise into the house, let Your presence bring rest. May it be said of us, as of Joshua: as for me and my house, we will serve the Lord.\n\nI lift to You also our extended family — the parents who raised us, the siblings far away, the relatives estranged by old quarrels. Bring reconciliation where there has been division, patience where there has been friction, and honour between generations.\n\nBless our comings in and our goings out, our work and our rest, our bread and our cup. Make our family a shelter for the weary and a light for our neighbours, that all who enter may sense that God dwells here. In Jesus\' name, Amen.',
    reflectionQuestion: 'What is one specific step you can take this week to strengthen your family\'s faith together?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Fawcett, 1782). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
    },
  },
  {
    id: 'marriage',
    title: 'Marriage',
    titleKiswahili: 'Ndoa',
    category: 'Family & Relationships',
    tags: ['marriage', 'covenant', 'husband', 'wife', 'love'],
    bibleReferences: [
      {
        book: 'Ephesians',
        chapter: 5,
        verse: '25',
        text: 'Husbands, love your wives, even as Christ also loved the church, and gave himself for it.',
        translation: 'KJV',
      },
      {
        book: 'Genesis',
        chapter: 2,
        verse: '24',
        text: 'Therefore shall a man leave his father and his mother, and shall cleave unto his wife: and they shall be one flesh.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'Marriage is a covenant relationship designed by God to reflect Christ\'s love for His church. It calls both partners to self-giving, faithfulness, and mutual respect. All marriages face seasons of difficulty, but God\'s grace is sufficient to renew, restore, and deepen the bond between husband and wife.',
    kiswahiliExplanation:
      'Ndoa ni uhusiano wa agano ulioundwa na Mungu kuashiria upendo wa Kristo kwa kanisa Lake. Inaita washirika wawili kujitoa, kuwa waaminifu, na kuheshimiana. Ndoa zote zinapitia nyakati za ugumu, lakini neema ya Mungu inatosha kuhuisha, kurejesha, na kuimarisha umoja kati ya mume na mke.',
    prayerEnglish:
      'Lord Jesus, I bring this marriage before You. Help us to love one another as You have loved us — selflessly, patiently, and faithfully. Where there is hurt, bring healing. Where there is distance, bring closeness. Guard our commitment from every temptation and distraction. May we honour our covenant before You and before each other. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Yesu, ninaleta ndoa hii mbele Yako. Tusaidie kupendana kama Unavyotupenda — kwa kujitoa, kwa uvumilivu, na kwa uaminifu. Mahali ambapo kuna maumivu, lete uponyaji. Mahali ambapo kuna umbali, lete ukaribu. Linda ahadi yetu kutoka kwa kila jaribu na usumbufu. Tutukuze agano letu mbele Yako na mbele ya kila mmoja. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'O Perfect Love',
      author: 'Dorothy Frances Blomfield Gurney',
      year: 1883,
      source: 'Public domain, written 1883 for her sister\'s wedding',
      lyrics:
        'O perfect Love, all human thought transcending,\nLowly we kneel in prayer before Thy throne,\nThat theirs may be the love which knows no ending,\nWhom Thou forevermore dost join in one.\n\nO perfect Life, be Thou their full assurance\nOf tender charity and steadfast faith,\nOf patient hope, and quiet, brave endurance,\nWith childlike trust that fears nor doubt nor death.',
    },
    hymnKiswahili: {
      title: 'Upendo wa Kweli',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Upendo wa kweli, unaotoka kwa Mungu,\nTunasali mbele ya kiti chako cha enzi;\nUwajaze wanandoa upendo usioisha,\nAmbapo wewe umeunganisha katika moyo mmoja.',
    },
    blessing:
      'May the Lord bless your marriage, filling your home with His love, joy, and peace, and may your covenant grow stronger with each passing year. (Based on Proverbs 5:18)',
    practicalGuidance: [
      'Pray together daily — couples who pray together grow together.',
      'Communicate honestly and kindly; do not let the sun go down on your anger (Ephesians 4:26).',
      'Seek Christian marriage counselling if you are struggling — there is wisdom in seeking help.',
      'Invest in your spouse: know their needs, speak their love language, and choose them daily.',
      'Protect your marriage from comparison with others; every marriage is its own journey.',
    ],
    shortPrayer:
      'Lord Jesus, I bring this marriage before You. Help us to love one another as You have loved us — selflessly, patiently, and faithfully.',
    extendedPrayer:
      'Lord Jesus, You performed Your first sign at a wedding, and You are still present in marriages today. I bring this marriage before You — not as two individuals with a contract, but as one flesh joined by Your own hand, what You have joined, let no one separate.\n\nTeach us to love as You love. Husbands, love your wives, even as Christ also loved the church, and gave Himself for it. Strip us of selfishness, of keeping score, of demanding our rights. Fill this home with the kind of love that is patient and kind, that does not envy or boast, that bears all things and never fails.\n\nWhere there is hurt between us, bring healing. Where there is distance, restore closeness. Where there is a wall of silence, give us words again — gentle words that build up and do not tear down. Forgive us for the wounds we have inflicted on each other, and give us the humility to ask forgiveness and the grace to grant it fully, without keeping the debt alive.\n\nGuard our covenant, Lord. Protect our eyes and hearts from every temptation, and deliver us from anything that would draw our affection away from each other — busyness, distraction, misplaced priorities, or the slow drift of taking one another for granted. Rekindle what has grown cold, and revive the joy of our first love.\n\nDeepen our friendship, our laughter, and our trust. In seasons of hardship — sickness, financial strain, grief, or conflict — be the third cord of this rope that is not quickly broken. Give us perseverance for the difficult years and gratitude for the good ones.\n\nToday we renew our vows before You: to have and to hold, in plenty and in want, in joy and in sorrow, in strength and in weakness, till death us do part. Make this marriage a living picture of Christ and His church, and let all who see our home glimpse something of Your faithfulness. In Your name, Amen.',
    reflectionQuestion: 'What is one thing you can do today to invest in your marriage and choose your spouse deliberately?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Gurney, 1883). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
    },
  },
  {
    id: 'children',
    title: 'Children',
    titleKiswahili: 'Watoto',
    category: 'Family & Relationships',
    tags: ['children', 'parenting', 'family', 'guidance', 'blessing'],
    bibleReferences: [
      {
        book: 'Psalm',
        chapter: 127,
        verse: '3',
        text: 'Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.',
        translation: 'KJV',
      },
      {
        book: 'Proverbs',
        chapter: 22,
        verse: '6',
        text: 'Train up a child in the way he should go: and when he is old, he will not depart from it.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'Children are a gift and a trust from God. Parents and guardians are stewards of children\'s lives, responsible for nurturing their physical, emotional, and spiritual growth. Prayer over children is one of the most powerful things a parent can do, believing that God\'s hand can guide and protect them throughout their lives.',
    kiswahiliExplanation:
      'Watoto ni kipawa na amana kutoka kwa Mungu. Wazazi na walezi ni wasimamizi wa maisha ya watoto, wenye jukumu la kuwatunza kimwili, kihisia, na kiroho. Kuwaombea watoto sala ni mojawapo ya vitu vyenye nguvu zaidi mzazi anaweza kufanya, tukiamini kwamba mkono wa Mungu unaweza kuwaongoza na kuwalinda siku zote za maisha yao.',
    prayerEnglish:
      'Heavenly Father, I bring these children before You. You know them better than I do. Protect them from harm, from every evil, and from the pressures of this world. Give them hearts that seek You. Give me wisdom to guide them in Your ways. May they grow in grace, in truth, and in love for You. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Baba wa mbinguni, ninaleta watoto hawa mbele Yako. Unawajua vizuri zaidi kuliko ninavyowajua. Walinde kutokana na madhara, kutoka kwa kila uovu, na kutoka kwa shinikizo la ulimwengu huu. Wape mioyo inayokutafuta. Nipe hekima ya kuwaongoza katika njia Zako. Wakue katika neema, ukweli, na upendo wako. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Jesus Loves Me',
      author: 'Anna B. Warner',
      year: 1860,
      source: 'Public domain, first published in the novel Say and Seal (1860); chorus by William B. Bradbury',
      lyrics:
        'Jesus loves me! this I know,\nFor the Bible tells me so;\nLittle ones to Him belong;\nThey are weak, but He is strong.\n\nJesus loves me! He who died,\nHeaven\'s gate to open wide;\nHe will wash away my sin,\nLet His little child come in.\n\nJesus loves me! He will stay,\nClose beside me all the way;\nThou hast bled and died for me,\nI will henceforth live for Thee.',
    },
    hymnKiswahili: {
      title: 'Yesu Ananipenda',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Yesu ananipenda, hili ninajua,\nKwa maana Biblia inaniambia;\nWatoto wadogo ni wake Yesu,\nTu dhaifu, lakini yeye ni nguvu.',
    },
    blessing:
      'May the Lord bless the children in your life and cause them to grow in wisdom, stature, and in favour with God and man. (Based on Luke 2:52)',
    practicalGuidance: [
      'Pray over your children by name every day.',
      'Read Bible stories with children and make faith part of everyday conversation.',
      'Discipline with love — be consistent, fair, and always reassure children of your love.',
      'Protect children from harmful digital content; be intentional about what they consume.',
      'Model the faith you want your children to have — children learn more from watching than from words.',
    ],
    shortPrayer:
      'Heavenly Father, I bring these children before You. You know them better than I do.',
    extendedPrayer:
      'Heavenly Father, children are an heritage of the LORD, and the fruit of the womb is Your reward. Thank You for every child You have entrusted to me and to those I love. Today I bring these children before You by name — You knew them before I did, and You have plans for them that I have not yet seen.\n\nProtect them, Lord. Build a hedge around their bodies, their minds, and their hearts. Keep them from physical harm, from those who would exploit their innocence, and from the pressures of a world that rushes them to grow up too fast. Where I cannot be with them, be with them; where I cannot see, You see.\n\nGive them hearts that seek You. Draw them to Yourself early, not by force but by love, so that their faith is their own — living and personal, not a borrowed coat. Plant Your Word deep in them, and let it spring up in due season. When they are old, let them not depart from the way they were trained.\n\nGive me and every parent and guardian wisdom. Teach us to train up each child in the way he should go — his own way, his own bent, not our projected dreams. Give us patience for the slow days, courage for the hard conversations, and humility to apologise when we are wrong, for they learn more from watching us than from listening to us.\n\nI pray for their futures: for companions who will encourage rather than corrupt them, for teachers and mentors who will speak truth, for purity of heart, and for the calling You have prepared for them. Guard their steps through every hallway and every hidden place, and let the enemy find no entrance into their lives.\n\nBless them, Lord, as You blessed the little children You took in Your arms. May they grow in wisdom and stature, and in favour with You and with all people. Let their lives be a blessing to their generation, and bring them at last, with us, into Your everlasting kingdom. In Jesus\' name, Amen.',
    reflectionQuestion: 'What is one way you can model faith to the children in your life this week?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Warner, 1860; chorus Bradbury, 1862). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
    },
  },
  {
    id: 'financial-difficulties',
    title: 'Financial Difficulties',
    titleKiswahili: 'Matatizo ya Kifedha',
    category: 'Personal Crisis',
    tags: ['finances', 'provision', 'debt', 'stewardship', 'trust'],
    bibleReferences: [
      {
        book: 'Philippians',
        chapter: 4,
        verse: '19',
        text: 'But my God shall supply all your need according to his riches in glory by Christ Jesus.',
        translation: 'KJV',
      },
      {
        book: 'Matthew',
        chapter: 6,
        verse: '33',
        text: 'But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'Financial hardship is one of the most common and painful burdens people carry. God sees every need and promises to provide for His children according to His riches in glory. This does not mean instant wealth, but it does mean that we can trust God as our Provider and ask Him for wisdom in managing what He has given us.',
    kiswahiliExplanation:
      'Tatizo la kifedha ni miongoni mwa mizigo mingi na yenye maumivu watu wanayobeba. Mungu anaona kila hitaji, na anatuahidi kuwatunza watoto Wake kadiri ya utajiri Wake katika utukufu. Haimaanishi utajiri wa papo hapo, bali kwamba tunaweza kumwamini Mungu kama Mtoaji wetu, na kumuomba hekima ya kusimamia tuliyopewa.',
    prayerEnglish:
      'Lord God, I bring my financial need to You. You are Jehovah Jireh, my Provider. I confess any poor choices I have made and ask for Your forgiveness. Give me wisdom to manage my resources well. Open doors of provision that only You can open. Help me to trust You when I cannot see the way, and to seek Your kingdom above all material concerns. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Mungu, ninaleta haja yangu ya kifedha kwako. Wewe ni Yehova Yire, Mtoaji wangu. Nakiri maamuzi mabaya niliyofanya na kukuomba msamaha. Nipe hekima ya kusimamia rasilimali zangu vizuri. Fungua milango ya riziki ambayo Wewe peke Yako unaweza kufungua. Nisaidie kukuamini nisipoona njia, na kutafuta ufalme wako juu ya wasiwasi wote wa kimwili. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Praise to the Lord, the Almighty',
      author: 'Joachim Neander, translated by Catherine Winkworth',
      year: 1680,
      source: 'Public domain (Neander, 1680; Winkworth translation, 1863)',
      lyrics:
        'Praise to the Lord, the Almighty, the King of creation!\nO my soul, praise Him, for He is thy health and salvation!\nAll ye who hear, now to His temple draw near;\nJoin me in glad adoration!\n\nPraise to the Lord, who doth prosper thy work and defend thee;\nSurely His goodness and mercy here daily attend thee.\nPonder anew what the Almighty can do,\nIf with His love He befriend thee.',
    },
    hymnKiswahili: {
      title: 'Bwana Asifiwe, Mwenyezi',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Bwana asifiwe, Mwenyezi, Mfalme wa uumbaji!\nRoho yangu imsifu, Yeye ni wokovu na afya yangu;\nNinyi mlio sikia, karibini hekalu Lake,\nNijiungeni nami kwa ibada ya shangwe!\n\nBwana asifiwe, anayebariki kazi yako na kulinda wewe;\nWema Wake na huruma zake hufika kila siku;\nTafakari upya anaweza nini Mwenyezi,\nKama kwa upendo Wake anakufanya rafiki.',
    },
    blessing:
      'May the Lord your God bless you in all the work of your hands and cause you to lack nothing of what you truly need. (Based on Deuteronomy 15:10)',
    practicalGuidance: [
      'Bring your financial situation honestly before God in prayer — He already knows.',
      'Seek Christian financial advice or a trusted counsellor if debt is overwhelming.',
      'Practice generosity even in lack; giving keeps our hearts free from the love of money.',
      'Make a simple budget and track your spending as an act of stewardship.',
      'Avoid comparisons with others\' wealth; contentment is itself a form of godliness (1 Timothy 6:6).',
    ],
    shortPrayer:
      'Lord God, I bring my financial need to You. You are Jehovah Jireh, my Provider.',
    extendedPrayer:
      'Heavenly Father, I bring my financial need to You, and I bring it honestly, without pretence. You know exactly what is in my account and what is in my heart. You know the debts I owe, the bills that arrive, the anxiety that keeps me awake. Nothing about my situation is hidden from You.\n\nYou are Jehovah Jireh, the Lord who provides, who owns the cattle on a thousand hills. Before I ask, You already know. I confess where my own choices have contributed to this hardship — careless spending, unwise borrowing, or neglect — and I receive Your forgiveness. Free me also from the love of money and from making an idol of security.\n\nGive me wisdom, Lord, the practical kind that looks like budgeting and counting the cost. Help me to seek counsel from people who know more than I do, to work with diligence as unto You, and to spend less than I earn. Where dishonesty has crept into my dealings, purify my hands. Let my financial life be marked by integrity.\n\nI ask You to open doors of provision that only You can open — employment for the jobless, increase for the struggling business, relief from debts that seem impossible. Give us this day our daily bread: not a warehouse of reserves, but daily, faithful provision, so that we learn to trust You one day at a time. And when You provide, give us seed to sow and bread to eat, that we may be generous even out of our little.\n\nGuard my heart in this season against two enemies: the fear of tomorrow, and the envy of those who have more. Teach me the contentment that is great gain — food and covering, and You with us. I choose to seek first the Kingdom of God and Your righteousness, and to trust You to add all these things.\n\nMy God shall supply all my need according to His riches in glory by Christ Jesus. I hold on to that promise today, and I will bless Your name whether in plenty or in want, for You have been, are now, and ever shall be my Provider. In Jesus\' name, Amen.',
    reflectionQuestion: 'In what area of your finances do you need to trust God rather than relying solely on your own efforts?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'Great Is Thy Faithfulness (Chisholm, © 1923 Hope Publishing, still under copyright) replaced with the public-domain Praise to the Lord, the Almighty (Neander 1680; Winkworth 1863). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
    },
  },
  {
    id: 'work-business',
    title: 'Work & Business',
    titleKiswahili: 'Kazi na Biashara',
    category: 'Personal Crisis',
    tags: ['work', 'business', 'integrity', 'diligence', 'stewardship'],
    bibleReferences: [
      {
        book: 'Colossians',
        chapter: 3,
        verse: '23',
        text: 'And whatsoever ye do, do it heartily, as to the Lord, and not unto men.',
        translation: 'KJV',
      },
      {
        book: 'Proverbs',
        chapter: 16,
        verse: '3',
        text: 'Commit thy works unto the LORD, and thy thoughts shall be established.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'Work is a gift from God, and we honour Him when we bring diligence, honesty, and integrity to our daily work. Whether you work in an office, a farm, a home, or a market, every task done with a heart for God is an act of worship. Bring your business concerns, your colleagues, and your ambitions before the Lord.',
    kiswahiliExplanation: '[Kiswahili explanation pending]',
    prayerEnglish:
      'Lord God, I commit my work and business to You today. Give me wisdom to make good decisions. Help me to work with integrity, diligence, and excellence. Guard me from dishonesty and from shortcuts that dishonour You. Provide for my needs through the work of my hands, and use my work as a way to bless others. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Mungu, nakuamini kazi na biashara yangu leo. Nipe hekima ya kufanya maamuzi mazuri. Nisaidie kufanya kazi kwa uaminifu, bidii, na ubora. Ninda mbali na udanganyifu na mikato ya njia inayokukera. Nitosheshe kupitia kazi ya mikono yangu, na utumie kazi yangu kama njia ya kubariki wengine. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Take My Life and Let It Be',
      author: 'Frances Ridley Havergal',
      year: 0,
      source: 'Public domain, pre-1927',
      lyrics:
        'Take my life, and let it be\nConsecrated, Lord, to Thee;\nTake my moments and my days,\nLet them flow in ceaseless praise.',
    },
    hymnKiswahili: {
      title: 'Chukua Maisha Yangu',
      author: 'Original hymn for My Daily Walk With God',
      year: 0,
      source: 'original',
      lyrics:
        'Chukua maisha yangu, yatengwe,\nKwa utukufu wako, Bwana;\nChukua saa zangu na siku zangu,\nZitiririke katika sifa zisizokoma.',
    },
    blessing:
      'May the Lord prosper the work of your hands and give you favour in all that you undertake for His glory. (Based on Psalm 90:17)',
    practicalGuidance: [
      'Start each workday with a brief prayer, dedicating your work to God.',
      'Be known for honesty and integrity in your workplace — your faith is visible in your work.',
      'Treat colleagues, clients, and employees with respect and dignity.',
      'Do not neglect rest — God built the Sabbath principle into creation for our good.',
      'Seek godly counsel before making major business decisions.',
    ],
    shortPrayer:
      'Lord God, I commit my work and business to You today. Give me wisdom to make good decisions.',
    extendedPrayer: '[Extended prayer pending]',
    reflectionQuestion: 'How would your approach to your work change if you consciously did it as an act of worship to God?',
    completenessStatus: 'PARTIAL',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1927',
      notes: '',
    },
  },
  {
    id: 'grief',
    title: 'Grief & Loss',
    titleKiswahili: 'Huzuni na Msiba',
    category: 'Personal Crisis',
    tags: ['grief', 'loss', 'comfort', 'mourning', 'hope'],
    bibleReferences: [
      {
        book: 'Psalm',
        chapter: 34,
        verse: '18',
        text: 'The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.',
        translation: 'KJV',
      },
      {
        book: 'John',
        chapter: 11,
        verse: '35',
        text: 'Jesus wept.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'Grief is a natural and deeply human response to loss. Scripture does not ask us to pretend we are fine when we are not. Even Jesus wept at the grave of Lazarus. God draws especially near to the broken-hearted, and in our deepest sorrow His presence is our comfort and our strength. Grief is not a sign of weak faith — it is a sign of love.',
    kiswahiliExplanation: '[Kiswahili explanation pending]',
    prayerEnglish:
      'Heavenly Father, I am broken. The weight of this loss is more than I can carry alone. I bring my grief to You, knowing You are near to the broken-hearted. Hold me in this pain. Help me not to grieve as those who have no hope, but to trust that You hold the ones I love. Give me strength to face each day, comfort in the night, and hope for the future. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Baba wa mbinguni, nimevunjika. Mzigo wa msiba huu ni zaidi ya niwezalo kubeba peke yangu. Ninaleta huzuni yangu kwako, nikijua kwamba uko karibu na wale wenye moyo uliovunjika. Nishike katika maumivu haya. Nisaidie kutohuzunika kama wale wasio na tumaini, bali kuamini kwamba unashika wale ninaoWapenda. Nipe nguvu za kukabiliana na kila siku, faraja usiku, na tumaini la siku zijazo. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Abide With Me',
      author: 'Henry Francis Lyte',
      year: 0,
      source: 'Public domain, pre-1927',
      lyrics:
        'Abide with me; fast falls the eventide;\nThe darkness deepens; Lord, with me abide;\nWhen other helpers fail and comforts flee,\nHelp of the helpless, oh, abide with me!',
    },
    hymnKiswahili: {
      title: 'Kaa Nami Bwana',
      author: 'Original hymn for My Daily Walk With God',
      year: 0,
      source: 'original',
      lyrics:
        'Kaa nami Bwana, jioni inakuja haraka,\nGiza linakua; Bwana, kaa nami;\nWasaidizi wengine wanapungukia, faraja zinaisha,\nMsaada wa wasio na msaada, kaa nami!',
    },
    blessing:
      'May the God of all comfort fill your heart with His peace that passes understanding, and may He restore your joy in due season. (Based on 2 Corinthians 1:3–4)',
    practicalGuidance: [
      'Give yourself permission to grieve — there is no timeline for loss.',
      'Do not grieve alone; let your church community support and pray with you.',
      'Read the Psalms of lament — they give honest language for pain before God.',
      'Seek professional grief counselling if you feel unable to function.',
      'Hold on to the hope of resurrection and reunion in Christ (1 Thessalonians 4:13–18).',
    ],
    shortPrayer:
      'Heavenly Father, I am broken. The weight of this loss is more than I can carry alone.',
    extendedPrayer: '[Extended prayer pending]',
    reflectionQuestion: 'What loss are you carrying today, and are you willing to bring it honestly before God in prayer?',
    completenessStatus: 'PARTIAL',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1927',
      notes: '',
    },
  },
  {
    id: 'fear',
    title: 'Fear & Anxiety',
    titleKiswahili: 'Hofu na Wasiwasi',
    category: 'Personal Crisis',
    tags: ['fear', 'anxiety', 'peace', 'courage', 'trust'],
    bibleReferences: [
      {
        book: 'Isaiah',
        chapter: 41,
        verse: '10',
        text: 'Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.',
        translation: 'KJV',
      },
      {
        book: '2 Timothy',
        chapter: 1,
        verse: '7',
        text: 'For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'Fear is one of the most common human experiences, and God addresses it more than any other emotion in Scripture. His most frequent command is "Do not fear." This is not because fear is shameful but because God wants us to know that His presence makes courage possible. Anxiety and fear can be brought to God and exchanged for His peace.',
    kiswahiliExplanation: '[Kiswahili explanation pending]',
    prayerEnglish:
      'Lord God, I confess that I am afraid. I bring this fear to You and ask You to replace it with Your perfect peace. You have not given me a spirit of fear, but of power, of love, and of a sound mind. Help me to cast all my anxiety on You, knowing that You care for me. Guard my mind and my heart in Christ Jesus. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Mungu, nakiri kwamba ninaogopa. Ninaleta hofu hii kwako na kukuomba uibadilishe kwa amani yako kamili. Hukunitolea roho ya woga, bali ya nguvu, ya upendo, na ya akili timamu. Nisaidie kutupa wasiwasi wangu wote kwako, nikijua kwamba unanijali. Linda akili na moyo wangu katika Kristo Yesu. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Be Still, My Soul',
      author: 'Katharina A. von Schlegel (translated by Jane Laurie Borthwick)',
      year: 0,
      source: 'Public domain, pre-1927',
      lyrics:
        'Be still, my soul: the Lord is on thy side;\nBear patiently the cross of grief or pain;\nLeave to thy God to order and provide;\nIn every change He faithful will remain.',
    },
    hymnKiswahili: {
      title: 'Utulie, Roho Yangu',
      author: 'Original hymn for My Daily Walk With God',
      year: 0,
      source: 'original',
      lyrics:
        'Utulie, roho yangu, Bwana yuko upande wako,\nVumilia kwa subira msalaba wa huzuni;\nMwaache Mungu wako kupanga na kutoa;\nKatika kila mabadiliko yeye atakuwa mwaminifu.',
    },
    blessing:
      'May the peace of God, which passes all understanding, keep your heart and mind through Christ Jesus. (Philippians 4:7, KJV)',
    practicalGuidance: [
      'When fear comes, speak the truth of Scripture aloud over your situation.',
      'Practice the discipline of casting anxieties on God through honest prayer (1 Peter 5:7).',
      'Limit excessive news and social media consumption that feeds anxiety.',
      'Physical practices like deep breathing, rest, and exercise support mental well-being.',
      'Consider speaking to a Christian counsellor if anxiety is persistent and debilitating.',
    ],
    shortPrayer:
      'Lord God, I confess that I am afraid. I bring this fear to You and ask You to replace it with Your perfect peace.',
    extendedPrayer: '[Extended prayer pending]',
    reflectionQuestion: 'What specific fear are you holding onto that you have not yet truly surrendered to God?',
    completenessStatus: 'PARTIAL',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1927',
      notes: '',
    },
  },
  {
    id: 'forgiveness',
    title: 'Forgiveness',
    titleKiswahili: 'Msamaha',
    category: 'Family & Relationships',
    tags: ['forgiveness', 'bitterness', 'reconciliation', 'grace', 'healing'],
    bibleReferences: [
      {
        book: 'Ephesians',
        chapter: 4,
        verse: '32',
        text: 'And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ\'s sake hath forgiven you.',
        translation: 'KJV',
      },
      {
        book: 'Matthew',
        chapter: 6,
        verse: '14',
        text: 'For if ye forgive men their trespasses, your heavenly Father will also forgive you.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'Forgiveness is one of the most difficult and most important commands in Scripture. It does not mean pretending the hurt did not happen or that the wrong was acceptable. Rather, it means releasing the right to revenge and entrusting justice to God. Forgiveness is an act of will, often long before it becomes a feeling, and it sets the forgiver free as much as the forgiven.',
    kiswahiliExplanation: '[Kiswahili explanation pending]',
    prayerEnglish:
      'Lord Jesus, I choose to forgive those who have hurt me. I do not minimise the pain, but I release it to You. I ask for the grace to forgive as You have forgiven me — fully, freely, and without condition. Remove bitterness from my heart and replace it with Your compassion. Help me to live free from resentment. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Yesu, ninachagua kusamehe wale walioniumiza. Sipunguzi maumivu, lakini nayaacha kwako. Nakuomba neema ya kusamehe kama Unavyonisamehe — kikamilifu, kwa uhuru, na bila masharti. Ondoa uchungu moyoni mwangu na ubadilishe kwa huruma yako. Nisaidie kuishi huru kutoka kwa chuki. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Rock of Ages',
      author: 'Augustus M. Toplady',
      year: 0,
      source: 'Public domain, pre-1927',
      lyrics:
        'Rock of Ages, cleft for me,\nLet me hide myself in Thee;\nLet the water and the blood,\nFrom Thy wounded side which flowed,\nBe of sin the double cure,\nSave from wrath and make me pure.',
    },
    hymnKiswahili: {
      title: 'Mwamba wa Milele',
      author: 'Original hymn for My Daily Walk With God',
      year: 0,
      source: 'original',
      lyrics:
        'Mwamba wa milele, uliopasuka kwa ajili yangu,\nNiachie nijificha ndani Yako;\nMaji na damu kutoka upande wako ulioumia,\nIwe dawa mbili za dhambi zangu,\nNiokoe na ghadhabu na unitakase.',
    },
    blessing:
      'May the Lord fill your heart with His grace to forgive freely, and may you experience the deep freedom that comes from releasing every hurt into His hands. (Based on Colossians 3:13)',
    practicalGuidance: [
      'Understand that forgiveness is a process, not a single moment — give yourself grace.',
      'You can forgive without having to restore the relationship immediately.',
      'Ask God to give you supernatural grace to forgive what feels impossible.',
      'Pray for the person who hurt you — this is both a command and a path to healing.',
      'Seek counselling if the wound is deep; forgiveness and healing can go together.',
    ],
    shortPrayer:
      'Lord Jesus, I choose to forgive those who have hurt me. I do not minimise the pain, but I release it to You.',
    extendedPrayer: '[Extended prayer pending]',
    reflectionQuestion: 'Is there someone you are withholding forgiveness from today, and what would it take to release that burden to God?',
    completenessStatus: 'PARTIAL',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1927',
      notes: '',
    },
  },
  {
    id: 'repentance',
    title: 'Repentance',
    titleKiswahili: 'Toba',
    category: 'Faith & Salvation',
    tags: ['repentance', 'confession', 'forgiveness', 'turning', 'renewal'],
    bibleReferences: [
      {
        book: '1 John',
        chapter: 1,
        verse: '9',
        text: 'If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness.',
        translation: 'KJV',
      },
      {
        book: 'Acts',
        chapter: 3,
        verse: '19',
        text: 'Repent ye therefore, and be converted, that your sins may be blotted out, when the times of refreshing shall come from the presence of the Lord.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'Repentance is more than feeling sorry — it is a turning away from sin and a turning toward God. Scripture assures us that God is faithful and just to forgive when we come to Him in genuine confession. There is no sin too great for the blood of Christ to cover. God does not reject a broken and contrite heart; He welcomes it.',
    kiswahiliExplanation: '[Kiswahili explanation pending]',
    prayerEnglish:
      'Heavenly Father, I come before You with a repentant heart. I confess my sins to You — I have fallen short, I have chosen my own way, and I am sorry. Thank You that Your faithfulness and mercy are greater than my failure. I receive Your forgiveness. Help me to turn from sin and walk in the new life You have given me. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Baba wa mbinguni, nakuja mbele Yako na moyo wa toba. Nakiri dhambi zangu kwako — nimekosea, nimechagua njia yangu mwenyewe, na ninajuta. Asante kwa uaminifu na huruma yako ambayo ni kubwa zaidi ya kushindwa kwangu. Ninaipokea msamaha wako. Nisaidie kuacha dhambi na kutembea katika maisha mapya uliyonipa. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Come, Thou Fount of Every Blessing',
      author: 'Robert Robinson',
      year: 0,
      source: 'Public domain, pre-1927',
      lyrics:
        'Come, Thou Fount of every blessing,\nTune my heart to sing Thy grace;\nStreams of mercy, never ceasing,\nCall for songs of loudest praise.',
    },
    hymnKiswahili: {
      title: 'Chanzo cha Kila Baraka',
      author: 'Original hymn for My Daily Walk With God',
      year: 0,
      source: 'original',
      lyrics:
        'Njoo, Chanzo cha kila baraka,\nUhirishe moyo wangu kuimba neema yako;\nMito ya rehema isiyokoma,\nInaitia nyimbo za sifa kuu.',
    },
    blessing:
      'May the Lord forgive you freely, cleanse you thoroughly, and restore to you the joy of His salvation. (Based on Psalm 51:12)',
    practicalGuidance: [
      'Confess sin specifically and honestly to God — vague confession leads to vague relief.',
      'Accept forgiveness fully; do not punish yourself after God has forgiven you.',
      'Identify patterns of sin and ask God for wisdom to break the cycle.',
      'Consider confessing to a trusted elder or pastor when struggling with repeated sin (James 5:16).',
      'Repentance produces changed behaviour — look for the fruit of turning.',
    ],
    shortPrayer:
      'Heavenly Father, I come before You with a repentant heart. I confess my sins to You — I have fallen short, I have chosen my own way, and I am sorry.',
    extendedPrayer: '[Extended prayer pending]',
    reflectionQuestion: 'What specific area of your life is the Holy Spirit prompting you to bring before God in repentance today?',
    completenessStatus: 'PARTIAL',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1927',
      notes: '',
    },
  },
  {
    id: 'guidance',
    title: 'Guidance & Wisdom',
    titleKiswahili: 'Mwongozo na Hekima',
    category: 'Faith & Salvation',
    tags: ['guidance', 'wisdom', 'direction', 'decision', 'discernment'],
    bibleReferences: [
      {
        book: 'Proverbs',
        chapter: 3,
        verse: '5–6',
        text: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.',
        translation: 'KJV',
      },
      {
        book: 'James',
        chapter: 1,
        verse: '5',
        text: 'If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'God promises to guide those who seek Him with an honest heart. His guidance comes through Scripture, through prayer, through the counsel of godly people, and through circumstances. We do not need to have everything figured out before taking the next step — we only need to trust the One who does.',
    kiswahiliExplanation: '[Kiswahili explanation pending]',
    prayerEnglish:
      'Lord God, I need Your guidance. I do not know which way to turn. Give me Your wisdom as You have promised. Speak to me through Your Word, through prayer, and through godly counsel. Close every door that is not Your will and open the ones You have prepared for me. Help me to hear Your voice clearly and to obey what You show me. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Mungu, ninahitaji mwongozo wako. Sijui njia ya kuelekea. Nipe hekima yako kama unavyoahidi. Nongea nami kupitia Neno lako, sala, na ushauri wa watu wema wa Mungu. Funga kila mlango ambao si mapenzi yako na ufungue wale ulioniandalia. Nisaidie kusikia sauti yako wazi na kutii unachonionyesha. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Lead, Kindly Light',
      author: 'John Henry Newman',
      year: 0,
      source: 'Public domain, pre-1927',
      lyrics:
        'Lead, Kindly Light, amid the encircling gloom,\nLead Thou me on;\nThe night is dark, and I am far from home;\nLead Thou me on.',
    },
    hymnKiswahili: {
      title: 'Ongoza Nuru Yangu',
      author: 'Original hymn for My Daily Walk With God',
      year: 0,
      source: 'original',
      lyrics:
        'Ongoza, Nuru Nzuri, katika giza linalozingira,\nNiongoze mimi;\nUsiku ni mweusi, niko mbali na nyumbani;\nNiongoze mimi.',
    },
    blessing:
      'May the Lord direct your steps and establish your plans, giving you wisdom at every crossroads. (Based on Proverbs 16:9)',
    practicalGuidance: [
      'Saturate your decision-making in Scripture — wisdom starts with God\'s Word.',
      'Wait on God; not all decisions need to be made immediately.',
      'Seek counsel from two or three mature, godly people who know you well.',
      'Write down what you believe God is saying and test it against Scripture.',
      'Once you sense God\'s direction, obey promptly — delayed obedience is partial disobedience.',
    ],
    shortPrayer:
      'Lord God, I need Your guidance. I do not know which way to turn. Give me Your wisdom as You have promised.',
    extendedPrayer: '[Extended prayer pending]',
    reflectionQuestion: 'What decision are you facing right now that you need to bring fully before God, seeking His wisdom rather than your own?',
    completenessStatus: 'PARTIAL',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1927',
      notes: '',
    },
  },
  {
    id: 'travel',
    title: 'Travel & Journey',
    titleKiswahili: 'Safari na Msafara',
    category: 'Personal Crisis',
    tags: ['travel', 'journey', 'safety', 'protection', 'blessing'],
    bibleReferences: [
      {
        book: 'Psalm',
        chapter: 121,
        verse: '8',
        text: 'The LORD shall preserve thy going out and thy coming in from this time forth, and even for evermore.',
        translation: 'KJV',
      },
      {
        book: 'Deuteronomy',
        chapter: 31,
        verse: '8',
        text: 'And the LORD, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not, neither be dismayed.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'God goes with His people on every journey. Scripture is full of stories of God accompanying His people through deserts, seas, and foreign lands. As you travel, you can trust that the God who guides your path is already at your destination. Prayer before travel is a declaration that our safety is in His hands.',
    kiswahiliExplanation: '[Kiswahili explanation pending]',
    prayerEnglish:
      'Lord God, as I prepare for this journey, I commit my way into Your hands. Go before me and prepare the way. Protect me and all who travel with me from accidents and danger. Give safe arrival to those I love. May I be a blessing wherever I go, and may Your presence be with me throughout this journey. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Mungu, ninapojitayarisha kwa safari hii, nakomea njia yangu mikononi Mwako. Tangulia mbele yangu na utengeneze njia. Ninda mimi na wote wanaosafiri nami mbali na ajali na hatari. Wafikishe salama wale ninaoWapenda. Niwe baraka popote niendapo, na uwepo Wako uwe nami katika safari yote. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Guide Me, O Thou Great Redeemer',
      author: 'William Williams (translated by William Williams and Peter Williams)',
      year: 0,
      source: 'Public domain, pre-1927',
      lyrics:
        'Guide me, O Thou great Redeemer,\nPilgrim through this barren land;\nI am weak, but Thou art mighty;\nHold me with Thy powerful hand.',
    },
    hymnKiswahili: {
      title: 'Niongoze, Mkombozi Mkuu',
      author: 'Original hymn for My Daily Walk With God',
      year: 0,
      source: 'original',
      lyrics:
        'Niongoze, Ee Mkombozi Mkuu,\nMsafiri katika nchi hii ya ukame;\nMimi ni dhaifu, lakini Wewe ni mwenye nguvu;\nNishike kwa mkono Wako wa nguvu.',
    },
    blessing:
      'May the Lord preserve your going out and your coming in, and may you arrive safely at your destination under His watchful care. (Based on Psalm 121:7–8)',
    practicalGuidance: [
      'Pray before every journey, however short — commit your travel to God.',
      'Travel responsibly: follow traffic rules, rest when tired, and don\'t rush dangerously.',
      'Carry a Bible verse or prayer card to meditate on during long journeys.',
      'Pray for fellow travellers you meet along the way.',
      'Give thanks on safe arrival — acknowledge God\'s protection.',
    ],
    shortPrayer:
      'Lord God, as I prepare for this journey, I commit my way into Your hands. Go before me and prepare the way.',
    extendedPrayer: '[Extended prayer pending]',
    reflectionQuestion: 'As you travel, how can you be intentional about carrying God\'s presence into the places you visit?',
    completenessStatus: 'PARTIAL',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1927',
      notes: '',
    },
  },
  {
    id: 'peace',
    title: 'Peace',
    titleKiswahili: 'Amani',
    category: 'Personal Crisis',
    tags: ['peace', 'anxiety', 'stillness', 'trust', 'rest'],
    bibleReferences: [
      {
        book: 'Philippians',
        chapter: 4,
        verse: '6–7',
        text: 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.',
        translation: 'KJV',
      },
      {
        book: 'John',
        chapter: 14,
        verse: '27',
        text: 'Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'The peace that God gives is not the absence of trouble but a deep, settled confidence in His goodness even in the middle of trouble. Jesus left His disciples His own peace — a peace that the world cannot manufacture or take away. This peace comes through prayer, through surrendering our worries to God, and through keeping our mind fixed on Him.',
    kiswahiliExplanation: '[Kiswahili explanation pending]',
    prayerEnglish:
      'Lord Jesus, I receive the peace that You have promised. I lay down my worries, my fears, and my troubled thoughts at Your feet. Guard my mind and heart with Your peace that is beyond all human understanding. Where there is conflict, let me be a peacemaker. Where there is inner turmoil, speak Your word of peace over my soul. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Yesu, ninaipokea amani uliyoahidi. Naweka chini wasiwasi wangu, hofu zangu, na mawazo yangu ya wasiwasi miguuni Mwako. Linda akili na moyo wangu kwa amani yako inayopita ufahamu wote wa kibinadamu. Mahali ambapo kuna mgongano, niwe mfanya amani. Mahali ambapo kuna msongo wa ndani, sema neno lako la amani juu ya nafsi yangu. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'It Is Well With My Soul',
      author: 'Horatio G. Spafford',
      year: 0,
      source: 'Public domain, pre-1927',
      lyrics:
        'When peace, like a river, attendeth my way,\nWhen sorrows like sea billows roll;\nWhatever my lot, Thou hast taught me to say,\nIt is well, it is well with my soul.',
    },
    hymnKiswahili: {
      title: 'Roho Yangu Iko Sawa',
      author: 'Original hymn for My Daily Walk With God',
      year: 0,
      source: 'original',
      lyrics:
        'Wakati amani, kama mto, inaandamana na njia yangu,\nWakati huzuni kama mawimbi ya bahari zinavyopiga;\nLolote hali yangu, umenifundisha kusema,\nIko sawa, iko sawa na roho yangu.',
    },
    blessing:
      'May the Lord of peace himself give you peace always in every way. The Lord be with you all. (2 Thessalonians 3:16, KJV)',
    practicalGuidance: [
      'Meditate on Scripture about peace — Isaiah 26:3, John 14:27, Philippians 4:6–7.',
      'Practice thanksgiving in prayer; a grateful heart is a peaceful heart.',
      'Seek to resolve conflicts quickly and honestly rather than letting them fester.',
      'Protect your sleep and your Sabbath — physical rest supports inner peace.',
      'Spend time in nature, in silence, and in prayer to quiet a restless soul.',
    ],
    shortPrayer:
      'Lord Jesus, I receive the peace that You have promised. I lay down my worries, my fears, and my troubled thoughts at Your feet.',
    extendedPrayer: '[Extended prayer pending]',
    reflectionQuestion: 'What worry are you carrying right now that you have not yet truly surrendered to God in exchange for His peace?',
    completenessStatus: 'PARTIAL',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1927',
      notes: '',
    },
  },
  {
    id: 'salvation',
    title: 'Salvation',
    titleKiswahili: 'Wokovu',
    category: 'Faith & Salvation',
    tags: ['salvation', 'faith', 'gospel', 'eternal life', 'Jesus'],
    bibleReferences: [
      {
        book: 'John',
        chapter: 3,
        verse: '16',
        text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
        translation: 'KJV',
      },
      {
        book: 'Romans',
        chapter: 10,
        verse: '9',
        text: 'That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'Salvation is the greatest gift God has ever given — the rescue of broken human beings from sin and its consequences through the life, death, and resurrection of Jesus Christ. It is received by faith, not earned by works. No one is too far gone to be saved, and no sin is too great for God\'s grace to cover.',
    kiswahiliExplanation: '[Kiswahili explanation pending]',
    prayerEnglish:
      'Lord Jesus, I believe that You are the Son of God. I believe that You died for my sins and rose from the dead. I confess that I have sinned and I cannot save myself. I turn from my sin and I turn to You. Come into my life as my Lord and Saviour. I receive Your gift of salvation. Write my name in the Book of Life. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Yesu, ninaamini kwamba Wewe ni Mwana wa Mungu. Ninaamini kwamba ulikufa kwa ajili ya dhambi zangu na ukafufuka kutoka kwa wafu. Nakiri kwamba nimetenda dhambi na siwezi kujiokoa mwenyewe. Ninaacha dhambi zangu na ninakuja Kwako. Ingia maishani mwangu kama Bwana na Mwokozi wangu. Ninaipokea zawadi yako ya wokovu. Andika jina langu katika Kitabu cha Uzima. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Just As I Am',
      author: 'Charlotte Elliott',
      year: 0,
      source: 'Public domain, pre-1927',
      lyrics:
        'Just as I am, without one plea,\nBut that Thy blood was shed for me,\nAnd that Thou bidd\'st me come to Thee,\nO Lamb of God, I come, I come.',
    },
    hymnKiswahili: {
      title: 'Ninavyokuwa Mimi',
      author: 'Original hymn for My Daily Walk With God',
      year: 0,
      source: 'original',
      lyrics:
        'Ninavyokuwa mimi, bila utetezi wowote,\nIsipokuwa kwamba damu yako ilimwagwa kwa ajili yangu,\nNa kwamba unaniita kukuja Kwako,\nEe Mwana-Kondoo wa Mungu, ninakuja, ninakuja.',
    },
    blessing:
      'May the Lord confirm in your heart the assurance of your salvation, and may you know beyond all doubt that you are His beloved child. (Based on Romans 8:16)',
    practicalGuidance: [
      'Read the Gospel of John in full to understand who Jesus is and what He came to do.',
      'Tell someone about your decision to follow Christ — public declaration strengthens faith.',
      'Find a local church and begin attending regularly for fellowship and growth.',
      'Start reading the Bible daily and speaking with God in prayer every day.',
      'Know that doubts are normal — bring them honestly to God and to mature Christians.',
    ],
    shortPrayer:
      'Lord Jesus, I believe that You are the Son of God. I believe that You died for my sins and rose from the dead.',
    extendedPrayer: '[Extended prayer pending]',
    reflectionQuestion: 'Have you personally received God\'s gift of salvation, and if so, who can you share that good news with today?',
    completenessStatus: 'PARTIAL',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1927',
      notes: '',
    },
  },
  {
    id: 'addiction-recovery',
    title: 'Addiction & Recovery',
    titleKiswahili: 'Uraibu na Kupona',
    category: 'Personal Crisis',
    tags: ['addiction', 'recovery', 'freedom', 'temptation', 'healing'],
    bibleReferences: [
      {
        book: '1 Corinthians',
        chapter: 10,
        verse: '13',
        text: 'There hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear it.',
        translation: 'KJV',
      },
      {
        book: 'Galatians',
        chapter: 5,
        verse: '1',
        text: 'Stand fast therefore in the liberty wherewith Christ hath made us free, and be not entangled again with the yoke of bondage.',
        translation: 'KJV',
      },
    ],
    simpleEnglishExplanation:
      'Addiction is a form of bondage that affects the body, mind, and spirit. Recovery is possible — not through willpower alone but through the grace of God, the support of community, and often professional help. Scripture assures us that God always provides a way of escape from temptation, and that Christ has already purchased our freedom.',
    kiswahiliExplanation: '[Kiswahili explanation pending]',
    prayerEnglish:
      'Lord Jesus, I am in bondage and I cannot break free on my own. I bring this addiction before You and I ask for Your power to set me free. Break every chain. Renew my mind and strengthen my will. Send the right people alongside me in this journey. Help me not to be ashamed to ask for help, and remind me that Your grace is sufficient for every weakness. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Yesu, niko katika kifungo na siwezi kujifungua peke yangu. Ninaleta uraibu huu mbele Yako na kukuomba nguvu Zako ya kunifungua. Vunja kila mnyororo. Fanya upya akili yangu na uimarisha nia yangu. Tuma watu wanaofaa kunisaidia katika safari hii. Nisaidie kutoona aibu kuomba msaada, na nikumbushe kwamba neema yako inatosha kwa kila udhaifu. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'He Leadeth Me',
      author: 'Joseph H. Gilmore',
      year: 0,
      source: 'Public domain, pre-1927',
      lyrics:
        'He leadeth me, O blessed thought!\nO words with heavenly comfort fraught!\nWhate\'er I do, where\'er I be,\nStill \'tis God\'s hand that leadeth me.',
    },
    hymnKiswahili: {
      title: 'Yeye Ananiongoza',
      author: 'Original hymn for My Daily Walk With God',
      year: 0,
      source: 'original',
      lyrics:
        'Yeye ananiongoza, wazo la baraka!\nManeno yenye faraja ya mbinguni!\nLolote nifanyalo, popote nilipo,\nBado ni mkono wa Mungu unaoongoza.',
    },
    blessing:
      'May the Lord break every chain, restore your freedom in Christ, and surround you with the community you need to walk in lasting recovery. (Based on Luke 4:18)',
    practicalGuidance: [
      'Seek professional addiction counselling or a recovery programme alongside prayer.',
      'Be honest with a trusted pastor, elder, or Christian friend about your struggle.',
      'Remove yourself from situations and people that trigger the addiction.',
      'Replace the habit with Scripture memory, prayer, and healthy Christian community.',
      'Recovery takes time — do not give up after a setback; return to God and to your support community.',
    ],
    shortPrayer:
      'Lord Jesus, I am in bondage and I cannot break free on my own. I bring this addiction before You and I ask for Your power to set me free.',
    extendedPrayer: '[Extended prayer pending]',
    reflectionQuestion: 'What specific step of accountability or help will you take today in your journey toward freedom?',
    completenessStatus: 'PARTIAL',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1927',
      notes: '',
    },
  },
]
