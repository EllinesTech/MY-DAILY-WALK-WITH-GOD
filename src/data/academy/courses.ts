import type { AcademyCourse } from './types'

export const academyCourses: AcademyCourse[] = [
  // ─── Course 1: Foundations of Faith ───────────────────────────────────────
  {
    id: 'course-foundations',
    titleKey: 'courseFndTitle',
    descKey: 'courseFndDesc',
    lessons: [
      {
        id: 'fnd-1-god',
        titleKey: 'fndL1Title',
        scriptureRef: 'Genesis 1:1; John 1:1-3; Isaiah 46:9-10',
        content: [
          'The Bible opens with a declaration that settles all questions about ultimate origin: "In the beginning God created the heaven and the earth" (Genesis 1:1). Before the universe existed, before time began, God was. He is not a product of creation; He is the source of it. The word translated "God" here is the Hebrew Elohim — a plural form used with singular meaning — hinting from the very first verse at the triune nature of the one God.',
          'The Apostle John echoes this when he writes: "In the beginning was the Word, and the Word was with God, and the Word was God. The same was in the beginning with God. All things were made by him; and without him was not any thing made that was made" (John 1:1-3). The "Word" is the eternal Son of God. This passage teaches that God is both distinct in persons and unified in essence — the Father, the Son, and the Holy Spirit together are the one God of the Bible.',
          'God is not a God who can be surprised or outmanoeuvred. Through the prophet Isaiah He declares: "Remember the former things of old: for I am God, and there is none else; I am God, and there is none like me, Declaring the end from the beginning, and from ancient times the things that are not yet done" (Isaiah 46:9-10). He is all-knowing, all-powerful, and sovereign over history. This is not an abstract philosophical claim — it is an invitation to trust Him with your life.',
          'Understanding who God is changes everything. When you know that the God who created the cosmos also knows your name and numbers the hairs on your head (Matthew 10:30), anxiety gives way to confidence. Prayer ceases to be a religious exercise and becomes a real conversation with a living Person. The whole Christian life flows from this starting point: knowing God as He truly is.',
        ],
        quiz: [
          {
            question: 'What Hebrew word does Genesis 1:1 use for "God," hinting at His triune nature?',
            options: ['Yahweh', 'Elohim', 'Adonai', 'El Shaddai'],
            correctIndex: 1,
            explanation: 'Elohim is a plural Hebrew noun used with singular verb agreement, which theologians note as an early hint at the Trinity.',
          },
          {
            question: 'According to John 1:3, how much of creation was made through the Word?',
            options: ['Most things', 'The heavens only', 'All things', 'Only living things'],
            correctIndex: 2,
            explanation: 'John 1:3 states: "All things were made by him; and without him was not any thing made that was made." Nothing in creation is excluded.',
          },
          {
            question: 'In Isaiah 46:9-10, what does God claim as proof that He alone is God?',
            options: ['His miracles in Egypt', 'Declaring the end from the beginning', 'The parting of the Red Sea', 'The giving of the Law'],
            correctIndex: 1,
            explanation: 'God\'s ability to announce the future before it happens — "declaring the end from the beginning" — is His evidence that He alone is God.',
          },
          {
            question: 'What does the Christian doctrine of the Trinity teach?',
            options: ['There are three separate Gods', 'God changes from one person to another', 'One God exists in three distinct persons: Father, Son, and Holy Spirit', 'The Father is greater than the Son'],
            correctIndex: 2,
            explanation: 'The Trinity teaches one God in three co-equal, co-eternal persons. John 1:1 and Genesis 1:1 together lay the foundation for this doctrine.',
          },
        ],
      },
      {
        id: 'fnd-2-jesus',
        titleKey: 'fndL2Title',
        scriptureRef: 'John 1:14; Philippians 2:5-11; John 3:16',
        content: [
          'Jesus of Nazareth is the central figure of the Christian faith. The Apostle John, who knew Him personally, identifies Him as the eternal Word of God who "was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth" (John 1:14). This is called the Incarnation — God entering human history as a human being, while remaining fully God. Jesus is at once fully divine and fully human.',
          'The Apostle Paul describes this mystery with profound depth: "Let this mind be in you, which was also in Christ Jesus: Who, being in the form of God, thought it not robbery to be equal with God: But made himself of no reputation, and took upon him the form of a servant, and was made in the likeness of men: And being found in fashion as a man, he humbled himself, and became obedient unto death, even the death of the cross" (Philippians 2:5-8). Jesus did not cling to the privileges of divinity. He stepped down into our weakness, our pain, our mortality — to rescue us.',
          'Why did God become a man? John 3:16 gives the answer in what is perhaps the most famous verse in all of Scripture: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life." The motivation is love. The method is sacrifice. The result is the possibility of eternal life for anyone who believes. The cross was not a tragedy that God somehow turned into good — it was the predetermined plan of a God who loved humanity before the foundation of the world.',
          'The resurrection is the capstone of Jesus\' identity. Paul continues in Philippians 2:9-11: "Wherefore God also hath highly exalted him, and given him a name which is above every name: That at the name of Jesus every knee should bow, of things in heaven, and things in earth, and things under the earth; And that every tongue should confess that Jesus Christ is Lord, to the glory of God the Father." Jesus is risen, ascended, and reigning. He is not simply a great teacher of the past; He is the living Lord of the present.',
        ],
        quiz: [
          {
            question: 'John 1:14 says the Word "was made flesh." What does this describe?',
            options: ['Jesus becoming a spirit at baptism', 'The Incarnation — God becoming human in Jesus', 'The resurrection of Jesus', 'The creation of Adam'],
            correctIndex: 1,
            explanation: 'The Incarnation refers to the eternal Son of God taking on human nature in the person of Jesus Christ, while remaining fully divine.',
          },
          {
            question: 'According to Philippians 2:7, what did Jesus take on when He became human?',
            options: ['The form of an angel', 'The form of a servant', 'The glory of a king', 'The power of a prophet'],
            correctIndex: 1,
            explanation: 'Paul writes that Jesus "took upon him the form of a servant, and was made in the likeness of men" — emphasizing His voluntary humility.',
          },
          {
            question: 'What is the stated reason God sent His Son, according to John 3:16?',
            options: ['To judge the world', 'To fulfil the Law', 'Because He loved the world', 'To establish a new religion'],
            correctIndex: 2,
            explanation: 'John 3:16 explicitly states that the motivation was love: "For God so loved the world, that he gave his only begotten Son."',
          },
          {
            question: 'What does Philippians 2:9-11 say will happen at the name of Jesus?',
            options: ['Angels will sing', 'Every knee will bow and every tongue confess Him as Lord', 'The dead will rise immediately', 'The earth will be judged'],
            correctIndex: 1,
            explanation: 'Paul says every knee — in heaven, on earth, and under the earth — will bow, and every tongue will confess "Jesus Christ is Lord."',
          },
        ],
      },
      {
        id: 'fnd-3-spirit',
        titleKey: 'fndL3Title',
        scriptureRef: 'John 14:16-17; Acts 2:1-4; Galatians 5:22-23',
        content: [
          'The Holy Spirit is the third person of the Trinity — not a force or an influence, but a person with mind, will, and emotion. On the night before His crucifixion, Jesus promised His disciples: "And I will pray the Father, and he shall give you another Comforter, that he may abide with you for ever; Even the Spirit of truth; whom the world cannot receive, because it seeth him not, neither knoweth him: but ye know him; for he dwelleth with you, and shall be in you" (John 14:16-17). The word translated "Comforter" (Greek: Parakletos) means one called alongside to help — an advocate, a counsellor, a strengthener.',
          'The great public arrival of the Holy Spirit is recorded in Acts 2. The disciples were gathered in Jerusalem when "suddenly there came a sound from heaven as of a rushing mighty wind, and it filled all the house where they were sitting. And there appeared unto them cloven tongues like as of fire, and it sat upon each of them. And they were all filled with the Holy Ghost, and began to speak with other tongues, as the Spirit gave them utterance" (Acts 2:2-4). This was not the last time the Spirit would be poured out. Throughout Acts, and throughout church history, the Holy Spirit continues to come upon and dwell within believers.',
          'What does the Holy Spirit produce in a believer\'s life? Paul answers this with the celebrated list known as the fruit of the Spirit: "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, Meekness, temperance: against such there is no law" (Galatians 5:22-23). Note that Paul says "fruit" (singular) — it is one integrated character, not a menu of separate achievements. The Holy Spirit does not simply help you be a better version of yourself; He works in you to produce the actual character of Jesus.',
          'Every believer in Jesus Christ has the Holy Spirit dwelling within them (Romans 8:9). The Spirit convicts us of sin, guides us into truth, intercedes for us in prayer, and distributes gifts for building up the church. Living "in the Spirit" means keeping in step with Him — actively yielding to His leading rather than the drives of the sinful nature. The Christian life is not willpower; it is the supernatural work of a divine person living within.',
        ],
        quiz: [
          {
            question: 'What does the Greek word "Parakletos" (translated "Comforter" in John 14:16) mean?',
            options: ['Invisible helper', 'One called alongside to help', 'Breath of life', 'Spirit of fire'],
            correctIndex: 1,
            explanation: 'Parakletos means "one called alongside to help" — capturing the roles of advocate, counsellor, and strengthener.',
          },
          {
            question: 'On the Day of Pentecost (Acts 2:1-4), what did the disciples begin to do as the Spirit filled them?',
            options: ['Heal the sick', 'Raise the dead', 'Speak in other tongues', 'Walk on water'],
            correctIndex: 2,
            explanation: 'Acts 2:4 records that "they were all filled with the Holy Ghost, and began to speak with other tongues, as the Spirit gave them utterance."',
          },
          {
            question: 'Paul uses the singular word "fruit" in Galatians 5:22. What does this suggest?',
            options: ['Only one quality matters', 'The qualities are achieved one by one', 'The qualities are one integrated character produced by the Spirit', 'The list is not complete'],
            correctIndex: 2,
            explanation: 'The singular "fruit" suggests these qualities form one unified character produced by the Holy Spirit — not separate achievements to be earned individually.',
          },
          {
            question: 'Which of the following is listed as part of the fruit of the Spirit in Galatians 5:22-23?',
            options: ['Wisdom', 'Courage', 'Eloquence', 'Longsuffering'],
            correctIndex: 3,
            explanation: 'The nine qualities listed are: love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, temperance. Wisdom and courage are not in this list.',
          },
        ],
      },
      {
        id: 'fnd-4-bible',
        titleKey: 'fndL4Title',
        scriptureRef: '2 Timothy 3:16-17; Hebrews 4:12; Psalm 119:105',
        content: [
          'The Bible is not simply a religious book or a collection of ancient wisdom. The Apostle Paul describes its nature in terms that are unambiguous: "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness: That the man of God may be perfect, throughly furnished unto all good works" (2 Timothy 3:16-17). The phrase "given by inspiration of God" translates the Greek theopneustos — literally "God-breathed." The Scriptures carry the breath of God Himself.',
          'The Bible is not merely about God; it is from God. That does not mean God dictated every word as if the human authors were mechanical typewriters. Rather, the Holy Spirit worked through their personalities, vocabularies, backgrounds, and emotions — producing a book that is both genuinely human and divinely authoritative. Peter explains it this way: "holy men of God spake as they were moved by the Holy Ghost" (2 Peter 1:21). The whole Bible — both Testaments, all 66 books — is profitable and reliable.',
          'The writer of Hebrews describes Scripture\'s penetrating power: "For the word of God is quick, and powerful, and sharper than any twoedged sword, piercing even to the dividing asunder of soul and spirit, and of the joints and marrow, and is a discerner of the thoughts and intents of the heart" (Hebrews 4:12). The Bible is a living word. When you read it, it reads you. It surfaces things in your heart that nothing else can reach — not to condemn you, but to correct and restore you.',
          'The Psalmist, who treasured the Word long before the New Testament was written, expressed what generations of believers have experienced: "Thy word is a lamp unto my feet, and a light unto my path" (Psalm 119:105). Daily reading of Scripture is not a duty to discharge; it is light for the journey. Without it, you navigate life in the dark. With it, you can see the next step — not necessarily the whole road, but enough to walk faithfully one day at a time.',
        ],
        quiz: [
          {
            question: 'What does the Greek word "theopneustos" (translated "given by inspiration of God") literally mean?',
            options: ['Written by angels', 'God-breathed', 'Historically accurate', 'Spiritually helpful'],
            correctIndex: 1,
            explanation: 'Theopneustos is a compound of theos (God) and pneustos (breathed). It describes Scripture as carrying God\'s own breath — making it His living word.',
          },
          {
            question: 'According to 2 Timothy 3:16, for what four purposes is Scripture profitable?',
            options: ['Preaching, worship, prophecy, prayer', 'Doctrine, reproof, correction, instruction in righteousness', 'History, law, poetry, prophecy', 'Salvation, healing, deliverance, blessing'],
            correctIndex: 1,
            explanation: 'Paul lists four uses: doctrine (what to believe), reproof (what is wrong), correction (how to get right), instruction in righteousness (how to stay right).',
          },
          {
            question: 'Hebrews 4:12 describes God\'s word as sharper than a "twoedged sword" and able to discern what?',
            options: ['Future events', 'Hidden sins of others', 'The thoughts and intents of the heart', 'The will of angels'],
            correctIndex: 2,
            explanation: 'Hebrews 4:12 says Scripture is "a discerner of the thoughts and intents of the heart" — meaning it exposes our inward motives, not just our outward actions.',
          },
          {
            question: 'In Psalm 119:105, the Psalmist says God\'s word is "a lamp unto my feet." What does this metaphor suggest about reading Scripture?',
            options: ['You need to read it only on special occasions', 'It gives you just enough light for the next step of the journey', 'It predicts every detail of your future', 'It makes no difference in everyday life'],
            correctIndex: 1,
            explanation: 'A lamp at your feet illuminates the path immediately in front of you — not the whole road. Daily Scripture reading gives moment-by-moment guidance for life.',
          },
        ],
      },
    ],
  },

  // ─── Course 2: The Lord's Prayer ───────────────────────────────────────────
  {
    id: 'course-lords-prayer',
    titleKey: 'courseLPTitle',
    descKey: 'courseLPDesc',
    lessons: [
      {
        id: 'lp-1-father',
        titleKey: 'lpL1Title',
        scriptureRef: 'Matthew 6:9',
        content: [
          'Jesus opens the Lord\'s Prayer with two words that overturn every religious assumption: "Our Father." In a world where the dominant conception of God was of a distant, unapproachable sovereign, these words were staggering. The Hebrew word Jesus likely used was "Abba" — an intimate, familial word closer to "Dad" than the formal "Father." Through Jesus, we have been given the right to approach the Creator of the universe as a loving parent who knows us and delights in us.',
          'The word "our" is equally significant. Prayer is not a solo activity. Even when you pray alone in your room (as Jesus instructs in Matthew 6:6), you pray as a member of a family. You bring your brothers and sisters with you in spirit. You intercede for them; you remember you are not the only one God cares for. This posture prevents prayer from becoming a self-centred transaction and shapes it into a family conversation.',
          '"Which art in heaven" — this phrase holds the tension the whole prayer will carry: God is intimate enough to be called Father, and holy enough to dwell in heaven. He is both near and exalted. This keeps prayer from becoming too casual on one side, or too distant and formal on the other. We come boldly (Hebrews 4:16) but we come to One who is infinite, holy, and glorious.',
          'Beginning prayer with "Our Father" is a declaration of identity before it is a petition. You are not an orphan begging at a stranger\'s door. You are a child coming home. The whole tone of your prayer changes when you internalize this. You do not need to convince God to hear you; He already leans in toward you because you belong to Him through faith in Jesus Christ.',
        ],
        quiz: [
          {
            question: 'What Aramaic word did Jesus most likely use, translated as "Father," that reflects intimate family relationship?',
            options: ['El', 'Adonai', 'Abba', 'Elohim'],
            correctIndex: 2,
            explanation: 'Abba (Romans 8:15, Galatians 4:6) is an intimate term — closer to "Dad" in English. It reflects the closeness of the relationship Jesus opens to us.',
          },
          {
            question: 'Why is the word "our" in "Our Father" significant for how we approach prayer?',
            options: ['It means we must pray in a group', 'It reminds us we pray as part of a family, not as isolated individuals', 'It is simply a traditional phrase', 'It shows God belongs to everyone without distinction'],
            correctIndex: 1,
            explanation: 'Even in private prayer, "our" shapes us as members of a community. We carry others with us and avoid making prayer purely self-centred.',
          },
          {
            question: 'What tension does the phrase "which art in heaven" introduce into the prayer?',
            options: ['God is far away and hard to reach', 'God is both intimately close (Father) and infinitely holy (in heaven)', 'Heaven is where prayers are stored', 'We should not expect immediate answers'],
            correctIndex: 1,
            explanation: 'The prayer holds intimacy and reverence together: He is Father (near, accessible) and He is in heaven (holy, exalted). Both truths shape how we pray.',
          },
          {
            question: 'According to Hebrews 4:16, with what attitude should we come to God in prayer?',
            options: ['With fear and trembling only', 'Boldly, to find grace and help in time of need', 'Silently, without words', 'Only through a priest or mediator'],
            correctIndex: 1,
            explanation: 'Hebrews 4:16 says: "Let us therefore come boldly unto the throne of grace, that we may obtain mercy, and find grace to help in time of need."',
          },
        ],
      },
      {
        id: 'lp-2-kingdom',
        titleKey: 'lpL2Title',
        scriptureRef: 'Matthew 6:10',
        content: [
          '"Hallowed be thy name. Thy kingdom come. Thy will be done in earth, as it is in heaven." The first three petitions of the Lord\'s Prayer are not about us. They are about God — His honour, His reign, His will. This is the right priority. Before we ask for anything, we orient ourselves around God\'s agenda rather than our own. This is what makes Christian prayer fundamentally different from religious petitioning.',
          '"Hallowed be thy name" means: let Your name be treated as holy — by me, in my life, in this world. A name in biblical culture was not merely a label; it carried the full character and reputation of the person. To hallow God\'s name is to live in a way that accurately represents who He is. When we sin, we "take the LORD\'s name in vain" in the deepest sense — we misrepresent Him to the world. This petition is a commitment to God-honouring living.',
          '"Thy kingdom come" is an eschatological petition — it looks forward to the full and final establishment of God\'s rule on earth. But it is not merely future. Every time a person comes to faith, every time justice is done, every time the sick are healed or the poor are served in Jesus\' name, the kingdom breaks through. We are not simply waiting for the kingdom; we are participating in its advance.',
          '"Thy will be done in earth, as it is in heaven." In heaven, God\'s will is done perfectly, immediately, joyfully. That is the standard. This petition asks that the same quality of obedience would characterize life on earth — beginning with the life of the person praying. Praying "thy will be done" is not passive resignation; it is an active declaration of surrender and trust. It was the prayer Jesus prayed in Gethsemane (Matthew 26:42), and it changed history.',
        ],
        quiz: [
          {
            question: 'What do the first three petitions of the Lord\'s Prayer have in common?',
            options: ['They all ask for personal needs', 'They are all focused on God — His honour, reign, and will', 'They are all about the future', 'They must be prayed in a specific order to be effective'],
            correctIndex: 1,
            explanation: 'The first three petitions — hallowed be thy name, thy kingdom come, thy will be done — all concern God\'s agenda before any personal requests are made.',
          },
          {
            question: 'In biblical culture, what did a person\'s "name" represent?',
            options: ['Their family lineage only', 'Their full character and reputation', 'Their social status', 'Their trade or profession'],
            correctIndex: 1,
            explanation: 'In the ancient Near East, a name carried one\'s full identity and reputation. To hallow God\'s name means to represent His character accurately in how we live.',
          },
          {
            question: 'Where did Jesus Himself pray "thy will be done," and what was at stake?',
            options: ['In the Temple, on the Sabbath', 'On the Mount of Transfiguration', 'In Gethsemane, before His arrest and crucifixion', 'At the Last Supper'],
            correctIndex: 2,
            explanation: 'Matthew 26:42 records Jesus praying "thy will be done" in Gethsemane. His surrender there made the cross — and our salvation — possible.',
          },
          {
            question: 'How does "thy kingdom come" apply to the present, not just the future?',
            options: ['It has no present application; it is entirely about the Second Coming', 'The kingdom breaks through now whenever the gospel advances, justice is done, and people serve in Jesus\' name', 'It means Christians should take political control of governments', 'It refers only to church attendance growing'],
            correctIndex: 1,
            explanation: 'The kingdom is both "already" (present in Jesus\' ministry and ongoing work) and "not yet" (awaiting its final consummation). We participate in its advance now.',
          },
        ],
      },
      {
        id: 'lp-3-bread',
        titleKey: 'lpL3Title',
        scriptureRef: 'Matthew 6:11',
        content: [
          '"Give us this day our daily bread." After three God-centred petitions, the prayer descends to the most basic human need: food. This is deliberate. God is interested in every dimension of your life — not just the spiritual heights, but the ordinary need to eat. The word "daily" translates the Greek epiousios, which may mean "for today," "for the coming day," or possibly "necessary for existence." All three meanings point to the same reality: we are creatures who depend on God for sustenance.',
          'The petition is deeply counter-cultural. Modern life conditions us to plan, stockpile, and secure our own futures. We work hard to ensure we never have to depend on anyone. But "give us this day our daily bread" is a prayer for today\'s provision — not next month\'s, not retirement\'s. It echoes the manna in the wilderness, where God instructed Israel to gather only what they needed for each day, with the exception of Sabbath provision (Exodus 16:4). The discipline was not poverty; it was trust.',
          'Jesus follows this petition with a warning against anxiety in Matthew 6:25-34, reminding His listeners that the God who feeds the birds of the air and clothes the lilies of the field will certainly care for His children. "Seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you" (Matthew 6:33). The antidote to material anxiety is not more savings; it is more prayer, rooted in a deeper trust in the Father\'s care.',
          'Praying for daily bread also sanctifies ordinary life. Every meal becomes a gift. Every pay cheque becomes an answer to prayer. Every roof over your head is a provision from a Father who notices. This prayer does not remove the responsibility to work (2 Thessalonians 3:10), but it locates the ultimate source of all provision in God rather than in our own effort. Work becomes cooperation with God\'s provision rather than competition with it.',
        ],
        quiz: [
          {
            question: 'The Greek word "epiousios" (daily in "daily bread") most likely means what?',
            options: ['Spiritual and supernatural', 'Necessary for today\'s existence', 'Reserved for special occasions', 'Given only to the deserving'],
            correctIndex: 1,
            explanation: 'Epiousios points to the bread needed for today — necessary sustenance. It is linked to the wilderness manna principle of trusting God for daily provision.',
          },
          {
            question: 'What wilderness episode does the "daily bread" petition echo?',
            options: ['The parting of the Red Sea', 'The water from the rock at Meribah', 'The manna in the wilderness, gathered daily', 'The bronze serpent in Numbers 21'],
            correctIndex: 2,
            explanation: 'Exodus 16:4 records God giving manna daily. Israel was to gather only what was needed for the day, learning to depend on God rather than their own stockpile.',
          },
          {
            question: 'In Matthew 6:33, what does Jesus say is the antidote to anxiety about material needs?',
            options: ['Working harder and saving more', 'Seeking first the kingdom of God and His righteousness', 'Giving generously to the poor', 'Fasting regularly'],
            correctIndex: 1,
            explanation: 'Jesus says "Seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you" — priority of focus, not passive inaction.',
          },
          {
            question: 'What does praying "give us this day our daily bread" do to ordinary activities like working and eating?',
            options: ['It removes the need to work', 'It makes us passive about practical responsibilities', 'It sanctifies them as acts of dependence and gratitude toward God', 'It is only relevant in times of poverty'],
            correctIndex: 2,
            explanation: 'The prayer transforms ordinary provision into an act of trust in God, making every meal and pay cheque a recognized gift — without removing the call to work responsibly.',
          },
        ],
      },
      {
        id: 'lp-4-forgive',
        titleKey: 'lpL4Title',
        scriptureRef: 'Matthew 6:12',
        content: [
          '"And forgive us our debts, as we forgive our debtors." Of the six petitions in the Lord\'s Prayer, this is the only one Jesus immediately elaborates on after the prayer ends (Matthew 6:14-15). The forgiveness we have received from God is inseparable from the forgiveness we extend to others. This does not mean we earn our forgiveness by forgiving — that would contradict the entire New Testament message of grace. Rather, a person who has truly received God\'s forgiveness will find it possible to forgive others, because they know the weight of what they have been pardoned.',
          'The word translated "debts" (Greek: opheilemata) is used in a literal financial sense — something owed. In spiritual terms, every sin is a debt: a failure to give God what is rightfully His — our obedience, our love, our worship. We owe a debt we can never pay. That is why forgiveness is not a reward but a gift. Jesus paid the debt on the cross. 1 John 1:9 promises: "If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness."',
          'Unforgiveness is one of the most destructive forces in a human life. It poisons the one who carries it far more than the one who caused the offence. The parable of the unforgiving servant (Matthew 18:21-35) depicts a man who was forgiven a debt equivalent to millions of pounds, then refused to forgive a colleague\'s tiny debt. The king\'s response was to hand him over to the torturers. Jesus explains: "So likewise shall my heavenly Father do also unto you, if ye from your hearts forgive not every one his brother their trespasses" (Matthew 18:35).',
          'Forgiving does not mean excusing sin, pretending hurt did not happen, or immediately reconciling a broken relationship. Forgiveness is a decision of the will to release someone from the debt they owe you, to stop demanding that they pay you back through suffering or regret. It is not primarily for them; it is an act of obedience that frees you. And it is possible because you have first been forgiven by God — a forgiveness so vast that any offence against you shrinks in comparison.',
        ],
        quiz: [
          {
            question: 'Of all the petitions in the Lord\'s Prayer, which one does Jesus immediately expand on after the prayer concludes?',
            options: ['Hallowed be thy name', 'Give us daily bread', 'Forgive us our debts as we forgive our debtors', 'Lead us not into temptation'],
            correctIndex: 2,
            explanation: 'Matthew 6:14-15 follows the prayer with a direct commentary on forgiveness, underscoring its unique importance in the life of a disciple.',
          },
          {
            question: 'What does "debts" (Greek: opheilemata) represent in a spiritual context?',
            options: ['Financial obligations to the church', 'Our failure to give God what is rightfully His — obedience, love, and worship', 'Sins committed specifically against other people', 'Religious duties left undone'],
            correctIndex: 1,
            explanation: 'Sin is framed as a debt — something owed to God that we have withheld. This is why forgiveness is not earned but given: Jesus paid the debt we could never pay.',
          },
          {
            question: 'In 1 John 1:9, what two things does God promise when we confess our sins?',
            options: ['Prosperity and peace', 'Forgiveness and cleansing from all unrighteousness', 'Power and wisdom', 'Joy and long life'],
            correctIndex: 1,
            explanation: '1 John 1:9: "he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness" — both pardon and purification.',
          },
          {
            question: 'What does forgiving someone NOT require, according to Christian teaching?',
            options: ['A decision of the will', 'Excusing or minimizing the wrong done', 'Releasing the person from the debt they owe you', 'Acting in obedience to God'],
            correctIndex: 1,
            explanation: 'Forgiveness is not the same as excusing sin or pretending hurt did not happen. It is releasing the debt — which is an act of will and obedience, not denial.',
          },
        ],
      },
      {
        id: 'lp-5-deliver',
        titleKey: 'lpL5Title',
        scriptureRef: 'Matthew 6:13',
        content: [
          '"And lead us not into temptation, but deliver us from evil." The prayer ends where the battle of the Christian life is fought — at the intersection of temptation, moral testing, and spiritual warfare. This petition is often misunderstood as implying that God might lead us into temptation; James 1:13 makes clear He does not. The prayer is better understood as: "Do not let us be brought into the place of testing beyond what we can bear" — a request for God\'s protective leading through the dangers of this world.',
          'The word "evil" in "deliver us from evil" can be translated from the Greek either as "evil" (the abstract power of evil) or "the evil one" (a personal being, the devil). Both interpretations are well-supported, and both are true. We live in a world shaped by sin, and we have a personal adversary who "walketh about, seeking whom he may devour" (1 Peter 5:8). We need deliverance from both. The prayer acknowledges our vulnerability and our need for a protector.',
          'Paul elaborates this truth in Ephesians 6:10-18, where he describes the armour of God: truth, righteousness, the gospel of peace, faith, salvation, the Word of God, and prayer. These are not human strategies but divine provisions. The Christian does not fight for victory; they fight from a victory already won at the cross. "Nay, in all these things we are more than conquerors through him that loved us" (Romans 8:37). The battle is real, but the outcome is not in question.',
          'Paul also promises: "God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear it" (1 Corinthians 10:13). Every temptation comes with an exit. Prayer is part of how we find that exit — not by asserting our strength, but by calling on the One who has already overcome. Ending the Lord\'s Prayer with this petition is a reminder that the Christian life requires daily dependence, daily protection, and daily victory sought through prayer.',
        ],
        quiz: [
          {
            question: 'James 1:13 clarifies that God does not tempt anyone with evil. How should "lead us not into temptation" then be understood?',
            options: ['As a warning that God may sometimes lead us into sin to test us', 'As a request not to be brought into testing beyond what we can bear', 'As an admission that we cannot trust God\'s leading', 'As a prayer only relevant in times of great crisis'],
            correctIndex: 1,
            explanation: 'The petition asks for God\'s protective guidance — that He would not allow us to enter trials that overwhelm us — not suggesting God is the source of temptation.',
          },
          {
            question: 'The Greek word behind "evil" in "deliver us from evil" (Matthew 6:13) can be translated as what?',
            options: ['Sickness or suffering', 'Either "evil" (the abstract power) or "the evil one" (the devil)', 'Sin in general', 'Only personal wrongdoing'],
            correctIndex: 1,
            explanation: 'Greek poneros can mean the abstract force of evil or the personal figure of the evil one (the devil). Both translations are theologically valid and complementary.',
          },
          {
            question: 'According to 1 Corinthians 10:13, what does God always provide alongside every temptation?',
            options: ['Extra strength to resist alone', 'A way to escape, so we are able to bear it', 'A sign that the temptation is not real', 'Immediate punishment for giving in'],
            correctIndex: 1,
            explanation: 'Paul says God "will with the temptation also make a way to escape" — meaning we are never trapped. There is always an exit God provides.',
          },
          {
            question: 'Paul says in Romans 8:37 that through Jesus, believers are described as what in the face of trials?',
            options: ['Barely surviving', 'More than conquerors', 'Waiting for rescue', 'Without hope in themselves'],
            correctIndex: 1,
            explanation: 'Romans 8:37: "Nay, in all these things we are more than conquerors through him that loved us" — victory is not earned but given through Christ.',
          },
        ],
      },
    ],
  },

  // ─── Course 3: Walking in the Spirit ──────────────────────────────────────
  {
    id: 'course-spirit',
    titleKey: 'courseSpiritTitle',
    descKey: 'courseSpiritDesc',
    lessons: [
      {
        id: 'spirit-1-born-again',
        titleKey: 'spiritL1Title',
        scriptureRef: 'John 3:1-8',
        content: [
          'One night, a highly educated religious leader named Nicodemus came to Jesus with a question. Nicodemus was a Pharisee and a member of the Sanhedrin — the most respected religious council in Israel. He addressed Jesus respectfully: "Rabbi, we know that thou art a teacher come from God" (John 3:2). Jesus replied with a statement that cut through all of Nicodemus\'s religious credentials: "Verily, verily, I say unto thee, Except a man be born again, he cannot see the kingdom of God" (John 3:3). Whatever Nicodemus had achieved religiously, it was not enough.',
          '"Born again" — the Greek is anothen, which can mean "from above" as well as "again." Jesus is describing a birth that comes from God, not from human effort. Nicodemus, brilliant but literal-minded in this moment, objects: "How can a man be born when he is old? can he enter the second time into his mother\'s womb, and be born?" (John 3:4). Jesus explains: "Except a man be born of water and of the Spirit, he cannot enter into the kingdom of God. That which is born of the flesh is merely flesh; and that which is born of the Spirit is spirit" (John 3:5-6). Physical birth brings physical life; spiritual birth brings spiritual life.',
          'What does it mean to be born of the Spirit? Jesus uses the wind as a metaphor: "The wind bloweth where it listeth, and thou hearest the sound thereof, but canst not tell whence it cometh, and whither it goeth: so is every one that is born of the Spirit" (John 3:8). The new birth is real and observable in its effects — a changed life — but its source is divine and sovereign. It is not something you work up. It is something God does in you when you respond in faith to Jesus.',
          'The new birth is the absolute beginning of the Christian life — not its pinnacle. Everyone who trusts in Jesus Christ is born again, receives eternal life, and is made a new creation: "Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new" (2 Corinthians 5:17). This is not a gradual moral improvement program. It is a new beginning, a new nature, a new identity. The same Spirit who hovered over the original creation now moves over your life to create something completely new.',
        ],
        quiz: [
          {
            question: 'What is the Greek word Jesus uses that is translated "born again," and what else can it mean?',
            options: ['Palingenesia — regeneration', 'Anothen — which also means "from above"', 'Metanoia — which means repentance', 'Kainos — which means new'],
            correctIndex: 1,
            explanation: 'Anothen can mean both "again" and "from above," capturing both the newness and the divine origin of the spiritual birth Jesus describes.',
          },
          {
            question: 'Jesus tells Nicodemus that one must be born "of water and of the Spirit." What does the new birth of the Spirit produce?',
            options: ['Physical health', 'Religious knowledge', 'Spiritual life — the capacity to know and experience God', 'Moral perfection from the moment of conversion'],
            correctIndex: 2,
            explanation: 'Jesus distinguishes physical birth (flesh produces flesh) from spiritual birth (Spirit produces spirit). The new birth gives the capacity for a living relationship with God.',
          },
          {
            question: 'Jesus uses the wind as a metaphor for the new birth. What point does this illustration make?',
            options: ['The Spirit is unpredictable and unreliable', 'The new birth is invisible and unreal', 'The Spirit\'s work is real and observable in its effects, though its source is beyond human control', 'Only some people are chosen for new birth'],
            correctIndex: 2,
            explanation: 'You can hear and feel the wind without seeing where it comes from. Similarly, the new birth\'s effects (a changed life) are observable even though the source is sovereign and divine.',
          },
          {
            question: 'According to 2 Corinthians 5:17, what happens to old things when someone is in Christ?',
            options: ['They are gradually reformed over many years', 'They are suppressed but remain', 'They are passed away — all things become new', 'They must be confessed publicly before they pass'],
            correctIndex: 2,
            explanation: '2 Corinthians 5:17: "if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new." The new birth is a radical new beginning.',
          },
        ],
      },
      {
        id: 'spirit-2-fruit',
        titleKey: 'spiritL2Title',
        scriptureRef: 'Galatians 5:22-23',
        content: [
          'In Galatians 5, Paul describes two ways of living. The first is life according to the "flesh" — the sinful nature with its desires for self-gratification, pride, and independence from God. The second is life "in the Spirit" — a life surrendered to and led by the Holy Spirit. The contrast is stark: the works of the flesh include sexual immorality, envy, hatred, and strife. The fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, and temperance (Galatians 5:19-23).',
          '"Love" (Greek: agape) heads the list because it is the foundational character of God and the summary of the entire law (Matthew 22:37-40). Agape is not a feeling but a commitment — to seek the good of another regardless of how you feel. "Joy" is not happiness dependent on circumstances; it is a deep gladness rooted in who God is and what He has done, available even in suffering (James 1:2-3). "Peace" (Greek: eirene) is the wholeness and right-ordering of a life aligned with God — Hebrews calls it peace "which passeth all understanding" (Philippians 4:7).',
          '"Longsuffering" is patient endurance under provocation — the refusal to retaliate when wronged. "Gentleness" (or kindness) is active goodness toward others, especially the vulnerable. "Goodness" is a moral excellence that expresses itself in generous action. "Faith" here likely means faithfulness — reliability, trustworthiness in keeping commitments. "Meekness" is not weakness but power under control — the quiet strength that does not need to assert itself. "Temperance" (or self-control) is the ability to govern one\'s desires and impulses.',
          'Paul says "against such there is no law" — meaning these qualities need no external policing. When a person is genuinely producing the fruit of the Spirit, they are naturally fulfilling every demand the law makes. This is the Christian vision of ethics: not rules to comply with, but a character to be grown. And crucially, the word "fruit" (singular) reminds us that this is not a pick-and-choose list. The Holy Spirit grows all nine together, in the same way a healthy tree produces healthy fruit across all its branches.',
        ],
        quiz: [
          {
            question: 'What Greek word is used for "love" at the start of the fruit of the Spirit list, and what characterizes it?',
            options: ['Eros — romantic love', 'Philia — friendship love', 'Storge — family affection', 'Agape — commitment to the good of another regardless of feeling'],
            correctIndex: 3,
            explanation: 'Agape is the characteristic love of God — it acts for another\'s good without requiring reciprocation or favorable feeling. It heads the list as the foundation of all the others.',
          },
          {
            question: 'In Galatians 5, Paul frames two opposing ways of living. What are they?',
            options: ['Law versus grace', 'The old covenant versus the new covenant', 'Life according to the flesh versus life in the Spirit', 'Jewish Christians versus Gentile Christians'],
            correctIndex: 2,
            explanation: 'Paul\'s entire argument in Galatians 5:16-25 contrasts the "flesh" (self-driven, sinful nature) with the "Spirit" (the Holy Spirit\'s leading and empowering).',
          },
          {
            question: 'Paul uses the singular "fruit" rather than "fruits." Why is this theologically significant?',
            options: ['It is a grammatical error in the original', 'The qualities are one integrated character produced together, not a menu of separate achievements', 'Only one quality is truly important', 'The list applies only to church leaders'],
            correctIndex: 1,
            explanation: 'The singular "fruit" emphasizes that these nine qualities are aspects of one character produced by the Spirit — not separate traits that can be selectively developed.',
          },
          {
            question: 'What does "meekness" in Galatians 5:23 mean?',
            options: ['Weakness and passivity', 'Power under control — strength that does not need to assert itself', 'Excessive humility that refuses all leadership', 'Emotional detachment from conflict'],
            correctIndex: 1,
            explanation: 'Biblical meekness is not the absence of strength but its proper governance. Moses is described as the meekest man on earth (Numbers 12:3) while also being a bold leader.',
          },
        ],
      },
      {
        id: 'spirit-3-gifts',
        titleKey: 'spiritL3Title',
        scriptureRef: '1 Corinthians 12:1-11',
        content: [
          'In 1 Corinthians 12, Paul addresses believers who were confused about the supernatural gifts of the Holy Spirit — a confusion that was causing pride among those with showy gifts and shame among those with less visible ones. He opens with an important claim: "Now concerning spiritual gifts, brethren, I would not have you ignorant" (1 Corinthians 12:1). Ignorance about spiritual gifts is not a neutral condition; it leads to both disorder and missed empowerment. God intends His church to operate with all the gifts in full use.',
          '"Now there are diversities of gifts, but the same Spirit" (1 Corinthians 12:4). The gifts listed in verses 8-10 include the word of wisdom, the word of knowledge, faith (beyond ordinary saving faith — a special gift of believing God for specific miracles), gifts of healing, working of miracles, prophecy, discerning of spirits, divers kinds of tongues (speaking in a language not naturally known), and interpretation of tongues. This is not an exhaustive list — Romans 12 and Ephesians 4 add others — but it gives a window into the Spirit\'s varied working.',
          '"But all these worketh that one and the selfsame Spirit, dividing to every man severally as he will" (1 Corinthians 12:11). The gifts are sovereignly distributed by the Spirit — not earned, not inherited, not achieved through spiritual performance. Their purpose is explicitly stated: "the manifestation of the Spirit is given to every man to profit withal" — that is, for the common good (1 Corinthians 12:7). Gifts are never for self-glorification; they are tools for building others up.',
          'The context of chapter 12 leads directly into chapter 13 — the great chapter on love. Paul\'s argument is that gifts without love are spiritually empty: "Though I speak with the tongues of men and of angels, and have not charity, I am become as sounding brass, or a tinkling cymbal" (1 Corinthians 13:1). The gifts are expressions of the Spirit; love is the character of the Spirit. The two must always go together. A church rich in gifts but poor in love is a noisy and destructive place. A church rich in both is a foretaste of heaven.',
        ],
        quiz: [
          {
            question: 'What is Paul\'s stated reason for writing about spiritual gifts in 1 Corinthians 12:1?',
            options: ['To warn against counterfeits', 'Because he would not have believers remain ignorant about them', 'To list which gifts had already ceased', 'To correct those who claimed too many gifts'],
            correctIndex: 1,
            explanation: 'Paul says "I would not have you ignorant" — indicating that understanding spiritual gifts is not optional for the church. Ignorance causes disorder and missed empowerment.',
          },
          {
            question: 'According to 1 Corinthians 12:7, for what purpose is the manifestation of the Spirit given to each person?',
            options: ['For personal spiritual growth', 'For the common good — to profit all', 'For signs to unbelievers', 'For private devotional use'],
            correctIndex: 1,
            explanation: '1 Corinthians 12:7 says the manifestation is given "to profit withal" — meaning for the benefit of the whole body, not for individual spiritual self-sufficiency.',
          },
          {
            question: 'Who decides which spiritual gift each believer receives, according to 1 Corinthians 12:11?',
            options: ['The church elders through prayer and laying on of hands', 'The believer, through earnest seeking', 'The Holy Spirit, as He wills', 'It depends on how long someone has been a Christian'],
            correctIndex: 2,
            explanation: '"But all these worketh that one and the selfsame Spirit, dividing to every man severally as he will" — the Spirit sovereignly distributes gifts according to His purposes.',
          },
          {
            question: 'Paul places chapter 13 (on love) immediately after his teaching on gifts. What does this sequencing teach?',
            options: ['Love replaces the need for gifts', 'Gifts are superior to love in church life', 'Gifts must be exercised with love or they become empty and destructive', 'Only those with the gift of love should use other gifts'],
            correctIndex: 2,
            explanation: '1 Corinthians 13:1 says gifts without love are like clanging noise. Love is the character that must animate all gifts — they are the Spirit\'s tools; love is the Spirit\'s nature.',
          },
        ],
      },
      {
        id: 'spirit-4-armour',
        titleKey: 'spiritL4Title',
        scriptureRef: 'Ephesians 6:10-18',
        content: [
          'Paul closes his letter to the Ephesians with an urgent appeal: "Finally, my brethren, be strong in the Lord, and in the power of his might. Put on the whole armour of God, that ye may be able to stand against the wiles of the devil" (Ephesians 6:10-11). The word "wiles" (Greek: methodeia) means scheming strategies — a word that underscores that our spiritual enemy is not random or careless; he works systematically. The armour of God is not optional equipment for elite Christians; it is the basic provision for every believer facing a real enemy.',
          'The first three pieces of armour are defensive foundations: the belt of truth (a commitment to honesty and doctrinal accuracy), the breastplate of righteousness (the imputed righteousness of Christ that guards the heart from condemnation), and the shoes of the gospel of peace (a readiness to share the gospel — but also a stable footing in the peace of God that can\'t be shaken). Truth, righteousness, and peace are not strategies; they are the settled character of a person in Christ.',
          'The next two are active implements: the shield of faith and the helmet of salvation. "Above all, taking the shield of faith, wherewith ye shall be able to quench all the fiery darts of the wicked" (Ephesians 6:16). The fiery darts are the lies, doubts, and accusations the enemy fires into our minds. Faith — trusting what God has said over what the enemy suggests — extinguishes them. The helmet of salvation guards the mind: knowing that you are saved and secure in Christ is the greatest cognitive protection a believer can have.',
          'The sword of the Spirit — "which is the word of God" (Ephesians 6:17) — is the only offensive weapon in the list. Jesus wielded it in the wilderness when Satan tempted Him, responding each time with "It is written" (Matthew 4:4,7,10). A believer who does not know Scripture is an unarmed soldier in a real battle. The armour passage ends, significantly, with prayer: "Praying always with all prayer and supplication in the Spirit" (Ephesians 6:18). All the armour is put on and kept on through prayer. Prayer is not a separate activity; it is the atmosphere in which the whole armour functions.',
        ],
        quiz: [
          {
            question: 'What does the Greek word "methodeia" (translated "wiles" in Ephesians 6:11) reveal about how the devil operates?',
            options: ['He attacks randomly and without strategy', 'He works through scheming, systematic strategies', 'He only attacks the spiritually weak', 'His power is limited to causing physical harm'],
            correctIndex: 1,
            explanation: 'Methodeia (from which we get "method") means deliberate scheming. The devil works strategically, targeting specific weaknesses with crafted tactics.',
          },
          {
            question: 'What does the "breastplate of righteousness" (Ephesians 6:14) protect?',
            options: ['The mind, from doubt', 'The feet, for readiness', 'The heart, from condemnation — through the imputed righteousness of Christ', 'The hands, from sinful actions'],
            correctIndex: 2,
            explanation: 'A breastplate guards the vital organs of the chest and heart. The righteousness of Christ — not our own moral performance — guards us from the condemnation the enemy uses to disable believers.',
          },
          {
            question: 'According to Ephesians 6:16, what is the purpose of the shield of faith?',
            options: ['To advance against the enemy', 'To quench all the fiery darts of the wicked', 'To strengthen other believers', 'To identify believers in the heat of battle'],
            correctIndex: 1,
            explanation: '"Above all, taking the shield of faith, wherewith ye shall be able to quench all the fiery darts of the wicked" — faith extinguishes the devil\'s accusations and lies.',
          },
          {
            question: 'Paul identifies the sword of the Spirit as what, and how did Jesus demonstrate its use?',
            options: ['Love, demonstrated at the Last Supper', 'Prayer, demonstrated in Gethsemane', 'The word of God, demonstrated in the wilderness temptation by quoting Scripture', 'Worship, demonstrated on Palm Sunday'],
            correctIndex: 2,
            explanation: 'The sword of the Spirit is "the word of God" (Ephesians 6:17). Jesus used it in Matthew 4 by responding to each of Satan\'s temptations with "It is written" followed by specific Scripture.',
          },
        ],
      },
    ],
  },
]
