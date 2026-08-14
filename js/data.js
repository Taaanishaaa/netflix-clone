/**
 * Netflix Mock Database
 * Contains curated movies and TV series across multiple categories
 */

const NETFLIX_DATA = [
  // FEATURED & TRENDING
  {
    id: "stranger-things",
    title: "Stranger Things",
    type: "series",
    isOriginal: true,
    isTrending: true,
    isTop10: 1,
    category: ["trending", "originals", "top10", "scifi", "drama"],
    matchScore: 98,
    releaseYear: 2024,
    ageRating: "16+",
    seasons: "4 Seasons",
    duration: "45-75m per ep",
    genres: ["Sci-Fi", "Horror Drama", "80s Nostalgia", "Mystery"],
    rating: 8.7,
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80",
    logoText: "STRANGER THINGS",
    tagline: "Every ending has a beginning.",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl with telekinetic powers.",
    cast: ["Millie Bobby Brown", "Finn Wolfhard", "Winona Ryder", "David Harbour"],
    creator: "The Duffer Brothers",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    episodes: [
      {
        ep: 1,
        title: "Chapter One: The Vanishing of Will Byers",
        duration: "48m",
        description: "On his way home from a friend's house, young Will sees something terrifying. Nearby, a sinister secret lurks in the depths of a government lab.",
        thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80"
      },
      {
        ep: 2,
        title: "Chapter Two: The Weirdo on Maple Street",
        duration: "55m",
        description: "Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about an unsettling phone call.",
        thumbnail: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=500&q=80"
      },
      {
        ep: 3,
        title: "Chapter Three: Holly, Jolly",
        duration: "51m",
        description: "An increasingly frantic Joyce believes Will is communicating through Christmas lights. The boys test Eleven's powers in search of the gate.",
        thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=500&q=80"
      },
      {
        ep: 4,
        title: "Chapter Four: The Body",
        duration: "50m",
        description: "Refusing to believe Will is dead, Joyce tries to connect with her son. The boys give Eleven a makeover so she can blend in at school.",
        thumbnail: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },
  {
    id: "cyberpunk-edge",
    title: "Cyberpunk: Edgerunners",
    type: "series",
    isOriginal: true,
    isTrending: true,
    isTop10: 2,
    category: ["trending", "originals", "top10", "anime", "scifi", "action"],
    matchScore: 97,
    releaseYear: 2023,
    ageRating: "18+",
    seasons: "1 Season",
    duration: "24m per ep",
    genres: ["Anime", "Cyberpunk", "Action", "Dystopian Sci-Fi"],
    rating: 8.3,
    backdrop: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80",
    logoText: "CYBERPUNK EDGERUNNERS",
    tagline: "Night City will burn.",
    description: "In a dystopia riddled with corruption and cybernetic implants, a talented but reckless street kid strives to become an edgerunner: a mercenary outlaw.",
    cast: ["KENN", "Aoi Yuki", "Hiroki Touchi", "Michiko Kaiden"],
    creator: "Studio Trigger & CD PROJEKT RED",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    episodes: [
      {
        ep: 1,
        title: "Let You Down",
        duration: "24m",
        description: "Living in Night City with his overworked mother Gloria, talented student David Martinez encounters a life-altering tragedy that leads him to chrome.",
        thumbnail: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=500&q=80"
      },
      {
        ep: 2,
        title: "Like a Boy",
        duration: "25m",
        description: "With his newly installed military-grade Sandevistan cyberware, David clashes with bullies and catches the eye of an elusive netrunner named Lucy.",
        thumbnail: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=500&q=80"
      },
      {
        ep: 3,
        title: "Smooth Criminal",
        duration: "24m",
        description: "Surrounded by Maine's crew of veteran mercenaries, David proves his worth during a high-stakes heist on a corporate transport.",
        thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },
  {
    id: "interstellar-odyssey",
    title: "Cosmic Odyssey",
    type: "movie",
    isOriginal: false,
    isTrending: true,
    isTop10: 3,
    category: ["trending", "top10", "scifi", "movies"],
    matchScore: 99,
    releaseYear: 2023,
    ageRating: "13+",
    duration: "2h 49m",
    genres: ["Sci-Fi", "Space Exploration", "Mind-Bending", "Drama"],
    rating: 8.9,
    backdrop: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80",
    logoText: "COSMIC ODYSSEY",
    tagline: "Mankind was born on Earth. It was never meant to die here.",
    description: "A team of daring explorers travels through a newly discovered wormhole in space to ensure humanity's survival on distant habitable worlds.",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"],
    creator: "Christopher Nolan",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
  },
  {
    id: "dark-knight",
    title: "Shadow of Gotham",
    type: "movie",
    isOriginal: false,
    isTrending: true,
    isTop10: 4,
    category: ["trending", "top10", "action", "movies"],
    matchScore: 96,
    releaseYear: 2022,
    ageRating: "16+",
    duration: "2h 32m",
    genres: ["Action Thriller", "Crime Noir", "Superhero", "Gritty"],
    rating: 9.0,
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
    logoText: "SHADOW OF GOTHAM",
    tagline: "When darkness falls, vengeance rises.",
    description: "Batman ventures into Gotham City's underworld when a sadistic killer leaves behind a trail of cryptic clues, unraveling corruption tied to his family's past.",
    cast: ["Christian Bale", "Heath Ledger", "Gary Oldman", "Morgan Freeman"],
    creator: "Christopher Nolan",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
  },
  {
    id: "arcane",
    title: "Arcane: League of Legends",
    type: "series",
    isOriginal: true,
    isTrending: true,
    isTop10: 5,
    category: ["trending", "originals", "top10", "anime", "action", "drama"],
    matchScore: 99,
    releaseYear: 2024,
    ageRating: "16+",
    seasons: "2 Seasons",
    duration: "40m per ep",
    genres: ["Animation", "Steampunk Fantasy", "Action", "Emotional Drama"],
    rating: 9.1,
    backdrop: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
    logoText: "ARCANE",
    tagline: "Every legend has a beginning.",
    description: "Amid the stark discord of twin cities Piltover and Zaun, two sisters fight on rival sides of a war between magic technologies and incompatible convictions.",
    cast: ["Hailee Steinfeld", "Ella Purnell", "Kevin Alejandro", "Katie Leung"],
    creator: "Christian Linke & Alex Yee",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    episodes: [
      {
        ep: 1,
        title: "Welcome to the Playground",
        duration: "43m",
        description: "Orphaned sisters Vi and Powder bring trouble to Zaun's underground following a risky heist in the posh upper city of Piltover.",
        thumbnail: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=500&q=80"
      },
      {
        ep: 2,
        title: "Some Mysteries Are Better Left Unsolved",
        duration: "40m",
        description: "Idealistic inventor Jayce risks his scientific future by defying the Academy council to research forbidden Hextech arcane magic.",
        thumbnail: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },
  {
    id: "extraction-strike",
    title: "Extraction: Black Ops",
    type: "movie",
    isOriginal: true,
    isTrending: true,
    isTop10: 6,
    category: ["trending", "originals", "top10", "action", "movies"],
    matchScore: 94,
    releaseYear: 2023,
    ageRating: "18+",
    duration: "2h 03m",
    genres: ["High-Octane Action", "Military Thriller", "Gun-fu"],
    rating: 7.9,
    backdrop: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80",
    logoText: "EXTRACTION",
    tagline: "Only one man can bring him back alive.",
    description: "A black-market mercenary with nothing left to lose is hired to rescue the kidnapped son of an imprisoned international crime lord.",
    cast: ["Chris Hemsworth", "Golshifteh Farahani", "Rudhraksh Jaiswal", "David Harbour"],
    creator: "Sam Hargrave",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
  },
  {
    id: "queen-gambit",
    title: "The Queen's Gambit",
    type: "series",
    isOriginal: true,
    isTrending: false,
    isTop10: 7,
    category: ["trending", "originals", "top10", "drama"],
    matchScore: 98,
    releaseYear: 2021,
    ageRating: "16+",
    seasons: "Limited Series",
    duration: "55m per ep",
    genres: ["Period Drama", "Psychological", "Chess Prodigy", "Inspiring"],
    rating: 8.6,
    backdrop: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1580541832626-2a7131ee809f?auto=format&fit=crop&w=600&q=80",
    logoText: "THE QUEEN'S GAMBIT",
    tagline: "Grace under pressure. Genius under fire.",
    description: "Orphaned at the tender age of nine, prodigious introvert Beth Harmon discovers and masters the game of chess in 1960s USA, while battling addiction.",
    cast: ["Anya Taylor-Joy", "Bill Camp", "Marielle Heller", "Thomas Brodie-Sangster"],
    creator: "Scott Frank & Allan Scott",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    episodes: [
      {
        ep: 1,
        title: "Openings",
        duration: "56m",
        description: "Sent to an orphanage in the mid-1950s, young Beth discovers an astonishing talent for chess in the basement with Mr. Shaibel.",
        thumbnail: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=500&q=80"
      },
      {
        ep: 2,
        title: "Exchanges",
        duration: "65m",
        description: "Suddenly adopted into suburban life, teenage Beth enters her first tournament with high stakes and takes the Kentucky championship by storm.",
        thumbnail: "https://images.unsplash.com/photo-1580541832626-2a7131ee809f?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },
  {
    id: "blade-runner-2049",
    title: "Neon Nexus: 2049",
    type: "movie",
    isOriginal: false,
    isTrending: true,
    isTop10: 8,
    category: ["trending", "top10", "scifi", "movies"],
    matchScore: 95,
    releaseYear: 2021,
    ageRating: "16+",
    duration: "2h 44m",
    genres: ["Neo-Noir Sci-Fi", "Atmospheric", "Philosophical", "Visual Masterpiece"],
    rating: 8.0,
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=600&q=80",
    logoText: "NEON NEXUS",
    tagline: "The key to the future is finally unearthed.",
    description: "Officer K, a new blade runner for the Los Angeles Police Department, unearths a long-buried secret that has the potential to plunge what's left of society into chaos.",
    cast: ["Ryan Gosling", "Harrison Ford", "Ana de Armas", "Sylvia Hoeks"],
    creator: "Denis Villeneuve",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
  },
  {
    id: "wednesday-addams",
    title: "Wednesday",
    type: "series",
    isOriginal: true,
    isTrending: true,
    isTop10: 9,
    category: ["trending", "originals", "top10", "comedy", "drama"],
    matchScore: 96,
    releaseYear: 2023,
    ageRating: "13+",
    seasons: "1 Season",
    duration: "50m per ep",
    genres: ["Dark Comedy", "Supernatural Mystery", "Teen Fantasy", "Quirky"],
    rating: 8.1,
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
    logoText: "WEDNESDAY",
    tagline: "Smart, sarcastic and a little dead inside.",
    description: "Follows Wednesday Addams' years as a student at Nevermore Academy, where she attempts to master her emerging psychic ability and solve a 25-year-old murder mystery.",
    cast: ["Jenna Ortega", "Gwendoline Christie", "Riki Lindhome", "Christina Ricci"],
    creator: "Alfred Gough & Miles Millar",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    episodes: [
      {
        ep: 1,
        title: "Wednesday's Child is Full of Woe",
        duration: "59m",
        description: "When a deliciously wicked prank gets Wednesday expelled, her parents ship her off to Nevermore Academy, the boarding school where they fell in love.",
        thumbnail: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },
  {
    id: "glass-onion",
    title: "Glass Onion: A Knives Out Mystery",
    type: "movie",
    isOriginal: true,
    isTrending: false,
    isTop10: 10,
    category: ["trending", "originals", "top10", "comedy", "movies"],
    matchScore: 93,
    releaseYear: 2022,
    ageRating: "13+",
    duration: "2h 19m",
    genres: ["Murder Mystery", "Witty Comedy", "Ensemble Cast"],
    rating: 7.8,
    backdrop: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80",
    logoText: "GLASS ONION",
    tagline: "Nothing brings friends together like murder.",
    description: "Famed Southern detective Benoit Blanc travels to a private Greek island for a murder mystery weekend hosted by a flamboyant tech billionaire.",
    cast: ["Daniel Craig", "Edward Norton", "Janelle Monáe", "Kate Hudson"],
    creator: "Rian Johnson",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
  },

  // SCI-FI & FANTASY
  {
    id: "the-matrix-reborn",
    title: "The Matrix: Digital Realm",
    type: "movie",
    isOriginal: false,
    isTrending: false,
    category: ["scifi", "action", "movies"],
    matchScore: 95,
    releaseYear: 2021,
    ageRating: "16+",
    duration: "2h 16m",
    genres: ["Cyberpunk Sci-Fi", "Martial Arts", "Mind-Bending"],
    rating: 8.7,
    backdrop: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=600&q=80",
    logoText: "THE MATRIX",
    tagline: "Free your mind.",
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his pivotal role in the war against its robotic controllers.",
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving"],
    creator: "The Wachowskis",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4"
  },
  {
    id: "black-mirror",
    title: "Black Mirror",
    type: "series",
    isOriginal: true,
    isTrending: false,
    category: ["scifi", "originals", "drama"],
    matchScore: 97,
    releaseYear: 2023,
    ageRating: "18+",
    seasons: "6 Seasons",
    duration: "60m per ep",
    genres: ["Dystopian Anthology", "Psychological Sci-Fi", "Dark Satire"],
    rating: 8.8,
    backdrop: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
    logoText: "BLACK MIRROR",
    tagline: "The future is brighter than ever. Or is it?",
    description: "An anthology series exploring a twisted, high-tech multiverse where humanity's greatest innovations and darkest instincts collide.",
    cast: ["Aaron Paul", "Salma Hayek", "Annie Murphy", "Bryce Dallas Howard"],
    creator: "Charlie Brooker",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    episodes: [
      {
        ep: 1,
        title: "Joan Is Awful",
        duration: "58m",
        description: "An average woman is stunned to discover a global streaming platform has launched a prestige TV drama adaptation of her life starring Salma Hayek.",
        thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=500&q=80"
      },
      {
        ep: 2,
        title: "Nosedive",
        duration: "63m",
        description: "In a society where personal ratings govern social status, a desperate woman tries to boost her score at a high-society wedding.",
        thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },

  // ACTION & THRILLERS
  {
    id: "john-wick",
    title: "John Wick: Continental Chronicles",
    type: "movie",
    isOriginal: false,
    isTrending: false,
    category: ["action", "movies"],
    matchScore: 96,
    releaseYear: 2023,
    ageRating: "18+",
    duration: "2h 49m",
    genres: ["Neo-Noir Action", "Assassin Syndicate", "Martial Arts"],
    rating: 8.2,
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80",
    logoText: "JOHN WICK",
    tagline: "No way back. One way out.",
    description: "Legendary hitman John Wick uncovers a path to defeating the High Table. But before he can earn his freedom, he must face off against a lethal adversary with worldwide alliances.",
    cast: ["Keanu Reeves", "Donnie Yen", "Bill Skarsgård", "Laurence Fishburne"],
    creator: "Chad Stahelski",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
  },
  {
    id: "money-heist",
    title: "Money Heist (La Casa de Papel)",
    type: "series",
    isOriginal: true,
    isTrending: false,
    category: ["action", "drama", "originals"],
    matchScore: 97,
    releaseYear: 2021,
    ageRating: "16+",
    seasons: "5 Parts",
    duration: "50m per ep",
    genres: ["Spanish Heist Thriller", "Suspenseful", "Mind Games"],
    rating: 8.2,
    backdrop: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80",
    logoText: "MONEY HEIST",
    tagline: "Bella Ciao. The ultimate heist begins.",
    description: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint of Spain under the guidance of 'The Professor'.",
    cast: ["Úrsula Corberó", "Álvaro Morte", "Itziar Ituño", "Pedro Alonso"],
    creator: "Álex Pina",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    episodes: [
      {
        ep: 1,
        title: "Do As Planned",
        duration: "47m",
        description: "The Professor recruits a young female robber and seven other criminals for a grand heist, targeting the Royal Mint of Spain.",
        thumbnail: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=500&q=80"
      },
      {
        ep: 2,
        title: "Lethal Negligence",
        duration: "42m",
        description: "Hostage negotiator Raquel makes initial contact with the Professor. One of the hostages is a crucial part of the thieves' plans.",
        thumbnail: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },

  // COMEDIES & ANIMATION
  {
    id: "spirited-away",
    title: "Spirit Realm Journey",
    type: "movie",
    isOriginal: false,
    isTrending: false,
    category: ["anime", "movies", "kids"],
    matchScore: 99,
    releaseYear: 2020,
    ageRating: "7+",
    duration: "2h 05m",
    genres: ["Studio Ghibli Anime", "Enchanting Fantasy", "Family Classic"],
    rating: 8.6,
    backdrop: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80",
    logoText: "SPIRIT REALM",
    tagline: "Tunnel into a world of wonder and ancient spirits.",
    description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, where humans are changed into beasts.",
    cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"],
    creator: "Hayao Miyazaki",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
  },
  {
    id: "brooklyn-nine-nine",
    title: "Brooklyn 99: Precinct Chaos",
    type: "series",
    isOriginal: false,
    isTrending: false,
    category: ["comedy"],
    matchScore: 95,
    releaseYear: 2021,
    ageRating: "13+",
    seasons: "8 Seasons",
    duration: "22m per ep",
    genres: ["Workplace Sitcom", "Slapstick Police Comedy", "Ensemble"],
    rating: 8.4,
    backdrop: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1580541832626-2a7131ee809f?auto=format&fit=crop&w=600&q=80",
    logoText: "BROOKLYN 99",
    tagline: "Noice! Smort! Detectives on duty.",
    description: "Brilliant but carefree NYPD detective Jake Peralta clashes with his new stern, by-the-book commanding officer Captain Raymond Holt in Brooklyn's 99th precinct.",
    cast: ["Andy Samberg", "Andre Braugher", "Melissa Fumero", "Terry Crews"],
    creator: "Dan Goor & Michael Schur",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    episodes: [
      {
        ep: 1,
        title: "Pilot",
        duration: "23m",
        description: "Detective Jake Peralta's carefree ways are challenged when new Captain Raymond Holt takes over the precinct with strict new protocols.",
        thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },

  // KIDS & FAMILY
  {
    id: "pokemon-journeys",
    title: "Pokémon: Master Journeys",
    type: "series",
    isOriginal: true,
    isTrending: false,
    category: ["kids", "anime"],
    matchScore: 91,
    releaseYear: 2023,
    ageRating: "7+",
    seasons: "3 Seasons",
    duration: "22m per ep",
    genres: ["Kids Adventure", "Anime", "Fantasy Monsters"],
    rating: 7.6,
    backdrop: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80",
    logoText: "POKÉMON JOURNEYS",
    tagline: "Gotta catch 'em all across the globe!",
    description: "Ash Ketchum and his new friend Goh travel across all regions from Kanto to Galar to battle champions and catch legendary Pokémon.",
    cast: ["Sarah Natochenny", "Zeno Robinson", "James Carter Cathcart"],
    creator: "Kunihiko Yuyama",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    episodes: [
      {
        ep: 1,
        title: "To Train, or Not to Train!",
        duration: "22m",
        description: "Chloe meets an Eevee who hasn't decided which evolution path to take, leading to a fateful bond at Cerise Laboratory.",
        thumbnail: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },
  {
    id: "sonic-prime",
    title: "Sonic Prime",
    type: "series",
    isOriginal: true,
    isTrending: false,
    category: ["kids", "originals", "action"],
    matchScore: 92,
    releaseYear: 2023,
    ageRating: "7+",
    seasons: "2 Seasons",
    duration: "25m per ep",
    genres: ["Kids Animation", "Fast-Paced Action", "Multiverse Sci-Fi"],
    rating: 7.4,
    backdrop: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1600&q=80",
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
    logoText: "SONIC PRIME",
    tagline: "Shatter the universe. Save your friends.",
    description: "When an explosive battle with Dr. Eggman shatters the universe, Sonic races through parallel dimensions to reconnect with his friends and save the Shatterverse.",
    cast: ["Deven Mack", "Ashleigh Ball", "Shannon Chan-Kent", "Brian Drummond"],
    creator: "Man of Action",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4",
    episodes: [
      {
        ep: 1,
        title: "Shattered",
        duration: "40m",
        description: "Sonic's clash with Eggman accidentally fractures the Paradox Prism, catapulting him into New Yoke City, a dystopian world run by the Chaos Council.",
        thumbnail: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=500&q=80"
      }
    ]
  }
];

// Spotlight Billboard items
const HERO_SPOTLIGHTS = [
  NETFLIX_DATA.find(item => item.id === "stranger-things"),
  NETFLIX_DATA.find(item => item.id === "cyberpunk-edge"),
  NETFLIX_DATA.find(item => item.id === "interstellar-odyssey"),
  NETFLIX_DATA.find(item => item.id === "arcane")
];

// Continue Watching mock dataset with progress
const CONTINUE_WATCHING = [
  {
    movieId: "stranger-things",
    progress: 74,
    timeLeft: "18m remaining",
    episodeTitle: "S1:E3 Holly, Jolly"
  },
  {
    movieId: "cyberpunk-edge",
    progress: 45,
    timeLeft: "12m remaining",
    episodeTitle: "S1:E2 Like a Boy"
  },
  {
    movieId: "interstellar-odyssey",
    progress: 88,
    timeLeft: "22m remaining",
    episodeTitle: null
  },
  {
    movieId: "arcane",
    progress: 60,
    timeLeft: "16m remaining",
    episodeTitle: "S1:E2 Some Mysteries"
  }
];

// Genre tags for filtering
const GENRE_TAGS = [
  "All",
  "Action",
  "Sci-Fi",
  "Drama",
  "Anime",
  "Comedy",
  "Kids",
  "Thriller"
];

// Categories definition for the UI
const ROW_CATEGORIES = [
  { id: "continue-watching", title: "Continue Watching for Alex", isContinueWatching: true, filter: () => true },
  { id: "trending", title: "Trending Now", filter: item => item.isTrending },
  { id: "top10", title: "Top 10 Movies & TV Shows Today", isTop10Row: true, filter: item => item.isTop10 !== undefined },
  { id: "originals", title: "Only on Netflix", isOriginalsRow: true, filter: item => item.isOriginal },
  { id: "scifi", title: "Sci-Fi & Mind-Bending Worlds", filter: item => item.category.includes("scifi") },
  { id: "action", title: "High-Octane Action & Thrillers", filter: item => item.category.includes("action") },
  { id: "drama", title: "Critically Acclaimed Dramas", filter: item => item.category.includes("drama") },
  { id: "anime", title: "Anime & Animation Masterpieces", filter: item => item.category.includes("anime") },
  { id: "comedy", title: "Comedies & Feel-Good Picks", filter: item => item.category.includes("comedy") }
];

