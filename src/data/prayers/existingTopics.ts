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
      'Shukrani ni kutambua kwa moyo wa fadhili yote ambacho Mungu amefanya kwa ajili yetu. Haitegemei hali zetu za maisha, bali imani yetu katika wema na uaminifu wa Mungu. Maandiko yanatuita kushukuru katika kila hali, si tu pale mambo yanapokwenda vizuri. Moyo wa shukrani hutuweka karibu na Mungu, na hutusaidia kuona mkono Wake ukitenda katika maisha yetu.',
    prayerEnglish:
      'Heavenly Father, I come before You with a heart full of gratitude. Thank You for the gift of life, for Your mercy that is new every morning, and for Your faithfulness that never fails. Thank You for provision, protection, and the people You have placed in my life. Help me to never take Your blessings for granted, and to worship You in all circumstances. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Baba wa mbinguni, nakuja mbele Yako na moyo wa shukrani. Asante kwa kipawa cha uhai, kwa rehema Zako zilizo mpya kila asubuhi, na kwa uaminifu Wako usiokoma. Asante kwa riziki, ulinzi, na watu ulioweka katika maisha yangu. Nisaidie nisichukulie baraka Zako kwa urahisi, na kukuabudu katika hali zote. Kwa jina la Yesu, Amina.',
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
        'Bwana asifiwe, kwa wema wake wote,\nMioyo yetu imejaa furaha;\nTunakushukuru, Mungu wa upendo,\nUpenzi wako ni wa milele.\n\nSiku zote nitakushukuru,\nKatika neema na katika taabu;\nMoyo wangu umesimama imara,\nKutangaza wema Wako ulimwenguni.',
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
      'Father, today I pause to count Your gifts: breath, family, daily bread, and mercy that meets me every morning. Whatever this day holds, let gratitude be my first word and my last. Through Christ my Lord, Amen.',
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
      'Ibada ni majibu ya mioyo yetu kwa utu wa Mungu — utakatifu Wake, upendo Wake, na utukufu Wake. Ni zaidi ya kuimba nyimbo takatifu; inajumuisha mtazamo wetu, utii wetu, na njia tunayoishi maisha yetu. Ibada ya kweli hutoka katika moyo unayemjua Mungu na unayetaka kumtukuza kuliko kila kitu kingine.',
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
        'Mtakatifu, mtakatifu, Bwana Mungu wa nguvu,\nTunakuabudu asubuhi na jioni;\nMtakatifu, mtakatifu, mwenye huruma na nguvu,\nMungu wa utukufu, tunakusujudia.\n\nAsubuhi na jioni, sifa zako\nZinapanda hadi mbinguni;\nWatakatifu wote wanakuabudu,\nWalio, na aliye, na atakayekuwapo milele.',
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
      'Lord, You alone are worthy of my whole heart. Before I ask for anything today, I choose to adore You simply for who You are: holy, faithful, and true. Receive my worship, in Jesus\' name, Amen.',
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
      'Mungu anaitwa BWANA aponyaye (Kutoka 15:26), na katika Maandiko yote huonyesha uangalifu Wake kwa wanaougua. Ingawa uponyaji si daima wa papo hapo au wa kimwili kama tunavyotarajia, Mungu anatuahidi kuwa yu pamoja nasi katika mateso yetu, na kwamba huviunganisha vitu vyote vifanye mema. Sala, imani, na jumuiya ya waumini ni sehemu ya njia Mungu anayoponya watu Wake.',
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
        'Yesu ni rafiki yangu, anayebeba huzuni zangu,\nNina fahari ya kwenda kwa Mungu kwa sala;\nAmani ninayoipoteza, maumivu ninayoyabeba,\nYote yangeepukwa kwa sala kwa Mungu wangu.\n\nYesu anajua udhaifu wangu,\nAnasikia kilio cha moyo wangu;\nNitupe kila dhiki miguuni Mwako,\nAmani Yako itawaka ndani yangu.',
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
      'Healer of body and soul, touch what medicine cannot reach and strengthen what illness has worn down. Be near in the waiting, and let Your peace guard this night. In Jesus\' name, Amen.',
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
      'Mungu ni ngao na makimbilio kwa wanaomwamini. Ulinzi Wake hauanishi daima kuwa chochote kibaya hakitatokea, bali kwamba Yeye yu pamoja nasi katika kila hatari, na kwamba makusudi Yake hayatashindwa. Tunaweza kuishi kwa ujasiri, kwa sababu maisha yetu yumo mikononi Mwake.',
    prayerEnglish:
      'Lord God, I ask for Your protection today — over my home, my family, my coming and going. Guard me from physical danger, from evil schemes, and from spiritual attack. Be my strong tower and my refuge. Help me not to live in fear, but in the confidence that my life is hidden in Christ. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Mungu, ninakuomba ulinzi Wako leo — juu ya nyumba yangu, familia yangu, kutoka na kurudi kwangu. Ninda mbali na hatari za kimwili, njama za uovu, na mashambulizi ya kiroho. Kuwa ngome yangu na makimbilio yangu. Nisaidie asiishi katika hofu, bali kwa uhakika kwamba maisha yangu yamefichwa katika Kristo. Kwa jina la Yesu, Amina.',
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
        'Mungu ni ngome yangu, nguvu isiyoshindwa,\nNi msaada wangu katika taabu na machafuko;\nAdui wa zamani anatafuta kunidhuru,\nLakini Bwana ananilinda kwa mkono wake.\n\nChini ya mabawa Yako nitakaa,\nUsiku na giza sitaogopa;\nWala taabu haitanikaribia nyumbani,\nMaana Bwana ni makimbilio yangu.',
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
      'Keeper of Israel, cover my going out and my coming in today. Hide my household under the shadow of Your wings and give me courage in place of fear. In Jesus\' name, Amen.',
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
      'Yesu alikuja kuwakomboa wafungwa. Ukombozi una maana ya uhuru kutoka kwenye kifungo — iwe ni uraibu, mifumo ya dhambi, ukandamizaji, au giza la kiroho. Nguvu ya Mungu ni kubwa kuliko kila mnyororo unaotushikilia, na katika Kristo tumepewa mamlaka ya kutembea katika uhuru. Ukombozi si tukio la mara moja tu, bali safari endelevu ya kutembea katika Roho.',
    prayerEnglish:
      'Lord Jesus, I cry out to You for deliverance from every bondage in my life. Break every chain that holds me back from walking fully in Your will. Set me free from sin, from fear, from harmful patterns, and from any spiritual oppression. I declare that greater is He that is in me than he that is in the world. Lead me into the freedom that is mine in Christ. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Yesu, ninalia kwa ajili ya ukombozi kutoka kwa kila kifungo katika maisha yangu. Vunja kila mnyororo unaonizuia kutembea kikamilifu katika mapenzi Yako. Niweke huru kutoka kwa dhambi, hofu, tabia za kudhuru, na ukandamizaji wowote wa kiroho. Natangaza kwamba mkubwa zaidi ni Yule aliye ndani yangu kuliko yule aliye ulimwenguni. Niongoze katika uhuru ulio wangu katika Kristo. Kwa jina la Yesu, Amina.',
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
        'Yesu amenifungua, minyororo imevunjwa,\nNimeokolewa kwa damu yake tukufu;\nSitashindwa tena, Bwana ndiye nguvu yangu,\nNatembea katika uhuru wake milele.\n\nKwa damu Yake tukufu nimekombolewa,\nMilango ya gereza imefunguliwa;\nTembea nami Bwana katika nuru Yako,\nUhuru Wako ni wa milele.',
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
      'Lord, You came to open prisons; I ask You to open mine. Loose every chain that binds me, and fill the empty places with Your Spirit so that the freedom lasts. In Jesus\' name, Amen.',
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
      'Bwana Mungu, ninavaa silaha kamili ya Mungu leo. Nasimama katika ukweli, haki, na imani. Nachukua ngao ya imani kuzima kila mshale wa moto wa adui. Natangaza kwamba hakuna silaha iliyoundwa dhidi yangu itakayofanikiwa. Nipe nguvu kusimama imara, kupinga shetani, na kutembea katika mamlaka niliyopewa katika Kristo Yesu. Kwa jina la Yesu, Amina.',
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
        'Simama imara kwa Yesu, mpiganaji wa msalaba,\nInua bendera yake tukufu juu mbinguni;\nKutoka ushindi hadi ushindi, yeye ataongoza jeshi,\nHadi kila adui atashindwa, na Kristo ndiye Bwana.\n\nNimevaa silaha za Mungu,\nNgao ya imani, chachu ya wokovu;\nNeno Lako ni upanga wa Roho,\nNitasimama imara hadi ushindi.',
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
      'Mighty God, I do not fight for victory today but from it. Clothe me in Your armour, guard my mind, and keep me standing when the battle rises. In the name of Jesus, Amen.',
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
        'Familia ya Mungu, umoja wa upendo,\nTunashirikiana katika imani na furaha;\nKila mmoja analeta nguvu zake tofauti,\nPamoja tunakaa katika neema ya Bwana.\n\nPamoja tunaomba, pamoja tunaimba,\nFuraha na taabu tunashirikiana;\nUpendo wa Kristo unatuunganisha,\nNyumbani kwetu Bwana anakaa.',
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
      'Father of every family, knit our hearts together in a love that outlasts our disagreements. Heal old wounds at our table and make our home a place where You are welcome. In Jesus\' name, Amen.',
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
      'Ndoa ni uhusiano wa agano ulioundwa na Mungu kuashiria upendo wa Kristo kwa kanisa Lake. Inawaita wanandoa wawili kujitoa, kuwa waaminifu, na kuheshimiana. Ndoa zote zinapitia nyakati za ugumu, lakini neema ya Mungu inatosha kuhuisha, kurejesha, na kuimarisha umoja kati ya mume na mke.',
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
        'Upendo wa kweli, unaotoka kwa Mungu,\nTunasali mbele ya kiti chako cha enzi;\nUwajaze wanandoa upendo usioisha,\nAmbapo wewe umeunganisha katika moyo mmoja.\n\nKristo uwe kiini cha ndoa yetu,\nUpendo Wako utawale mioyoni;\nMume na mke washirikiane kwa amani,\nNyumba yetu ikue mahali pa baraka.',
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
      'Lord, You joined us as one flesh; keep us from all that would pull us apart. Teach us to choose each other again today, with patience and kindness, as a picture of Your covenant love. In Jesus\' name, Amen.',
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
      'Watoto ni kipawa na amana kutoka kwa Mungu. Wazazi na walezi ni wasimamizi wa maisha ya watoto, wenye jukumu la kuwatunza kimwili, kihisia, na kiroho. Kuwaombea watoto ni mojawapo ya vitu vyenye nguvu zaidi mzazi anaweza kufanya, tukiamini kwamba mkono wa Mungu unaweza kuwaongoza na kuwalinda siku zote za maisha yao.',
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
        'Yesu ananipenda, hili ninajua,\nKwa maana Biblia inaniambia;\nWatoto wadogo ni wake Yesu,\nTu dhaifu, lakini yeye ni nguvu.\n\nYesu ananipenda, hata nikikosea,\nAnanikumbusha mimi ni mwana Wake;\nNitamsifu kwa moyo wa utoto,\nMaana ufalme wa Mungu ni wa watoto kama hao.',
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
      'Father, these children are Yours before they are mine. Guard their hearts and minds today, draw them to Yourself, and make me a faithful steward of the trust You have given me. In Jesus\' name, Amen.',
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
        'Bwana asifiwe, Mwenyezi, Mfalme wa uumbaji!\nRoho yangu imsifu, Yeye ni wokovu na afya yangu;\nNinyi mliosikia, karibuni hekalu Lake,\nNjiungeni nami kwa ibada ya shangwe!\n\nBwana asifiwe, anayebariki kazi yako na kulinda wewe;\nWema Wake na huruma zake hufika kila siku;\nTafakari upya anaweza nini Mwenyezi,\nKama kwa upendo Wake anakufanya rafiki.',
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
      'Jehovah Jireh, You have never failed to feed Your children. Provide for today\'s need, give me wisdom for tomorrow\'s, and free my heart from the fear of want. In Jesus\' name, Amen.',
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
    kiswahiliExplanation:
      'Kazi ni zawadi kutoka kwa Mungu, na tunamtukuza tunapoiletea bidii, uaminifu, na uadilifu katika kazi zetu za kila siku. Iwe unafanya kazi ofisini, shambani, nyumbani, au sokoni, kila kazi iliyochezwa kwa moyo wa kumtumikia Mungu ni ibada. Mlete Bwana wasiwasi wa biashara yako, wenzako wa kazi, na matamanio yako mbele Yake katika sala.',
    prayerEnglish:
      'Lord God, I commit my work and business to You today. Give me wisdom to make good decisions. Help me to work with integrity, diligence, and excellence. Guard me from dishonesty and from shortcuts that dishonour You. Provide for my needs through the work of my hands, and use my work as a way to bless others. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Mungu, nakuamini kazi na biashara yangu leo. Nipe hekima ya kufanya maamuzi mazuri. Nisaidie kufanya kazi kwa uaminifu, bidii, na ubora. Ninda mbali na udanganyifu na mikato ya njia inayokukera. Nitosheshe kupitia kazi ya mikono yangu, na utumie kazi yangu kama njia ya kubariki wengine. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Take My Life and Let It Be',
      author: 'Frances Ridley Havergal',
      year: 1874,
      source: 'Public domain, published 1874',
      lyrics:
        'Take my life, and let it be\nConsecrated, Lord, to Thee;\nTake my moments and my days,\nLet them flow in ceaseless praise.\n\nTake my hands, and let them move\nAt the impulse of Thy love;\nTake my feet, and let them be\nSwift and beautiful for Thee.',
    },
    hymnKiswahili: {
      title: 'Chukua Maisha Yangu',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      // TODO: native review — 'yatengwe' (set apart) renders 'consecrated'; verify natural flow with a native Kiswahili speaker
      lyrics:
        'Chukua maisha yangu, yawekwe wakfu kwako, Bwana;\nKwa utukufu wako, Bwana;\nChukua saa zangu na siku zangu,\nZitiririke katika sifa zisizokoma.\n\nChukua mikono yangu, isogeze\nKwa msukumo wa upendo Wako;\nChukua miguu yangu, iwe\nYa haraka na ya kupendeza kwako.',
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
      'Lord, whatever my hands find to do today, let me do it heartily as unto You. Establish the work of my hands and keep my dealings honest. In Jesus\' name, Amen.',
    extendedPrayer:
      'Lord God, maker of heaven and earth, before whom every labour and every ledger lies open, I bring You my work today. Your Word says, "Whatsoever ye do, do it heartily, as to the Lord, and not unto men." Whatever my hands find to do this day — the emails, the meetings, the soil, the sales, the endless small tasks — I set it before You as an offering. Establish the work of my hands, O God, and let it stand.\n\nGive me wisdom, Father, for every decision this work requires. You have promised, "Commit thy works unto the LORD, and thy thoughts shall be established." So I commit to You the deals I am negotiating, the people I must hire or release, the prices I must set, and the plans I have made for tomorrow. Where my judgement is clouded by pressure or fear of lack, speak clarity into my mind. Order my steps, and keep me from both rashness and paralysis.\n\nGuard my integrity, Lord. Let me never gain by deceit what I could not gain honestly. When a shortcut offers itself — the padded invoice, the hidden defect, the promised hour not worked, the tax left unpaid — give me the courage to walk the longer honest road. Let my yes be yes and my no be no. May those who do business with me find that my word can be trusted, and may they come to ask why.\n\nProvide for me and for those who depend on me through the work of my hands. You fed Elijah by the brook and multiplied the widow\'s oil; You notice sparrows and count hairs. I do not ask for riches, but for daily bread with dignity, margins enough for generosity, and freedom from the terror of want. Where this season is lean, teach me contentment; where it is plentiful, guard me from greed.\n\nBless the people connected to my work — the colleagues who frustrate me and the ones who carry me, the clients and customers, the employees whose livelihoods are tied to my decisions. Let me treat each one as a soul for whom Christ died, never a mere resource. Make this workplace, this market, this business a place where Your kingdom comes quietly into ordinary days.\n\nAnd teach me to rest, Lord, for You rested, and You built rest into the rhythm of creation. I do not live by my labour but by Your grace. Keep my ambition from eating my worship, my family, and my health. Receive this week\'s work as worship, and on the last day, may I hear, "Well done, thou good and faithful servant." In Jesus\' name, Amen.',
    reflectionQuestion: 'How would your approach to your work change if you consciously did it as an act of worship to God?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Havergal, 1874). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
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
    kiswahiliExplanation:
      'Huzuni ni jibu la kibinadamu na la kweli kwa msiba. Maandiko hayatudai tujionyeshe kuwa tuko vizuri wakati hatuko. Hata Yesu mwenyewe alilia kwenye kaburi la Lazaro. Mungu huwakaribia zaidi wale wenye moyo uliovunjika, na katika huzuni yetu ya kina uwepo Wake ndio faraja na nguvu zetu. Huzuni si ishara ya imani dhaifu — ni ishara ya upendo.',
    prayerEnglish:
      'Heavenly Father, I am broken. The weight of this loss is more than I can carry alone. I bring my grief to You, knowing You are near to the broken-hearted. Hold me in this pain. Help me not to grieve as those who have no hope, but to trust that You hold the ones I love. Give me strength to face each day, comfort in the night, and hope for the future. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Baba wa mbinguni, nimevunjika. Mzigo wa msiba huu ni zaidi ya niwezalo kubeba peke yangu. Ninaleta huzuni yangu kwako, nikijua kwamba uko karibu na wale wenye moyo uliovunjika. Nishike katika maumivu haya. Nisaidie kutohuzunika kama wale wasio na tumaini, bali kuamini kwamba unawashika wale ninawaopenda. Nipe nguvu za kukabiliana na kila siku, faraja usiku, na tumaini la siku zijazo. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Abide With Me',
      author: 'Henry Francis Lyte',
      year: 1847,
      source: 'Public domain, written by Lyte in 1847; published posthumously 1848',
      lyrics:
        'Abide with me; fast falls the eventide;\nThe darkness deepens; Lord, with me abide;\nWhen other helpers fail and comforts flee,\nHelp of the helpless, oh, abide with me!\n\nSwift to its close ebbs out life\'s little day;\nEarth\'s joys grow dim, its glories pass away;\nChange and decay in all around I see;\nO Thou who changest not, abide with me.',
    },
    hymnKiswahili: {
      title: 'Kaa Nami Bwana',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Kaa nami Bwana, jioni inakuja haraka,\nGiza linakua; Bwana, kaa nami;\nWasaidizi wengine wanapungukia, faraja zinaisha,\nMsaada wa wasio na msaada, kaa nami!\n\nSiku ya maisha inafifika kwa haraka;\nFuraha za dunia zinapungua, utukufu wake unaondoka;\nMabadiliko na kuoza kwa kila kitu naona;\nWewe usiyebadilika, kaa nami!',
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
      'God of all comfort, sit with me in this loss where words cannot reach. Hold what I cannot carry, and let me grieve with hope, for You have defeated death. In Jesus\' name, Amen.',
    extendedPrayer:
      'Father of mercies and God of all comfort, I come to You with empty hands and a heavy heart. You have promised to be near to those who are of a broken heart, and You have never once broken that promise. So I come, not with tidy words, but with the ache itself, and I lay it at Your feet.\n\nLord, You wept at the tomb of Your friend, though You knew the ending of the story. That tears me apart and holds me together at once: You know what this feels like. You are not a God who watches grief from a distance. Into Your hands I bring the one I have lost — every memory, every laugh, every unfinished conversation, every goodbye I did not get to say.\n\nI will not pretend before You. Like the psalmists, I will pour out my complaint. Some days the sorrow is a wave; some days it is a fog that will not lift; some days it ambushes me in a song or a smell. You are not offended by my honesty. Take this lament and make it a prayer, for You receive even our groanings.\n\nBut let me not grieve as those who have no hope. The same Lord who said "Lazarus, come forth" has defeated death, and those who sleep in Him will rise. Until that morning, hold the one I love in the light of Your presence, where there is fullness of joy.\n\nGive me grace for the smallest things — the getting up, the eating, the answering of kind questions, the facing of the empty chair. Send friends who will sit silently and wisely, who will not rush my healing. Guard me from both despair and from pretending. When the nights are longest, be my song in the night; when the mornings come gray, be my new mercy.\n\nAnd in Your time, restore my joy — not the old joy, which knew nothing of this, but a deeper one, that carries the wound and still knows how to give thanks. Until then, abide with me. Fast falls the eventide; abide with me. In Jesus\' name, Amen.',
    reflectionQuestion: 'What loss are you carrying today, and are you willing to bring it honestly before God in prayer?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Lyte, 1847). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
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
    kiswahiliExplanation:
      'Hofu ni mojawapo ya vipengele vya kawaida vya maisha ya binadamu, na Mungu anazungumza nacho mara nyingi zaidi kuliko hisia nyingine yoyote katika Maandiko. Amri Yake inayojirudia zaidi ni "Usiogope." Hii si kwa sababu hofu ni aibu, bali kwa sababu Mungu anataka tujue kwamba uwepo Wake huifanya ujasiri kuwezekana. Hofu na wasiwasi vinaweza kuletwa kwa Mungu na kubadilishwa na amani Yake.',
    prayerEnglish:
      'Lord God, I confess that I am afraid. I bring this fear to You and ask You to replace it with Your perfect peace. You have not given me a spirit of fear, but of power, of love, and of a sound mind. Help me to cast all my anxiety on You, knowing that You care for me. Guard my mind and my heart in Christ Jesus. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Mungu, nakiri kwamba ninaogopa. Ninaleta hofu hii kwako na kukuomba uibadilishe kwa amani yako kamili. Hukunitolea roho ya woga, bali ya nguvu, ya upendo, na ya akili timamu. Nisaidie kutupa wasiwasi wangu wote kwako, nikijua kwamba unanijali. Linda akili na moyo wangu katika Kristo Yesu. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Be Still, My Soul',
      author: 'Katharina A. von Schlegel (translated by Jane Laurie Borthwick, 1855)',
      year: 1752,
      source: 'Public domain, German original published 1752; English translation 1855',
      lyrics:
        'Be still, my soul: the Lord is on thy side;\nBear patiently the cross of grief or pain;\nLeave to thy God to order and provide;\nIn every change He faithful will remain.\n\nBe still, my soul: thy God doth undertake\nTo guide the future as He has the past;\nThy hope, thy confidence, let nothing shake;\nAll now mysterious shall be bright at last.',
    },
    hymnKiswahili: {
      title: 'Utulie, Roho Yangu',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Utulie, roho yangu, Bwana yuko upande wako,\nVumilia kwa subira msalaba wa huzuni;\nMwaache Mungu wako kupanga na kutoa;\nKatika kila mabadiliko yeye atakuwa mwaminifu.\n\nUtulie, roho yangu, Mungu wako amejitolea\nKukuongoza siku zijazo kama alivyokua zamani;\nTumaini lako na uaminifu, usikuvurugwe na chochote;\nYote yenye siri sasa yatakuwa na mwangaza mwishowe.',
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
      'Father, You have not given me a spirit of fear. I hand You the anxious thoughts circling my mind and ask for the peace that guards hearts in Christ Jesus. In Jesus\' name, Amen.',
    extendedPrayer:
      'Sovereign Lord, Your Word comes to me again this day with the command that outnumbers every other: "Fear thou not; for I am with thee: be not dismayed; for I am thy God." I confess that I am afraid. I name my fears before You now — the ones I speak of and the ones I have never said aloud. You have not given me a spirit of fear, but of power, and of love, and of a sound mind. I refuse to live from the spirit of fear any longer.\n\nYou promise to strengthen me, to help me, to uphold me with the right hand of Your righteousness. So I bring You the anxious thoughts that circle my mind like birds that will not land: the future I cannot see, the outcomes I cannot control, the people whose opinions I cannot command. I cast all my care upon You, for You care for me. Take what I cannot carry.\n\nGuard the gates of my mind. When fear knocks, let Your Word answer. When my imagination builds disasters at midnight, remind me that the same God who kept Daniel in the lions\' den and Peter in the prison keeps me. Feed my thoughts with truth and starve them of what only feeds anxiety — the endless scrolling, the borrowed troubles, the what-ifs without a single promise of Yours in them.\n\nGive me peace that passes understanding to garrison my heart and my thoughts in Christ Jesus. Let it guard my sleep tonight and my waking tomorrow. Where fear has made me small — silent when I should speak, still when I should move, absent where I should be present — give me courage to obey You one step at a time. Courage is not the absence of fear but the fear that trusts You anyway.\n\nLord, I entrust to You the specific situations I have named. You have never been early, never been late, and never been absent. Do what only You can do in them, and while You work, teach my soul to be still and know that You are God. Not my strength, not my foresight, not my stockpiles — You are my refuge and my very present help in trouble.\n\nAnd when the morning comes, let me rise with a sound mind and a steady heart, knowing that my times are in Your hands. Be Thou my vision, my courage, and my rest, now and until the day I see You face to face and fear is finally and forever gone. In Jesus\' name, Amen.',
    reflectionQuestion: 'What specific fear are you holding onto that you have not yet truly surrendered to God?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Schlegel 1752; Borthwick translation 1855). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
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
    kiswahiliExplanation:
      'Msamaha ni mojawapo ya amri ngumu zaidi na pia muhimu zaidi katika Maandiko. Haimaanishi kudai kwamba maumivu hayakutokea au kwamba dhuluma ilikuwa sahihi. Badala yake, humaanishi kuachilia haki ya kulipiza kisasi na kumwachia Mungu hukumu. Msamaha ni kitendo cha mapenzi, mara nyingi muda mrefu kabla ya kuwa hisia, na humweka huru anayesamehe kadiri ya msamaha anayopewa.',
    prayerEnglish:
      'Lord Jesus, I choose to forgive those who have hurt me. I do not minimise the pain, but I release it to You. I ask for the grace to forgive as You have forgiven me — fully, freely, and without condition. Remove bitterness from my heart and replace it with Your compassion. Help me to live free from resentment. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Yesu, ninachagua kusamehe wale walioniumiza. Sipunguzi maumivu, lakini nayaacha kwako. Nakuomba neema ya kusamehe kama Unavyonisamehe — kikamilifu, kwa uhuru, na bila masharti. Ondoa uchungu moyoni mwangu na ubadilishe kwa huruma yako. Nisaidie kuishi huru kutoka kwa chuki. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Rock of Ages',
      author: 'Augustus M. Toplady',
      year: 1776,
      source: 'Public domain, published in The Gospel Magazine, 1776',
      lyrics:
        'Rock of Ages, cleft for me,\nLet me hide myself in Thee;\nLet the water and the blood,\nFrom Thy wounded side which flowed,\nBe of sin the double cure,\nSave from wrath and make me pure.\n\nNot the labors of my hands\nCan fulfill Thy law\'s demands;\nCould my zeal no respite know,\nCould my tears forever flow,\nAll for sin could not atone;\nThou must save, and Thou alone.',
    },
    hymnKiswahili: {
      title: 'Mwamba wa Milele',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Mwamba wa milele, uliopasuka kwa ajili yangu,\nNiachie nijificha ndani Yako;\nMaji na damu kutoka upande wako ulioumia,\nIwe dawa mbili ya dhambi zangu,\nNiokoe na ghadhabu na unitakase.\n\nSi kazi za mikono yangu\nZinazoweza kutimiza maombi ya Sheria Yako;\nBidii yangu isipumzike, machozi yangu yatiririke milele,\nVyote havitoshi kufidia dhambi;\nWewe pekee unaokoa, Wewe pekee.',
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
      'Lord, You forgave me a debt I could never pay. By that same grace I release the one who owes me, and I ask You to heal us both. In Jesus\' name, Amen.',
    extendedPrayer:
      'Lord Jesus, who from the cross prayed for the very ones crucifying You — "Father, forgive them" — I come to the hardest command You ever gave. You said that if I do not forgive men their trespasses, neither will my Father forgive mine. So today, by an act of my will, I bring before You the person who hurt me, and I say their name into Your listening silence.\n\nYou know what they did, Lord. You watched it happen. I will not pretend it was small: it wounded me, it changed me, and it still echoes in nights I cannot sleep. You never asked me to call evil good. So I will not minimise the pain; I will simply stop carrying it alone. I lay the whole weight of it — the memory, the loss, the anger — down at the foot of Your cross.\n\nAnd now, with Your grace holding me up, I choose to forgive. I release them from the debt they owe me. I give up my right to revenge, my right to make them pay, my right to keep the account open. Vengeance belongs to You, and You repay justly; I hand the case over, and I close the ledger. This is not a feeling yet; some days it will need to be chosen again. Give me grace to sign this release every morning until my heart catches up with my will.\n\nHeal my memory, Lord. Where the wound replays itself, touch it with Your mercy. Pull up the root of bitterness before it grows and defiles many. Where I have rehearsed their offense like a litany, let me rehearse instead how much You forgave me — the ten thousand talents against my few pence. Make my astonishment at Your mercy bigger than my memory of their wrong.\n\nNow help me obey You further: bless them, Lord. Do for them what I would want done for me. Give them repentance if they need it, and peace whether or not they ever ask my pardon. Not for their sake only, but for mine — because You said that loving my enemies makes me a child of my Father in heaven.\n\nAnd set me free, Jesus. Free from resentment that eats its container, free from becoming a lesser, harder person because of what someone did to me. Fill the space where bitterness lived with Your compassion. If reconciliation is possible and wise, show me the way; if it is not, guard my heart from both hatred and guilt. Let my forgiveness cost what it costs and be as extravagant as Yours was for me. In Your name, Amen.',
    reflectionQuestion: 'Is there someone you are withholding forgiveness from today, and what would it take to release that burden to God?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Toplady, 1776). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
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
    kiswahiliExplanation:
      'Toba ni zaidi ya kujihisi majuto — ni kugeuka kutoka dhambini na kuelekea kwa Mungu. Maandiko yanatuhakikishia kwamba Mungu ni mwaminifu na mwenye haki kusamehe tunapomjia kwa kukiri kweli. Hakuna dhambi kubwa mno isiyoweza kufunikwa na damu ya Kristo. Mungu haikatai moyo uliovunjika na ulionyenyea; unakaribishwa.',
    prayerEnglish:
      'Heavenly Father, I come before You with a repentant heart. I confess my sins to You — I have fallen short, I have chosen my own way, and I am sorry. Thank You that Your faithfulness and mercy are greater than my failure. I receive Your forgiveness. Help me to turn from sin and walk in the new life You have given me. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Baba wa mbinguni, nakuja mbele Yako na moyo wa toba. Nakiri dhambi zangu kwako — nimekosea, nimechagua njia yangu mwenyewe, na ninajuta. Asante kwa uaminifu na huruma yako ambayo ni kubwa zaidi ya kushindwa kwangu. Ninaipokea msamaha wako. Nisaidie kuacha dhambi na kutembea katika maisha mapya uliyonipa. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Come, Thou Fount of Every Blessing',
      author: 'Robert Robinson',
      year: 1757,
      source: 'Public domain, written 1757; published 1759',
      lyrics:
        'Come, Thou Fount of every blessing,\nTune my heart to sing Thy grace;\nStreams of mercy, never ceasing,\nCall for songs of loudest praise.\n\nHere I raise mine Ebenezer;\nHither by Thy help I\'m come;\nAnd I hope, by Thy good pleasure,\nSafely to arrive at home.',
    },
    hymnKiswahili: {
      title: 'Chanzo cha Kila Baraka',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        // TODO: native review — 'jabali langu la shukrani': 'Ebenezer' is a proper noun (stone of help, 1 Sam 7:12) and 'jabali' (crag/rock) loses the theological meaning; decide whether to keep the paraphrase or transliterate 'Ebenezer'
        'Njoo, Chanzo cha kila baraka,\nUratibu moyo wangu kuimba neema Yako;\nMito ya rehema isiyokoma,\nInaitia nyimbo za sifa kuu.\n\nHapa nainua jabali langu la shukrani;\nHadi hapa nimewasili kwa msaada Wako;\nNatumaini, kwa radhi Yako,\nKufika salama nyumbani.',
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
      'Merciful Father, I name my sin before You without excuse. Wash me in the blood of Jesus, turn my feet from the old path, and restore to me the joy of Your salvation. In Jesus\' name, Amen.',
    extendedPrayer:
      'God of mercy, You are faithful and just to forgive us our sins and to cleanse us from all unrighteousness. I come before You with a heart that is done hiding. Like the prodigal, I have taken my inheritance and gone to a far country, and like him, I have come to myself. I rise and come to my Father — not because I am worthy, but because You are.\n\nI confess my sins to You, specifically and without excuse. I name them, Lord — the things done and the things left undone, the words spoken and the words swallowed, the secret compromises, the pride dressed up as wisdom, the idols I have fed while Your altar grew cold. I have chosen my own way. Against You, You only, have I sinned. I am sorry, not only for the consequences but for the offense itself.\n\nThank You that Your mercy is greater than my failure. The blood of Jesus Christ Your Son cleanses me from all sin — not some, not most, all. You do not despise a broken and contrite heart; You have said the sacrifices of God are a broken spirit. So receive this brokenness, and do not leave me in it.\n\nNow, Lord, do in me what repentance means: turn me. Deliver me not only from the guilt of sin but from its power. Where my fall follows a pattern, expose the doorway — the hours, the places, the company, the small concessions that always precede the fall. Give me a hatred for what You hate and a love for what You love. Put off the old man; put on the new. Where I cannot walk alone, give me brothers and sisters, an honest confession, and the prayers of the church.\n\nRestore to me the joy of Your salvation, as David prayed, and uphold me with Your free Spirit. Let this be a time of refreshing from the presence of the Lord, as You promised through Your apostles. Let my testimony be like Peter\'s — the one who denied You thrice, restored, and made to feed Your sheep. My failure is not the end of my story; Your grace is.\n\nHere I raise my Ebenezer: hither by Your help I have come. Write over today\'s confession "absolved", blot out my transgressions according to the multitude of Your tender mercies, and make me a new creation in Christ Jesus. From this hour, help me keep short accounts with You, confessing quickly, turning fully, and walking in newness of life until the day I am finally like Him. In Jesus\' name, Amen.',
    reflectionQuestion: 'What specific area of your life is the Holy Spirit prompting you to bring before God in repentance today?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Robinson, 1757). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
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
    kiswahiliExplanation:
      'Mungu anawahidi wale wanaomtafuta kwa moyo wa uaminifu. Mwongozo wake hujia kupitia Maandiko, kupitia sala, kupitia ushauri wa waumini waliokomaa, na kupitia hali za maisha. Hatuhitaji kujua kila kitu kabla ya kufanya hatua inayofuata — tunahitaji kumtegemea tu Yeye anayejua kila kitu. Hekima ya kweli huanza kumwamini Mungu kwa moyo wote na kumwacha atupe njia zetu zote.',
    prayerEnglish:
      'Lord God, I need Your guidance. I do not know which way to turn. Give me Your wisdom as You have promised. Speak to me through Your Word, through prayer, and through godly counsel. Close every door that is not Your will and open the ones You have prepared for me. Help me to hear Your voice clearly and to obey what You show me. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Mungu, ninahitaji mwongozo wako. Sijui njia ya kuelekea. Nipe hekima yako kama unavyoahidi. Nongea nami kupitia Neno lako, sala, na ushauri wa watu wema wa Mungu. Funga kila mlango ambao si mapenzi yako na ufungue wale ulioniandalia. Nisaidie kusikia sauti yako wazi na kutii unachonionyesha. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Lead, Kindly Light',
      author: 'John Henry Newman',
      year: 1833,
      source: 'Public domain, written 1833; published 1834 in the British Magazine',
      lyrics:
        'Lead, Kindly Light, amid the encircling gloom,\nLead Thou me on;\nThe night is dark, and I am far from home;\nLead Thou me on.\nKeep Thou my feet; I do not ask to see\nThe distant scene; one step enough for me.\n\nI was not ever thus, nor pray\'d that Thou\nShouldst lead me on;\nI loved to choose and see my path; but now\nLead Thou me on.',
    },
    hymnKiswahili: {
      title: 'Ongoza Nuru Yangu',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Ongoza, Nuru Nzuri, katika giza linalozingira,\nNiongoze mimi;\nUsiku ni mweusi, niko mbali na nyumbani;\nNiongoze mimi.\nLinda nyayo zangu; siombi kuona\nUmbali wa mbali; hatua moja inatosha kwangu.\n\nSikuwahi kuwa hivyo daima, wala kusali\nUtiongoze;\nNilipenda kuchagua na kuona njia yangu; lakini sasa\nNiongoze mimi.',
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
      'Father of lights, I do not need to see the distant scene, only the next step. Give me wisdom generously as You promised, and the courage to obey what You show me. In Jesus\' name, Amen.',
    extendedPrayer:
      'Father of lights, with whom there is no variableness nor shadow of turning, I come to You because I need what You alone can give: wisdom. The decisions before me are bigger than my understanding. I have made plans in my own strength before, and I have seen where my own understanding leads. Today I choose the better way: I trust in the LORD with all my heart, and I refuse to lean on my own understanding.\n\nYou have promised that if any of Your children lacks wisdom, they may ask of You, and You give to all men liberally and upbraideth not. What an invitation! You do not scold me for not knowing; You invite me to ask. So I ask, Lord — not for a whisper of direction, but for the generous, abundant wisdom You delight to give. For this decision, for this season, for this crossroads: give me wisdom from above, pure, peaceable, gentle, easy to be entreated.\n\nSpeak to me through Your Word. As I read Scripture, make verses stand out like lights along a dark road. Speak through the counsel of godly men and women who know You and know me — and give me the humility to actually listen to them, even when their counsel crosses my preference. Speak through the open and closed doors of providence, and give me the discernment to tell Your closing a door from my own fear of walking through one.\n\nLord, close every door that is not Your will, no matter how attractive it looks, and open the ones You have prepared for me, no matter how unlikely they seem. I would rather be shut out of a hundred good opportunities than squeeze my way into the one place You have not prepared for me. Keep me from the counterfeit peace of the easy path and the counterfeit storm of the God-given path; teach me to tell the difference between an open door of Your making and one I have forced with my own hand.\n\nGive me the courage of obedience. When You show me the next step, let me take it promptly and fully — for delayed obedience is partial disobedience, and partial disobedience is still disobedience. If the next step is only one step, let that be enough; You have never promised to show me the distant scene, only to keep my feet. One step is enough for me, because the step is Yours.\n\nI entrust to You not only this decision but all the years it will shape. You see the end from the beginning, and Your plans for me are of peace and not of evil, to give me an expected end. So I will acknowledge You in all my ways, and I will trust You to direct my paths. Order my steps in Your word, and let any orderings of mine bow to Yours. In the name of Jesus, the Wisdom of God, Amen.',
    reflectionQuestion: 'What decision are you facing right now that you need to bring fully before God, seeking His wisdom rather than your own?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Newman, 1833). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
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
    kiswahiliExplanation:
      'Mungu huwaandama watu wake katika kila safari. Maandiko yamejaa hadithi za Mungu kuwaandama watu wake jangwani, baharini, na katika nchi za kigeni. Unaposafiri, unaweza kumtumaini Yule Mungu anayeongoza njia yako — kwani Yeye tayari yupo mwishoni mwa safari yako. Sala kabla ya safari ni tamko la kwamba usalama wetu uko mikononi Mwake.',
    prayerEnglish:
      'Lord God, as I prepare for this journey, I commit my way into Your hands. Go before me and prepare the way. Protect me and all who travel with me from accidents and danger. Give safe arrival to those I love. May I be a blessing wherever I go, and may Your presence be with me throughout this journey. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Mungu, ninapojitayarisha kwa safari hii, namkabidhi njia yangu mikononi Mwako. Tangulia mbele yangu na utengeneze njia. Ninda mimi na wote wanaosafiri nami mbali na ajali na hatari. Wafikishe salama wale ninaoWapenda. Niwe baraka popote niendapo, na uwepo Wako uwe nami katika safari yote. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Guide Me, O Thou Great Redeemer',
      author: 'William Williams; English translation by Peter Williams',
      year: 1745,
      source: 'Public domain, Welsh original published 1745; English translation published 1771',
      lyrics:
        'Guide me, O Thou great Redeemer,\nPilgrim through this barren land;\nI am weak, but Thou art mighty;\nHold me with Thy powerful hand.\nBread of heaven, Bread of heaven,\nFeed me till I want no more;\nFeed me till I want no more.\n\nOpen now the crystal fountain,\nWhence the healing stream doth flow;\nLet the fiery, cloudy pillar\nLead me all my journey through.\nStrong Deliverer, strong Deliverer,\nBe Thou still my Strength and Shield;\nBe Thou still my Strength and Shield.',
    },
    hymnKiswahili: {
      title: 'Niongoze, Mkombozi Mkuu',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Niongoze, Ee Mkombozi Mkuu,\nMsafiri katika nchi hii ya ukame;\nMimi ni dhaifu, lakini Wewe ni mwenye nguvu;\nNishike kwa mkono Wako wa nguvu.\nChakula cha mbinguni, Chakula cha mbinguni,\nNilishe hadi sitahitaji zaidi;\nNilishe hadi sitahitaji zaidi.\n\nFungua sasa chemchemi ya kioo,\nAmbako mkondo wa uponyaji unatoka;\nNguzo ya moto na wingu niongoze\nKatika safari yangu yote.\nMkombozi Mwenye Nguvu, Mkombozi Mwenye Nguvu,\nWewe uwe Nguvu na Ngao yangu;\nWewe uwe Nguvu na Ngao yangu.',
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
      'Lord, You never slumber nor sleep; watch over every mile of this journey. Go before me, keep those travelling with me, and bring us home with thanksgiving. In Jesus\' name, Amen.',
    extendedPrayer:
      'Lord God, my help and my keeper, before I take the first step of this journey I pause to commit the whole of it to You. You are the God who neither slumbers nor sleeps, and the guardian of every going out and coming in. I will not lift my foot over the threshold of this day\'s travel without first placing the road itself into Your hands.\n\nGo before me, Lord. You have promised that the LORD, He it is that doth go before thee; He will be with thee, He will not fail thee, neither forsake thee. So travel ahead of me — to the stations and stops I have planned, and to the ones I have not planned. Prepare the people I will meet, the delays I will face, and the details I have forgotten. Where I cannot see, You already are.\n\nPreserve me and all who travel with me. Keep every vehicle, every vessel, every road and rail and runway within Your watch. Rebuke accidents and danger far from us, guard the drivers and pilots and all who carry us, and give alertness and wisdom to every hand on every wheel. Uphold the loved ones I leave at home and the loved ones I travel toward, and bring us all together again in Your time with joy.\n\nBe my provision along the way, Bread of heaven. Feed me with the bread that endures, and let the crystal fountain of Your grace flow where I am thirsty. Let the fiery, cloudy pillar of Your presence lead me through every barren stretch of this journey, and be You still my strength and shield when the way is long and the hours are heavy.\n\nMake me a blessing wherever I go. Set a guard over my mouth and my temper among strangers; let me be patient in queues, kind to the anxious, generous to the one who serves me, and bold to speak a good word for You when You open the door. Where I am tempted to grumble about delays, remind me that even the waiting is part of the way You have ordered; teach me to travel like a pilgrim, not merely a passenger.\n\nAnd when the journey is done, Lord, and I arrive where You are sending me, put a song of thanksgiving in my mouth. I will acknowledge Your protection, testify to Your faithfulness, and give You the glory for every safe mile. The Lord shall preserve my going out and my coming in, from this time forth, and even for evermore. In Jesus\' name, Amen.',
    reflectionQuestion: 'As you travel, how can you be intentional about carrying God\'s presence into the places you visit?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Williams, 1745; English trans. Peter Williams, 1771). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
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
    kiswahiliExplanation:
      'Amani anayotoa Mungu si kukosekana kwa shida, bali utulivu wa ndani ulio imara katika wema Wake hata katikati ya shida. Yesu aliwaachia wanafunzi wake amani yake mwenyewe — amani ambayo dunia haiwezi kuitengeneza wala kuichukua. Amani hii huja kupitia sala, kupitia kuwachilia wasiwasi wetu kwa Mungu, na kupitia kuishikilia akili yetu kwake.',
    prayerEnglish:
      'Lord Jesus, I receive the peace that You have promised. I lay down my worries, my fears, and my troubled thoughts at Your feet. Guard my mind and heart with Your peace that is beyond all human understanding. Where there is conflict, let me be a peacemaker. Where there is inner turmoil, speak Your word of peace over my soul. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Yesu, ninaipokea amani uliyoahidi. Naweka chini wasiwasi wangu, hofu zangu, na mawazo yangu ya wasiwasi miguuni Mwako. Linda akili na moyo wangu kwa amani yako inayopita ufahamu wote wa kibinadamu. Mahali ambapo kuna mgongano, niwe mfanya amani. Mahali ambapo kuna msongo wa ndani, sema neno lako la amani juu ya nafsi yangu. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'It Is Well With My Soul',
      author: 'Horatio G. Spafford',
      year: 1876,
      source: 'Public domain, text written 1873; first published 1876 in Gospel Hymns No. 2',
      lyrics:
        'When peace, like a river, attendeth my way,\nWhen sorrows like sea billows roll;\nWhatever my lot, Thou hast taught me to say,\nIt is well, it is well with my soul.\n\nMy sin—oh, the bliss of this glorious thought!—\nMy sin, not in part but the whole,\nIs nailed to the cross, and I bear it no more,\nPraise the Lord, praise the Lord, O my soul!',
    },
    hymnKiswahili: {
      title: 'Roho Yangu Iko Sawa',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Wakati amani, kama mto, inaandamana na njia yangu,\nWakati huzuni kama mawimbi ya bahari zinavyopiga;\nLolote hali yangu, umenifundisha kusema,\nIko sawa, iko sawa na roho yangu.\n\nDhambi yangu — heri ya wazo hili tukufu! —\nDhambi yangu, si kwa sehemu bali yote,\nImesulubiwa msalabani, na sichukui tena,\nSifa kwa Bwana, sifa kwa Bwana, ee roho yangu!',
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
      'Jesus, my peace, quiet the storm inside me today. I trade my worries for Your promise, and I keep my mind stayed on You. In Your name, Amen.',
    extendedPrayer:
      'Lord Jesus, before I ask You for anything else, I thank You for the legacy You left with Your own hands: Peace I leave with you, my peace I give unto you. Not as the world giveth. The world gives peace that is borrowed, circumstantial, and quickly repossessed; the peace You give is Your own, purchased with Your blood, and no thief can carry it away. So I come to receive today what You have already given.\n\nI lay down my worries, my fears, and my troubled thoughts at Your feet — all of them, not just the ones it is respectable to mention. The fears about my future and my family, the rehearsals of old conversations, the imagined catastrophes that play in the small hours, the weight I carry in my body and cannot name. You have said, Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. So I make them known. I hand You the whole of it, and I refuse to take it back from Your hands when I rise from my knees.\n\nGuard my mind and heart with Your peace that passeth all understanding. Stand sentry at the gates of my thoughts, that no anxiety may pass in without Your leave. When the billows roll — and they will roll — let the river of Your peace run deeper than the sea of my trouble. Whatever my lot, You have taught me to say, and I say it now by faith: it is well, it is well with my soul.\n\nFor every turmoil in me that has a root in sin, I come to the cross: my sin, not in part but the whole, is nailed there, and I bear it no more. Forgive what is unforgiven, settle what is unsettled, and quiet what no circumstance can quiet. Thou wilt keep him in perfect peace, whose mind is stayed on Thee, because he trusteth in Thee — so I stay my mind on You, and I trust You with what I cannot fix.\n\nMake me a peacemaker wherever You place me. Where there is conflict, let me not carry fire to the fight but water. Give me words that turn away wrath, the courage to seek forgiveness, the grace to grant it quickly, and the humility to be the first to lay down a weapon. Let my home, my work, and my church be measurably quieter places because I was in them today.\n\nAnd at the end of this day, Lord, when I cannot sleep for thinking, garrison my heart. Let Your peace, which keeps hearts and minds through Christ Jesus, keep mine through the night watch. I will not be afraid, neither will I let my heart be troubled, because the God of peace Himself is with me. In the name of Jesus, my peace, Amen.',
    reflectionQuestion: 'What worry are you carrying right now that you have not yet truly surrendered to God in exchange for His peace?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Spafford, 1873; published 1876). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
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
    kiswahiliExplanation:
      'Wokovu ni zawadi kubwa kabisa ambayo Mungu amewahi kutoa — kuwakomboa wanadamu waliovunjika kutoka dhambini na matokeo yake kupitia maisha, kifo, na ufufuo wa Yesu Kristo. Hupokelewa kwa imani, wala hautimizwi kwa matendo. Hakuna aliye mbali mno asiyeokoka, wala hakuna dhambi kubwa mno isiyoweza kufunikwa na neema ya Mungu.',
    prayerEnglish:
      'Lord Jesus, I believe that You are the Son of God. I believe that You died for my sins and rose from the dead. I confess that I have sinned and I cannot save myself. I turn from my sin and I turn to You. Come into my life as my Lord and Saviour. I receive Your gift of salvation. Write my name in the Book of Life. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Yesu, ninaamini kwamba Wewe ni Mwana wa Mungu. Ninaamini kwamba ulikufa kwa ajili ya dhambi zangu na ukafufuka kutoka kwa wafu. Nakiri kwamba nimetenda dhambi na siwezi kujiokoa mwenyewe. Ninaacha dhambi zangu na ninakuja Kwako. Ingia maishani mwangu kama Bwana na Mwokozi wangu. Ninaipokea zawadi yako ya wokovu. Andika jina langu katika Kitabu cha Uzima. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'Just As I Am',
      author: 'Charlotte Elliott',
      year: 1835,
      source: 'Public domain, written 1835; first published 1836 in The Christian Remembrancer',
      lyrics:
        'Just as I am, without one plea,\nBut that Thy blood was shed for me,\nAnd that Thou bidd\'st me come to Thee,\nO Lamb of God, I come, I come.\n\nJust as I am, and waiting not\nTo rid my soul of one dark blot,\nTo Thee whose blood can cleanse each spot,\nO Lamb of God, I come, I come.',
    },
    hymnKiswahili: {
      title: 'Ninavyokuwa Mimi',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Ninavyokuwa mimi, bila utetezi wowote,\nIsipokuwa kwamba damu yako ilimwagwa kwa ajili yangu,\nNa kwamba unaniita kukuja Kwako,\nEe Mwana-Kondoo wa Mungu, ninakuja, ninakuja.\n\nNinavyokuwa mimi, wala kusubiri\nKuondoa roho yangu dobo moja la giza,\nKwako ambaye damu yako inaweza kusafisha kila dobo,\nEe Mwana-Kondoo wa Mungu, ninakuja, ninakuja.',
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
      'Lord Jesus, I come to You just as I am. I believe You died for my sins and rose again; save me, make me new, and write my name in the Book of Life. In Your name, Amen.',
    extendedPrayer:
      'Lord Jesus, I come to You just as I am — without one plea, except that Your blood was shed for me. I do not come because I have cleaned myself up first; I come because You have bidden me come. I come without a prepared speech, without a list of credentials, without a bargaining position. I come as a sinner to a Saviour, and that is the only qualification You have ever asked of me.\n\nI believe that You are the Son of God, that You were born of a virgin, lived the life I could not live, and died the death I deserved to die. I believe You were buried, and that on the third day God raised You from the dead, and that You are alive forevermore, seated at the right hand of the Father, with a name above every name. I confess with my mouth the Lord Jesus and I believe in my heart that God hath raised You from the dead, and I take Your word that by this I am saved.\n\nI confess my sin plainly. I have sinned against You in thought, word, and deed; I have sinned by what I have done and by what I have left undone. I have not loved You with my whole heart, and I have not loved my neighbour as myself. I cannot save myself, and I have stopped trying to. My goodness is not good enough, and my failure is not too great for Your grace.\n\nSo today I turn from my sin and I turn to You. Come into my life as my Lord and my Saviour. Take Your throne in my heart and rule there without rival. I receive Your gift of salvation — not wages I have earned but a gift You have offered, so that I could never boast and never lose it by debt. Wash me in Your blood, cleanse me from all unrighteousness, and make me a new creation: old things passed away, all things become new.\n\nWrite my name in the Book of Life, and seal me with the Holy Spirit of promise as the earnest of my inheritance. When the accuser brings up my past, let the record show what You have written over it: paid in full. When doubt comes, and it will come, steady me with the promises of God — that whoever believeth in You should not perish but have everlasting life, and that no one can pluck me out of Your hand. Grant me full assurance, not because of how I feel today, but because of what You have declared.\n\nNow, Lord, make my salvation visible. Fill me with Your Spirit, give me a hunger for Your Word, a love for Your people, and a burden for those who do not yet know You. Set someone on my path today who needs to hear what You have done for me, and give me the courage and the words to tell them. Let my whole life be a thank-you for a gift I could never repay, until that day when I see You as You are, and my faith becomes sight. In Your precious name, Amen.',
    reflectionQuestion: 'Have you personally received God\'s gift of salvation, and if so, who can you share that good news with today?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Elliott, 1835; published 1836). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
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
    kiswahiliExplanation:
      'Uraibu ni aina ya kifungo inayoathiri mwili, akili, na roho. Kupona kunawezekana — si kwa nguvu ya utashi peke yake, bali kwa neema ya Mungu, kwa msaada wa jumuiya, na mara nyingi kwa msaada wa kitaalamu. Maandiko yanatuhakikishia kwamba Mungu daima hutoa njia ya kutoroka katika majaribu, na kwamba Kristo ameshanunua uhuru wetu kwa damu yake.',
    prayerEnglish:
      'Lord Jesus, I am in bondage and I cannot break free on my own. I bring this addiction before You and I ask for Your power to set me free. Break every chain. Renew my mind and strengthen my will. Send the right people alongside me in this journey. Help me not to be ashamed to ask for help, and remind me that Your grace is sufficient for every weakness. In Jesus\' name, Amen.',
    prayerKiswahili:
      'Bwana Yesu, niko katika kifungo na siwezi kujifungua peke yangu. Ninaleta uraibu huu mbele Yako na kukuomba nguvu Zako ya kunifungua. Vunja kila mnyororo. Fanya upya akili yangu na uimarisha nia yangu. Tuma watu wanaofaa kunisaidia katika safari hii. Nisaidie kutoona aibu kuomba msaada, na nikumbushe kwamba neema yako inatosha kwa kila udhaifu. Kwa jina la Yesu, Amina.',
    hymnEnglish: {
      title: 'He Leadeth Me',
      author: 'Joseph H. Gilmore',
      year: 1862,
      source: 'Public domain, written 1862; published 1862',
      lyrics:
        'He leadeth me, O blessed thought!\nO words with heavenly comfort fraught!\nWhate\'er I do, where\'er I be,\nStill \'tis God\'s hand that leadeth me.\n\nSometimes \'mid scenes of deepest gloom,\nSometimes where Eden\'s bowers bloom,\nBy waters still, over troubled sea,\nStill \'tis God\'s hand that leadeth me.',
    },
    hymnKiswahili: {
      title: 'Yeye Ananiongoza',
      author: 'Ellines Tech',
      year: 2025,
      source: 'Original Kiswahili rendition, © 2025 Ellines Tech',
      lyrics:
        'Yeye ananiongoza, wazo la baraka!\nManeno yenye faraja ya mbinguni!\nLolote nifanyalo, popote nilipo,\nBado ni mkono wa Mungu unaoongoza.\n\nWakati mwingine katika giza kuu,\nWakati mwingine ambapo bustani za Edeni zinachanua,\nKando ya maji tulivu, juu ya bahari ya machafuko,\nBado ni mkono wa Mungu unaoongoza.',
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
      'Lord, I cannot break these chains alone, and I have stopped pretending I can. Set me free by Your power, send the help I need, and let me walk in the liberty Christ won for me. In Jesus\' name, Amen.',
    extendedPrayer:
      'Lord Jesus, I come to You with empty hands and an honest mouth. I am in bondage, and I have stopped pretending otherwise — not to the alcohol, the drugs, the gambling, the screen, the food, or whatever shape my chains have taken, but to the lie that I can manage this myself. I cannot break free alone. I have tried resolve, promises, shame, and starting over on Mondays, and I have watched every one of them fail. So today I bring the whole weight of this addiction and lay it before You.\n\nBreak the chains, Lord. Every one of them, by name: the physical craving, the mental obsession, the emotional emptiness I have been filling with things that cannot fill it, the habits that have worn ruts into my days, and the shame that keeps me hiding and drives me back. You came to proclaim liberty to the captives and the opening of the prison to them that are bound, and I ask You to do exactly that in me. It is for freedom that You have made me free, and I refuse to be entangled again with the yoke of bondage.\n\nRenew my mind. Where addiction has rewritten my thoughts, restore the truth. Where the craving lies to me that this time it will be different, let me hear the voice that says, there hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way of escape. Open my eyes to the way of escape You have already provided — and give me the reflexes to take it, at the very moment the pressure comes, not a minute later.\n\nSend people, Lord. Free me from the isolation in which this thing has grown, and give me the humility to receive what You send. Guide me to professional counselling, a recovery programme, a doctor, or a pastor as You see fit, and let me not be too proud or too ashamed to walk through that door. Give me one or two trusted believers with whom I can be completely honest — people who will ask me hard questions, pray for me when I cannot pray, and stand beside me when the hour is darkest. Unite me to a church where Your grace is spoken louder than my failures.\n\nGuard my days and my places. Give me wisdom to remove myself from the people, the rooms, the routes, and the hours where I have always fallen, and fill the emptied space with good things: Your Word hidden in my heart, prayer that is honest, work that is useful, rest that is real, and the fellowship of people who remind me who I am becoming. When the Accuser says I will always be what I was, let Your grace answer him: not by my strength, but by the Spirit, the fruit of which is self-control.\n\nAnd when I stumble, Lord — for the road of recovery is not a straight line — do not let me stay down. Convict me without crushing me, pick me up quickly, and set my feet back on the path. Your mercies are new every morning, and Your grace is sufficient for every weakness. Then, in Your time, take my story of chains and make it a testimony of freedom for someone still inside theirs. Keep me, day by day, one day at a time, until the day I stand wholly free. In Jesus\' name, Amen.',
    reflectionQuestion: 'What specific step of accountability or help will you take today in your journey toward freedom?',
    completenessStatus: 'COMPLETE',
    rightsMetadata: {
      scriptureSource: 'King James Version (KJV), public domain',
      hymnSource: 'Public domain, pre-1928',
      notes: 'English hymn: public domain (Gilmore, 1862). Kiswahili hymn: Original Kiswahili rendition, © 2025 Ellines Tech',
    },
  },
]
