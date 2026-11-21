export interface Hymn {
  id: string
  title: string
  author: string
  year: number
  category: HymnCategory
  tags: string[]
  verses: { label: string; lines: string[] }[]
  scripture?: string
  note?: string
}

export type HymnCategory =
  | 'Classic Hymns'
  | 'Praise & Worship'
  | 'Christmas'
  | 'Easter & Resurrection'
  | 'Prayer'
  | 'Comfort & Hope'
  | 'Doxology & Benediction'

export const hymns: Hymn[] = [
  {
    id: 'amazing-grace',
    title: 'Amazing Grace',
    author: 'John Newton',
    year: 1779,
    category: 'Classic Hymns',
    tags: ['grace', 'salvation', 'redemption'],
    scripture: 'Ephesians 2:8–9',
    verses: [
      { label: 'Verse 1', lines: [
        'Amazing grace! how sweet the sound,',
        'That saved a wretch like me!',
        'I once was lost, but now am found,',
        'Was blind, but now I see.',
      ]},
      { label: 'Verse 2', lines: [
        "'Twas grace that taught my heart to fear,",
        'And grace my fears relieved;',
        'How precious did that grace appear',
        'The hour I first believed!',
      ]},
      { label: 'Verse 3', lines: [
        'Through many dangers, toils, and snares,',
        'I have already come;',
        "'Tis grace hath brought me safe thus far,",
        'And grace will lead me home.',
      ]},
      { label: 'Verse 4', lines: [
        'The Lord has promised good to me,',
        'His Word my hope secures;',
        'He will my shield and portion be,',
        'As long as life endures.',
      ]},
      { label: 'Verse 5', lines: [
        'Yea, when this flesh and heart shall fail,',
        'And mortal life shall cease,',
        'I shall possess, within the veil,',
        'A life of joy and peace.',
      ]},
      { label: 'Verse 6', lines: [
        'When we have been there ten thousand years,',
        'Bright shining as the sun,',
        "We've no less days to sing God's praise",
        'Than when we first begun.',
      ]},
    ],
  },
  {
    id: 'holy-holy-holy',
    title: 'Holy, Holy, Holy',
    author: 'Reginald Heber',
    year: 1826,
    category: 'Praise & Worship',
    tags: ['holiness', 'trinity', 'praise'],
    scripture: 'Revelation 4:8',
    verses: [
      { label: 'Verse 1', lines: [
        'Holy, holy, holy! Lord God Almighty!',
        'Early in the morning our song shall rise to Thee;',
        'Holy, holy, holy! Merciful and mighty!',
        'God in three Persons, blessed Trinity!',
      ]},
      { label: 'Verse 2', lines: [
        'Holy, holy, holy! All the saints adore Thee,',
        'Casting down their golden crowns around the glassy sea;',
        'Cherubim and seraphim falling down before Thee,',
        'Which wert, and art, and evermore shalt be.',
      ]},
      { label: 'Verse 3', lines: [
        'Holy, holy, holy! Though the darkness hide Thee,',
        'Though the eye of sinful man Thy glory may not see;',
        'Only Thou art holy; there is none beside Thee,',
        'Perfect in power, in love, and purity.',
      ]},
      { label: 'Verse 4', lines: [
        'Holy, holy, holy! Lord God Almighty!',
        'All Thy works shall praise Thy name, in earth, and sky, and sea;',
        'Holy, holy, holy! Merciful and mighty!',
        'God in three Persons, blessed Trinity!',
      ]},
    ],
  },
  {
    id: 'it-is-well',
    title: 'It Is Well with My Soul',
    author: 'Horatio Spafford',
    year: 1873,
    category: 'Comfort & Hope',
    tags: ['peace', 'trust', 'suffering', 'hope'],
    scripture: 'Isaiah 26:3',
    verses: [
      { label: 'Verse 1', lines: [
        'When peace, like a river, attendeth my way,',
        'When sorrows like sea billows roll;',
        'Whatever my lot, Thou hast taught me to say,',
        'It is well, it is well with my soul.',
      ]},
      { label: 'Chorus', lines: [
        'It is well (it is well),',
        'With my soul (with my soul),',
        'It is well, it is well with my soul.',
      ]},
      { label: 'Verse 2', lines: [
        'Though Satan should buffet, though trials should come,',
        'Let this blest assurance control,',
        'That Christ hath regarded my helpless estate,',
        'And hath shed His own blood for my soul.',
      ]},
      { label: 'Verse 3', lines: [
        'My sin, oh the bliss of this glorious thought!',
        'My sin, not in part but the whole,',
        'Is nailed to the cross, and I bear it no more,',
        'Praise the Lord, praise the Lord, O my soul!',
      ]},
      { label: 'Verse 4', lines: [
        'And Lord, haste the day when the faith shall be sight,',
        'The clouds be rolled back as a scroll;',
        'The trump shall resound, and the Lord shall descend,',
        "Even so, it is well with my soul.",
      ]},
    ],
  },
  {
    id: 'what-a-friend',
    title: 'What a Friend We Have in Jesus',
    author: 'Joseph Scriven',
    year: 1855,
    category: 'Prayer',
    tags: ['prayer', 'friendship', 'comfort', 'burden'],
    scripture: 'John 15:13–14',
    verses: [
      { label: 'Verse 1', lines: [
        'What a friend we have in Jesus,',
        'All our sins and griefs to bear!',
        'What a privilege to carry',
        'Everything to God in prayer!',
        'O what peace we often forfeit,',
        'O what needless pain we bear,',
        'All because we do not carry',
        'Everything to God in prayer!',
      ]},
      { label: 'Verse 2', lines: [
        'Have we trials and temptations?',
        'Is there trouble anywhere?',
        'We should never be discouraged,',
        'Take it to the Lord in prayer.',
        'Can we find a friend so faithful',
        'Who will all our sorrows share?',
        'Jesus knows our every weakness,',
        'Take it to the Lord in prayer.',
      ]},
      { label: 'Verse 3', lines: [
        'Are we weak and heavy laden,',
        'Cumbered with a load of care?',
        'Precious Savior, still our refuge,',
        'Take it to the Lord in prayer.',
        'Do thy friends despise, forsake thee?',
        'Take it to the Lord in prayer.',
        'In His arms He will take and shield thee,',
        'Thou wilt find a solace there.',
      ]},
    ],
  },
  {
    id: 'abide-with-me',
    title: 'Abide with Me',
    author: 'Henry Lyte',
    year: 1847,
    category: 'Comfort & Hope',
    tags: ['abiding', 'evening', 'comfort', 'death', 'eternity'],
    scripture: 'Luke 24:29',
    verses: [
      { label: 'Verse 1', lines: [
        'Abide with me; fast falls the eventide;',
        'The darkness deepens; Lord, with me abide!',
        'When other helpers fail and comforts flee,',
        'Help of the helpless, O abide with me.',
      ]},
      { label: 'Verse 2', lines: [
        'Swift to its close ebbs out life\'s little day;',
        'Earth\'s joys grow dim, its glories pass away;',
        'Change and decay in all around I see—',
        'O Thou who changest not, abide with me.',
      ]},
      { label: 'Verse 3', lines: [
        'I need Thy presence every passing hour.',
        'What but Thy grace can foil the tempter\'s power?',
        'Who, like Thyself, my guide and stay can be?',
        'Through cloud and sunshine, Lord, abide with me.',
      ]},
      { label: 'Verse 4', lines: [
        'I fear no foe, with Thee at hand to bless;',
        'Ills have no weight, and tears no bitterness.',
        'Where is death\'s sting? Where, grave, thy victory?',
        'I triumph still, if Thou abide with me.',
      ]},
      { label: 'Verse 5', lines: [
        'Hold Thou Thy cross before my closing eyes;',
        'Shine through the gloom and point me to the skies.',
        "Heaven's morning breaks, and earth's vain shadows flee;",
        'In life, in death, O Lord, abide with me.',
      ]},
    ],
  },
  {
    id: 'rock-of-ages',
    title: 'Rock of Ages',
    author: 'Augustus Toplady',
    year: 1776,
    category: 'Classic Hymns',
    tags: ['atonement', 'refuge', 'salvation', 'cross'],
    scripture: '1 Corinthians 10:4',
    verses: [
      { label: 'Verse 1', lines: [
        'Rock of Ages, cleft for me,',
        'Let me hide myself in Thee;',
        'Let the water and the blood,',
        'From Thy riven side which flowed,',
        'Be of sin the double cure,',
        'Save from wrath and make me pure.',
      ]},
      { label: 'Verse 2', lines: [
        'Not the labor of my hands',
        'Can fulfill Thy law\'s demands;',
        'Could my zeal no respite know,',
        'Could my tears forever flow,',
        'All for sin could not atone;',
        'Thou must save, and Thou alone.',
      ]},
      { label: 'Verse 3', lines: [
        'Nothing in my hand I bring,',
        'Simply to Thy cross I cling;',
        'Naked, come to Thee for dress,',
        'Helpless, look to Thee for grace;',
        'Foul, I to the Fountain fly,',
        'Wash me, Savior, or I die.',
      ]},
      { label: 'Verse 4', lines: [
        'While I draw this fleeting breath,',
        'When mine eyes shall close in death,',
        'When I soar to worlds unknown,',
        'See Thee on Thy judgment throne,',
        'Rock of Ages, cleft for me,',
        'Let me hide myself in Thee.',
      ]},
    ],
  },
  {
    id: 'when-i-survey',
    title: 'When I Survey the Wondrous Cross',
    author: 'Isaac Watts',
    year: 1707,
    category: 'Easter & Resurrection',
    tags: ['cross', 'atonement', 'sacrifice', 'love'],
    scripture: 'Galatians 6:14',
    verses: [
      { label: 'Verse 1', lines: [
        'When I survey the wondrous cross',
        'On which the Prince of glory died,',
        'My richest gain I count but loss,',
        'And pour contempt on all my pride.',
      ]},
      { label: 'Verse 2', lines: [
        'Forbid it, Lord, that I should boast,',
        'Save in the death of Christ my God!',
        'All the vain things that charm me most,',
        'I sacrifice them to His blood.',
      ]},
      { label: 'Verse 3', lines: [
        'See from His head, His hands, His feet,',
        'Sorrow and love flow mingled down!',
        'Did e\'er such love and sorrow meet,',
        'Or thorns compose so rich a crown?',
      ]},
      { label: 'Verse 4', lines: [
        'Were the whole realm of nature mine,',
        'That were an offering far too small;',
        'Love so amazing, so divine,',
        'Demands my soul, my life, my all.',
      ]},
    ],
  },
  {
    id: 'come-thou-fount',
    title: 'Come Thou Fount of Every Blessing',
    author: 'Robert Robinson',
    year: 1758,
    category: 'Classic Hymns',
    tags: ['praise', 'grace', 'faithfulness', 'wandering'],
    scripture: '1 Samuel 7:12',
    verses: [
      { label: 'Verse 1', lines: [
        'Come, Thou Fount of every blessing,',
        'Tune my heart to sing Thy grace;',
        'Streams of mercy, never ceasing,',
        'Call for songs of loudest praise.',
        "Teach me some melodious sonnet,",
        'Sung by flaming tongues above;',
        "Praise the mount! I'm fixed upon it,",
        'Mount of God\'s unchanging love.',
      ]},
      { label: 'Verse 2', lines: [
        'Here I raise my Ebenezer;',
        'Hither by Thy help I\'m come;',
        'And I hope, by Thy good pleasure,',
        'Safely to arrive at home.',
        'Jesus sought me when a stranger,',
        'Wandering from the fold of God;',
        'He, to rescue me from danger,',
        'Interposed His precious blood.',
      ]},
      { label: 'Verse 3', lines: [
        'O to grace how great a debtor',
        'Daily I\'m constrained to be!',
        "Let Thy goodness, like a fetter,",
        "Bind my wand'ring heart to Thee.",
        "Prone to wander, Lord, I feel it,",
        "Prone to leave the God I love;",
        "Here's my heart, O take and seal it,",
        "Seal it for Thy courts above.",
      ]},
    ],
  },
  {
    id: 'be-thou-my-vision',
    title: 'Be Thou My Vision',
    author: 'Irish trad., tr. Eleanor Hull',
    year: 1912,
    category: 'Classic Hymns',
    tags: ['vision', 'devotion', 'surrender', 'guidance'],
    scripture: 'Psalm 27:1',
    verses: [
      { label: 'Verse 1', lines: [
        'Be Thou my Vision, O Lord of my heart;',
        'Naught be all else to me, save that Thou art—',
        'Thou my best thought, by day or by night,',
        'Waking or sleeping, Thy presence my light.',
      ]},
      { label: 'Verse 2', lines: [
        'Be Thou my Wisdom, and Thou my true Word;',
        'I ever with Thee and Thou with me, Lord;',
        'Thou my great Father, I Thy true son,',
        'Thou in me dwelling, and I with Thee one.',
      ]},
      { label: 'Verse 3', lines: [
        'Be Thou my battle Shield, Sword for the fight;',
        'Be Thou my Dignity, Thou my Delight;',
        'Thou my soul\'s Shelter, Thou my high Tow\'r:',
        'Raise Thou me heav\'nward, O Pow\'r of my pow\'r.',
      ]},
      { label: 'Verse 4', lines: [
        'Riches I heed not, nor man\'s empty praise,',
        'Thou mine Inheritance, now and always:',
        'Thou and Thou only, first in my heart,',
        'High King of Heaven, my Treasure Thou art.',
      ]},
      { label: 'Verse 5', lines: [
        'High King of Heaven, my victory won,',
        'May I reach Heaven\'s joys, O bright Heav\'n\'s Sun!',
        'Heart of my own heart, whatever befall,',
        'Still be my Vision, O Ruler of all.',
      ]},
    ],
  },
]