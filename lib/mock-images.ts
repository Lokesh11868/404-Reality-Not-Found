export interface MockImage {
  id: string
  title: string
  description: string
  country: string
  region: string
  category: "artifact" | "monument" | "vehicle" | "instrument" | "people" | "tradition" | "landscape" | "machine"
  imageQuery: string
}

export const mockImages: MockImage[] = [
  // ASIA - Artifacts & Monuments
  {
    id: "asia-001",
    title: "Great Wall of China",
    description:
      "Ancient defensive structure spanning thousands of kilometers across northern China, built over centuries to protect against invasions. A testament to human engineering and perseverance.",
    country: "China",
    region: "Asia",
    category: "monument",
    imageQuery: "Great Wall of China ancient architecture",
  },
  {
    id: "asia-002",
    title: "Taj Mahal",
    description:
      "Iconic white marble mausoleum in Agra, India, built by Emperor Shah Jahan as a monument to his beloved wife. Represents the pinnacle of Mughal architecture and eternal love.",
    country: "India",
    region: "Asia",
    category: "monument",
    imageQuery: "Taj Mahal marble mausoleum India",
  },
  {
    id: "asia-003",
    title: "Angkor Wat Temple",
    description:
      "Largest religious monument in the world, located in Cambodia. Built in the 12th century as a Hindu temple dedicated to Vishnu, later transformed into a Buddhist temple.",
    country: "Cambodia",
    region: "Asia",
    category: "monument",
    imageQuery: "Angkor Wat temple Cambodia ancient",
  },
  {
    id: "asia-004",
    title: "Japanese Samurai Armor",
    description:
      "Traditional armor worn by samurai warriors of feudal Japan. Crafted with intricate metalwork and lacquer, representing honor, discipline, and martial excellence.",
    country: "Japan",
    region: "Asia",
    category: "artifact",
    imageQuery: "Japanese samurai armor traditional",
  },
  {
    id: "asia-005",
    title: "Thai Silk Weaving",
    description:
      "Ancient craft of hand-weaving silk in Thailand, producing vibrant fabrics with intricate patterns. A cultural tradition passed down through generations.",
    country: "Thailand",
    region: "Asia",
    category: "tradition",
    imageQuery: "Thai silk weaving traditional craft",
  },
  {
    id: "asia-006",
    title: "Korean Hanbok",
    description:
      "Traditional Korean dress featuring a jeogori (jacket) and chima (skirt) for women, or jeogori and baji (pants) for men. Worn during celebrations and special occasions.",
    country: "South Korea",
    region: "Asia",
    category: "people",
    imageQuery: "Korean hanbok traditional dress",
  },
  {
    id: "asia-007",
    title: "Borobudur Temple",
    description:
      "Massive 8th-century Buddhist temple in Indonesia, featuring intricate stone carvings and Buddha statues. One of the greatest Buddhist monuments in the world.",
    country: "Indonesia",
    region: "Asia",
    category: "monument",
    imageQuery: "Borobudur temple Indonesia Buddhist",
  },
  {
    id: "asia-008",
    title: "Vietnamese Water Puppetry",
    description:
      "Traditional Vietnamese art form where puppets are manipulated on water to tell stories. Originated in the 11th century and remains a cherished cultural practice.",
    country: "Vietnam",
    region: "Asia",
    category: "tradition",
    imageQuery: "Vietnamese water puppetry traditional",
  },

  // INDIA - Artifacts, Monuments, Traditions, People, Instruments
  {
    id: "india-001",
    title: "Taj Mahal",
    description:
      "Iconic white marble mausoleum in Agra, built by Emperor Shah Jahan as a monument to his beloved wife Mumtaz Mahal. Represents the pinnacle of Mughal architecture and eternal love.",
    country: "India",
    region: "Asia",
    category: "monument",
    imageQuery: "Taj Mahal marble mausoleum Agra",
  },
  {
    id: "india-002",
    title: "Indian Taj Mahal Inlay Work",
    description:
      "Intricate semi-precious stone inlay work characteristic of Mughal architecture. Artisans hand-cut and embed stones to create floral and geometric patterns.",
    country: "India",
    region: "Asia",
    category: "artifact",
    imageQuery: "Indian marble inlay work Mughal",
  },
  {
    id: "india-003",
    title: "Hawa Mahal - Palace of Winds",
    description:
      "Five-story pink sandstone structure in Jaipur featuring 953 small windows. Built in 1799, it allowed royal women to observe street life while remaining unseen.",
    country: "India",
    region: "Asia",
    category: "monument",
    imageQuery: "Hawa Mahal Palace of Winds Jaipur",
  },
  {
    id: "india-004",
    title: "Varanasi Ghats",
    description:
      "Sacred steps leading to the Ganges River in Varanasi, one of Hinduism's holiest cities. Pilgrims bathe in the river for spiritual purification.",
    country: "India",
    region: "Asia",
    category: "landscape",
    imageQuery: "Varanasi ghats Ganges River",
  },
  {
    id: "india-005",
    title: "Indian Sari",
    description:
      "Traditional garment worn by women across India, consisting of a long piece of fabric draped elegantly. Each region has unique styles, colors, and weaving techniques.",
    country: "India",
    region: "Asia",
    category: "people",
    imageQuery: "Indian sari traditional dress",
  },
  {
    id: "india-006",
    title: "Indian Dhoti",
    description:
      "Traditional garment worn by men in India, consisting of a piece of fabric wrapped around the waist and legs. Represents cultural identity and tradition.",
    country: "India",
    region: "Asia",
    category: "people",
    imageQuery: "Indian dhoti traditional male dress",
  },
  {
    id: "india-007",
    title: "Holi Festival Celebration",
    description:
      "Festival of colors celebrated across India, symbolizing joy, love, and new beginnings. People throw colored powder and water on each other in celebration.",
    country: "India",
    region: "Asia",
    category: "tradition",
    imageQuery: "Indian Holi festival colors celebration",
  },
  {
    id: "india-008",
    title: "Diwali Oil Lamps",
    description:
      "Festival of lights celebrated with oil lamps (diyas) illuminating homes and temples. Represents the victory of light over darkness and good over evil.",
    country: "India",
    region: "Asia",
    category: "tradition",
    imageQuery: "Diwali oil lamps festival lights",
  },
  {
    id: "india-009",
    title: "Indian Sitar",
    description:
      "Ancient stringed instrument with a distinctive resonant sound. Central to Indian classical music, it has been played for centuries by master musicians.",
    country: "India",
    region: "Asia",
    category: "instrument",
    imageQuery: "Indian sitar classical music instrument",
  },
  {
    id: "india-010",
    title: "Indian Tabla Drums",
    description:
      "Pair of hand drums fundamental to Indian classical music. Each drum produces different tones and requires years of practice to master.",
    country: "India",
    region: "Asia",
    category: "instrument",
    imageQuery: "Indian tabla drums percussion",
  },
  {
    id: "india-011",
    title: "Meenakshi Temple",
    description:
      "Ancient Hindu temple in Madurai featuring intricate stone carvings and towering gopurams (temple towers). One of the oldest temples in India.",
    country: "India",
    region: "Asia",
    category: "monument",
    imageQuery: "Meenakshi temple Madurai gopuram",
  },
  {
    id: "india-012",
    title: "Indian Rangoli Art",
    description:
      "Colorful floor art created with colored powders, rice, and flowers. Traditionally made during festivals, each design is unique and temporary.",
    country: "India",
    region: "Asia",
    category: "tradition",
    imageQuery: "Indian rangoli floor art colors",
  },
  {
    id: "india-013",
    title: "Khajuraho Temples",
    description:
      "Group of Hindu and Jain temples in Madhya Pradesh featuring intricate stone sculptures. Built in the 10th-11th centuries, they showcase medieval Indian architecture.",
    country: "India",
    region: "Asia",
    category: "monument",
    imageQuery: "Khajuraho temples stone sculptures",
  },
  {
    id: "india-014",
    title: "Indian Bindi",
    description:
      "Decorative mark worn on the forehead by women in India. Traditionally indicates marital status, but now worn as a fashion accessory and cultural symbol.",
    country: "India",
    region: "Asia",
    category: "people",
    imageQuery: "Indian bindi forehead decoration",
  },
  {
    id: "india-015",
    title: "Jaipur City Palace",
    description:
      "Magnificent palace in Jaipur blending Mughal and Western architecture. Still partially inhabited by the royal family, it represents Rajasthani grandeur.",
    country: "India",
    region: "Asia",
    category: "monument",
    imageQuery: "Jaipur City Palace Rajasthan",
  },
  {
    id: "india-016",
    title: "Indian Ayurveda Medicine",
    description:
      "Ancient system of medicine practiced in India for thousands of years. Uses herbs, oils, and natural remedies to balance body and mind.",
    country: "India",
    region: "Asia",
    category: "tradition",
    imageQuery: "Indian Ayurveda traditional medicine",
  },
  {
    id: "india-017",
    title: "Rajasthani Turban",
    description:
      "Traditional head covering worn by men in Rajasthan, India. Each style and color represents different regions and communities.",
    country: "India",
    region: "Asia",
    category: "people",
    imageQuery: "Rajasthani turban traditional headwear",
  },
  {
    id: "india-018",
    title: "Indian Spice Market",
    description:
      "Vibrant markets filled with aromatic spices that have been traded for centuries. Represents India's role in global spice trade and culinary heritage.",
    country: "India",
    region: "Asia",
    category: "tradition",
    imageQuery: "Indian spice market aromatic",
  },
  {
    id: "india-019",
    title: "Hampi Ruins",
    description:
      "Archaeological site of the ancient city of Vijayanagara featuring temples, palaces, and markets. Represents the grandeur of the Vijayanagara Empire.",
    country: "India",
    region: "Asia",
    category: "monument",
    imageQuery: "Hampi ruins ancient city temples",
  },
  {
    id: "india-020",
    title: "Indian Kathak Dance",
    description:
      "Classical dance form from North India featuring intricate footwork and storytelling. Performed in temples and courts for centuries.",
    country: "India",
    region: "Asia",
    category: "tradition",
    imageQuery: "Indian Kathak classical dance",
  },

  // EUROPE - Artifacts & Monuments
  {
    id: "europe-001",
    title: "Colosseum",
    description:
      "Ancient Roman amphitheater in Rome, Italy. Built between 70-80 AD, it once hosted gladiatorial contests and public spectacles, symbolizing Roman engineering prowess.",
    country: "Italy",
    region: "Europe",
    category: "monument",
    imageQuery: "Colosseum Rome ancient amphitheater",
  },
  {
    id: "europe-002",
    title: "Eiffel Tower",
    description:
      "Iconic iron lattice tower in Paris, France, built for the 1889 World's Fair. Designed by Gustave Eiffel, it became a symbol of Paris and French innovation.",
    country: "France",
    region: "Europe",
    category: "monument",
    imageQuery: "Eiffel Tower Paris France",
  },
  {
    id: "europe-003",
    title: "Big Ben & Houses of Parliament",
    description:
      "Gothic Revival palace in London, England, serving as the meeting place of the UK Parliament. The clock tower Big Ben is one of the most recognizable symbols of Britain.",
    country: "United Kingdom",
    region: "Europe",
    category: "monument",
    imageQuery: "Big Ben Houses of Parliament London",
  },
  {
    id: "europe-004",
    title: "Swiss Alpine Chalet",
    description:
      "Traditional wooden house found in the Swiss Alps, featuring steep roofs designed to shed snow and wide eaves for protection. Represents Alpine architectural heritage.",
    country: "Switzerland",
    region: "Europe",
    category: "artifact",
    imageQuery: "Swiss Alpine chalet traditional architecture",
  },
  {
    id: "europe-005",
    title: "German Lederhosen",
    description:
      "Traditional Bavarian leather shorts worn during festivals and celebrations. Often paired with embroidered vests, representing Alpine cultural identity.",
    country: "Germany",
    region: "Europe",
    category: "people",
    imageQuery: "German lederhosen traditional Bavarian",
  },
  {
    id: "europe-006",
    title: "Spanish Flamenco Dance",
    description:
      "Passionate and expressive dance form originating from Andalusia, Spain. Characterized by intricate footwork, hand movements, and emotional intensity.",
    country: "Spain",
    region: "Europe",
    category: "tradition",
    imageQuery: "Spanish flamenco dance traditional",
  },
  {
    id: "europe-007",
    title: "Sagrada Familia",
    description:
      "Basilica in Barcelona, Spain, designed by Antoni Gaudí. Still under construction, it represents Catalan Modernism and is one of the most visited monuments in the world.",
    country: "Spain",
    region: "Europe",
    category: "monument",
    imageQuery: "Sagrada Familia Barcelona Gaudi",
  },
  {
    id: "europe-008",
    title: "Greek Amphitheater",
    description:
      "Ancient theater in Greece used for dramatic performances and public gatherings. The architectural design influenced theater construction for centuries.",
    country: "Greece",
    region: "Europe",
    category: "monument",
    imageQuery: "Greek amphitheater ancient theater",
  },

  // AFRICA - Artifacts & Monuments
  {
    id: "africa-001",
    title: "Egyptian Pyramids",
    description:
      "Monumental tombs built for pharaohs during ancient Egypt. The Great Pyramid of Giza is one of the Seven Wonders of the Ancient World and a marvel of engineering.",
    country: "Egypt",
    region: "Africa",
    category: "monument",
    imageQuery: "Egyptian pyramids Giza ancient",
  },
  {
    id: "africa-002",
    title: "Maasai Beaded Jewelry",
    description:
      "Intricate beadwork created by the Maasai people of Kenya and Tanzania. Each piece tells a story and represents cultural identity, status, and artistic skill.",
    country: "Kenya",
    region: "Africa",
    category: "artifact",
    imageQuery: "Maasai beaded jewelry traditional",
  },
  {
    id: "africa-003",
    title: "Moroccan Zellige Tilework",
    description:
      "Geometric mosaic tilework characteristic of Moroccan architecture. Created by hand-cutting and arranging colored tiles into intricate patterns.",
    country: "Morocco",
    region: "Africa",
    category: "artifact",
    imageQuery: "Moroccan zellige tilework geometric",
  },
  {
    id: "africa-004",
    title: "Great Zimbabwe Ruins",
    description:
      "Medieval stone ruins in Zimbabwe representing the capital of the Kingdom of Zimbabwe. Built without mortar, showcasing advanced architectural knowledge.",
    country: "Zimbabwe",
    region: "Africa",
    category: "monument",
    imageQuery: "Great Zimbabwe ruins stone architecture",
  },
  {
    id: "africa-005",
    title: "Zulu Shield & Spear",
    description:
      "Traditional weapons and defensive tools of the Zulu people of South Africa. Crafted with skill and used in both hunting and warfare.",
    country: "South Africa",
    region: "Africa",
    category: "artifact",
    imageQuery: "Zulu shield spear traditional",
  },
  {
    id: "africa-006",
    title: "West African Kente Cloth",
    description:
      "Handwoven fabric from Ghana featuring vibrant colors and intricate patterns. Each pattern has symbolic meaning and is worn during important ceremonies.",
    country: "Ghana",
    region: "Africa",
    category: "tradition",
    imageQuery: "West African Kente cloth Ghana",
  },
  {
    id: "africa-007",
    title: "Ethiopian Orthodox Cross",
    description:
      "Ornate religious artifact from Ethiopia featuring intricate metalwork. Represents the deep Christian heritage of Ethiopia dating back to the 4th century.",
    country: "Ethiopia",
    region: "Africa",
    category: "artifact",
    imageQuery: "Ethiopian Orthodox cross religious",
  },
  {
    id: "africa-008",
    title: "Dogon Wooden Sculpture",
    description:
      "Sacred wooden sculptures created by the Dogon people of Mali. Used in spiritual ceremonies and representing ancestral connections.",
    country: "Mali",
    region: "Africa",
    category: "artifact",
    imageQuery: "Dogon wooden sculpture Mali",
  },

  // AMERICAS - Artifacts & Monuments
  {
    id: "americas-001",
    title: "Machu Picchu",
    description:
      "Ancient Incan citadel located high in the Andes Mountains of Peru. Built in the 15th century, it represents the height of Incan architectural and engineering achievement.",
    country: "Peru",
    region: "Americas",
    category: "monument",
    imageQuery: "Machu Picchu Incan citadel Peru",
  },
  {
    id: "americas-002",
    title: "Statue of Liberty",
    description:
      "Colossal neoclassical sculpture in New York, USA, gifted by France. Symbolizes freedom and democracy, welcoming immigrants to America.",
    country: "United States",
    region: "Americas",
    category: "monument",
    imageQuery: "Statue of Liberty New York",
  },
  {
    id: "americas-003",
    title: "Aztec Calendar Stone",
    description:
      "Monolithic sculpture from the Aztec civilization depicting the Aztec cosmology. Carved from basalt, it represents the Aztec understanding of time and the universe.",
    country: "Mexico",
    region: "Americas",
    category: "artifact",
    imageQuery: "Aztec calendar stone Mexico",
  },
  {
    id: "americas-004",
    title: "Native American Totem Pole",
    description:
      "Carved wooden poles created by Indigenous peoples of the Pacific Northwest. Each figure represents family lineage, stories, and spiritual beliefs.",
    country: "Canada",
    region: "Americas",
    category: "artifact",
    imageQuery: "Native American totem pole",
  },
  {
    id: "americas-005",
    title: "Brazilian Carnival Costume",
    description:
      "Elaborate and colorful costume worn during Rio de Janeiro's famous Carnival celebration. Features feathers, sequins, and vibrant colors representing joy and cultural pride.",
    country: "Brazil",
    region: "Americas",
    category: "people",
    imageQuery: "Brazilian carnival costume Rio",
  },
  {
    id: "americas-006",
    title: "Navajo Weaving",
    description:
      "Traditional textile art created by the Navajo people of the American Southwest. Known for geometric patterns and natural dyes, each piece is unique.",
    country: "United States",
    region: "Americas",
    category: "tradition",
    imageQuery: "Navajo weaving traditional textile",
  },
  {
    id: "americas-007",
    title: "Christ the Redeemer",
    description:
      "Colossal statue of Jesus Christ overlooking Rio de Janeiro, Brazil. Built in 1931, it has become an iconic symbol of Brazil and Christianity.",
    country: "Brazil",
    region: "Americas",
    category: "monument",
    imageQuery: "Christ the Redeemer Rio Janeiro",
  },
  {
    id: "americas-008",
    title: "Incan Quipu",
    description:
      "Ancient recording device used by the Incas consisting of knotted cords. Used for record-keeping, accounting, and possibly storytelling.",
    country: "Peru",
    region: "Americas",
    category: "artifact",
    imageQuery: "Incan quipu knotted cord",
  },

  // OCEANIA - Artifacts & Monuments
  {
    id: "oceania-001",
    title: "Easter Island Moai",
    description:
      "Massive stone statues carved by the Rapa Nui people of Easter Island. Each moai represents an ancestor and showcases remarkable sculptural skill.",
    country: "Chile",
    region: "Oceania",
    category: "monument",
    imageQuery: "Easter Island Moai stone statues",
  },
  {
    id: "oceania-002",
    title: "Aboriginal Dot Painting",
    description:
      "Traditional Australian Aboriginal art form using dots to create intricate patterns. Each painting tells stories of the Dreamtime and spiritual beliefs.",
    country: "Australia",
    region: "Oceania",
    category: "tradition",
    imageQuery: "Aboriginal dot painting Australia",
  },
  {
    id: "oceania-003",
    title: "Maori Tiki Pendant",
    description:
      "Carved jade pendant from New Zealand representing Maori cultural identity. Each design has symbolic meaning related to ancestry and protection.",
    country: "New Zealand",
    region: "Oceania",
    category: "artifact",
    imageQuery: "Maori tiki pendant jade",
  },
  {
    id: "oceania-004",
    title: "Sydney Opera House",
    description:
      "Iconic performing arts venue in Sydney, Australia. Designed by Jørn Utzon, its distinctive shell-shaped roof makes it one of the most recognizable buildings in the world.",
    country: "Australia",
    region: "Oceania",
    category: "monument",
    imageQuery: "Sydney Opera House Australia",
  },
  {
    id: "oceania-005",
    title: "Samoan Tatau Tattoo",
    description:
      "Traditional Samoan tattoo covering the body with intricate geometric patterns. Represents genealogy, social status, and cultural identity.",
    country: "Samoa",
    region: "Oceania",
    category: "people",
    imageQuery: "Samoan tatau traditional tattoo",
  },
  {
    id: "oceania-006",
    title: "Polynesian Outrigger Canoe",
    description:
      "Traditional double-hulled canoe used by Polynesian navigators for ocean voyages. Represents remarkable maritime navigation skills and cultural heritage.",
    country: "Polynesia",
    region: "Oceania",
    category: "vehicle",
    imageQuery: "Polynesian outrigger canoe traditional",
  },
  {
    id: "oceania-007",
    title: "Uluru (Ayers Rock)",
    description:
      "Sacred sandstone monolith in central Australia, significant to the Anangu Indigenous people. Glows red at sunset, creating a breathtaking natural spectacle.",
    country: "Australia",
    region: "Oceania",
    category: "landscape",
    imageQuery: "Uluru Ayers Rock Australia sunset",
  },
  {
    id: "oceania-008",
    title: "Maori Whakairo Wood Carving",
    description:
      "Intricate Maori wood carving featuring traditional patterns and figures. Used to decorate meeting houses and represents spiritual and cultural significance.",
    country: "New Zealand",
    region: "Oceania",
    category: "artifact",
    imageQuery: "Maori whakairo wood carving",
  },

  // VEHICLES & MACHINES
  {
    id: "vehicle-001",
    title: "Ferrari 250 GTO",
    description:
      "Legendary Italian sports car from the 1960s, considered one of the most beautiful cars ever made. Represents the pinnacle of automotive design and engineering.",
    country: "Italy",
    region: "Europe",
    category: "vehicle",
    imageQuery: "Ferrari 250 GTO classic sports car",
  },
  {
    id: "vehicle-002",
    title: "Orient Express Train",
    description:
      "Iconic luxury passenger train that traveled across Europe. Represented the height of travel elegance and adventure in the early 20th century.",
    country: "Multiple",
    region: "Europe",
    category: "vehicle",
    imageQuery: "Orient Express luxury train",
  },
  {
    id: "vehicle-003",
    title: "Concorde Supersonic Jet",
    description:
      "Revolutionary aircraft that could fly at twice the speed of sound. Represented the pinnacle of aviation technology and international cooperation.",
    country: "France/UK",
    region: "Europe",
    category: "vehicle",
    imageQuery: "Concorde supersonic jet aircraft",
  },
  {
    id: "machine-001",
    title: "Antique Pocket Watch",
    description:
      "Intricate mechanical timepiece from the 19th century, featuring precise Swiss craftsmanship. Represents the art of horological engineering.",
    country: "Switzerland",
    region: "Europe",
    category: "machine",
    imageQuery: "Antique pocket watch mechanical",
  },
  {
    id: "machine-002",
    title: "Printing Press",
    description:
      "Gutenberg's printing press revolutionized information distribution. Represents humanity's ability to democratize knowledge and communication.",
    country: "Germany",
    region: "Europe",
    category: "machine",
    imageQuery: "Gutenberg printing press invention",
  },
  {
    id: "machine-003",
    title: "Steampunk Locomotive",
    description:
      "Industrial steam engine that powered the Industrial Revolution. Represents human innovation in harnessing energy and transportation.",
    country: "United Kingdom",
    region: "Europe",
    category: "machine",
    imageQuery: "Steampunk locomotive steam engine",
  },

  // INSTRUMENTS & MUSIC
  {
    id: "instrument-001",
    title: "Stradivarius Violin",
    description:
      "Legendary Italian violin crafted by Antonio Stradivari in the 17th century. Considered the finest violins ever made, valued at millions of dollars.",
    country: "Italy",
    region: "Europe",
    category: "instrument",
    imageQuery: "Stradivarius violin Italian",
  },
  {
    id: "instrument-002",
    title: "Indian Sitar",
    description:
      "Ancient stringed instrument from India with a distinctive sound. Used in classical Indian music and represents centuries of musical tradition.",
    country: "India",
    region: "Asia",
    category: "instrument",
    imageQuery: "Indian sitar traditional instrument",
  },
  {
    id: "instrument-003",
    title: "African Talking Drum",
    description:
      "Drum from West Africa that can produce tones mimicking human speech. Used for communication and ceremonial purposes.",
    country: "Nigeria",
    region: "Africa",
    category: "instrument",
    imageQuery: "African talking drum West Africa",
  },
  {
    id: "instrument-004",
    title: "Chinese Guzheng",
    description:
      "Ancient plucked string instrument with 16-25 strings. Produces ethereal sounds and is central to Chinese classical music.",
    country: "China",
    region: "Asia",
    category: "instrument",
    imageQuery: "Chinese guzheng traditional instrument",
  },
  {
    id: "instrument-005",
    title: "Irish Bodhran",
    description:
      "Frame drum from Ireland played with a wooden stick. Essential to Irish traditional music and folk culture.",
    country: "Ireland",
    region: "Europe",
    category: "instrument",
    imageQuery: "Irish bodhran frame drum",
  },

  // LIFESTYLE & TRADITIONS
  {
    id: "lifestyle-001",
    title: "Japanese Tea Ceremony",
    description:
      "Ritualistic preparation and serving of matcha tea in Japan. Represents harmony, respect, and mindfulness in everyday life.",
    country: "Japan",
    region: "Asia",
    category: "tradition",
    imageQuery: "Japanese tea ceremony matcha",
  },
  {
    id: "lifestyle-002",
    title: "Italian Espresso Culture",
    description:
      "Social and culinary tradition of enjoying espresso coffee in Italy. Represents the art of living well and community connection.",
    country: "Italy",
    region: "Europe",
    category: "tradition",
    imageQuery: "Italian espresso coffee culture",
  },
  {
    id: "lifestyle-003",
    title: "Indian Holi Festival",
    description:
      "Festival of colors celebrated across India, symbolizing joy, love, and new beginnings. People throw colored powder and water on each other.",
    country: "India",
    region: "Asia",
    category: "tradition",
    imageQuery: "Indian Holi festival colors",
  },
  {
    id: "lifestyle-004",
    title: "Scandinavian Hygge",
    description:
      "Danish concept of cozy contentment and well-being. Represents the Nordic approach to comfort, warmth, and quality time.",
    country: "Denmark",
    region: "Europe",
    category: "tradition",
    imageQuery: "Scandinavian hygge cozy",
  },
  {
    id: "lifestyle-005",
    title: "Mexican Day of the Dead",
    description:
      "Celebration honoring deceased loved ones with altars, marigolds, and sugar skulls. Represents the Mexican perspective on death and remembrance.",
    country: "Mexico",
    region: "Americas",
    category: "tradition",
    imageQuery: "Mexican Day of the Dead altar",
  },
]

export const regions = ["Asia", "Europe", "Africa", "Americas", "Oceania"]
export const categories = [
  "artifact",
  "monument",
  "vehicle",
  "instrument",
  "people",
  "tradition",
  "landscape",
  "machine",
]
