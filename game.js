// Heroes & Combat Stats
const HEROES = [
  { id: "mage", name: "Ember Mage", avatar: "🧙‍♂️", cost: 0, perk: "Fast Fireballs • Balanced", baseDmg: 10 },
  { id: "phoenix", name: "Phoenix Knight", avatar: "🦅", cost: 120, perk: "Burn Over Time + Heals", baseDmg: 13 },
  { id: "dragon", name: "Dragon Lord", avatar: "🐉", cost: 300, perk: "1.5× Dragon Inferno", baseDmg: 16 }
];

// Bilingual Offline Question Bank (English + Telugu)
const QUESTIONS = [
  // JUNIOR (15)
  { mode: "junior", cat: "Space", q: "Which planet is known as the Red Planet?", te_q: "అరుణ గ్రహం అని ఏ గ్రహాన్ని పిలుస్తారు?", opts: ["Venus", "Mars", "Jupiter", "Saturn"], te_opts: ["శుక్రుడు", "అంగారకుడు (Mars)", "బృహస్పతి", "శని"], ans: 1 },
  { mode: "junior", cat: "Animals", q: "How many legs does a spider have?", te_q: "సాలీడుకు ఎన్ని కాళ్లు ఉంటాయి?", opts: ["6", "8", "10", "4"], te_opts: ["6", "8", "10", "4"], ans: 1 },
  { mode: "junior", cat: "India GK", q: "Which bird is the national bird of India?", te_q: "భారతదేశ జాతీయ పక్షి ఏది?", opts: ["Parrot", "Peacock", "Eagle", "Swan"], te_opts: ["చిలుక", "నెమలి", "గద్ద", "హంస"], ans: 1 },
  { mode: "junior", cat: "Nature", q: "How many colors are in a rainbow?", te_q: "ఇంద్రధనస్సులో ఎన్ని రంగులు ఉంటాయి?", opts: ["5", "6", "7", "8"], te_opts: ["5", "6", "7", "8"], ans: 2 },
  { mode: "junior", cat: "Math", q: "What is 7 × 8?", te_q: "7 × 8 ఎంత?", opts: ["54", "56", "64", "48"], te_opts: ["54", "56", "64", "48"], ans: 1 },
  { mode: "junior", cat: "Space", q: "What is the closest star to Earth?", te_q: "భూమికి అత్యంత దగ్గరగా ఉన్న నక్షత్రం ఏది?", opts: ["Moon", "The Sun", "Polaris", "Mars"], te_opts: ["చంద్రుడు", "సూర్యుడు", "ధ్రువ నక్షత్రం", "అంగారకుడు"], ans: 1 },
  { mode: "junior", cat: "Body", q: "What gas do humans breathe in to stay alive?", te_q: "మనుషులు జీవించడానికి పీల్చుకునే వాయువు ఏది?", opts: ["Oxygen", "Helium", "Carbon", "Neon"], te_opts: ["ఆక్సిజన్", "హీలియం", "కార్బన్", "నియాన్"], ans: 0 },
  { mode: "junior", cat: "Math", q: "Which shape has 3 sides?", te_q: "3 భుజాలు కలిగిన ఆకారం ఏది?", opts: ["Square", "Circle", "Triangle", "Rectangle"], te_opts: ["చతురస్రం", "వృత్తం", "త్రిభుజం", "దీర్ఘచతురస్రం"], ans: 2 },
  { mode: "junior", cat: "India GK", q: "Which festival is known as the Festival of Lights?", te_q: "దీపాల పండుగ అని దేనిని పిలుస్తారు?", opts: ["Holi", "Diwali", "Sankranti", "Ugadi"], te_opts: ["హోలీ", "దీపావళి", "సంక్రాంతి", "ఉగాది"], ans: 1 },
  { mode: "junior", cat: "Animals", q: "Which is the largest land animal on Earth?", te_q: "భూమిపై అతిపెద్ద జంతువు ఏది?", opts: ["Lion", "Giraffe", "Elephant", "Rhino"], te_opts: ["సింహం", "జిరాఫీ", "ఏనుగు", "ఖడ్గమృగం"], ans: 2 },
  { mode: "junior", cat: "Animals", q: "What is the baby of a frog called?", te_q: "కప్ప పిల్లని ఏమని పిలుస్తారు?", opts: ["Kitten", "Tadpole", "Cub", "Calf"], te_opts: ["పిల్లిపిల్ల", "టాడ్‌పోల్ (Tadpole)", "సింహం పిల్ల", "దూడ"], ans: 1 },
  { mode: "junior", cat: "Nature", q: "What freezes to become ice?", te_q: "ఏది గడ్డకట్టి మంచు (Ice) గా మారుతుంది?", opts: ["Milk", "Water", "Oil", "Juice"], te_opts: ["పాలు", "నీరు", "నూనె", "రసం"], ans: 1 },
  { mode: "junior", cat: "Animals", q: "Which animal is called the Ship of the Desert?", te_q: "ఎడారి ఓడ అని ఏ జంతువును పిలుస్తారు?", opts: ["Horse", "Camel", "Elephant", "Donkey"], te_opts: ["గుర్రం", "ఒంటె", "ఏనుగు", "గాడిద"], ans: 1 },
  { mode: "junior", cat: "India GK", q: "Which is the national animal of India?", te_q: "భారతదేశ జాతీయ జంతువు ఏది?", opts: ["Lion", "Royal Bengal Tiger", "Elephant", "Leopard"], te_opts: ["సింహం", "పులి (Bengal Tiger)", "ఏనుగు", "చిరుత"], ans: 1 },
  { mode: "junior", cat: "Nature", q: "Which part of a plant grows under the ground?", te_q: "మొక్కలో భూమి లోపల పెరిగే భాగం ఏది?", opts: ["Leaf", "Flower", "Root", "Stem"], te_opts: ["ఆకు", "పువ్వు", "వేరు (Root)", "కాండం"], ans: 2 },

  // EXPLORER (15)
  { mode: "explorer", cat: "Space", q: "Which Indian mission landed near the Moon's south pole?", te_q: "చంద్రుని దక్షిణ ధ్రువం వద్ద దిగిన భారత అంతరిక్ష నౌక ఏది?", opts: ["Mangalyaan", "Chandrayaan-3", "Aditya-L1", "Gaganyaan"], te_opts: ["మంగళయాన్", "చంద్రయాన్-3", "ఆదిత్య-L1", "గగన్‌యాన్"], ans: 1 },
  { mode: "explorer", cat: "Telangana GK", q: "Which historic temple is located in Hanamkonda?", te_q: "హనుమకొండలో ఉన్న చారిత్రాత్మక ఆలయం ఏది?", opts: ["Golconda", "Thousand Pillar Temple", "Charminar", "Lepakshi"], te_opts: ["గోల్కొండ", "వెయ్యి స్తంభాల గుడి", "చార్మినార్", "లేపాక్షి"], ans: 1 },
  { mode: "explorer", cat: "Chemistry", q: "What is the chemical symbol for Gold?", te_q: "బంగారం యొక్క రసాయన సంకేతం ఏమిటి?", opts: ["Go", "Gd", "Au", "Ag"], te_opts: ["Go", "Gd", "Au", "Ag"], ans: 2 },
  { mode: "explorer", cat: "Biology", q: "Which organ pumps blood in the human body?", te_q: "మానవ శరీరంలో రక్తాన్ని పంప్ చేసే అవయవం ఏది?", opts: ["Lungs", "Brain", "Heart", "Liver"], te_opts: ["ఊపిరితిత్తులు", "మెదడు", "గుండె", "కాలేయం"], ans: 2 },
  { mode: "explorer", cat: "History", q: "Who is known as the Missile Man of India?", te_q: "భారత క్షిపణి పితామహుడు అని ఎవరిని పిలుస్తారు?", opts: ["C.V. Raman", "Homi Bhabha", "Dr. A.P.J. Abdul Kalam", "Vikram Sarabhai"], te_opts: ["సి.వి. రామన్", "హోమీ భాభా", "డా. ఏ.పీ.జే. అబ్దుల్ కలాం", "విక్రమ్ సారాభాయ్"], ans: 2 },
  { mode: "explorer", cat: "Science", q: "What is the hardest natural substance on Earth?", te_q: "భూమిపై అత్యంత కఠినమైన సహజ పదార్థం ఏది?", opts: ["Iron", "Diamond", "Quartz", "Granite"], te_opts: ["ఇనుము", "వజ్రం (Diamond)", "క్వార్ట్జ్", "గ్రానైట్"], ans: 1 },
  { mode: "explorer", cat: "Geography", q: "Which is the longest river in the world?", te_q: "ప్రపంచంలో అత్యంత పొడవైన నది ఏది?", opts: ["Amazon", "Nile", "Ganga", "Godavari"], te_opts: ["అమెజాన్", "నైలు నది", "గంగా", "గోదావరి"], ans: 1 },
  { mode: "explorer", cat: "Health", q: "Which vitamin do we get mainly from sunlight?", te_q: "సూర్యరశ్మి నుండి మనకు ప్రధానంగా లభించే విటమిన్ ఏది?", opts: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], te_opts: ["విటమిన్ A", "విటమిన్ B12", "విటమిన్ C", "విటమిన్ D"], ans: 3 },
  { mode: "explorer", cat: "Tech", q: "What does CPU stand for in a computer?", te_q: "కంప్యూటర్‌లో CPU పూర్తి రూపం ఏమిటి?", opts: ["Central Processing Unit", "Core Power Unit", "Computer Program Utility", "Central Panel Unit"], te_opts: ["సెంట్రల్ ప్రాసెసింగ్ యూనిట్", "కోర్ పవర్ యూనిట్", "కంప్యూటర్ ప్రోగ్రామ్ యుటిలిటీ", "సెంట్రల్ ప్యానెల్ యూనిట్"], ans: 0 },
  { mode: "explorer", cat: "Geography", q: "Which is the largest ocean on Earth?", te_q: "భూమిపై అతిపెద్ద మహాసముద్రం ఏది?", opts: ["Atlantic", "Indian", "Arctic", "Pacific"], te_opts: ["అట్లాంటిక్", "హిందూ మహాసముద్రం", "ఆర్కిటిక్", "పసిఫిక్ మహాసముద్రం"], ans: 3 },
  { mode: "explorer", cat: "Telangana GK", q: "Which lake in Warangal is famous for Kakatiya heritage?", te_q: "కాకతీయ వారసత్వానికి ప్రసిద్ధి చెందిన వరంగల్ సరస్సు ఏది?", opts: ["Hussain Sagar", "Ramappa Lake", "Pakhal Lake", "Osman Sagar"], te_opts: ["హుస్సేన్ సాగర్", "రామప్ప సరస్సు", "పాకాల సరస్సు", "ఉస్మాన్ సాగర్"], ans: 2 },
  { mode: "explorer", cat: "Space", q: "Which planet has the most prominent ring system?", te_q: "అత్యంత స్పష్టమైన వలయాలు కలిగిన గ్రహం ఏది?", opts: ["Mars", "Uranus", "Saturn", "Neptune"], te_opts: ["అంగారకుడు", "యురేనస్", "శని (Saturn)", "నెప్ట్యూన్"], ans: 2 },
  { mode: "explorer", cat: "Science", q: "Which gas do plants absorb from the air?", te_q: "మొక్కలు గాలి నుండి పీల్చుకునే వాయువు ఏది?", opts: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], te_opts: ["ఆక్సిజన్", "నైట్రోజన్", "కార్బన్ డయాక్సైడ్", "హైడ్రోజన్"], ans: 2 },
  { mode: "explorer", cat: "Physics", q: "What is the speed of light approximately?", te_q: "కాంతి వేగం సుమారుగా ఎంత?", opts: ["300,000 km/s", "150,000 km/s", "3,000 km/s", "30,000 km/s"], te_opts: ["3,00,000 కి.మీ/సె", "1,50,000 కి.మీ/సె", "3,000 కి.మీ/సె", "30,000 కి.మీ/సె"], ans: 0 },
  { mode: "explorer", cat: "India GK", q: "Who wrote the Indian National Anthem?", te_q: "భారత జాతీయ గీతాన్ని రచించింది ఎవరు?", opts: ["Bankim Chandra", "Rabindranath Tagore", "Sarojini Naidu", "Subramania Bharati"], te_opts: ["బంకించంద్ర ఛటర్జీ", "రవీంద్రనాథ్ ఠాగూర్", "సరోజినీ నాయుడు", "సుబ్రహ్మణ్య భారతి"], ans: 1 },

  // MASTER (15)
  { mode: "master", cat: "Biology", q: "What is the powerhouse of a biological cell?", te_q: "కణశక్తి భాండాగారం అని దేనిని పిలుస్తారు?", opts: ["Nucleus", "Ribosome", "Mitochondria", "Cytoplasm"], te_opts: ["కేంద్రకం", "రైబోజోమ్", "మైటోకాండ్రియా", "సైటోప్లాజమ్"], ans: 2 },
  { mode: "master", cat: "Space", q: "In which year did India launch its first satellite, Aryabhata?", te_q: "భారతదేశం తన మొదటి ఉపగ్రహం ఆర్యభట్టను ఏ సంవత్సరంలో ప్రయోగించింది?", opts: ["1969", "1975", "1984", "1991"], te_opts: ["1969", "1975", "1984", "1991"], ans: 1 },
  { mode: "master", cat: "Physics", q: "What is the SI unit of electrical resistance?", te_q: "విద్యుత్ నిరోధం యొక్క SI ప్రమాణం ఏమిటి?", opts: ["Volt", "Ampere", "Ohm", "Watt"], te_opts: ["వోల్ట్", "ఆంపియర్", "ఓమ్ (Ohm)", "వాట్"], ans: 2 },
  { mode: "master", cat: "Chemistry", q: "Which metal remains liquid at room temperature?", te_q: "గది ఉష్ణోగ్రత వద్ద ద్రవ రూపంలో ఉండే లోహం ఏది?", opts: ["Gallium", "Mercury", "Sodium", "Lead"], te_opts: ["గాలియం", "పాదరసం (Mercury)", "సోడియం", "సీసం"], ans: 1 },
  { mode: "master", cat: "Anatomy", q: "How many bones are in an adult human body?", te_q: "వయోజన మానవ శరీరంలో ఎన్ని ఎముకలు ఉంటాయి?", opts: ["196", "206", "216", "226"], te_opts: ["196", "206", "216", "226"], ans: 1 },
  { mode: "master", cat: "History", q: "Who was the first Indian to win a Nobel Prize?", te_q: "నోబెల్ బహుమతి గెలుచుకున్న మొదటి భారతీయుడు ఎవరు?", opts: ["C.V. Raman", "Rabindranath Tagore", "Amartya Sen", "Mother Teresa"], te_opts: ["సి.వి. రామన్", "రవీంద్రనాథ్ ఠాగూర్", "అమర్త్య సేన్", "మదర్ థెరిసా"], ans: 1 },
  { mode: "master", cat: "Math History", q: "Which Indian mathematician formalized zero as a number?", te_q: "సున్నాను ఒక సంఖ్యగా నియమబద్ధం చేసిన భారతీయ గణిత శాస్త్రవేత్త ఎవరు?", opts: ["Brahmagupta", "Bhaskara II", "Panini", "Charaka"], te_opts: ["బ్రహ్మగుప్తుడు", "భాస్కరాచార్య II", "పాణిని", "చరకుడు"], ans: 0 },
  { mode: "master", cat: "Physics", q: "Which phenomenon causes the sky to appear blue?", te_q: "ఆకాశం నీలం రంగులో కనిపించడానికి కారణమైన దృగ్విషయం ఏది?", opts: ["Refraction", "Rayleigh Scattering", "Diffraction", "Reflection"], te_opts: ["వక్రీభవనం", "రాలీ పరిక్షేపణం", "వివర్తనం", "పరావర్తనం"], ans: 1 },
  { mode: "master", cat: "Earth", q: "Which atmospheric layer contains the ozone layer?", te_q: "ఓజోన్ పొర వాతావరణంలోని ఏ పొరలో ఉంది?", opts: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"], te_opts: ["ట్రోపోస్పియర్", "స్ట్రాటోస్పియర్", "మెసోస్పియర్", "థర్మోస్పియర్"], ans: 1 },
  { mode: "master", cat: "Logic", q: "If 3 cats catch 3 mice in 3 minutes, how long for 100 cats to catch 100 mice?", te_q: "3 పిల్లులు 3 ఎలుకలను 3 నిమిషాల్లో పడితే, 100 పిల్లులు 100 ఎలుకలను పట్టడానికి ఎంత సమయం పడుతుంది?", opts: ["100 mins", "3 mins", "30 mins", "1 min"], te_opts: ["100 నిమిషాలు", "3 నిమిషాలు", "30 నిమిషాలు", "1 నిమిషం"], ans: 1 },
  { mode: "master", cat: "Chemistry", q: "What is the pH value of pure neutral water?", te_q: "స్వచ్ఛమైన తటస్థ నీటి pH విలువ ఎంత?", opts: ["5", "7", "9", "11"], te_opts: ["5", "7", "9", "11"], ans: 1 },
  { mode: "master", cat: "Biology", q: "What is the rarest human blood type?", te_q: "అత్యంత అరుదైన మానవ రక్త వర్గం ఏది?", opts: ["O-negative", "B-negative", "AB-negative", "A-positive"], te_opts: ["O-నెగటివ్", "B-నెగటివ్", "AB-నెగటివ్", "A-పాజిటివ్"], ans: 2 },
  { mode: "master", cat: "Physics", q: "Who discovered the universal law of gravitation?", te_q: "విశ్వ గురుత్వాకర్షణ నియమాన్ని కనుగొన్నది ఎవరు?", opts: ["Albert Einstein", "Galileo Galilei", "Isaac Newton", "Stephen Hawking"], te_opts: ["ఆల్బర్ట్ ఐన్‌స్టీన్", "గెలీలియో గెలీలీ", "ఐజాక్ న్యూటన్", "స్టీఫెన్ హాకింగ్"], ans: 2 },
  { mode: "master", cat: "Chemistry", q: "Which element has the atomic number 1?", te_q: "పరమాణు సంఖ్య 1 కలిగిన మూలకం ఏది?", opts: ["Helium", "Oxygen", "Hydrogen", "Carbon"], te_opts: ["హీలియం", "ఆక్సిజన్", "హైడ్రోజన్", "కార్బన్"], ans: 2 },
  { mode: "master", cat: "World GK", q: "Which country is known as the Land of the Rising Sun?", te_q: "ఉదయించే సూర్యుని దేశం అని ఏ దేశాన్ని పిలుస్తారు?", opts: ["China", "South Korea", "Japan", "Thailand"], te_opts: ["చైనా", "దక్షిణ కొరియా", "జపాన్", "థాయిలాండ్"], ans: 2 } ,
    // EXTRA JUNIOR (20)
  { mode: "junior", cat: "Food", q: "Which fruit keeps the doctor away if eaten daily?", te_q: "రోజూ తింటే డాక్టర్ అవసరం రాని పండు ఏది?", opts: ["Banana", "Apple", "Grapes", "Mango"], te_opts: ["అరటిపండు", "ఆపిల్", "ద్రాక్ష", "మామిడి"], ans: 1 },
  { mode: "junior", cat: "Space", q: "Which object shines in the night sky and orbits Earth?", te_q: "రాత్రి ఆకాశంలో మెరుస్తూ భూమి చుట్టూ తిరిగేది ఏది?", opts: ["Mars", "The Moon", "Venus", "Comet"], te_opts: ["అంగారకుడు", "చంద్రుడు", "శుక్రుడు", "తోకచుక్క"], ans: 1 },
  { mode: "junior", cat: "Animals", q: "Which is the tallest animal on Earth?", te_q: "భూమిపై అత్యంత పొడవైన జంతువు ఏది?", opts: ["Elephant", "Giraffe", "Camel", "Bear"], te_opts: ["ఏనుగు", "జిరాఫీ", "ఒంటె", "ఎలుగుబంటి"], ans: 1 },
  { mode: "junior", cat: "Math", q: "How many days are there in a leap year?", te_q: "లీప్ సంవత్సరంలో ఎన్ని రోజులు ఉంటాయి?", opts: ["364", "365", "366", "360"], te_opts: ["364", "365", "366", "360"], ans: 2 },
  { mode: "junior", cat: "India GK", q: "What is the capital city of India?", te_q: "భారతదేశ రాజధాని నగరం ఏది?", opts: ["Mumbai", "New Delhi", "Hyderabad", "Chennai"], te_opts: ["ముంబై", "న్యూఢిల్లీ", "హైదరాబాద్", "చెన్నై"], ans: 1 },
  { mode: "junior", cat: "Nature", q: "Which insect makes honey?", te_q: "తేనెను తయారు చేసే కీటకం ఏది?", opts: ["Ant", "Butterfly", "Honeybee", "Beetle"], te_opts: ["చీమ", "సీతాకోకచిలుక", "తేనెటీగ", "పేడపురుగు"], ans: 2 },
  { mode: "junior", cat: "Body", q: "Which organ helps us see the world around us?", te_q: "చుట్టూ ఉన్న ప్రపంచాన్ని చూడటానికి సహాయపడే అవయవం ఏది?", opts: ["Ears", "Eyes", "Nose", "Hands"], te_opts: ["చెవులు", "కళ్లు", "ముక్కు", "చేతులు"], ans: 1 },
  { mode: "junior", cat: "Math", q: "What is 15 + 25?", te_q: "15 + 25 ఎంత?", opts: ["30", "35", "40", "45"], te_opts: ["30", "35", "40", "45"], ans: 2 },
  { mode: "junior", cat: "Animals", q: "Which animal is known as the King of the Jungle?", te_q: "అడవికి రాజు అని ఏ జంతువును పిలుస్తారు?", opts: ["Tiger", "Lion", "Elephant", "Wolf"], te_opts: ["పులి", "సింహం", "ఏనుగు", "తోడేలు"], ans: 1 },
  { mode: "junior", cat: "Space", q: "How many planets are in our Solar System?", te_q: "మన సౌర కుటుంబంలో ఎన్ని గ్రహాలు ఉన్నాయి?", opts: ["7", "8", "9", "10"], te_opts: ["7", "8", "9", "10"], ans: 1 },
  { mode: "junior", cat: "India GK", q: "Which is the national flower of India?", te_q: "భారతదేశ జాతీయ పుష్పం ఏది?", opts: ["Rose", "Lotus", "Jasmine", "Sunflower"], te_opts: ["గులాబీ", "తామరపువ్వు (Lotus)", "మల్లెపువ్వు", "పొద్దుతిరుగుడు"], ans: 1 },
  { mode: "junior", cat: "Nature", q: "What color is chlorophyll in green leaves?", te_q: "పచ్చని ఆకులలో ఉండే క్లోరోఫిల్ ఏ రంగులో ఉంటుంది?", opts: ["Red", "Yellow", "Green", "Blue"], te_opts: ["ఎరుపు", "పసుపు", "ఆకుపచ్చ (Green)", "నీలం"], ans: 2 },
  { mode: "junior", cat: "Math", q: "How many minutes are in one hour?", te_q: "ఒక గంటలో ఎన్ని నిమిషాలు ఉంటాయి?", opts: ["30", "45", "60", "100"], te_opts: ["30", "45", "60", "100"], ans: 2 },
  { mode: "junior", cat: "Animals", q: "Which bird cannot fly but can swim very well?", te_q: "ఎగరలేని కానీ బాగా ఈదగల పక్షి ఏది?", opts: ["Eagle", "Penguin", "Crow", "Pigeon"], te_opts: ["గద్ద", "పెంగ్విన్", "కాకి", "పావురం"], ans: 1 },
  { mode: "junior", cat: "Science", q: "Which sense organ helps us hear sounds?", te_q: "శబ్దాలను వినడానికి సహాయపడే జ్ఞానేంద్రియం ఏది?", opts: ["Eyes", "Ears", "Skin", "Tongue"], te_opts: ["కళ్లు", "చెవులు", "చర్మం", "నాలుక"], ans: 1 },
  { mode: "junior", cat: "India GK", q: "Which color is at the top of the Indian National Flag?", te_q: "భారత జాతీయ జెండాలో పైన ఉండే రంగు ఏది?", opts: ["Green", "White", "Saffron", "Blue"], te_opts: ["ఆకుపచ్చ", "తెలుపు", "కాషాయం (Saffron)", "నీలం"], ans: 2 },
  { mode: "junior", cat: "Math", q: "What is 100 minus 37?", te_q: "100 నుండి 37 తీసివేస్తే ఎంత?", opts: ["63", "73", "67", "53"], te_opts: ["63", "73", "67", "53"], ans: 0 },
  { mode: "junior", cat: "Animals", q: "Which sea creature has 8 arms?", te_q: "8 చేతులు కలిగిన సముద్ర జీవి ఏది?", opts: ["Shark", "Octopus", "Dolphin", "Whale"], te_opts: ["సొరచేప", "ఆక్టోపస్", "డాల్ఫిన్", "తిమింగలం"], ans: 1 },
  { mode: "junior", cat: "Nature", q: "Where does rain come from?", te_q: "వర్షం ఎక్కడి నుండి కురుస్తుంది?", opts: ["Mountains", "Clouds", "Trees", "Rocks"], te_opts: ["పర్వతాలు", "మేఘాలు (Clouds)", "చెట్లు", "రాళ్లు"], ans: 1 },
  { mode: "junior", cat: "Body", q: "How many teeth does an adult human normally have?", te_q: "వయోజన మానవునికి సాధారణంగా ఎన్ని దంతాలు ఉంటాయి?", opts: ["20", "28", "32", "36"], te_opts: ["20", "28", "32", "36"], ans: 2 },

  // EXTRA EXPLORER (20)
  { mode: "explorer", cat: "Telangana GK", q: "Which UNESCO World Heritage temple is near Warangal?", te_q: "వరంగల్ సమీపంలో ఉన్న యునెస్కో ప్రపంచ వారసత్వ ఆలయం ఏది?", opts: ["Yadadri", "Ramappa Temple", "Bhadrachalam", "Vemulawada"], te_opts: ["యాదాద్రి", "రామప్ప దేవాలయం", "భద్రాచలం", "వేములవాడ"], ans: 1 },
  { mode: "explorer", cat: "India GK", q: "Which city is known as the Pearl City of India?", te_q: "ముత్యాల నగరం (Pearl City) అని ఏ నగరాన్ని పిలుస్తారు?", opts: ["Jaipur", "Hyderabad", "Mumbai", "Kochi"], te_opts: ["జైపూర్", "హైదరాబాద్", "ముంబై", "కొచ్చి"], ans: 1 },
  { mode: "explorer", cat: "Science", q: "What is the boiling point of water at sea level?", te_q: "సముద్ర మట్టం వద్ద నీటి మరిగే ఉష్ణోగ్రత ఎంత?", opts: ["50°C", "90°C", "100°C", "120°C"], te_opts: ["50°C", "90°C", "100°C", "120°C"], ans: 2 },
  { mode: "explorer", cat: "Space", q: "Which planet is the largest in our Solar System?", te_q: "మన సౌర కుటుంబంలో అతిపెద్ద గ్రహం ఏది?", opts: ["Saturn", "Jupiter", "Neptune", "Earth"], te_opts: ["శని", "బృహస్పతి (Jupiter)", "నెప్ట్యూన్", "భూమి"], ans: 1 },
  { mode: "explorer", cat: "Inventions", q: "Who invented the telephone?", te_q: "టెలిఫోన్‌ను కనుగొన్నది ఎవరు?", opts: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Guglielmo Marconi"], te_opts: ["థామస్ ఎడిసన్", "అలెగ్జాండర్ గ్రాహం బెల్", "నికోలా టెస్లా", "మార్కోని"], ans: 1 },
  { mode: "explorer", cat: "Geography", q: "Which is the highest mountain peak in the world?", te_q: "ప్రపంచంలో అత్యంత ఎత్తైన పర్వత శిఖరం ఏది?", opts: ["K2", "Mount Everest", "Kangchenjunga", "Kilimanjaro"], te_opts: ["K2", "మౌంట్ ఎవరెస్ట్", "కాంచనజంగా", "కిలిమంజారో"], ans: 1 },
  { mode: "explorer", cat: "Biology", q: "Which part of the human eye controls the amount of light entering?", te_q: "కంటిలోకి ప్రవేశించే కాంతిని నియంత్రించే భాగం ఏది?", opts: ["Retina", "Iris", "Cornea", "Optic Nerve"], te_opts: ["రెటీనా", "ఐరిస్ (Iris)", "కార్నియా", "ఆప్టిక్ నరాల"], ans: 1 },
  { mode: "explorer", cat: "India GK", q: "Which river is known as Dakshina Ganga?", te_q: "దక్షిణ గంగ అని ఏ నదిని పిలుస్తారు?", opts: ["Krishna", "Godavari", "Kaveri", "Tungabhadra"], te_opts: ["కృష్ణా", "గోదావరి", "కావేరి", "తుంగభద్ర"], ans: 1 },
  { mode: "explorer", cat: "Tech", q: "What does WWW stand for in a website address?", te_q: "వెబ్‌సైట్ చిరునామాలో WWW పూర్తి రూపం ఏమిటి?", opts: ["World Wide Web", "World Web Window", "Wide World Wire", "Web World Work"], te_opts: ["వరల్డ్ వైడ్ వెబ్", "వరల్డ్ వెబ్ విండో", "వైడ్ వరల్డ్ వైర్", "వెబ్ వరల్డ్ వర్క్"], ans: 0 },
  { mode: "explorer", cat: "Chemistry", q: "Which gas makes up about 78% of Earth's atmosphere?", te_q: "భూమి వాతావరణంలో సుమారు 78% ఉండే వాయువు ఏది?", opts: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Argon"], te_opts: ["ఆక్సిజన్", "నైట్రోజన్", "కార్బన్ డయాక్సైడ్", "ఆర్గాన్"], ans: 1 },
  { mode: "explorer", cat: "History", q: "In which year did India gain independence?", te_q: "భారతదేశానికి ఏ సంవత్సరంలో స్వాతంత్ర్యం వచ్చింది?", opts: ["1942", "1945", "1947", "1950"], te_opts: ["1942", "1945", "1947", "1950"], ans: 2 },
  { mode: "explorer", cat: "Geography", q: "How many continents are there on Earth?", te_q: "భూమిపై ఎన్ని ఖండాలు ఉన్నాయి?", opts: ["5", "6", "7", "8"], te_opts: ["5", "6", "7", "8"], ans: 2 },
  { mode: "explorer", cat: "Science", q: "Which instrument is used to measure temperature?", te_q: "ఉష్ణోగ్రతను కొలవడానికి ఉపయోగించే పరికరం ఏది?", opts: ["Barometer", "Thermometer", "Speedometer", "Voltmeter"], te_opts: ["బారోమీటర్", "థర్మామీటర్", "స్పీడోమీటర్", "వోల్ట్‌మీటర్"], ans: 1 },
  { mode: "explorer", cat: "Sports", q: "How many players are on a standard cricket team on the field?", te_q: "క్రికెట్ జట్టులో మైదానంలో ఆడే ఆటగాళ్ల సంఖ్య ఎంత?", opts: ["9", "10", "11", "12"], te_opts: ["9", "10", "11", "12"], ans: 2 },
  { mode: "explorer", cat: "India GK", q: "Who is known as the Iron Man of India?", te_q: "భారత ఉక్కు మనిషి (Iron Man) అని ఎవరిని పిలుస్తారు?", opts: ["Jawaharlal Nehru", "Sardar Vallabhbhai Patel", "Subhas Chandra Bose", "Bhagat Singh"], te_opts: ["జవహర్‌లాల్ నెహ్రూ", "సర్దార్ వల్లభాయ్ పటేల్", "సుభాష్ చంద్రబోస్", "భగత్ సింగ్"], ans: 1 },
  { mode: "explorer", cat: "Space", q: "What is the name of India's first solar observatory mission?", te_q: "సూర్యునిపై పరిశోధన కోసం భారత్ పంపిన మొదటి ఉపగ్రహం ఏది?", opts: ["Chandrayaan-2", "Aditya-L1", "Mangalyaan", "Astrosat"], te_opts: ["చంద్రయాన్-2", "ఆదిత్య-L1", "మంగళయాన్", "ఆస్ట్రోశాట్"], ans: 1 },
  { mode: "explorer", cat: "Biology", q: "Which blood cells help fight infections in our body?", te_q: "శరీరంలో ఇన్ఫెక్షన్లతో పోరాడటానికి సహాయపడే రక్త కణాలు ఏవి?", opts: ["Red Blood Cells", "White Blood Cells", "Platelets", "Plasma"], te_opts: ["ఎర్ర రక్త కణాలు", "తెల్ల రక్త కణాలు (WBC)", "ప్లేట్‌లెట్స్", "ప్లాస్మా"], ans: 1 },
  { mode: "explorer", cat: "Geography", q: "Which is the largest desert in the world?", te_q: "ప్రపంచంలో అతిపెద్ద ఎడారి ఏది?", opts: ["Thar Desert", "Gobi Desert", "Sahara Desert", "Kalahari"], te_opts: ["థార్ ఎడారి", "గోబీ ఎడారి", "సహారా ఎడారి", "కలహారి"], ans: 2 },
  { mode: "explorer", cat: "Physics", q: "What force pulls objects toward the center of the Earth?", te_q: "వస్తువులను భూమి కేంద్రం వైపు ఆకర్షించే శక్తి ఏది?", opts: ["Magnetism", "Friction", "Gravity", "Tension"], te_opts: ["అయస్కాంత శక్తి", "ఘర్షణ", "గురుత్వాకర్షణ (Gravity)", "తన్యత"], ans: 2 },
  { mode: "explorer", cat: "India GK", q: "Where is the Statue of Unity located?", te_q: "స్టాచ్యూ ఆఫ్ యూనిటీ (Statue of Unity) ఏ రాష్ట్రంలో ఉంది?", opts: ["Maharashtra", "Gujarat", "Rajasthan", "Madhya Pradesh"], te_opts: ["మహారాష్ట్ర", "గుజరాత్", "రాజస్థాన్", "మధ్యప్రదేశ్"], ans: 1 },

  // EXTRA MASTER (20)
  { mode: "master", cat: "Physics", q: "What is the unit of frequency?", te_q: "పౌనఃపున్యం (Frequency) యొక్క ప్రమాణం ఏమిటి?", opts: ["Joule", "Hertz", "Pascal", "Newton"], te_opts: ["జౌల్", "హెర్ట్జ్ (Hertz)", "పాస్కల్", "న్యూటన్"], ans: 1 },
  { mode: "master", cat: "Chemistry", q: "What is the chemical formula of table salt?", te_q: "సాధారణ ఉప్పు (Table Salt) యొక్క రసాయన ఫార్ములా ఏమిటి?", opts: ["KCl", "NaCl", "CaCO3", "H2SO4"], te_opts: ["KCl", "NaCl", "CaCO3", "H2SO4"], ans: 1 },
  { mode: "master", cat: "Biology", q: "Which vitamin is essential for blood clotting?", te_q: "రక్తం గడ్డకట్టడానికి అవసరమైన విటమిన్ ఏది?", opts: ["Vitamin A", "Vitamin C", "Vitamin E", "Vitamin K"], te_opts: ["విటమిన్ A", "విటమిన్ C", "విటమిన్ E", "విటమిన్ K"], ans: 3 },
  { mode: "master", cat: "Science History", q: "Which Indian physicist won the Nobel Prize for the scattering of light?", te_q: "కాంతి పరిక్షేపణంపై పరిశోధనకు నోబెల్ బహుమతి పొందిన భారతీయ శాస్త్రవేత్త ఎవరు?", opts: ["S.N. Bose", "C.V. Raman", "Homi Bhabha", "Meghnad Saha"], te_opts: ["ఎస్.ఎన్. బోస్", "సి.వి. రామన్", "హోమీ భాభా", "మేఘనాద్ సాహా"], ans: 1 },
  { mode: "master", cat: "Space", q: "Which planet rotates on its side at nearly a 98-degree tilt?", te_q: "దాదాపు 98 డిగ్రీల వంపుతో పక్కకు తిరిగే గ్రహం ఏది?", opts: ["Neptune", "Uranus", "Saturn", "Mercury"], te_opts: ["నెప్ట్యూన్", "యురేనస్", "శని", "బుధుడు"], ans: 1 },
  { mode: "master", cat: "Logic", q: "What comes next in the sequence: 2, 6, 12, 20, 30, ...?", te_q: "ఈ శ్రేణిలో తర్వాత వచ్చే సంఖ్య ఏది: 2, 6, 12, 20, 30, ...?", opts: ["36", "40", "42", "44"], te_opts: ["36", "40", "42", "44"], ans: 2 },
  { mode: "master", cat: "Anatomy", q: "Which is the largest gland in the human body?", te_q: "మానవ శరీరంలో అతిపెద్ద గ్రంథి ఏది?", opts: ["Thyroid", "Pancreas", "Liver", "Pituitary"], te_opts: ["థైరాయిడ్", "క్లోమం", "కాలేయం (Liver)", "పిట్యూటరీ"], ans: 2 },
  { mode: "master", cat: "Physics", q: "Which lens is used to correct nearsightedness (Myopia)?", te_q: "హ్రస్వదృష్టి (Myopia) నివారణకు ఉపయోగించే కటకం ఏది?", opts: ["Convex Lens", "Concave Lens", "Cylindrical Lens", "Bifocal Lens"], te_opts: ["కుంభాకార కటకం", "పుటాకార కటకం (Concave)", "స్థూపాకార కటకం", "ద్వినాభి కటకం"], ans: 1 },
  { mode: "master", cat: "Geography", q: "Which strait separates India and Sri Lanka?", te_q: "భారతదేశం మరియు శ్రీలంకలను వేరు చేసే జలసంధి ఏది?", opts: ["Malacca Strait", "Palk Strait", "Bering Strait", "Hormuz Strait"], te_opts: ["మలక్కా జలసంధి", "పాక్ జలసంధి (Palk Strait)", "బేరింగ్ జలసంధి", "హార్ముజ్ జలసంధి"], ans: 1 },
  { mode: "master", cat: "Chemistry", q: "Which gas is commonly known as Laughing Gas?", te_q: "లాఫింగ్ గ్యాస్ (Laughing Gas) అని ఏ వాయువును పిలుస్తారు?", opts: ["Nitric Oxide", "Nitrous Oxide", "Carbon Monoxide", "Sulfur Dioxide"], te_opts: ["నైట్రిక్ ఆక్సైడ్", "నైట్రస్ ఆక్సైడ్", "కార్బన్ మోనాక్సైడ్", "సల్ఫర్ డయాక్సైడ్"], ans: 1 },
  { mode: "master", cat: "Tech", q: "Who is considered the father of modern computer science?", te_q: "ఆధునిక కంప్యూటర్ సైన్స్ పితామహుడు అని ఎవరిని పిలుస్తారు?", opts: ["Bill Gates", "Alan Turing", "Charles Babbage", "Tim Berners-Lee"], te_opts: ["బిల్ గేట్స్", "అలాన్ ట్యూరింగ్", "చార్లెస్ బాబేజ్", "టిమ్ బెర్నర్స్-లీ"], ans: 1 },
  { mode: "master", cat: "Biology", q: "What is the universal donor human blood group?", te_q: "సార్వత్రిక దాత (Universal Donor) అని ఏ రక్త వర్గాన్ని పిలుస్తారు?", opts: ["AB-positive", "O-negative", "A-negative", "B-positive"], te_opts: ["AB-పాజిటివ్", "O-నెగటివ్", "A-నెగటివ్", "B-పాజిటివ్"], ans: 1 },
  { mode: "master", cat: "Earth", q: "Which scale is used to measure earthquake magnitude?", te_q: "భూకంప తీవ్రతను కొలవడానికి ఉపయోగించే స్కేల్ ఏది?", opts: ["Beaufort Scale", "Richter Scale", "Kelvin Scale", "Mohs Scale"], te_opts: ["బ్యూఫోర్ట్ స్కేల్", "రిక్టర్ స్కేల్", "కెల్విన్ స్కేల్", "మోస్ స్కేల్"], ans: 1 },
  { mode: "master", cat: "Logic", q: "A clock shows 3:15. What is the angle between the hour and minute hands?", te_q: "గడియారంలో 3:15 అయినప్పుడు గంటల ముల్లు, నిమిషాల ముల్లు మధ్య కోణం ఎంత?", opts: ["0°", "7.5°", "15°", "30°"], te_opts: ["0°", "7.5°", "15°", "30°"], ans: 1 },
  { mode: "master", cat: "History", q: "Who built the famous Thousand Pillar Temple in Hanamkonda?", te_q: "హనుమకొండలోని ప్రసిద్ధ వెయ్యి స్తంభాల గుడిని నిర్మించింది ఎవరు?", opts: ["Ganapati Deva", "Rudra Deva", "Prataparudra", "Rani Rudrama Devi"], te_opts: ["గణపతి దేవుడు", "రుద్ర దేవుడు", "ప్రతాపరుద్రుడు", "రాణి రుద్రమదేవి"], ans: 1 },
  { mode: "master", cat: "Physics", q: "What type of energy is stored in a stretched rubber band?", te_q: "సాగదీసిన రబ్బరు బ్యాండ్‌లో నిల్వ ఉండే శక్తి ఏది?", opts: ["Kinetic Energy", "Elastic Potential Energy", "Thermal Energy", "Chemical Energy"], te_opts: ["గతి శక్తి", "స్థితిస్థాపక స్థితి శక్తి", "ఉష్ణ శక్తి", "రసాయన శక్తి"], ans: 1 },
  { mode: "master", cat: "Chemistry", q: "Which acid is present in lemons and oranges?", te_q: "నిమ్మకాయలు మరియు నారింజ పండ్లలో ఉండే ఆమ్లం ఏది?", opts: ["Acetic Acid", "Citric Acid", "Lactic Acid", "Tartaric Acid"], te_opts: ["ఎసిటిక్ ఆమ్లం", "సిట్రిక్ ఆమ్లం", "లాక్టిక్ ఆమ్లం", "టార్టారిక్ ఆమ్లం"], ans: 1 },
  { mode: "master", cat: "Space", q: "How long does sunlight take to reach Earth approximately?", te_q: "సూర్యకాంతి భూమిని చేరుకోవడానికి సుమారు ఎంత సమయం పడుతుంది?", opts: ["8 seconds", "8 minutes", "8 hours", "80 seconds"], te_opts: ["8 సెకన్లు", "8 నిమిషాలు", "8 గంటలు", "80 సెకన్లు"], ans: 1 },
  { mode: "master", cat: "Biology", q: "Which pigment gives human skin and hair their color?", te_q: "మానవ చర్మం మరియు జుట్టుకు రంగునిచ్చే వర్ణద్రవ్యం ఏది?", opts: ["Hemoglobin", "Melanin", "Keratin", "Collagen"], te_opts: ["హిమోగ్లోబిన్", "మెలనిన్ (Melanin)", "కెరాటిన్", "కొల్లాజెన్"], ans: 1 },
  { mode: "master", cat: "World GK", q: "Which is the smallest independent country in the world by area?", te_q: "విస్తీర్ణం పరంగా ప్రపంచంలో అతిచిన్న స్వతంత్ర దేశం ఏది?", opts: ["Monaco", "Vatican City", "San Marino", "Maldives"], te_opts: ["మొనాకో", "వాటికన్ సిటీ", "శాన్ మారినో", "మాల్దీవులు"], ans: 1 }

];

const BOSSES = [
  { name: "Shadow Imp 👾", hp: 140, atk: 8 },
  { name: "Frost Golem ❄️", hp: 200, atk: 11 },
  { name: "Iron Warlord 🛡️", hp: 260, atk: 14 },
  { name: "Storm Wyvern 🐲", hp: 330, atk: 17 },
  { name: "Inferno Titan 👹", hp: 420, atk: 20 }
];

// Persistent Save
let profile = JSON.parse(localStorage.getItem("blazequest_v5") || "null") || {
  bestScore: 0,
  maxStage: 1,
  kills: 0,
  gems: 0,
  selectedHero: "mage",
  unlockedHeroes: ["mage"],
  lang: "en",
  musicTrack: 1 // 0: Off, 1: Arena, 2: Cyber, 3: Zen
};

function saveProfile() {
  localStorage.setItem("blazequest_v5", JSON.stringify(profile));
  document.getElementById("best-score").textContent = profile.bestScore;
  document.getElementById("max-stage").textContent = profile.maxStage;
  document.getElementById("total-kills").textContent = profile.kills;
  document.getElementById("gems-display").textContent = profile.gems;
}

document.getElementById("lang-btn").addEventListener("click", () => {
  profile.lang = profile.lang === "en" ? "te" : "en";
  document.getElementById("lang-btn").textContent = profile.lang === "en" ? "EN | తెలుగు" : "తెలుగు | EN";
  saveProfile();
});

// Active Battle State
let state = {
  inBattle: false,
  paused: false,
  battleType: "solo",
  mode: "explorer",
  stage: 1,
  score: 0,
  p1Hp: 100,
  p1MaxHp: 100,
  p2Hp: 140,
  p2MaxHp: 140,
  rage: 100,
  shieldTimer: 0,
  shieldCharges: 2,
  healCharges: 2,
  bossAttackTimer: 0,
  bossFlash: 0,
  heroRecoil: 0,
  soundOn: true,
  usedQuestions: [],
  timerId: null
};

// Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

// WEB AUDIO ENGINE (Sound Effects + 3 Custom Synthesized Soundtracks!)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(freq, type = "sawtooth", duration = 0.14) {
  if (!state.soundOn) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.4, audioCtx.currentTime + duration);
  gain.gain.setValueAtTime(0.13, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

// 3 Custom Offline Background Soundtracks
const TRACKS = [
  { name: "🎵 Off", tempo: 400, wave: "sine", notes: [] },
  { name: "🎵 Arena", tempo: 240, wave: "triangle", notes: [146.8, 174.6, 220.0, 196.0, 146.8, 261.6, 220.0, 174.6] },
  { name: "🎵 Cyber", tempo: 175, wave: "sawtooth", notes: [110.0, 220.0, 130.8, 261.6, 146.8, 293.7, 164.8, 329.6] },
  { name: "🎵 Zen", tempo: 480, wave: "sine", notes: [261.6, 329.6, 392.0, 523.3, 392.0, 329.6] }
];

let musicStep = 0;
let musicInterval = null;

function updateMusicBtn() {
  const tr = TRACKS[profile.musicTrack || 0];
  document.getElementById("music-btn").textContent = tr.name;
}

function startMusicLoop() {
  clearInterval(musicInterval);
  const tr = TRACKS[profile.musicTrack || 0];
  if (!tr || tr.notes.length === 0) return;

  musicInterval = setInterval(() => {
    if (!state.soundOn || !state.inBattle || state.paused) return;
    if (audioCtx.state === "suspended") audioCtx.resume();
    const freq = tr.notes[musicStep % tr.notes.length];
    musicStep++;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = tr.wave;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.045, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (tr.tempo / 1000) * 0.9);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + (tr.tempo / 1000) * 0.9);
  }, tr.tempo);
}

document.getElementById("music-btn").onclick = () => {
  profile.musicTrack = ((profile.musicTrack || 0) + 1) % TRACKS.length;
  saveProfile();
  updateMusicBtn();
  startMusicLoop();
};
updateMusicBtn();

// Background Embers
const bgCanvas = document.getElementById("bg-embers");
const bgCtx = bgCanvas.getContext("2d");
let bgEmbers = Array.from({ length: 28 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: 1.2 + Math.random() * 2.5,
  vy: -0.5 - Math.random() * 0.9
}));

function animateBg() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  bgEmbers.forEach((e) => {
    e.y += e.vy;
    if (e.y < 0) { e.y = bgCanvas.height; e.x = Math.random() * bgCanvas.width; }
    bgCtx.fillStyle = "rgba(255, 100, 0, 0.35)";
    bgCtx.beginPath();
    bgCtx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    bgCtx.fill();
  });
  requestAnimationFrame(animateBg);
}
animateBg();

// Hero Selector
function renderHeroes() {
  const box = document.getElementById("hero-selector");
  box.innerHTML = "";
  HEROES.forEach((h) => {
    const unlocked = profile.unlockedHeroes.includes(h.id);
    const selected = profile.selectedHero === h.id;
    const btn = document.createElement("button");
    btn.className = `hero-tile ${selected ? "selected" : ""}`;
    btn.innerHTML = `
      <div class="hero-emoji">${h.avatar}</div>
      <h4>${h.name}</h4>
      <div class="hero-perk">${h.perk}</div>
      <span class="hero-cost">${selected ? "✓ Ready" : unlocked ? "Equip" : `💎 ${h.cost}`}</span>
    `;
    btn.onclick = () => {
      if (unlocked) {
        profile.selectedHero = h.id;
        saveProfile();
        renderHeroes();
      } else if (profile.gems >= h.cost) {
        profile.gems -= h.cost;
        profile.unlockedHeroes.push(h.id);
        profile.selectedHero = h.id;
        saveProfile();
        renderHeroes();
      } else {
        alert(`Kill more monsters to earn ${h.cost - profile.gems} more Gems!`);
      }
    };
    box.appendChild(btn);
  });
}
saveProfile();
renderHeroes();

// Battle Type Switch
document.getElementById("type-solo").onclick = () => {
  state.battleType = "solo";
  document.getElementById("type-solo").classList.add("active");
  document.getElementById("type-pvp").classList.remove("active");
};
document.getElementById("type-pvp").onclick = () => {
  state.battleType = "pvp";
  document.getElementById("type-pvp").classList.add("active");
  document.getElementById("type-solo").classList.remove("active");
};

// LIVE ACTION CANVAS ENGINE
const canvas = document.getElementById("battle-canvas");
const ctx = canvas.getContext("2d");
let projectiles = [];
let particles = [];
let floatingTexts = [];
let shakeFrames = 0;

function resizeCanvas() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
}
window.addEventListener("resize", resizeCanvas);

function spawnFireBurst(x, y, color, count = 25) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = 1.5 + Math.random() * 5.5;
    particles.push({
      x, y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - 1,
      life: 22 + Math.random() * 20,
      color
    });
  }
}

function addFloatText(x, y, text, color) {
  floatingTexts.push({ x, y, text, color, life: 45 });
}

function shootProjectile(fromPlayer, dmg, size, color, label = "") {
  const startX = fromPlayer ? 75 : canvas.width - 75;
  const targetX = fromPlayer ? canvas.width - 75 : 75;
  const y = canvas.height * 0.56 + (Math.random() - 0.5) * 26;
  projectiles.push({
    fromPlayer, x: startX, y, targetX,
    vx: fromPlayer ? 11 : -9,
    dmg, size, color, label
  });
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (state.inBattle && !state.paused) {
    state.rage = Math.min(100, state.rage + 0.45);
    document.getElementById("rage-fill").style.width = `${state.rage}%`;
    document.getElementById("rage-text").textContent = `${Math.floor(state.rage)}%`;

    if (state.shieldTimer > 0) state.shieldTimer--;

    state.bossAttackTimer++;
    const attackInterval = state.mode === "junior" ? 190 : state.mode === "explorer" ? 150 : 115;
    if (state.bossAttackTimer >= attackInterval) {
      state.bossAttackTimer = 0;
      const boss = BOSSES[(state.stage - 1) % BOSSES.length];
      shootProjectile(false, boss.atk, 14, "#a855f7");
      playSound(190, "sawtooth", 0.18);
    }
  }

  ctx.save();
  if (shakeFrames > 0) {
    ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
    shakeFrames--;
  }

  const lavaGrad = ctx.createLinearGradient(0, canvas.height - 40, 0, canvas.height);
  lavaGrad.addColorStop(0, "rgba(255, 60, 0, 0)");
  lavaGrad.addColorStop(1, "rgba(255, 60, 0, 0.45)");
  ctx.fillStyle = lavaGrad;
  ctx.fillRect(0, canvas.height - 40, canvas.width, 40);

  if (state.inBattle && Math.random() < 0.35) {
    particles.push({
      x: Math.random() * canvas.width,
      y: canvas.height - 8,
      vx: (Math.random() - 0.5) * 1.2,
      vy: -1.5 - Math.random() * 2,
      life: 30,
      color: "#ff7b00"
    });
  }

  const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
  const bob = Math.sin(Date.now() / 180) * 4;
  if (state.heroRecoil > 0) state.heroRecoil--;
  const heroX = 68 - state.heroRecoil * 2;
  const heroY = canvas.height * 0.62 + bob;

  ctx.beginPath();
  ctx.arc(heroX, heroY - 14, 34, 0, Math.PI * 2);
  ctx.fillStyle = state.shieldTimer > 0 ? "rgba(56, 189, 248, 0.35)" : "rgba(255, 115, 0, 0.22)";
  ctx.fill();
  if (state.shieldTimer > 0) {
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  ctx.font = "58px serif";
  ctx.textAlign = "center";
  ctx.fillText(hero.avatar, heroX, heroY);

  const boss = BOSSES[(state.stage - 1) % BOSSES.length];
  const bossIcon = state.battleType === "pvp" ? "🧝‍♀️" : boss.name.split(" ").pop();
  if (state.bossFlash > 0) state.bossFlash--;
  const bossX = canvas.width - 68 + (state.bossFlash > 0 ? (Math.random() - 0.5) * 10 : 0);
  const bossY = canvas.height * 0.62 - bob;

  ctx.beginPath();
  ctx.arc(bossX, bossY - 14, 38, 0, Math.PI * 2);
  ctx.fillStyle = state.bossFlash > 0 ? "rgba(255, 0, 0, 0.55)" : "rgba(168, 85, 247, 0.24)";
  ctx.fill();

  ctx.font = "64px serif";
  ctx.fillText(bossIcon, bossX, bossY);

  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    p.x += p.vx;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.shadowBlur = 18;
    ctx.shadowColor = p.color;
    ctx.fill();
    ctx.shadowBlur = 0;
    spawnFireBurst(p.x, p.y, p.color, 2);

    const hit = p.fromPlayer ? p.x >= p.targetX : p.x <= p.targetX;
    if (hit) {
      spawnFireBurst(p.targetX, p.y, p.color, p.size * 2);
      shakeFrames = Math.min(14, Math.floor(p.size * 0.7));
      playSound(p.fromPlayer ? 320 : 140, "square", 0.14);

      if (p.fromPlayer) {
        state.p2Hp = Math.max(0, state.p2Hp - p.dmg);
        state.bossFlash = 8;
        state.score += p.dmg * 15;
        addFloatText(canvas.width - 75, 45 + Math.random() * 25, `-${p.dmg}${p.label}`, "#fde047");
        updateHud();
        if (state.p2Hp <= 0 && state.inBattle) handleVictory();
      } else {
        const finalDmg = state.shieldTimer > 0 ? Math.max(1, Math.round(p.dmg * 0.25)) : p.dmg;
        state.p1Hp = Math.max(0, state.p1Hp - finalDmg);
        addFloatText(75, 50, state.shieldTimer > 0 ? `🛡️ -${finalDmg}` : `-${finalDmg}`, "#f87171");
        updateHud();
        if (state.p1Hp <= 0 && state.inBattle) handleDefeat();
      }
      projectiles.splice(i, 1);
    }
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.life--;
    ctx.fillStyle = pt.color;
    ctx.globalAlpha = Math.max(0, pt.life / 35);
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2);
    ctx.fill();
    if (pt.life <= 0) particles.splice(i, 1);
  }
  ctx.globalAlpha = 1;

  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const ft = floatingTexts[i];
    ft.y -= 1.1;
    ft.life--;
    ctx.font = "900 17px sans-serif";
    ctx.fillStyle = ft.color;
    ctx.globalAlpha = Math.max(0, ft.life / 45);
    ctx.fillText(ft.text, ft.x, ft.y);
    if (ft.life <= 0) floatingTexts.splice(i, 1);
  }
  ctx.globalAlpha = 1;

  ctx.restore();
  requestAnimationFrame(gameLoop);
}
requestAnimationFrame(gameLoop);

// LIVE ACTION BUTTONS
function fireBasicAttack() {
  if (!state.inBattle || state.paused) return;
  if (state.rage < 15) {
    addFloatText(75, 80, "Recharging!", "#94a3b8");
    return;
  }
  state.rage -= 15;
  state.heroRecoil = 5;
  const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
  shootProjectile(true, hero.baseDmg, 11, "#ff6b00");
  playSound(520, "triangle", 0.1);
}

document.getElementById("btn-fireball").onclick = fireBasicAttack;
canvas.onclick = fireBasicAttack;

document.getElementById("btn-puzzle-boost").onclick = () => {
  if (!state.inBattle) return;
  state.paused = true;
  document.getElementById("puzzle-panel").classList.remove("hidden");
  document.getElementById("quiz-panel").classList.add("hidden");
  openQuickPuzzle();
};

document.getElementById("close-puzzle-btn").onclick = () => {
  document.getElementById("puzzle-panel").classList.add("hidden");
  state.paused = false;
};

function openQuickPuzzle() {
  const size = state.mode === "junior" ? 3 : 4;
  const total = size * size;
  const count = state.mode === "junior" ? 3 : 4;
  const grid = document.getElementById("puzzle-grid");
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  grid.innerHTML = "";

  const positions = Array.from({ length: total }, (_, i) => i).sort(() => Math.random() - 0.5).slice(0, count);
  let nextNum = 1;
  document.getElementById("puzzle-hint").textContent = `Tap numbers 1 to ${count} fast to fire a Triple Flame Wave!`;

  for (let i = 0; i < total; i++) {
    const tile = document.createElement("button");
    tile.className = "rune-tile";
    const idx = positions.indexOf(i);
    if (idx !== -1) {
      const val = idx + 1;
      tile.textContent = val;
      tile.classList.add("lit");
      tile.onclick = () => {
        if (val === nextNum) {
          tile.classList.remove("lit");
          tile.classList.add("solved");
          playSound(450 + val * 80, "triangle", 0.1);
          nextNum++;
          if (nextNum > count) {
            document.getElementById("puzzle-panel").classList.add("hidden");
            state.paused = false;
            state.rage = 100;
            const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
            [0, 120, 240].forEach((delay) => {
              setTimeout(() => shootProjectile(true, hero.baseDmg + 8, 15, "#ff2a00", " WAVE!"), delay);
            });
          }
        } else {
          tile.classList.add("wrong");
          setTimeout(() => {
            document.getElementById("puzzle-panel").classList.add("hidden");
            state.paused = false;
          }, 300);
        }
      };
    } else {
      tile.textContent = "🔥";
    }
    grid.appendChild(tile);
  }
}

document.getElementById("btn-knowledge-meteor").onclick = () => {
  if (!state.inBattle) return;
  state.paused = true;
  document.getElementById("quiz-panel").classList.remove("hidden");
  document.getElementById("puzzle-panel").classList.add("hidden");
  openMeteorQuiz();
};

function openMeteorQuiz() {
  const unused = QUESTIONS.filter((q) => q.mode === state.mode && !state.usedQuestions.includes(q.q));
  const pool = unused.length > 0 ? unused : QUESTIONS.filter((q) => q.mode === state.mode);
  const qObj = pool[Math.floor(Math.random() * pool.length)];
  state.usedQuestions.push(qObj.q);
  const isTe = profile.lang === "te" && qObj.te_q;

  document.getElementById("question-cat").textContent = `☄️ ${qObj.cat}`;
  document.getElementById("question-text").textContent = isTe ? qObj.te_q : qObj.q;

  const optsGrid = document.getElementById("options-grid");
  optsGrid.innerHTML = "";

  let timeLeft = state.mode === "junior" ? 18 : 12;
  document.getElementById("quiz-timer").textContent = timeLeft;
  clearInterval(state.timerId);
  state.timerId = setInterval(() => {
    timeLeft--;
    document.getElementById("quiz-timer").textContent = Math.max(0, timeLeft);
    document.getElementById("timer-fill").style.width = `${(timeLeft / 15) * 100}%`;
    if (timeLeft <= 0) {
      clearInterval(state.timerId);
      document.getElementById("quiz-panel").classList.add("hidden");
      state.paused = false;
    }
  }, 1000);

  const opts = isTe ? qObj.te_opts : qObj.opts;
  opts.forEach((txt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = txt;
    btn.onclick = () => {
      clearInterval(state.timerId);
      const ok = idx === qObj.ans;
      btn.classList.add(ok ? "correct" : "wrong");
      setTimeout(() => {
        document.getElementById("quiz-panel").classList.add("hidden");
        state.paused = false;
        if (ok) {
          state.rage = 100;
          const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
          const meteorDmg = hero.baseDmg * 5;
          shootProjectile(true, meteorDmg, 24, "#facc15", " METEOR!");
          if (hero.id === "phoenix") {
            state.p1Hp = Math.min(state.p1MaxHp, state.p1Hp + 20);
            addFloatText(75, 45, "+20 HP!", "#4ade80");
            updateHud();
          }
        } else {
          shootProjectile(true, 6, 8, "#fbbf24");
        }
      }, 450);
    };
    optsGrid.appendChild(btn);
  });
}

document.getElementById("btn-shield").onclick = () => {
  if (!state.inBattle || state.shieldCharges <= 0) return;
  state.shieldCharges--;
  state.shieldTimer = 240;
  document.getElementById("shield-charges").textContent = state.shieldCharges;
  if (state.shieldCharges === 0) document.getElementById("btn-shield").disabled = true;
  playSound(640, "sine", 0.2);
};

document.getElementById("btn-heal").onclick = () => {
  if (!state.inBattle || state.healCharges <= 0) return;
  state.healCharges--;
  state.p1Hp = Math.min(state.p1MaxHp, state.p1Hp + 40);
  addFloatText(75, 45, "+40 HP!", "#4ade80");
  document.getElementById("heal-charges").textContent = state.healCharges;
  if (state.healCharges === 0) document.getElementById("btn-heal").disabled = true;
  playSound(720, "sine", 0.2);
  updateHud();
};

document.getElementById("sound-btn").onclick = () => {
  state.soundOn = !state.soundOn;
  document.getElementById("sound-btn").textContent = state.soundOn ? "🔊" : "🔇";
};

document.getElementById("home-btn").onclick = goHome;
document.getElementById("modal-home-btn").onclick = goHome;

function goHome() {
  state.inBattle = false;
  clearInterval(state.timerId);
  document.getElementById("end-modal").classList.add("hidden");
  document.getElementById("game-screen").classList.remove("active");
  document.getElementById("home-screen").classList.add("active");
  document.getElementById("home-btn").classList.add("hidden");
  renderHeroes();
}

document.querySelectorAll(".mode-card").forEach((btn) => {
  btn.onclick = () => {
    state.mode = btn.dataset.mode;
    state.stage = 1;
    state.score = 0;
    startBattle();
  };
});

function startBattle() {
  document.getElementById("home-screen").classList.remove("active");
  document.getElementById("game-screen").classList.add("active");
  document.getElementById("home-btn").classList.remove("hidden");
  document.getElementById("end-modal").classList.add("hidden");
  document.getElementById("puzzle-panel").classList.add("hidden");
  document.getElementById("quiz-panel").classList.add("hidden");
  resizeCanvas();

  const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
  const boss = BOSSES[(state.stage - 1) % BOSSES.length];

  state.p1MaxHp = 100;
  state.p1Hp = 100;
  state.p2MaxHp = state.battleType === "pvp" ? 150 : boss.hp + (state.stage - 1) * 40;
  state.p2Hp = state.p2MaxHp;
  state.rage = 100;
  state.shieldCharges = 2;
  state.healCharges = 2;
  state.bossAttackTimer = 0;
  state.paused = false;
  state.inBattle = true;
  projectiles = [];

  document.getElementById("shield-charges").textContent = "2";
  document.getElementById("heal-charges").textContent = "2";
  document.getElementById("btn-shield").disabled = false;
  document.getElementById("btn-heal").disabled = false;

  document.getElementById("left-fighter-name").textContent = `${hero.avatar} Lv.${state.stage}`;
  document.getElementById("boss-name").textContent = state.battleType === "pvp" ? "Rival Mage 🧝‍♀️" : boss.name;
  updateHud();
  startMusicLoop();
}

function updateHud() {
  document.getElementById("player-hp-fill").style.width = `${(state.p1Hp / state.p1MaxHp) * 100}%`;
  document.getElementById("player-hp-text").textContent = `${state.p1Hp} / ${state.p1MaxHp}`;
  document.getElementById("boss-hp-fill").style.width = `${(state.p2Hp / state.p2MaxHp) * 100}%`;
  document.getElementById("boss-hp-text").textContent = `${state.p2Hp} / ${state.p2MaxHp}`;
  document.getElementById("current-score").textContent = state.score;
  document.getElementById("combo-text").textContent = `Stage ${state.stage}`;
}

function handleVictory() {
  state.inBattle = false;
  spawnFireBurst(canvas.width - 75, canvas.height * 0.5, "#ff3c00", 90);
  playSound(760, "triangle", 0.45);

  const gems = Math.round((30 + state.stage * 10) * (state.mode === "master" ? 1.5 : 1));
  profile.kills++;
  profile.gems += gems;
  profile.bestScore = Math.max(profile.bestScore, state.score);
  profile.maxStage = Math.max(profile.maxStage, state.stage + 1);
  saveProfile();

  document.getElementById("end-emoji").textContent = "💀🔥";
  document.getElementById("end-title").textContent = "MONSTER ANNIHILATED!";
  document.getElementById("end-summary").textContent = `Total Kills: ${profile.kills} • Score: ${state.score}`;
  document.getElementById("end-gems").textContent = `+${gems} 💎 Fire Gems Looted!`;

  const btn = document.getElementById("modal-primary-btn");
  btn.textContent = "Hunt Next Monster 🔥";
  btn.onclick = () => { state.stage++; startBattle(); };
  document.getElementById("end-modal").classList.remove("hidden");
}

function handleDefeat() {
  state.inBattle = false;
  playSound(120, "sawtooth", 0.45);
  profile.bestScore = Math.max(profile.bestScore, state.score);
  profile.gems += 5;
  saveProfile();

  document.getElementById("end-emoji").textContent = "💥";
  document.getElementById("end-title").textContent = "Defeated in Battle!";
  document.getElementById("end-summary").textContent = `Score: ${state.score} • Keep upgrading your hero!`;
  document.getElementById("end-gems").textContent = "+5 💎 Survival Gems";

  const btn = document.getElementById("modal-primary-btn");
  btn.textContent = "Fight Again ⚔️";
  btn.onclick = () => { state.stage = 1; state.score = 0; startBattle(); };
  document.getElementById("end-modal").classList.remove("hidden");
}
