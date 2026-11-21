export interface Situation {
  id: string
  title: string
  icon: string
  bibleRefStrings: Array<{ reference: string; text: string; translation: 'KJV' }>
  explanation: string
  prayerEn: string
  prayerSw: string
  hymnEn: { title: string; author: string; firstVerse: string; source: string }
  hymnSw: { title: string; author: string; firstVerse: string; source: string }
  blessing: string
  guidance: string[]
}

export const SITUATIONS: Situation[] = [
  {
    id: 'thanksgiving',
    title: 'Thanksgiving',
    icon: 'Sparkles',
    bibleRefStrings: [
      {
        reference: 'Psalms 100:4',
        text: 'Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name.',
        translation: 'KJV'
      },
      {
        reference: '1 Thessalonians 5:18',
        text: 'In every thing give thanks: for this is the will of God in Christ Jesus concerning you.',
        translation: 'KJV'
      }
    ],
    explanation: 'Thanksgiving is the act of gratefully acknowledging what God has done for us. It is not dependent on our circumstances but on our trust in God\'s goodness and faithfulness. Scripture calls us to give thanks in every situation, not just when things go well. A thankful heart keeps us close to God and helps us see His hand at work in our lives.',
    prayerEn: 'Heavenly Father, I come before You with a heart full of gratitude. Thank You for the gift of life, for Your mercy that is new every morning, and for Your faithfulness that never fails. Thank You for provision, protection, and the people You have placed in my life. Help me to never take Your blessings for granted, and to worship You in all circumstances. In Jesus\' name, Amen.',
    prayerSw: 'Baba wa mbinguni, nakuja mbele Yako na moyo wa shukrani. Asante kwa kipawa cha uhai, kwa rehema Yako inayohuishwa kila asubuhi, na kwa uaminifu Wako usiokoma. Asante kwa riziki, ulinzi, na watu ulioweka katika maisha yangu. Nisaidie nisichukulie baraka Zako kwa urahisi, na kukuabudu katika hali zote. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Now Thank We All Our God',
      author: 'Martin Rinkart (translated by Catherine Winkworth)',
      firstVerse: 'Now thank we all our God, with heart and hands and voices,\nWho wondrous things has done, in Whom this world rejoices;\nWho from our mothers\' arms has blessed us on our way\nWith countless gifts of love, and still is ours today.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Bwana Asifiwe',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Bwana asifiwe, kwa wema wake wote,\nMioyo yetu imejaa furaha;\nTunakushukuru, Mungu wa upendo,\nUpenzi wako ni wa milele.',
      source: 'original'
    },
    blessing: 'May the Lord bless you and keep you, and may your heart overflow with gratitude for all His goodness. (Based on Numbers 6:24–26)',
    guidance: [
      'Start each day by naming three specific things you are thankful for — this trains the mind toward gratitude.',
      'Keep a gratitude journal to record God\'s faithfulness over time.',
      'Thank God not only for blessings but also for challenges that have shaped your faith.',
      'Share your thanksgiving with others; testimony encourages the whole body of Christ.',
      'Make thankfulness a daily practice, not just a seasonal event.'
    ]
  },
  {
    id: 'worship',
    title: 'Worship',
    icon: 'Music2',
    bibleRefStrings: [
      {
        reference: 'John 4:24',
        text: 'God is a Spirit: and they that worship him must worship him in spirit and in truth.',
        translation: 'KJV'
      },
      {
        reference: 'Psalms 95:6',
        text: 'O come, let us worship and bow down: let us kneel before the LORD our maker.',
        translation: 'KJV'
      }
    ],
    explanation: 'Worship is the response of our hearts to who God is — His holiness, His love, and His greatness. It is more than singing hymns; it includes our attitude, our obedience, and the way we live our lives. True worship flows from a heart that knows God and desires to honour Him above all else.',
    prayerEn: 'Lord God, I bow before You in worship today. You are holy, mighty, and worthy of all praise. I offer You my life as an act of worship. May my words, my thoughts, and my actions honour You this day. Help me to worship You not only with my lips but with my whole life. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Mungu, ninasujudu mbele Yako kwa ibada leo. Wewe ni mtakatifu, mwenye nguvu, na anastahili sifa zote. Nakutoa maisha yangu kama sadaka ya ibada. Maneno yangu, mawazo yangu, na matendo yangu yakukudhishe leo. Nisaidie kukuabudu sio tu kwa midomo bali na maisha yangu yote. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Holy, Holy, Holy! Lord God Almighty',
      author: 'Reginald Heber',
      firstVerse: 'Holy, holy, holy! Lord God Almighty!\nEarly in the morning our song shall rise to Thee;\nHoly, holy, holy! Merciful and mighty!\nGod in three Persons, blessed Trinity!',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Mtakatifu, Mtakatifu',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Mtakatifu, mtakatifu, Bwana Mungu wa nguvu,\nTunakuabudu asubuhi na jioni;\nMtakatifu, mtakatifu, mwenye huruma na nguvu,\nMungu wa utukufu, tunakusujudia.',
      source: 'original'
    },
    blessing: 'May you know the presence of God in your worship, and may His glory fill your heart as you bow before Him. (Based on Psalm 22:3)',
    guidance: [
      'Set apart daily time to be still before God in prayer and praise.',
      'Read a psalm aloud as an act of worship — the Psalms were written to be sung and prayed.',
      'Worship is not about feelings alone; choose to praise God even when you do not feel like it.',
      'Live a life of integrity, as obedience is itself an act of worship (1 Samuel 15:22).',
      'Let worship shape your character, not just your Sunday morning routine.'
    ]
  },
  {
    id: 'healing-sickness',
    title: 'Healing & Sickness',
    icon: 'Heart',
    bibleRefStrings: [
      {
        reference: 'James 5:15',
        text: 'And the prayer of faith shall save the sick, and the Lord shall raise him up; and if he have committed sins, they shall be forgiven him.',
        translation: 'KJV'
      },
      {
        reference: 'Psalms 103:3',
        text: 'Who forgiveth all thine iniquities; who healeth all thy diseases.',
        translation: 'KJV'
      }
    ],
    explanation: 'God is called the LORD who heals (Exodus 15:26), and throughout Scripture He shows His care for the sick. While healing is not always instant or physical in the way we expect, God promises to be with us in our suffering and to work all things for good. Prayer, faith, and community are all part of how God brings healing to His people.',
    prayerEn: 'Lord Jesus, I bring this sickness before You, trusting that You are the Great Physician. You know every detail of this condition. I ask for healing in Your mercy and according to Your will. Give strength where there is weakness, peace where there is fear, and hope where there is despair. Whether healing comes slowly or suddenly, may Your presence be felt throughout. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Yesu, ninaleta ugonjwa huu mbele Yako, nikiamini kwamba Wewe ni Daktari Mkuu. Unajua kila undani wa hali hii. Nakuomba uponyaji kwa huruma Yako na kadri ya mapenzi Yako. Toa nguvu mahali ambapo kuna udhaifu, amani mahali pa hofu, na tumaini mahali pa kukata tamaa. Uwepo Wako utambulike katika hali yote. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'What a Friend We Have in Jesus',
      author: 'Joseph M. Scriven',
      firstVerse: 'What a friend we have in Jesus,\nAll our sins and griefs to bear!\nWhat a privilege to carry\nEverything to God in prayer!\nO what peace we often forfeit,\nO what needless pain we bear,\nAll because we do not carry\nEverything to God in prayer!',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Yesu Ni Rafiki Yangu',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Yesu ni rafiki yangu, anayebeba huzuni zangu,\nNina upendeleo wa kwenda kwa Mungu kwa sala;\nAmani ninayoipoteza, maumivu ninayoyabeba,\nYote yangeepukwa kwa sala kwa Mungu wangu.',
      source: 'original'
    },
    blessing: 'May the Lord strengthen you on your sickbed, and in your illness restore you to health. (Based on Psalm 41:3)',
    guidance: [
      'Pray specifically and honestly about the sickness — God welcomes your honest cries.',
      'Ask your church community to pray with you; there is power in united prayer.',
      'Seek qualified medical care as well as prayer — medicine is a gift from God.',
      'Read Psalms of lament (like Psalm 22 or Psalm 88) to know you are not alone in suffering.',
      'Trust God\'s timing; healing may come in ways and at a time you do not expect.'
    ]
  },
  {
    id: 'protection',
    title: 'Protection',
    icon: 'ShieldCheck',
    bibleRefStrings: [
      {
        reference: 'Psalms 91:11',
        text: 'For he shall give his angels charge over thee, to keep thee in all thy ways.',
        translation: 'KJV'
      },
      {
        reference: 'Proverbs 18:10',
        text: 'The name of the LORD is a strong tower: the righteous runneth into it, and is safe.',
        translation: 'KJV'
      }
    ],
    explanation: 'God is a shield and a refuge for those who trust in Him. His protection does not always mean that nothing bad will happen, but that He is with us in every danger and that His purposes will not be thwarted. We can live with courage because our lives are in His hands.',
    prayerEn: 'Lord God, I ask for Your protection today — over my home, my family, my coming and going. Guard me from physical danger, from evil schemes, and from spiritual attack. Be my strong tower and my refuge. Help me not to live in fear, but in the confidence that my life is hidden in Christ. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Mungu, ninakuomba ulinzi Wako leo — juu ya nyumba yangu, familia yangu, kutoka na kurudi kwangu. Ninda mbali na hatari za kimwili, njama za uovu, na mashambulizi ya kiroho. Kuwa ngome yangu na makimbilio yangu. Nisaidie asiishi katika hofu, bali katika imara kwamba maisha yangu yamefichwa katika Kristo. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'A Mighty Fortress Is Our God',
      author: 'Martin Luther (translated by Frederick H. Hedge)',
      firstVerse: 'A mighty fortress is our God, a bulwark never failing;\nOur helper He, amid the flood of mortal ills prevailing:\nFor still our ancient foe doth seek to work us woe;\nHis craft and power are great, and armed with cruel hate,\nOn earth is not his equal.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Mungu Ni Ngome Yangu',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Mungu ni ngome yangu, nguvu isiyoshindwa,\nNi msaada wangu katika taabu na machafuko;\nAdui wa zamani anatafuta kunidhuru,\nLakini Bwana ananilinda kwa mkono wake.',
      source: 'original'
    },
    blessing: 'May the Lord watch over your going out and your coming in, from this time forth and even for evermore. (Based on Psalm 121:8)',
    guidance: [
      'Begin each day with a prayer of dedication, placing yourself under God\'s protection.',
      'Take practical steps for safety — wisdom and prayer work together.',
      'Do not let fear control your decisions; bring fears to God and cast them on Him (1 Peter 5:7).',
      'Pray Psalm 91 regularly as a declaration of trust in God\'s protection.',
      'Pray for the protection of your family and those you love.'
    ]
  },
  {
    id: 'deliverance',
    title: 'Deliverance',
    icon: 'Zap',
    bibleRefStrings: [
      {
        reference: 'Psalms 34:17',
        text: 'The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.',
        translation: 'KJV'
      },
      {
        reference: 'Luke 4:18',
        text: 'The Spirit of the Lord is upon me, because he hath anointed me to preach the gospel to the poor; he hath sent me to heal the brokenhearted, to preach deliverance to the captives, and recovering of sight to the blind, to set at liberty them that are bruised.',
        translation: 'KJV'
      }
    ],
    explanation: 'Jesus came to set the captives free. Deliverance speaks of freedom from bondage — whether that is addiction, sinful patterns, oppression, or spiritual darkness. God\'s power is greater than any chain that holds us, and in Christ we have been given authority to walk in freedom. Deliverance is not a one-time event but an ongoing walk in the Spirit.',
    prayerEn: 'Lord Jesus, I cry out to You for deliverance from every bondage in my life. Break every chain that holds me back from walking fully in Your will. Set me free from sin, from fear, from harmful patterns, and from any spiritual oppression. I declare that greater is He that is in me than he that is in the world. Lead me into the freedom that is mine in Christ. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Yesu, ninalia kwa ajili ya ukombozi kutoka kwa kila kifungo katika maisha yangu. Vunja kila mnyororo unaonizuia kutembea kikamilifu katika mapenzi Yako. Niweke huru kutoka kwa dhambi, hofu, tabia za kudhuru, na ukandamizaji wowote wa kiroho. Natathmini kwamba mkubwa zaidi yule aliye ndani yangu kuliko yule aliye ulimwenguni. Niongoze katika uhuru ulio wangu katika Kristo. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'O For a Thousand Tongues to Sing',
      author: 'Charles Wesley',
      firstVerse: 'O for a thousand tongues to sing my great Redeemer\'s praise,\nThe glories of my God and King, the triumphs of His grace!\nMy gracious Master and my God, assist me to proclaim,\nTo spread through all the earth abroad the honors of Thy name.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Yesu Amenifungua',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Yesu amenifungua, minyororo imevunjwa,\nNimeokolewa kwa damu yake tukufu;\nSitashindwa tena, Bwana ndiye nguvu yangu,\nNatembea katika uhuru wake milele.',
      source: 'original'
    },
    blessing: 'May the Lord break every chain and lead you into the glorious freedom of the children of God. (Based on Romans 8:21)',
    guidance: [
      'Confess any known sin openly before God; unconfessed sin gives the enemy a foothold.',
      'Fill your mind with God\'s Word daily — truth drives out deception and darkness.',
      'Seek accountability with a trusted, mature Christian.',
      'Pray in community; some chains are broken in the context of corporate prayer.',
      'Walk in the freedom you have been given — do not return to old bondages (Galatians 5:1).'
    ]
  },
  {
    id: 'spiritual-warfare',
    title: 'Spiritual Warfare',
    icon: 'ShieldCheck',
    bibleRefStrings: [
      {
        reference: 'Ephesians 6:12',
        text: 'For we wrestle not against flesh and blood, but against principalities, against powers, against the rulers of the darkness of this world, against spiritual wickedness in high places.',
        translation: 'KJV'
      },
      {
        reference: 'Ephesians 6:13',
        text: 'Wherefore take unto you the whole armour of God, that ye may be able to withstand in the evil day, and having done all, to stand.',
        translation: 'KJV'
      }
    ],
    explanation: 'The Christian life involves a real spiritual conflict against unseen forces of evil. God has equipped every believer with spiritual armour — truth, righteousness, faith, salvation, the Word, and prayer. We fight not in our own strength but in the authority that Christ has already won through His death and resurrection. Victory belongs to those who stand firm in Christ.',
    prayerEn: 'Lord God, I put on the full armour of God today. I stand in truth, righteousness, and faith. I take up the shield of faith to extinguish every flaming arrow of the enemy. I declare that no weapon formed against me shall prosper. Strengthen me to stand firm, to resist the devil, and to walk in the authority given to me in Christ Jesus. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Mungu, ninavaaa silaha kamili ya Mungu leo. Nasimama katika ukweli, haki, na imani. Nachukua ngao ya imani kuzima kila mshale wa moto wa adui. Natathmini kwamba hakuna silaha iliyoundwa dhidi yangu itakayofanikiwa. Nipe nguvu kusimama imara, kupinga shetani, na kutembea katika mamlaka niliyopewa katika Kristo Yesu. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Stand Up, Stand Up for Jesus',
      author: 'George Duffield Jr.',
      firstVerse: 'Stand up, stand up for Jesus, ye soldiers of the cross;\nLift high His royal banner, it must not suffer loss.\nFrom victory unto victory His army shall He lead,\nTill every foe is vanquished, and Christ is Lord indeed.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Simama Imara kwa Yesu',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Simama imara kwa Yesu, mpiganaji wa msalaba,\nInua bendera yake tukufu juu mbinguni;\nKutoka ushindi hadi ushindi, yeye ataongoza jeshi,\nHadi kila adui atashindwa, na Kristo ndiye Bwana.',
      source: 'original'
    },
    blessing: 'May the God of peace crush Satan under your feet shortly. The grace of our Lord Jesus Christ be with you. (Romans 16:20, KJV)',
    guidance: [
      'Put on the armour of God (Ephesians 6:14–18) through daily prayer and Scripture.',
      'Know your identity in Christ — the enemy targets uncertainty and self-doubt.',
      'Pray in the Spirit, with all kinds of prayer and petition (Ephesians 6:18).',
      'Guard what you allow into your mind through media, relationships, and habits.',
      'Do not fight alone — engage your church community in prayer and accountability.'
    ]
  },
  {
    id: 'family',
    title: 'Family',
    icon: 'Home',
    bibleRefStrings: [
      {
        reference: 'Joshua 24:15',
        text: 'And if it seem evil unto you to serve the LORD, choose you this day whom ye will serve; whether the gods which your fathers served that were on the other side of the flood, or the gods of the Amorites, in whose land ye dwell: but as for me and my house, we will serve the LORD.',
        translation: 'KJV'
      },
      {
        reference: 'Psalms 128:3',
        text: 'Thy wife shall be as a fruitful vine by the sides of thine house: thy children like olive plants round about thy table.',
        translation: 'KJV'
      }
    ],
    explanation: 'The family is one of God\'s greatest gifts and one of the first institutions He established. Family relationships — however imperfect — are places where we learn love, patience, forgiveness, and faithfulness. God cares deeply about the health of our families and invites us to bring every family need to Him in prayer.',
    prayerEn: 'Heavenly Father, I bring my family before You today. Unite our hearts in love and in faith. Protect every member from harm. Heal any broken relationships and restore what has been damaged. Help us to serve one another with patience and kindness. May our home be a place of peace, prayer, and Your presence. In Jesus\' name, Amen.',
    prayerSw: 'Baba wa mbinguni, ninaleta familia yangu mbele Yako leo. Unganisha mioyo yetu katika upendo na imani. Linda kila mwanafamilia kutokana na madhara. Ponya mahusiano yoyote yaliyovunjika na urudishe kilichoharibika. Tusaidie kutumikiana kwa uvumilivu na upole. Nyumba yetu iwe mahali pa amani, sala, na uwepo Wako. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Blest Be the Tie That Binds',
      author: 'John Fawcett',
      firstVerse: 'Blest be the tie that binds\nOur hearts in Christian love;\nThe fellowship of kindred minds\nIs like to that above.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Familia ya Mungu',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Familia ya Mungu, umoja wa upendo,\nTunashirikiana katika imani na furaha;\nKila mmoja analeta nguvu zake tofauti,\nPamoja tunakaa katika neema ya Bwana.',
      source: 'original'
    },
    blessing: 'May the Lord bless your household and cause all who dwell in it to know His peace and love. (Based on Psalm 128:1–4)',
    guidance: [
      'Pray together as a family regularly — even a short family prayer time builds faith.',
      'Prioritise quality time with family members, not just shared space.',
      'Forgive quickly within the family; bitterness destroys what love has built.',
      'Read the Bible with your children and explain faith in simple, honest terms.',
      'Serve together as a family — shared acts of service strengthen bonds.'
    ]
  },
  {
    id: 'marriage',
    title: 'Marriage',
    icon: 'Heart',
    bibleRefStrings: [
      {
        reference: 'Ephesians 5:25',
        text: 'Husbands, love your wives, even as Christ also loved the church, and gave himself for it.',
        translation: 'KJV'
      },
      {
        reference: 'Genesis 2:24',
        text: 'Therefore shall a man leave his father and his mother, and shall cleave unto his wife: and they shall be one flesh.',
        translation: 'KJV'
      }
    ],
    explanation: 'Marriage is a covenant relationship designed by God to reflect Christ\'s love for His church. It calls both partners to self-giving, faithfulness, and mutual respect. All marriages face seasons of difficulty, but God\'s grace is sufficient to renew, restore, and deepen the bond between husband and wife.',
    prayerEn: 'Lord Jesus, I bring this marriage before You. Help us to love one another as You have loved us — selflessly, patiently, and faithfully. Where there is hurt, bring healing. Where there is distance, bring closeness. Guard our commitment from every temptation and distraction. May we honour our covenant before You and before each other. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Yesu, ninaleta ndoa hii mbele Yako. Tusaidie kupendana kama Unavyotupenda — kwa kujitoa, kwa uvumilivu, na kwa uaminifu. Mahali ambapo kuna maumivu, lete uponyaji. Mahali ambapo kuna umbali, lete ukaribu. Linda ahadi yetu kutoka kwa kila jaribu na usumbufu. Tutukuze agano letu mbele Yako na mbele ya kila mmoja. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'O Perfect Love',
      author: 'Dorothy Frances Blomfield Gurney',
      firstVerse: 'O perfect Love, all human thought transcending,\nLowly we kneel in prayer before Thy throne,\nThat theirs may be the love which knows no ending,\nWhom Thou forevermore dost join in one.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Upendo wa Kweli',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Upendo wa kweli, unaotoka kwa Mungu,\nTunasali mbele ya kiti chako cha enzi;\nUwajaze wanandoa upendo usioisha,\nAmbapo wewe umeunganisha katika moyo mmoja.',
      source: 'original'
    },
    blessing: 'May the Lord bless your marriage, filling your home with His love, joy, and peace, and may your covenant grow stronger with each passing year. (Based on Proverbs 5:18)',
    guidance: [
      'Pray together daily — couples who pray together grow together.',
      'Communicate honestly and kindly; do not let the sun go down on your anger (Ephesians 4:26).',
      'Seek Christian marriage counselling if you are struggling — there is wisdom in seeking help.',
      'Invest in your spouse: know their needs, speak their love language, and choose them daily.',
      'Protect your marriage from comparison with others; every marriage is its own journey.'
    ]
  },
  {
    id: 'children',
    title: 'Children',
    icon: 'Star',
    bibleRefStrings: [
      {
        reference: 'Psalms 127:3',
        text: 'Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.',
        translation: 'KJV'
      },
      {
        reference: 'Proverbs 22:6',
        text: 'Train up a child in the way he should go: and when he is old, he will not depart from it.',
        translation: 'KJV'
      }
    ],
    explanation: 'Children are a gift and a trust from God. Parents and guardians are stewards of children\'s lives, responsible for nurturing their physical, emotional, and spiritual growth. Prayer over children is one of the most powerful things a parent can do, believing that God\'s hand can guide and protect them throughout their lives.',
    prayerEn: 'Heavenly Father, I bring these children before You. You know them better than I do. Protect them from harm, from every evil, and from the pressures of this world. Give them hearts that seek You. Give me wisdom to guide them in Your ways. May they grow in grace, in truth, and in love for You. In Jesus\' name, Amen.',
    prayerSw: 'Baba wa mbinguni, ninaleta watoto hawa mbele Yako. Unawajua vizuri zaidi kuliko ninavyowajua. Walinde kutokana na madhara, kutoka kwa kila uovu, na kutoka kwa shinikizo la ulimwengu huu. Wape mioyo inayokutafuta. Nipe hekima ya kuwaongoza katika njia Zako. Wakue katika neema, ukweli, na upendo wako. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Jesus Loves Me',
      author: 'Anna B. Warner',
      firstVerse: 'Jesus loves me! this I know,\nFor the Bible tells me so;\nLittle ones to Him belong;\nThey are weak, but He is strong.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Yesu Ananipenda',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Yesu ananipenda, hili ninajua,\nKwa maana Biblia inaniambia;\nWatoto wadogo ni wake Yesu,\nTu dhaifu, lakini yeye ni nguvu.',
      source: 'original'
    },
    blessing: 'May the Lord bless the children in your life and cause them to grow in wisdom, stature, and in favour with God and man. (Based on Luke 2:52)',
    guidance: [
      'Pray over your children by name every day.',
      'Read Bible stories with children and make faith part of everyday conversation.',
      'Discipline with love — be consistent, fair, and always reassure children of your love.',
      'Protect children from harmful digital content; be intentional about what they consume.',
      'Model the faith you want your children to have — children learn more from watching than from words.'
    ]
  },
  {
    id: 'financial-difficulties',
    title: 'Financial Difficulties',
    icon: 'CircleHelp',
    bibleRefStrings: [
      {
        reference: 'Philippians 4:19',
        text: 'But my God shall supply all your need according to his riches in glory by Christ Jesus.',
        translation: 'KJV'
      },
      {
        reference: 'Matthew 6:33',
        text: 'But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.',
        translation: 'KJV'
      }
    ],
    explanation: 'Financial hardship is one of the most common and painful burdens people carry. God sees every need and promises to provide for His children according to His riches in glory. This does not mean instant wealth, but it does mean that we can trust God as our Provider and ask Him for wisdom in managing what He has given us.',
    prayerEn: 'Lord God, I bring my financial need to You. You are Jehovah Jireh, my Provider. I confess any poor choices I have made and ask for Your forgiveness. Give me wisdom to manage my resources well. Open doors of provision that only You can open. Help me to trust You when I cannot see the way, and to seek Your kingdom above all material concerns. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Mungu, ninaleta haja yangu ya kifedha kwako. Wewe ni Yehova Yire, Mtoaji wangu. Nakiri maamuzi mabaya niliyofanya na kukuomba msamaha. Nipe hekima ya kusimamia rasilimali zangu vizuri. Fungua milango ya riziki ambayo Wewe peke Yako unaweza kufungua. Nisaidie kukuamini nisipoona njia, na kutafuta ufalme wako juu ya wasiwasi wote wa kimwili. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Great Is Thy Faithfulness',
      author: 'Thomas O. Chisholm',
      firstVerse: 'Great is Thy faithfulness, O God my Father,\nThere is no shadow of turning with Thee;\nThou changest not, Thy compassions they fail not,\nAs Thou hast been Thou forever wilt be.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Uaminifu Wako Ni Mkuu',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Uaminifu wako ni mkuu, Mungu wa Baba yangu,\nHauna kivuli cha mabadiliko;\nHubadiliki, huruma zako hazikomi,\nKama ulivyokuwa, daima utakuwa hivyo.',
      source: 'original'
    },
    blessing: 'May the Lord your God bless you in all the work of your hands and cause you to lack nothing of what you truly need. (Based on Deuteronomy 15:10)',
    guidance: [
      'Bring your financial situation honestly before God in prayer — He already knows.',
      'Seek Christian financial advice or a trusted counsellor if debt is overwhelming.',
      'Practice generosity even in lack; giving keeps our hearts free from the love of money.',
      'Make a simple budget and track your spending as an act of stewardship.',
      'Avoid comparisons with others\' wealth; contentment is itself a form of godliness (1 Timothy 6:6).'
    ]
  },
  {
    id: 'work-business',
    title: 'Work & Business',
    icon: 'ListChecks',
    bibleRefStrings: [
      {
        reference: 'Colossians 3:23',
        text: 'And whatsoever ye do, do it heartily, as to the Lord, and not unto men.',
        translation: 'KJV'
      },
      {
        reference: 'Proverbs 16:3',
        text: 'Commit thy works unto the LORD, and thy thoughts shall be established.',
        translation: 'KJV'
      }
    ],
    explanation: 'Work is a gift from God, and we honour Him when we bring diligence, honesty, and integrity to our daily work. Whether you work in an office, a farm, a home, or a market, every task done with a heart for God is an act of worship. Bring your business concerns, your colleagues, and your ambitions before the Lord.',
    prayerEn: 'Lord God, I commit my work and business to You today. Give me wisdom to make good decisions. Help me to work with integrity, diligence, and excellence. Guard me from dishonesty and from shortcuts that dishonour You. Provide for my needs through the work of my hands, and use my work as a way to bless others. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Mungu, nakuamini kazi na biashara yangu leo. Nipe hekima ya kufanya maamuzi mazuri. Nisaidie kufanya kazi kwa uaminifu, bidii, na ubora. Ninda mbali na udanganyifu na mikato ya njia inayokukera. Nitosheshe kupitia kazi ya mikono yangu, na utumie kazi yangu kama njia ya kubariki wengine. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Take My Life and Let It Be',
      author: 'Frances Ridley Havergal',
      firstVerse: 'Take my life, and let it be\nConsecrated, Lord, to Thee;\nTake my moments and my days,\nLet them flow in ceaseless praise.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Chukua Maisha Yangu',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Chukua maisha yangu, yatengwe,\nKwa utukufu wako, Bwana;\nChukua saa zangu na siku zangu,\nZitiririke katika sifa zisizokoma.',
      source: 'original'
    },
    blessing: 'May the Lord prosper the work of your hands and give you favour in all that you undertake for His glory. (Based on Psalm 90:17)',
    guidance: [
      'Start each workday with a brief prayer, dedicating your work to God.',
      'Be known for honesty and integrity in your workplace — your faith is visible in your work.',
      'Treat colleagues, clients, and employees with respect and dignity.',
      'Do not neglect rest — God built the Sabbath principle into creation for our good.',
      'Seek godly counsel before making major business decisions.'
    ]
  },
  {
    id: 'grief',
    title: 'Grief & Loss',
    icon: 'Heart',
    bibleRefStrings: [
      {
        reference: 'Psalms 34:18',
        text: 'The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.',
        translation: 'KJV'
      },
      {
        reference: 'John 11:35',
        text: 'Jesus wept.',
        translation: 'KJV'
      }
    ],
    explanation: 'Grief is a natural and deeply human response to loss. Scripture does not ask us to pretend we are fine when we are not. Even Jesus wept at the grave of Lazarus. God draws especially near to the broken-hearted, and in our deepest sorrow His presence is our comfort and our strength. Grief is not a sign of weak faith — it is a sign of love.',
    prayerEn: 'Heavenly Father, I am broken. The weight of this loss is more than I can carry alone. I bring my grief to You, knowing You are near to the broken-hearted. Hold me in this pain. Help me not to grieve as those who have no hope, but to trust that You hold the ones I love. Give me strength to face each day, comfort in the night, and hope for the future. In Jesus\' name, Amen.',
    prayerSw: 'Baba wa mbinguni, nimevunjika. Mzigo wa msiba huu ni zaidi ya niwezalo kubeba peke yangu. Ninaleta huzuni yangu kwako, nikijua kwamba uko karibu na wale wenye moyo uliovunjika. Nishike katika maumivu haya. Nisaidie kutohuzunika kama wale wasio na tumaini, bali kuamini kwamba unashika wale ninaoWapenda. Nipe nguvu za kukabiliana na kila siku, faraja usiku, na tumaini la siku zijazo. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Abide With Me',
      author: 'Henry Francis Lyte',
      firstVerse: 'Abide with me; fast falls the eventide;\nThe darkness deepens; Lord, with me abide;\nWhen other helpers fail and comforts flee,\nHelp of the helpless, oh, abide with me!',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Kaa Nami Bwana',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Kaa nami Bwana, jioni inakuja haraka,\nGiza linakua; Bwana, kaa nami;\nWasaidizi wengine wanapungukia, faraja zinaisha,\nMsaada wa wasio na msaada, kaa nami!',
      source: 'original'
    },
    blessing: 'May the God of all comfort fill your heart with His peace that passes understanding, and may He restore your joy in due season. (Based on 2 Corinthians 1:3–4)',
    guidance: [
      'Give yourself permission to grieve — there is no timeline for loss.',
      'Do not grieve alone; let your church community support and pray with you.',
      'Read the Psalms of lament — they give honest language for pain before God.',
      'Seek professional grief counselling if you feel unable to function.',
      'Hold on to the hope of resurrection and reunion in Christ (1 Thessalonians 4:13–18).'
    ]
  },
  {
    id: 'fear',
    title: 'Fear & Anxiety',
    icon: 'CircleHelp',
    bibleRefStrings: [
      {
        reference: 'Isaiah 41:10',
        text: 'Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.',
        translation: 'KJV'
      },
      {
        reference: '2 Timothy 1:7',
        text: 'For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.',
        translation: 'KJV'
      }
    ],
    explanation: 'Fear is one of the most common human experiences, and God addresses it more than any other emotion in Scripture. His most frequent command is "Do not fear." This is not because fear is shameful but because God wants us to know that His presence makes courage possible. Anxiety and fear can be brought to God and exchanged for His peace.',
    prayerEn: 'Lord God, I confess that I am afraid. I bring this fear to You and ask You to replace it with Your perfect peace. You have not given me a spirit of fear, but of power, of love, and of a sound mind. Help me to cast all my anxiety on You, knowing that You care for me. Guard my mind and my heart in Christ Jesus. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Mungu, nakiri kwamba ninaogopa. Ninaleta hofu hii kwako na kukuomba uibadilishe kwa amani yako kamili. Hukunitolea roho ya woga, bali ya nguvu, ya upendo, na ya akili timamu. Nisaidie kutupa wasiwasi wangu wote kwako, nikijua kwamba unanijali. Linda akili na moyo wangu katika Kristo Yesu. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Be Still, My Soul',
      author: 'Katharina A. von Schlegel (translated by Jane Laurie Borthwick)',
      firstVerse: 'Be still, my soul: the Lord is on thy side;\nBear patiently the cross of grief or pain;\nLeave to thy God to order and provide;\nIn every change He faithful will remain.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Utulie, Roho Yangu',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Utulie, roho yangu, Bwana yuko upande wako,\nVumilia kwa subira msalaba wa huzuni;\nMwaache Mungu wako kupanga na kutoa;\nKatika kila mabadiliko yeye atakuwa mwaminifu.',
      source: 'original'
    },
    blessing: 'May the peace of God, which passes all understanding, keep your heart and mind through Christ Jesus. (Philippians 4:7, KJV)',
    guidance: [
      'When fear comes, speak the truth of Scripture aloud over your situation.',
      'Practice the discipline of casting anxieties on God through honest prayer (1 Peter 5:7).',
      'Limit excessive news and social media consumption that feeds anxiety.',
      'Physical practices like deep breathing, rest, and exercise support mental well-being.',
      'Consider speaking to a Christian counsellor if anxiety is persistent and debilitating.'
    ]
  },
  {
    id: 'forgiveness',
    title: 'Forgiveness',
    icon: 'Heart',
    bibleRefStrings: [
      {
        reference: 'Ephesians 4:32',
        text: 'And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ\'s sake hath forgiven you.',
        translation: 'KJV'
      },
      {
        reference: 'Matthew 6:14',
        text: 'For if ye forgive men their trespasses, your heavenly Father will also forgive you.',
        translation: 'KJV'
      }
    ],
    explanation: 'Forgiveness is one of the most difficult and most important commands in Scripture. It does not mean pretending the hurt did not happen or that the wrong was acceptable. Rather, it means releasing the right to revenge and entrusting justice to God. Forgiveness is an act of will, often long before it becomes a feeling, and it sets the forgiver free as much as the forgiven.',
    prayerEn: 'Lord Jesus, I choose to forgive those who have hurt me. I do not minimise the pain, but I release it to You. I ask for the grace to forgive as You have forgiven me — fully, freely, and without condition. Remove bitterness from my heart and replace it with Your compassion. Help me to live free from resentment. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Yesu, ninachagua kusamehe wale walioniumiza. Sipunguzi maumivu, lakini nayaacha kwako. Nakuomba neema ya kusamehe kama Unavyonisamehe — kikamilifu, kwa uhuru, na bila masharti. Ondoa uchungu moyoni mwangu na ubadilishe kwa huruma yako. Nisaidie kuishi huru kutoka kwa chuki. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Rock of Ages',
      author: 'Augustus M. Toplady',
      firstVerse: 'Rock of Ages, cleft for me,\nLet me hide myself in Thee;\nLet the water and the blood,\nFrom Thy wounded side which flowed,\nBe of sin the double cure,\nSave from wrath and make me pure.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Mwamba wa Milele',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Mwamba wa milele, uliopasuka kwa ajili yangu,\nNiachie nijificha ndani Yako;\nMaji na damu kutoka upande wako ulioumia,\nIwe dawa mbili za dhambi zangu,\nNiokoe na ghadhabu na unitakase.',
      source: 'original'
    },
    blessing: 'May the Lord fill your heart with His grace to forgive freely, and may you experience the deep freedom that comes from releasing every hurt into His hands. (Based on Colossians 3:13)',
    guidance: [
      'Understand that forgiveness is a process, not a single moment — give yourself grace.',
      'You can forgive without having to restore the relationship immediately.',
      'Ask God to give you supernatural grace to forgive what feels impossible.',
      'Pray for the person who hurt you — this is both a command and a path to healing.',
      'Seek counselling if the wound is deep; forgiveness and healing can go together.'
    ]
  },
  {
    id: 'repentance',
    title: 'Repentance',
    icon: 'RefreshCcw',
    bibleRefStrings: [
      {
        reference: '1 John 1:9',
        text: 'If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness.',
        translation: 'KJV'
      },
      {
        reference: 'Acts 3:19',
        text: 'Repent ye therefore, and be converted, that your sins may be blotted out, when the times of refreshing shall come from the presence of the Lord.',
        translation: 'KJV'
      }
    ],
    explanation: 'Repentance is more than feeling sorry — it is a turning away from sin and a turning toward God. Scripture assures us that God is faithful and just to forgive when we come to Him in genuine confession. There is no sin too great for the blood of Christ to cover. God does not reject a broken and contrite heart; He welcomes it.',
    prayerEn: 'Heavenly Father, I come before You with a repentant heart. I confess my sins to You — I have fallen short, I have chosen my own way, and I am sorry. Thank You that Your faithfulness and mercy are greater than my failure. I receive Your forgiveness. Help me to turn from sin and walk in the new life You have given me. In Jesus\' name, Amen.',
    prayerSw: 'Baba wa mbinguni, nakuja mbele Yako na moyo wa toba. Nakiri dhambi zangu kwako — nimekosea, nimechagua njia yangu mwenyewe, na ninajuta. Asante kwa uaminifu na huruma yako ambayo ni kubwa zaidi ya kushindwa kwangu. Ninaipokea msamaha wako. Nisaidie kuacha dhambi na kutembea katika maisha mapya uliyonipa. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Come, Thou Fount of Every Blessing',
      author: 'Robert Robinson',
      firstVerse: 'Come, Thou Fount of every blessing,\nTune my heart to sing Thy grace;\nStreams of mercy, never ceasing,\nCall for songs of loudest praise.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Chanzo cha Kila Baraka',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Njoo, Chanzo cha kila baraka,\nUhirishe moyo wangu kuimba neema yako;\nMito ya rehema isiyokoma,\nInaitia nyimbo za sifa kuu.',
      source: 'original'
    },
    blessing: 'May the Lord forgive you freely, cleanse you thoroughly, and restore to you the joy of His salvation. (Based on Psalm 51:12)',
    guidance: [
      'Confess sin specifically and honestly to God — vague confession leads to vague relief.',
      'Accept forgiveness fully; do not punish yourself after God has forgiven you.',
      'Identify patterns of sin and ask God for wisdom to break the cycle.',
      'Consider confessing to a trusted elder or pastor when struggling with repeated sin (James 5:16).',
      'Repentance produces changed behaviour — look for the fruit of turning.'
    ]
  },
  {
    id: 'guidance',
    title: 'Guidance & Wisdom',
    icon: 'Search',
    bibleRefStrings: [
      {
        reference: 'Proverbs 3:5–6',
        text: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.',
        translation: 'KJV'
      },
      {
        reference: 'James 1:5',
        text: 'If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.',
        translation: 'KJV'
      }
    ],
    explanation: 'God promises to guide those who seek Him with an honest heart. His guidance comes through Scripture, through prayer, through the counsel of godly people, and through circumstances. We do not need to have everything figured out before taking the next step — we only need to trust the One who does.',
    prayerEn: 'Lord God, I need Your guidance. I do not know which way to turn. Give me Your wisdom as You have promised. Speak to me through Your Word, through prayer, and through godly counsel. Close every door that is not Your will and open the ones You have prepared for me. Help me to hear Your voice clearly and to obey what You show me. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Mungu, ninahitaji mwongozo wako. Sijui njia ya kuelekea. Nipe hekima yako kama unavyoahidi. Nongea nami kupitia Neno lako, sala, na ushauri wa watu wema wa Mungu. Funga kila mlango ambao si mapenzi yako na ufungue wale ulioniandalia. Nisaidie kusikia sauti yako wazi na kutii unachonionyesha. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Lead, Kindly Light',
      author: 'John Henry Newman',
      firstVerse: 'Lead, Kindly Light, amid the encircling gloom,\nLead Thou me on;\nThe night is dark, and I am far from home;\nLead Thou me on.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Ongoza Nuru Yangu',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Ongoza, Nuru Nzuri, katika giza linalozingira,\nNiongoze mimi;\nUsiku ni mweusi, niko mbali na nyumbani;\nNiongoze mimi.',
      source: 'original'
    },
    blessing: 'May the Lord direct your steps and establish your plans, giving you wisdom at every crossroads. (Based on Proverbs 16:9)',
    guidance: [
      'Saturate your decision-making in Scripture — wisdom starts with God\'s Word.',
      'Wait on God; not all decisions need to be made immediately.',
      'Seek counsel from two or three mature, godly people who know you well.',
      'Write down what you believe God is saying and test it against Scripture.',
      'Once you sense God\'s direction, obey promptly — delayed obedience is partial disobedience.'
    ]
  },
  {
    id: 'travel',
    title: 'Travel & Journey',
    icon: 'MapPin',
    bibleRefStrings: [
      {
        reference: 'Psalms 121:8',
        text: 'The LORD shall preserve thy going out and thy coming in from this time forth, and even for evermore.',
        translation: 'KJV'
      },
      {
        reference: 'Deuteronomy 31:8',
        text: 'And the LORD, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not, neither be dismayed.',
        translation: 'KJV'
      }
    ],
    explanation: 'God goes with His people on every journey. Scripture is full of stories of God accompanying His people through deserts, seas, and foreign lands. As you travel, you can trust that the God who guides your path is already at your destination. Prayer before travel is a declaration that our safety is in His hands.',
    prayerEn: 'Lord God, as I prepare for this journey, I commit my way into Your hands. Go before me and prepare the way. Protect me and all who travel with me from accidents and danger. Give safe arrival to those I love. May I be a blessing wherever I go, and may Your presence be with me throughout this journey. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Mungu, ninapojitayarisha kwa safari hii, nakomea njia yangu mikononi Mwako. Tangulia mbele yangu na utengeneze njia. Ninda mimi na wote wanaosafiri nami mbali na ajali na hatari. Wafikishe salama wale ninaoWapenda. Niwe baraka popote niendapo, na uwepo Wako uwe nami katika safari yote. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Guide Me, O Thou Great Redeemer',
      author: 'William Williams (translated by William Williams and Peter Williams)',
      firstVerse: 'Guide me, O Thou great Redeemer,\nPilgrim through this barren land;\nI am weak, but Thou art mighty;\nHold me with Thy powerful hand.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Niongoze, Mkombozi Mkuu',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Niongoze, Ee Mkombozi Mkuu,\nMsafiri katika nchi hii ya ukame;\nMimi ni dhaifu, lakini Wewe ni mwenye nguvu;\nNishike kwa mkono Wako wa nguvu.',
      source: 'original'
    },
    blessing: 'May the Lord preserve your going out and your coming in, and may you arrive safely at your destination under His watchful care. (Based on Psalm 121:7–8)',
    guidance: [
      'Pray before every journey, however short — commit your travel to God.',
      'Travel responsibly: follow traffic rules, rest when tired, and don\'t rush dangerously.',
      'Carry a Bible verse or prayer card to meditate on during long journeys.',
      'Pray for fellow travellers you meet along the way.',
      'Give thanks on safe arrival — acknowledge God\'s protection.'
    ]
  },
  {
    id: 'peace',
    title: 'Peace',
    icon: 'Sun',
    bibleRefStrings: [
      {
        reference: 'Philippians 4:6–7',
        text: 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.',
        translation: 'KJV'
      },
      {
        reference: 'John 14:27',
        text: 'Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.',
        translation: 'KJV'
      }
    ],
    explanation: 'The peace that God gives is not the absence of trouble but a deep, settled confidence in His goodness even in the middle of trouble. Jesus left His disciples His own peace — a peace that the world cannot manufacture or take away. This peace comes through prayer, through surrendering our worries to God, and through keeping our mind fixed on Him.',
    prayerEn: 'Lord Jesus, I receive the peace that You have promised. I lay down my worries, my fears, and my troubled thoughts at Your feet. Guard my mind and heart with Your peace that is beyond all human understanding. Where there is conflict, let me be a peacemaker. Where there is inner turmoil, speak Your word of peace over my soul. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Yesu, ninaipokea amani uliyoahidi. Naweka chini wasiwasi wangu, hofu zangu, na mawazo yangu ya wasiwasi miguuni Mwako. Linda akili na moyo wangu kwa amani yako inayopita ufahamu wote wa kibinadamu. Mahali ambapo kuna mgongano, niwe mfanya amani. Mahali ambapo kuna msongo wa ndani, sema neno lako la amani juu ya nafsi yangu. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'It Is Well With My Soul',
      author: 'Horatio G. Spafford',
      firstVerse: 'When peace, like a river, attendeth my way,\nWhen sorrows like sea billows roll;\nWhatever my lot, Thou hast taught me to say,\nIt is well, it is well with my soul.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Roho Yangu Iko Sawa',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Wakati amani, kama mto, inaandamana na njia yangu,\nWakati huzuni kama mawimbi ya bahari zinavyopiga;\nLolote hali yangu, umenifundisha kusema,\nIko sawa, iko sawa na roho yangu.',
      source: 'original'
    },
    blessing: 'May the Lord of peace himself give you peace always in every way. The Lord be with you all. (2 Thessalonians 3:16, KJV)',
    guidance: [
      'Meditate on Scripture about peace — Isaiah 26:3, John 14:27, Philippians 4:6–7.',
      'Practice thanksgiving in prayer; a grateful heart is a peaceful heart.',
      'Seek to resolve conflicts quickly and honestly rather than letting them fester.',
      'Protect your sleep and your Sabbath — physical rest supports inner peace.',
      'Spend time in nature, in silence, and in prayer to quiet a restless soul.'
    ]
  },
  {
    id: 'salvation',
    title: 'Salvation',
    icon: 'Sparkles',
    bibleRefStrings: [
      {
        reference: 'John 3:16',
        text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
        translation: 'KJV'
      },
      {
        reference: 'Romans 10:9',
        text: 'That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved.',
        translation: 'KJV'
      }
    ],
    explanation: 'Salvation is the greatest gift God has ever given — the rescue of broken human beings from sin and its consequences through the life, death, and resurrection of Jesus Christ. It is received by faith, not earned by works. No one is too far gone to be saved, and no sin is too great for God\'s grace to cover.',
    prayerEn: 'Lord Jesus, I believe that You are the Son of God. I believe that You died for my sins and rose from the dead. I confess that I have sinned and I cannot save myself. I turn from my sin and I turn to You. Come into my life as my Lord and Saviour. I receive Your gift of salvation. Write my name in the Book of Life. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Yesu, ninaamini kwamba Wewe ni Mwana wa Mungu. Ninaamini kwamba ulikufa kwa ajili ya dhambi zangu na ukafufuka kutoka kwa wafu. Nakiri kwamba nimetenda dhambi na siwezi kujiokoa mwenyewe. Ninaacha dhambi zangu na ninakuja Kwako. Ingia maishani mwangu kama Bwana na Mwokozi wangu. Ninaipokea zawadi yako ya wokovu. Andika jina langu katika Kitabu cha Uzima. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'Just As I Am',
      author: 'Charlotte Elliott',
      firstVerse: 'Just as I am, without one plea,\nBut that Thy blood was shed for me,\nAnd that Thou bidd\'st me come to Thee,\nO Lamb of God, I come, I come.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Ninavyokuwa Mimi',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Ninavyokuwa mimi, bila utetezi wowote,\nIsipokuwa kwamba damu yako ilimwagwa kwa ajili yangu,\nNa kwamba unaniita kukuja Kwako,\nEe Mwana-Kondoo wa Mungu, ninakuja, ninakuja.',
      source: 'original'
    },
    blessing: 'May the Lord confirm in your heart the assurance of your salvation, and may you know beyond all doubt that you are His beloved child. (Based on Romans 8:16)',
    guidance: [
      'Read the Gospel of John in full to understand who Jesus is and what He came to do.',
      'Tell someone about your decision to follow Christ — public declaration strengthens faith.',
      'Find a local church and begin attending regularly for fellowship and growth.',
      'Start reading the Bible daily and speaking with God in prayer every day.',
      'Know that doubts are normal — bring them honestly to God and to mature Christians.'
    ]
  },
  {
    id: 'addiction-recovery',
    title: 'Addiction & Recovery',
    icon: 'Heart',
    bibleRefStrings: [
      {
        reference: '1 Corinthians 10:13',
        text: 'There hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear it.',
        translation: 'KJV'
      },
      {
        reference: 'Galatians 5:1',
        text: 'Stand fast therefore in the liberty wherewith Christ hath made us free, and be not entangled again with the yoke of bondage.',
        translation: 'KJV'
      }
    ],
    explanation: 'Addiction is a form of bondage that affects the body, mind, and spirit. Recovery is possible — not through willpower alone but through the grace of God, the support of community, and often professional help. Scripture assures us that God always provides a way of escape from temptation, and that Christ has already purchased our freedom.',
    prayerEn: 'Lord Jesus, I am in bondage and I cannot break free on my own. I bring this addiction before You and I ask for Your power to set me free. Break every chain. Renew my mind and strengthen my will. Send the right people alongside me in this journey. Help me not to be ashamed to ask for help, and remind me that Your grace is sufficient for every weakness. In Jesus\' name, Amen.',
    prayerSw: 'Bwana Yesu, niko katika kifungo na siwezi kujifungua peke yangu. Ninaleta uraibu huu mbele Yako na kukuomba nguvu Zako ya kunifungua. Vunja kila mnyororo. Fanya upya akili yangu na uimarisha nia yangu. Tuma watu wanaofaa kunisaidia katika safari hii. Nisaidie kutoona aibu kuomba msaada, na nikumbushe kwamba neema yako inatosha kwa kila udhaifu. Kwa jina la Yesu, Amina.',
    hymnEn: {
      title: 'He Leadeth Me',
      author: 'Joseph H. Gilmore',
      firstVerse: 'He leadeth me, O blessed thought!\nO words with heavenly comfort fraught!\nWhate\'er I do, where\'er I be,\nStill \'tis God\'s hand that leadeth me.',
      source: 'Public domain, pre-1927'
    },
    hymnSw: {
      title: 'Yeye Ananiongoza',
      author: 'Original hymn for My Daily Walk With God',
      firstVerse: 'Yeye ananiongoza, wazo la baraka!\nManeno yenye faraja ya mbinguni!\nLolote nifanyalo, popote nilipo,\nBado ni mkono wa Mungu unaoongoza.',
      source: 'original'
    },
    blessing: 'May the Lord break every chain, restore your freedom in Christ, and surround you with the community you need to walk in lasting recovery. (Based on Luke 4:18)',
    guidance: [
      'Seek professional addiction counselling or a recovery programme alongside prayer.',
      'Be honest with a trusted pastor, elder, or Christian friend about your struggle.',
      'Remove yourself from situations and people that trigger the addiction.',
      'Replace the habit with Scripture memory, prayer, and healthy Christian community.',
      'Recovery takes time — do not give up after a setback; return to God and to your support community.'
    ]
  }
]
