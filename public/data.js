const historicalData = {
  1990: {
    slogan: "The Dawn of a New Decade",
    vibe: "grunge-meets-neon",
    movies: [
      { title: "Home Alone", description: "Macaulay Culkin becomes the highest-grossing comedy ever" },
      { title: "Pretty Woman", description: "Julia Roberts becomes a superstar in this romantic comedy" },
      { title: "Goodfellas", description: "Scorsese's mafia masterpiece redefines the crime genre" },
      { title: "Dances with Wolves", description: "Kevin Costner's epic wins 7 Academy Awards" },
      { title: "Edward Scissorhands", description: "Tim Burton and Johnny Depp's gothic fairy tale" },
      { title: "Ghost", description: "The pottery scene defines romantic cinema" },
      { title: "Total Recall", description: "Schwarzenegger battles on Mars in this sci-fi thriller" },
      { title: "Teenage Mutant Ninja Turtles", description: "The cowabunga craze hits theaters" }
    ],
    songs: [
      { title: "Nothing Compares 2 U", artist: "Sinéad O'Connor", description: "The haunting ballad dominates global charts" },
      { title: "Vogue", artist: "Madonna", description: "Strike a pose - Madonna brings voguing mainstream" },
      { title: "Vision of Love", artist: "Mariah Carey", description: "The debut that launched a diva phenomenon" },
      { title: "Ice Ice Baby", artist: "Vanilla Ice", description: "The first hip-hop single to top Billboard Hot 100" },
      { title: "U Can't Touch This", artist: "MC Hammer", description: "Hammer pants become a cultural phenomenon" },
      { title: "Hold On", artist: "Wilson Phillips", description: "The female trio dominates the summer" },
      { title: "Cradle of Love", artist: "Billy Idol", description: "The rocker reinvents himself for MTV generation" },
      { title: "Blaze of Glory", artist: "Jon Bon Jovi", description: "Young Guns II anthem rocks the charts" }
    ],
    tech: [
      { name: "World Wide Web", description: "Tim Berners-Lee proposes the WWW at CERN" },
      { name: "Windows 3.0", description: "Microsoft's GUI breakthrough sells 10 million copies" },
      { name: "Hubble Telescope", description: "Launched into orbit, changing astronomy forever" },
      { name: "JPEG Format", description: "The image compression standard is born" }
    ],
    sports: [
      { event: "FIFA World Cup", detail: "West Germany wins in Italy, Maradona's 'Hand of God' sequel" },
      { event: "Mike Tyson vs. Buster Douglas", detail: "Douglas delivers boxing's biggest upset in Tokyo" },
      { event: "NBA Finals", detail: "Detroit Pistons repeat as champions" },
      { event: "Super Bowl XXIV", detail: "49ers demolish Broncos 55-10 in most lopsided Super Bowl" },
      { event: "Magic Johnson HIV Announcement", detail: "Lakers star reveals HIV positive status, raising awareness" }
    ],
    fashion: [
      { trend: "Neon Everything", description: "Bright fluorescent colors dominate street fashion" },
      { trend: "High-Top Sneakers", description: "Air Jordans and Reeboks define footwear" },
      { trend: "Hammer Pants", description: "MC Hammer makes baggy parachute pants iconic" },
      { trend: "Grunge Emerging", description: "Flannel and thrift-store looks emerge from Seattle" }
    ],
    events: [
      { event: "German Reunification", description: "East and West Germany reunite on October 3" },
      { event: "Nelson Mandela Released", description: "After 27 years, Mandela walks free from prison" },
      { event: "Hubble Space Telescope Launched", description: "NASA's space shuttle Discovery deploys Hubble" },
      { event: "Margaret Thatcher Resigns", description: "Iron Lady steps down after 11 years as PM" }
    ]
  },
  1995: {
    slogan: "The Internet Awakens",
    vibe: "dial-up dreams",
    movies: [
      { title: "Toy Story", description: "Pixar's CGI revolution changes animation forever" },
      { title: "Se7en", description: "Fincher's dark thriller redefines the crime genre" },
      { title: "Braveheart", description: "Mel Gibson's epic wins Best Picture" },
      { title: "The Usual Suspects", description: "Keyser Söze becomes cinema's greatest twist" },
      { title: "Clueless", description: "Alicia Silverstone defines 90s teen culture" },
      { title: "Heat", description: "De Niro and Pacino share the screen in epic heist film" },
      { title: "Apollo 13", description: "Houston, we have a problem - space drama captivates" },
      { title: "Casino", description: "Scorsese's Las Vegas epic with De Niro and Pesci" }
    ],
    songs: [
      { title: "Gangsta's Paradise", artist: "Coolio ft. L.V.", description: "The Dangerous Minds theme dominates the year" },
      { title: "Waterfalls", artist: "TLC", description: "The music video becomes an MTV staple" },
      { title: "Kiss from a Rose", artist: "Seal", description: "Elegant ballad wins Record of the Year Grammy" },
      { title: "One Sweet Day", artist: "Mariah Carey & Boyz II Men", description: "Spends record 16 weeks at #1" },
      { title: "Wonderwall", artist: "Oasis", description: "Britpop anthem that defines a generation" },
      { title: "Smells Like Teen Spirit", artist: "Nirvana", description: "Still echoing from the grunge revolution" },
      { title: "Creep", artist: "TLC", description: "Empowering anthem with iconic music video" },
      { title: "Fantasy", artist: "Mariah Carey", description: "Mariah embraces hip-hop influences" }
    ],
    tech: [
      { name: "Windows 95", description: "Start menu debuts, 7 million copies sold in 5 weeks" },
      { name: "Amazon.com", description: "Jeff Bezos launches online bookstore from garage" },
      { name: "eBay", description: "AuctionWeb launches, changing commerce forever" },
      { name: "JavaScript", description: "Brendan Eich creates the web's programming language" },
      { name: "PlayStation", description: "Sony enters gaming market in North America" },
      { name: "DVD Format", description: "The digital video disc format is announced" }
    ],
    sports: [
      { event: "NBA Lockout Ends", detail: "Season resumes, Jordan's return dominates headlines" },
      { event: "Houston Rockets Repeat", detail: "Hakeem Olajuwon leads back-to-back championships" },
      { event: "Brett Favre MVP", detail: "Packers QB begins historic MVP streak" },
      { event: "Super Bowl XXIX", detail: "49ers defeat Chargers 49-26 in Miami" },
      { event: "Cal Ripken Jr. Streak", detail: "Breaks Lou Gehrig's consecutive games record" }
    ],
    fashion: [
      { trend: "Plaid Everything", description: "Grunge brings flannel to mainstream fashion" },
      { trend: "Chokers", description: "Tattoo-style chokers become must-have accessory" },
      { trend: "Platform Shoes", description: "Spice Girls make platforms cool again" },
      { trend: "Minimalism", description: "Calvin Klein's clean aesthetic defines high fashion" }
    ],
    events: [
      { event: "OJ Simpson Trial", description: "The Trial of the Century captivates the nation" },
      { event: "Dolly the Sheep Cloned", description: "First mammal cloned from adult cell" },
      { event: "Oklahoma City Bombing", description: "Tragic attack kills 168 at federal building" },
      { event: "DVD Format Announced", description: "Digital video disc will replace VHS" }
    ]
  },
  1999: {
    slogan: "Y2K Panic & Millennium Fever",
    vibe: "millennium anxiety",
    movies: [
      { title: "The Matrix", description: "Keanu Reeves bends reality in groundbreaking sci-fi" },
      { title: "Star Wars: Episode I", description: "The Phantom Menace breaks box office records" },
      { title: "The Sixth Sense", description: "Bruce Willis twist becomes pop culture phenomenon" },
      { title: "Fight Club", description: "Tyler Durden's anti-consumerist message resonates" },
      { title: "The Blair Witch Project", description: "Found footage horror on a $60K budget earns $248M" },
      { title: "American Beauty", description: "Kevin Spacey's midlife crisis wins Best Picture" },
      { title: "The Mummy", description: "Brendan Fraser's adventure blockbuster" },
      { title: "Notting Hill", description: "Julia Roberts and Hugh Grant define rom-com era" }
    ],
    songs: [
      { title: "...Baby One More Time", artist: "Britney Spears", description: "Teen pop princess debuts with iconic hit" },
      { title: "Livin' La Vida Loca", artist: "Ricky Martin", description: "Latin pop explosion goes global" },
      { title: "No Scrubs", artist: "TLC", description: "Girl group sets standards high" },
      { title: "Genie in a Bottle", artist: "Christina Aguilera", description: "Pop rival emerges to challenge Britney" },
      { title: "I Want It That Way", artist: "Backstreet Boys", description: "Boy band peak reaches cultural saturation" },
      { title: "Smooth", artist: "Santana ft. Rob Thomas", description: "Latin rock smash spends 12 weeks at #1" },
      { title: "Larger Than Life", artist: "Backstreet Boys", description: "Millennium album dominates" },
      { title: "Mambo No. 5", artist: "Lou Bega", description: "Novelty hit that nobody could escape" }
    ],
    tech: [
      { name: "Y2K Bug", description: "The millennium bug panic grips the world" },
      { name: "Napster", description: "Shawn Fanning's peer-to-peer revolutionizes music" },
      { name: "Google Incorporated", description: "The search giant moves to its Mountain View office" },
      { name: "iMac G3", description: "Bondi Blue revolutionizes computer design" },
      { name: "PlayStation 2 Announced", description: "Sony reveals next-gen console specs" },
      { name: "The Matrix Code", description: "Green falling code becomes iconic tech imagery" }
    ],
    sports: [
      { event: "Tiger Woods Dominates", detail: "Wins 8 tournaments, begins golf era" },
      { event: "San Antonio Spurs First Title", detail: "Duncan and Robinson lead championship run" },
      { event: "Super Bowl XXXIII", detail: "John Elway's final game ends in victory" },
      { event: "Manchester United Treble", detail: "Premier League, FA Cup, Champions League" },
      { event: "US Women's World Cup", detail: "Brandi Chastain's iconic celebration in Pasadena" }
    ],
    fashion: [
      { trend: "Y2K Futurism", description: "Metallic fabrics and cyber-inspired looks" },
      { trend: "Low-Rise Jeans", description: "The controversial trend takes hold" },
      { trend: "Velour Tracksuits", description: "Juicy Couture makes loungewear chic" },
      { trend: "Tiny Sunglasses", description: "Matrix-inspired narrow shades everywhere" }
    ],
    events: [
      { event: "Euro Introduced", description: "The euro currency launches in 11 countries" },
      { event: "NATO Bombing of Yugoslavia", description: "78-day campaign ends Kosovo War" },
      { event: "Seattle WTO Protests", description: "Anti-globalization movement gains momentum" },
      { event: "Panama Canal Transferred", description: "US hands control to Panama on Dec 31" }
    ]
  },
  2005: {
    slogan: "Social Media & YouTube Dawn",
    vibe: "MySpace nostalgia",
    movies: [
      { title: "Batman Begins", description: "Christian Bale and Nolan reboot the Dark Knight" },
      { title: "Harry Potter and the Goblet of Fire", description: "Triwizard Tournament brings darker tone" },
      { title: "King Kong", description: "Peter Jackson's epic remake roars into theaters" },
      { title: "Crash", description: "Controversial Best Picture winner about LA" },
      { title: "Brokeback Mountain", description: "Ang Lee's landmark film changes cinema" },
      { title: "Mr. & Mrs. Smith", description: "Brangelina on-screen chemistry sparks romance" },
      { title: "The 40-Year-Old Virgin", description: "Steve Carell launches leading man career" },
      { title: "Wedding Crashers", description: "Vince Vaughn and Owen Wilson crash into comedy gold" }
    ],
    songs: [
      { title: "We Belong Together", artist: "Mariah Carey", description: "The comeback that dominated 14 weeks at #1" },
      { title: "Hollaback Girl", artist: "Gwen Stefani", description: "First legal million-download single" },
      { title: "Gold Digger", artist: "Kanye West ft. Jamie Foxx", description: "Ray Charles sample fuels massive hit" },
      { title: "Candy Shop", artist: "50 Cent", description: "The rapper's reign continues" },
      { title: "Since U Been Gone", artist: "Kelly Clarkson", description: "Pop-punk anthem from first American Idol" },
      { title: "Boulevard of Broken Dreams", artist: "Green Day", description: "American Idiot tour conquers the world" },
      { title: "Don't Cha", artist: "Pussycat Dolls", description: "The girl group takeover begins" },
      { title: "Shake It Off", artist: "Mariah Carey", description: "Emancipation of Mimi dominates" }
    ],
    tech: [
      { name: "YouTube", description: "Video sharing platform launches, 'Me at the zoo' uploaded" },
      { name: "MySpace Peak", description: "Most visited social network, overtaking Google" },
      { name: "Facebook Opens to High Schools", description: "Before colleges and the general public" },
      { name: "Google Maps", description: "Satellite imagery changes how we navigate" },
      { name: "Xbox 360", description: "Microsoft's next-gen console launches" },
      { name: "iPod Nano", description: "Ultra-thin MP3 player rewrites portable music" }
    ],
    sports: [
      { event: "Super Bowl XXXIX", detail: "Patriots beat Eagles in their last dynasty game" },
      { event: "Liverpool Istanbul Miracle", detail: "Come back from 3-0 down to beat AC Milan" },
      { event: "Barclays Premier League", detail: "Chelsea wins first title under Mourinho" },
      { event: "San Antonio Spurs NBA Champs", detail: "Duncan's third ring in 7 years" },
      { event: "Barry Bonds Home Run Chase", detail: "Approaches Hank Aaron's all-time record" }
    ],
    fashion: [
      { trend: "Von Dutch Trucker Hats", description: "Celebrity-endorsed caps define early 2000s" },
      { trend: "Ed Hardy Tees", description: "Christian Audigier's designs become status symbols" },
      { trend: "Cargo Pants", description: "Baggy, multi-pocketed pants everywhere" },
      { trend: "Pop Punk Fashion", description: "Studded belts, band tees, and skinny jeans" }
    ],
    events: [
      { event: "Hurricane Katrina", description: "Devastates New Orleans and Gulf Coast" },
      { event: "Live 8 Concerts", description: "Global concerts fight African poverty" },
      { event: "Prince William & Kate Go Public", description: "Future royal couple first photographed together" },
      { event: "Pope Benedict XVI Elected", description: "Succeeds John Paul II as Catholic leader" }
    ]
  },
  2010: {
    slogan: "The Rise of Smartphones",
    vibe: "iPhone lifestyle",
    movies: [
      { title: "Inception", description: "Christopher Nolan's mind-bending dream thriller" },
      { title: "Toy Story 3", description: "Pixar's emotional trilogy conclusion wins Best Animated" },
      { title: "The Social Network", description: "Aaron Sorkin's Facebook origin story" },
      { title: "The King's Speech", description: "Colin Firth's stammering monarch wins Best Picture" },
      { title: "Black Swan", description: "Natalie Portman's ballet psychological thriller" },
      { title: "Shutter Island", description: "Scorsese and DiCaprio's mind-bending mystery" },
      { title: "How to Train Your Dragon", description: "DreamWorks' dragon-riding masterpiece" },
      { title: "Alice in Wonderland", description: "Tim Burton's $1B visual spectacle" }
    ],
    songs: [
      { title: "Tik Tok", artist: "Kesha", description: "Debut single kicks off the decade" },
      { title: "Love The Way You Lie", artist: "Eminem ft. Rihanna", description: "Dark pop collaboration dominates" },
      { title: "California Gurls", artist: "Katy Perry ft. Snoop Dogg", description: "Candy-coated summer anthem" },
      { title: "Baby", artist: "Justin Bieber ft. Ludacris", description: "The Bieber fever begins" },
      { title: "Just the Way You Are", artist: "Bruno Mars", description: "The debut that launches a superstar" },
      { title: "Bad Romance", artist: "Lady Gaga", description: "Gaga's signature song from The Fame Monster" },
      { title: "Need You Now", artist: "Lady Antebellum", description: "Country crossover smash of the year" },
      { title: "Dynamite", artist: "Taio Cruz", description: "Irresistible dance-pop fills clubs" }
    ],
    tech: [
      { name: "iPad", description: "Steve Jobs creates the tablet computing category" },
      { name: "Instagram", description: "Kevin Systrom launches photo-sharing app" },
      { name: "WhatsApp", description: "Messaging app begins global expansion" },
      { name: "iPhone 4", description: "Retina display and FaceTime revolutionize smartphones" },
      { name: "Angry Birds", description: "Mobile gaming goes mainstream phenomenon" },
      { name: "4G LTE Networks", description: "Faster mobile internet arrives" }
    ],
    sports: [
      { event: "Spain World Cup Champions", detail: "First World Cup title in South Africa" },
      { event: "LA Lakers NBA Champs", detail: "Kobe's 5th ring in epic Game 7 vs Celtics" },
      { event: "Super Bowl XLIV", detail: "Saints defeat Colts in Tracy's miracle interception" },
      { event: "Tiger Woods Scandal", detail: "Personal life derails golf dominance" },
      { event: "Vancouver Winter Olympics", detail: "Canada wins record 14 gold medals" }
    ],
    fashion: [
      { trend: "Skinny Jeans Dominant", description: "The slim silhouette defines the decade" },
      { trend: "Leggings as Pants", description: "Athleisure beginnings take hold" },
      { trend: "Statement Necklaces", description: "Bold, chunky jewelry becomes essential" },
      { trend: "Fedora Hats", description: "The hipster uniform gains momentum" }
    ],
    events: [
      { event: "Haiti Earthquake", description: "Devastating 7.0 magnitude kills 220,000" },
      { event: "Deepwater Horizon Oil Spill", description: "Worst environmental disaster in US history" },
      { event: "Arab Spring Begins", description: "Tunisia protests spark regional revolution" },
      { event: "Chilean Miners Rescued", description: "33 miners rescued after 69 days underground" }
    ]
  },
  2015: {
    slogan: "Streaming Wars Begin",
    vibe: "Netflix and chill",
    movies: [
      { title: "Star Wars: The Force Awakens", description: "The franchise returns, shatters box office records" },
      { title: "Mad Max: Fury Road", description: "George Miller's vehicular masterpiece" },
      { title: "The Martian", description: "Matt Damon survives on Mars with science" },
      { title: "Spotlight", description: "Boston Globe investigation wins Best Picture" },
      { title: "Inside Out", description: "Pixar's emotional journey through a child's mind" },
      { title: "Jurassic World", description: "Chris Pratt and raptors revive the franchise" },
      { title: "The Revenant", description: "Leo's bear scene and Oscar campaign" },
      { title: "Room", description: "Brie Larson's powerhouse performance" }
    ],
    songs: [
      { title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", description: "The party anthem of the decade" },
      { title: "Hello", artist: "Adele", description: "Breaks first-week streaming records" },
      { title: "Thinking Out Loud", artist: "Ed Sheeran", description: "Wedding dance floor staple" },
      { title: "Hotline Bling", artist: "Drake", description: "Spawns a thousand memes" },
      { title: "Can't Feel My Face", artist: "The Weeknd", description: "MJ-inspired pop perfection" },
      { title: "Cheerleader", artist: "OMI", description: "Tropical house goes mainstream" },
      { title: "Sorry", artist: "Justin Bieber", description: "Purpose era reinvention" },
      { title: "Watch Me", artist: "Silentó", description: "The dance craze that consumed TikTok's predecessor" }
    ],
    tech: [
      { name: "Apple Watch", description: "Tim Cook's first major product category launch" },
      { name: "Windows 10", description: "Free upgrade for Windows 7/8 users" },
      { name: "Netflix Surpasses Cable", description: "Streaming officially overtakes traditional TV" },
      { name: "iPhone 6S", description: "3D Touch and Live Photos debut" },
      { name: "SpaceX Lands Rocket", description: "First successful orbital rocket landing" },
      { name: "Slack Goes Public", description: "Workplace messaging revolution" }
    ],
    sports: [
      { event: "Golden State Warriors Dynasty Begins", detail: "First of 4 championships in 5 years" },
      { event: "Super Bowl XLIX", detail: "Seahawks' Malcolm Butler interception at goal line" },
      { event: "Barcelona Treble", detail: "Messi, Neymar, Suárez - the MSN trio dominates" },
      { event: "Leicester City Fairytale", detail: "5000-1 odds to win Premier League" },
      { event: "Ronda Rousey KO Loss", detail: "Undefeated streak ends vs Holly Holm" }
    ],
    fashion: [
      { trend: "Normcore", description: "Deliberately unremarkable clothing becomes fashion" },
      { trend: "Rose Gold Everything", description: "The color defines accessories and tech" },
      { trend: "High-Waisted Jeans", description: "The return of mom jeans begins" },
      { trend: "Athleisure Boom", description: "Yoga pants worn everywhere, not just the gym" }
    ],
    events: [
      { event: "Paris Climate Agreement", description: "196 nations commit to fighting climate change" },
      { event: "Iran Nuclear Deal", detail: "Historic agreement reached in Vienna" },
      { event: "Same-Sex Marriage Legal US", detail: "Supreme Court rules in Obergefell v. Hodges" },
      { event: "Refugee Crisis", detail: "European migrant crisis reaches peak" }
    ]
  },
  2020: {
    slogan: "The Year Everything Changed",
    vibe: "pandemic isolation",
    movies: [
      { title: "Soul", description: "Pixar's existential jazz masterpiece" },
      { title: "Tenet", description: "Nolan's time-bending espionage thriller" },
      { title: "Mulan", description: "Disney's live-action remake hits Disney+" },
      { title: "Wonder Woman 1984", description: "Gal Gadot returns in the 80s-set sequel" },
      { title: "The Trial of the Chicago 7", description: "Aaron Sorkin's courtroom drama" },
      { title: "Palm Springs", description: "Groundhog Day comedy becomes pandemic hit" },
      { title: "Sound of Metal", description: "Riz Ahmed's powerful performance" },
      { title: "Mank", description: "Fincher's black-and-white Hollywood tribute" }
    ],
    songs: [
      { title: "Blinding Lights", artist: "The Weeknd", description: "80s synth-pop becomes biggest song of the year" },
      { title: "WAP", artist: "Cardi B ft. Megan Thee Stallion", description: "The most talked-about song of 2020" },
      { title: "Savage", artist: "Megan Thee Stallion", description: "TikTok dance challenge phenomenon" },
      { title: "Dynamite", artist: "BTS", description: "First all-English #1 for K-pop giants" },
      { title: "Levitating", artist: "Dua Lipa", description: "Future Nostalgia album dominates" },
      { title: "The Box", artist: "Roddy Ricch", description: "Ee-er starts the decade" },
      { title: "Watermelon Sugar", artist: "Harry Styles", description: "Fine Line era reaches peak" },
      { title: "Roses", artist: "SAINt JHN", description: "TikTok remix becomes summer anthem" }
    ],
    tech: [
      { name: "Zoom", description: "From business tool to lifeline - 300M daily users" },
      { name: "PlayStation 5", description: "Next-gen console launches amid pandemic demand" },
      { name: "Xbox Series X", description: "Microsoft's most powerful console debuts" },
      { name: "TikTok Goes Global", description: "Short-form video takes over during lockdown" },
      { name: "mRNA Vaccines", description: "Pfizer and Moderna develop in record time" },
      { name: "NFT Art Sells for $69M", description: "Beeple's digital art auction at Christie's" }
    ],
    sports: [
      { event: "Olympics Postponed", detail: "Tokyo 2020 moved to 2021 for first time ever" },
      { event: "Lakers NBA Champs", detail: "LeBron's 4th ring in Orlando bubble" },
      { event: "Bayern Munich Treble", detail: "Hansi Flick leads historic treble" },
      { event: "Super Bowl LIV", detail: "Chiefs comeback against 49ers" },
      { event: "NBA Bubble", detail: "Orlando campus saves basketball season" }
    ],
    fashion: [
      { trend: "Tie-Dye Revival", description: "DIY craft becomes pandemic comfort fashion" },
      { trend: "Sweatpants Everywhere", description: "WFH dress code: comfort first" },
      { trend: "Face Masks as Fashion", description: "Designer masks become accessory essential" },
      { trend: "Cottagecore", description: "Romantic rural aesthetic blooms on TikTok" }
    ],
    events: [
      { event: "COVID-19 Pandemic", description: "Global shutdown changes everything" },
      { event: "George Floyd Protests", description: "BLM movement spreads worldwide" },
      { event: "US Election", description: "Biden defeats Trump after contentious campaign" },
      { event: "Brexit Transition Ends", description: "UK officially leaves EU single market" }
    ]
  },
  2024: {
    slogan: "AI Everywhere & Cultural Shifts",
    vibe: "artificial intelligence era",
    movies: [
      { title: "Dune: Part Two", description: "Villeneuve's epic sequel dominates theaters" },
      { title: "Inside Out 2", description: "Pixar's sequel explores teenage anxiety" },
      { title: "Deadpool & Wolverine", description: "Ryan Reynolds and Hugh Jackman team up" },
      { title: "Oppenheimer", description: "Nolan's masterpiece finally sweeps awards season" },
      { title: "Furiosa: A Mad Max Saga", description: "Anya Taylor-Joy in the Wasteland" },
      { title: "Beetlejuice Beetlejuice", description: "Tim Burton's long-awaited sequel" },
      { title: "Wicked", description: "The Broadway phenomenon hits the screen" },
      { title: "Civil War", description: "A24's dystopian thriller sparks debate" }
    ],
    songs: [
      { title: "Espresso", artist: "Sabrina Carpenter", description: "The defining pop hit of summer" },
      { title: "Not Like Us", artist: "Kendrick Lamar", description: "The Drake diss that breaks records" },
      { title: "A Bar Song", artist: "Shaboozey", description: "Country-rap crossover dominates charts" },
      { title: "Lose Control", artist: "Teddy Swims", description: "Soulful ballad captures hearts" },
      { title: "Beautiful Things", artist: "Benson Boone", description: "TikTok-born hit goes global" },
      { title: "Please Please Please", artist: "Sabrina Carpenter", description: "Follow-up cements pop dominance" },
      { title: "Birds of a Feather", artist: "Billie Eilish", description: "Hit Me Hard and Soft era" },
      { title: "Good Luck, Babe!", artist: "Chappell Roan", description: "Breakout pop star of the year" }
    ],
    tech: [
      { name: "ChatGPT Mainstream", description: "AI chatbots become part of daily life" },
      { name: "Apple Vision Pro", description: "Spatial computing headset launches at $3,499" },
      { name: "Grok & Claude", description: "AI assistant competition intensifies" },
      { name: "Steam Deck OLED", description: "Valve's handheld gaming PC goes mainstream" },
      { name: "Sora Video AI", description: "Text-to-video AI from OpenAI wows" },
      { name: "Python Dominates", description: "AI boom makes Python the #1 language" }
    ],
    sports: [
      { event: "Paris Olympics", detail: "Team USA dominates medal count" },
      { event: "Real Madrid UCL Champions", detail: "15th European Cup, Bellingham era begins" },
      { event: "Super Bowl LVIII", detail: "Chiefs defeat 49ers in overtime thriller" },
      { event: "Caitlin Clark Phenomenon", detail: "Iowa star drives women's basketball surge" },
      { event: "Copa América", detail: "Argentina wins, Messi's continued dominance" }
    ],
    fashion: [
      { trend: "Coquette Aesthetic", description: "Bows, lace, and hyper-femininity" },
      { trend: "Mob Wife Aesthetic", description: "Fur coats, gold jewelry, bold makeup" },
      { trend: "Quiet Luxury", description: "Understated elegance over logos" },
      { trend: "Y2K Revival", description: "2000s fashion makes full comeback" }
    ],
    events: [
      { event: "US Presidential Election", description: "Trump wins second non-consecutive term" },
      { event: "King Charles Coronation Year", description: "First full year of new reign" },
      { event: "India Moon Landing", description: "Chandrayaan-3 lands on lunar south pole" },
      { event: "AI Regulation Debates", description: "Governments worldwide grapple with AI policy" }
    ]
  }
};

const availableYears = Object.keys(historicalData).map(Number).sort((a, b) => b - a);

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { historicalData, availableYears };
}
