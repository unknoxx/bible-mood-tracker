'use strict';

// Bible Verse Database, categorized by emotional states
const VERSE_DB = {
  anxiety: {
    label: 'Anxiety & Fear',
    color: 'var(--accent-purple)',
    tags: ['anxious','worried','fearful','stressed','nervous','overwhelmed','panicking'],
    keywords: ['anxious','anxiety','worried','worry','fear','scared','stress','panic','overwhelm','dread','tense','frightened'],
    verses: [
      {
        text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",
        ref: "Philippians 4:6–7",
        reflection: "God doesn't ask you to have it together before coming to him — just come. The peace he gives doesn't make sense to the anxious mind, and that's the point.",
        intensity: [1, 10]
      },
      {
        text: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
        ref: "Isaiah 41:10",
        reflection: "Fear whispers 'you are alone.' God responds: I am with you — not watching from afar, but present, holding you up.",
        intensity: [1, 6]
      },
      {
        text: "Cast all your anxiety on him because he cares for you.",
        ref: "1 Peter 5:7",
        reflection: "You don't have to carry it. Not a little of it, not the 'manageable' parts — all of it. He cares. That's reason enough.",
        intensity: [1, 7]
      },
      {
        text: "Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.",
        ref: "Matthew 6:34",
        reflection: "You're being invited to live in the day you're in. The future is not yours to carry today — just this moment, just this breath.",
        intensity: [4, 10]
      },
      {
        text: "When anxiety was great within me, your consolation brought me joy.",
        ref: "Psalm 94:19",
        reflection: "The psalmist knew what it felt like for anxiety to be great — not small, not manageable. God's comfort reaches even there.",
        intensity: [1, 5]
      }
    ]
  },

  grief: {
    label: 'Grief & Loss',
    color: 'var(--accent-rose)',
    tags: ['grieving','heartbroken','mourning','crushed','sorrowful'],
    keywords: ['grief','grieve','loss','lost','heartbreak','broken','mourn','sad','sorrow','devastated','miss','missing','died','death','cry','tears'],
    verses: [
      {
        text: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.",
        ref: "Psalm 34:18",
        reflection: "Not distant, not watching from a safe place — close. Your pain draws him near, not away.",
        intensity: [1, 10]
      },
      {
        text: "Jesus wept.",
        ref: "John 11:35",
        reflection: "The shortest verse in the Bible carries immense weight: God himself wept. Your grief is not weakness. Even Christ mourned.",
        intensity: [1, 5]
      },
      {
        text: "He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain.",
        ref: "Revelation 21:4",
        reflection: "This is not a promise that grief ends now — it's a promise that it ends. That what you feel today is not the final word.",
        intensity: [1, 8]
      },
      {
        text: "Blessed are those who mourn, for they will be comforted.",
        ref: "Matthew 5:4",
        reflection: "Mourning is not a sign that something is wrong with your faith. Jesus called it blessed — because comfort is coming.",
        intensity: [3, 10]
      },
      {
        text: "My soul is overwhelmed with sorrow to the point of death… yet not as I will, but as you will.",
        ref: "Matthew 26:38,39",
        reflection: "Jesus walked into his darkest hour with this kind of grief — and still trusted. You can be crushed and still held.",
        intensity: [1, 4]
      }
    ]
  },

  hope: {
    label: 'Hope & Faith',
    color: 'var(--accent-teal)',
    tags: ['hopeful','trusting','believing','expectant','faithful'],
    keywords: ['hope','hopeful','faith','believe','trust','expect','future','promise','waiting','dream','longing'],
    verses: [
      {
        text: "For I know the plans I have for you, declares the Lord — plans to prosper you and not to harm you, plans to give you hope and a future.",
        ref: "Jeremiah 29:11",
        reflection: "This was written to people in exile — far from home, wondering if God had forgotten them. He hadn't. He hasn't forgotten you.",
        intensity: [4, 10]
      },
      {
        text: "Now faith is confidence in what we hope for and assurance about what we do not see.",
        ref: "Hebrews 11:1",
        reflection: "Faith doesn't demand proof before trusting. It reaches forward into what hasn't arrived yet — and holds on.",
        intensity: [5, 10]
      },
      {
        text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",
        ref: "Romans 8:28",
        reflection: "'All things' includes this thing. Even what feels like a detour is in his hands, being worked toward something good.",
        intensity: [4, 10]
      },
      {
        text: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
        ref: "Isaiah 40:31",
        reflection: "Hope in God isn't passive wishing — it's the thing that lifts. Even when walking is all you can do, he sustains the step.",
        intensity: [5, 10]
      },
      {
        text: "May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.",
        ref: "Romans 15:13",
        reflection: "Hope isn't manufactured by willpower — it's received. Ask, and let it be filled into you.",
        intensity: [6, 10]
      }
    ]
  },

  gratitude: {
    label: 'Gratitude & Joy',
    color: 'var(--accent-gold)',
    tags: ['grateful','joyful','thankful','content','blessed','happy'],
    keywords: ['grateful','gratitude','thankful','joy','joyful','bless','blessed','happy','content','delight','celebrate','praise','worship','thank','thanks','rejoice'],
    verses: [
      {
        text: "Rejoice always, pray continually, give thanks in all circumstances; for this is God's will for you in Christ Jesus.",
        ref: "1 Thessalonians 5:16–18",
        reflection: "Three short commands that form an entire posture toward life. Gratitude isn't reserved for easy days — it's the practice.",
        intensity: [6, 10]
      },
      {
        text: "This is the day that the Lord has made; let us rejoice and be glad in it.",
        ref: "Psalm 118:24",
        reflection: "Not the day you planned — this day. It's a gift, made by hands that love you.",
        intensity: [7, 10]
      },
      {
        text: "Give thanks to the Lord, for he is good; his love endures forever.",
        ref: "Psalm 107:1",
        reflection: "Gratitude returns to its source. His goodness is the reason — his enduring love, the foundation to stand on.",
        intensity: [6, 10]
      },
      {
        text: "Delight yourself in the Lord, and he will give you the desires of your heart.",
        ref: "Psalm 37:4",
        reflection: "When your delight is in him, the desires of your heart begin to look more like his — and suddenly they're already being fulfilled.",
        intensity: [7, 10]
      }
    ]
  },

  lonely: {
    label: 'Loneliness',
    color: 'var(--accent-blue)',
    tags: ['lonely','alone','isolated','forgotten','unseen','invisible'],
    keywords: ['lonely','loneliness','alone','isolated','abandoned','forgotten','unseen','invisible','left out','no one','empty','hollow'],
    verses: [
      {
        text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
        ref: "Joshua 1:9",
        reflection: "Wherever. Not just in the easy places or the spiritual moments — wherever you find yourself today.",
        intensity: [3, 10]
      },
      {
        text: "Even if my father and mother abandon me, the Lord will hold me close.",
        ref: "Psalm 27:10 (NLT)",
        reflection: "The deepest human rejection still can't remove you from his arms. His hold doesn't depend on who else lets go.",
        intensity: [1, 6]
      },
      {
        text: "And surely I am with you always, to the very end of the age.",
        ref: "Matthew 28:20",
        reflection: "The last thing Jesus said before leaving was a promise to stay. He has not left the room you're in.",
        intensity: [3, 10]
      },
      {
        text: "The Lord himself goes before you and will be with you; he will never leave you nor forsake you. Do not be afraid; do not be discouraged.",
        ref: "Deuteronomy 31:8",
        reflection: "He goes before. Even into the unknown you're facing — he's already been there, and he's with you as you enter it.",
        intensity: [2, 8]
      }
    ]
  },

  doubt: {
    label: 'Doubt & Confusion',
    color: 'var(--accent-sage)',
    tags: ['doubting','confused','lost','questioning','uncertain','wandering'],
    keywords: ['doubt','doubting','confused','confusion','lost','question','uncertain','wander','unsure','why','makes no sense','don\'t understand','skeptical'],
    verses: [
      {
        text: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
        ref: "Proverbs 3:5–6",
        reflection: "Your understanding has limits — and that's okay. Submitting to him doesn't mean turning off your mind; it means not letting your mind be the ceiling.",
        intensity: [3, 10]
      },
      {
        text: "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you.",
        ref: "James 1:5",
        reflection: "He doesn't shame you for not knowing. He gives wisdom generously — and without making you feel small for asking.",
        intensity: [4, 10]
      },
      {
        text: "Then Jesus told him, 'Because you have seen me, you have believed; blessed are those who have not seen and yet have believed.'",
        ref: "John 20:29",
        reflection: "Thomas doubted — and Jesus came to him anyway. Your doubt doesn't disqualify you from his presence.",
        intensity: [3, 8]
      },
      {
        text: "For now we see only a reflection as in a mirror; but then we shall see face to face. Now I know in part; then I shall know fully, even as I am fully known.",
        ref: "1 Corinthians 13:12",
        reflection: "Partial understanding is not failed faith. Even Paul knew 'in part.' The fullness is coming — for now, you're not supposed to have all the answers.",
        intensity: [4, 9]
      }
    ]
  },

  anger: {
    label: 'Anger & Frustration',
    color: 'var(--accent-terracotta)',
    tags: ['angry','frustrated','bitter','resentful','furious','irritated'],
    keywords: ['angry','anger','frustrat','bitter','resent','furious','irritat','rage','mad','upset','fed up','tempted','irritation'],
    verses: [
      {
        text: "In your anger do not sin: Do not let the sun go down while you are still angry.",
        ref: "Ephesians 4:26",
        reflection: "The scripture doesn't say don't be angry — it says don't let it own you. Anger is acknowledged; what you do with it matters.",
        intensity: [1, 7]
      },
      {
        text: "My dear brothers and sisters, take note of this: Everyone should be quick to listen, slow to speak and slow to become angry.",
        ref: "James 1:19",
        reflection: "There's wisdom in the pause — in what you wait to say. Anger often asks to be heard before it needs to speak.",
        intensity: [4, 9]
      },
      {
        text: "A gentle answer turns away wrath, but a harsh word stirs up anger.",
        ref: "Proverbs 15:1",
        reflection: "You can't always control what made you angry. You can choose the gentleness of your response — and that choice has real power.",
        intensity: [5, 10]
      },
      {
        text: "Do not repay anyone evil for evil. Be careful to do what is right in the eyes of everyone. If it is possible, as far as it depends on you, live at peace with everyone.",
        ref: "Romans 12:17–18",
        reflection: "You're not responsible for others' actions — only your own. That 'as far as it depends on you' is both a limit and a calling.",
        intensity: [3, 8]
      }
    ]
  },

  weary: {
    label: 'Weariness & Burnout',
    color: 'var(--accent-weary)',
    tags: ['exhausted','tired','weary','burned out','drained','depleted'],
    keywords: ['tired','weary','exhausted','burnout','drained','depleted','worn','can\'t','no energy','running on empty','heavy','sleepy','fatigue','struggling'],
    verses: [
      {
        text: "Come to me, all you who are weary and burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart, and you will find rest for your souls.",
        ref: "Matthew 11:28–30",
        reflection: "This isn't an instruction to try harder. It's an invitation to stop — to come, and to receive something you cannot manufacture yourself.",
        intensity: [1, 7]
      },
      {
        text: "He gives strength to the weary and increases the power of the weak.",
        ref: "Isaiah 40:29",
        reflection: "Your weakness is not a disqualifier — it's the precise condition God's strength is designed for.",
        intensity: [1, 6]
      },
      {
        text: "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.",
        ref: "Galatians 6:9",
        reflection: "If you're weary from doing good, that means you've been doing good — and that work is not forgotten. The harvest has its own timing.",
        intensity: [4, 9]
      },
      {
        text: "He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul.",
        ref: "Psalm 23:2–3",
        reflection: "Sometimes God's care looks like making you stop. Rest isn't laziness — it's restoration. He leads you there.",
        intensity: [3, 8]
      }
    ]
  },

  guilt: {
    label: 'Guilt & Shame',
    color: 'var(--accent-terracotta)',
    tags: ['guilty','ashamed','condemned','regretful','unworthy'],
    keywords: ['guilty','guilt','shame','ashamed','condemn','regret','unworthy','failure','failed','messed up','mistakes','forgiven','forgiveness','sin','shameful'],
    verses: [
      {
        text: "Therefore, there is now no condemnation for those who are in Christ Jesus.",
        ref: "Romans 8:1",
        reflection: "Not 'less condemnation.' Not 'conditional condemnation.' None. Whatever voice tells you otherwise is not speaking for God.",
        intensity: [1, 10]
      },
      {
        text: "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.",
        ref: "1 John 1:9",
        reflection: "Confession isn't about earning forgiveness — it's about receiving it. He's already faithful. He's already just. The door is open.",
        intensity: [2, 8]
      },
      {
        text: "As far as the east is from the west, so far has he removed our transgressions from us.",
        ref: "Psalm 103:12",
        reflection: "East and west never meet — that's the distance. Your past is not following you in God's economy. It's been removed.",
        intensity: [3, 10]
      },
      {
        text: "For I will forgive their wickedness and will remember their sins no more.",
        ref: "Hebrews 8:12",
        reflection: "God does not have a file folder labeled with your worst moments. He chooses not to remember. You can begin again.",
        intensity: [2, 9]
      }
    ]
  },

  peace: {
    label: 'Seeking Peace',
    color: 'var(--accent-teal)',
    tags: ['peaceful','calm','still','resting','content','at peace'],
    keywords: ['peace','peaceful','calm','still','quiet','stillness','rest','serene','tranquil','content','enough','settled'],
    verses: [
      {
        text: "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.",
        ref: "John 14:27",
        reflection: "His peace is qualitatively different from what the world offers. It doesn't depend on circumstances being right — it exists anyway.",
        intensity: [5, 10]
      },
      {
        text: "Be still, and know that I am God.",
        ref: "Psalm 46:10",
        reflection: "The stillness itself is an act of faith. In the stopping, in the quiet — that's where knowing deepens.",
        intensity: [6, 10]
      },
      {
        text: "I have learned to be content whatever the circumstances. I can do all this through him who gives me strength.",
        ref: "Philippians 4:11,13",
        reflection: "Contentment is a practice, not a personality type. Paul learned it. So can you — not through willpower, but through the strength he provides.",
        intensity: [5, 10]
      },
      {
        text: "You will keep in perfect peace those whose minds are steadfast, because they trust in you.",
        ref: "Isaiah 26:3",
        reflection: "A steadfast mind isn't one without thoughts — it's one that returns, again and again, to trust. That's the posture that keeps peace.",
        intensity: [6, 10]
      }
    ]
  }
};

// All individual moods configuration, grouped by category
const ALL_MOODS = [
  { id: 'anxious',     label: 'Anxious',       cat: 'anxiety',  color: '#A78BFA' },
  { id: 'worried',     label: 'Worried',        cat: 'anxiety',  color: '#A78BFA' },
  { id: 'overwhelmed', label: 'Overwhelmed',    cat: 'anxiety',  color: '#A78BFA' },
  { id: 'fearful',     label: 'Fearful',        cat: 'anxiety',  color: '#8B5CF6' },
  { id: 'stressed',    label: 'Stressed',       cat: 'anxiety',  color: '#C084FC' },
  
  { id: 'grieving',    label: 'Grieving',       cat: 'grief',    color: '#F472B6' },
  { id: 'heartbroken', label: 'Heartbroken',    cat: 'grief',    color: '#EC4899' },
  { id: 'mourning',    label: 'Mourning',       cat: 'grief',    color: '#F472B6' },
  { id: 'sorrowful',   label: 'Sorrowful',      cat: 'grief',    color: '#F472B6' },
  { id: 'crushed',     label: 'Crushed',        cat: 'grief',    color: '#EC4899' },

  { id: 'hopeful',     label: 'Hopeful',        cat: 'hope',     color: '#2DD4BF' },
  { id: 'trusting',    label: 'Trusting',       cat: 'hope',     color: '#0D9488' },
  { id: 'expectant',   label: 'Expectant',      cat: 'hope',     color: '#14B8A6' },

  { id: 'grateful',    label: 'Grateful',       cat: 'gratitude',color: '#F59E0B' },
  { id: 'joyful',      label: 'Joyful',         cat: 'gratitude',color: '#FBBF24' },
  { id: 'blessed',     label: 'Blessed',        cat: 'gratitude',color: '#F59E0B' },
  
  { id: 'lonely',      label: 'Lonely',         cat: 'lonely',   color: '#60A5FA' },
  { id: 'isolated',    label: 'Isolated',       cat: 'lonely',   color: '#3B82F6' },
  { id: 'unseen',      label: 'Unseen',         cat: 'lonely',   color: '#60A5FA' },

  { id: 'doubting',    label: 'Doubting',       cat: 'doubt',    color: '#94A3B8' },
  { id: 'confused',    label: 'Confused',       cat: 'doubt',    color: '#64748B' },
  { id: 'lost',        label: 'Lost',           cat: 'doubt',    color: '#94A3B8' },
  { id: 'questioning', label: 'Questioning',    cat: 'doubt',    color: '#CBD5E1' },
  { id: 'uncertain',   label: 'Uncertain',      cat: 'doubt',    color: '#94A3B8' },

  { id: 'angry',       label: 'Angry',          cat: 'anger',    color: '#F87171' },
  { id: 'frustrated',  label: 'Frustrated',     cat: 'anger',    color: '#EF4444' },
  { id: 'bitter',      label: 'Bitter',         cat: 'anger',    color: '#F87171' },

  { id: 'exhausted',   label: 'Exhausted',      cat: 'weary',    color: '#D97706' },
  { id: 'weary',       label: 'Weary',          cat: 'weary',    color: '#D97706' },
  { id: 'drained',     label: 'Drained',        cat: 'weary',    color: '#B45309' },
  { id: 'burned out',  label: 'Burned Out',     cat: 'weary',    color: '#F59E0B' },

  { id: 'guilty',      label: 'Guilty',         cat: 'guilt',    color: '#FDA4AF' },
  { id: 'ashamed',     label: 'Ashamed',        cat: 'guilt',    color: '#FB7185' },

  { id: 'peaceful',    label: 'Peaceful',       cat: 'peace',    color: '#34D399' },
  { id: 'still',       label: 'Still',          cat: 'peace',    color: '#059669' },
  { id: 'content',     label: 'Content',        cat: 'peace',    color: '#34D399' }
];
