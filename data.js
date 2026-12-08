// =====================================================
// DATA FILE
// This file only holds content. There is no logic here.
//   1. subjectNames = the full name of each subject
//   2. studyNotes   = the study material of each subject
//   3. links        = official websites and further reading
//   4. questions    = the quiz questions of each subject
// =====================================================


// ---------- 1. SUBJECT NAMES ----------

const subjectNames = {
  constitution: "Constitution of Nepal",
  geography: "Geography of Nepal",
  history: "History of Nepal",
  gk: "General Knowledge",
  mixed: "Mixed Quiz"
};


// ---------- 2. STUDY NOTES ----------
// Each subject has a list of topics.
// Each topic has a title and a list of short points.

const studyNotes = {

  constitution: [
    {
      topic: "Basic facts",
      points: [
        "The present Constitution of Nepal was promulgated on 2072 Asoj 3 (20 September 2015).",
        "It was made by the Constituent Assembly and promulgated by President Dr. Ram Baran Yadav.",
        "It is the seventh constitution of Nepal.",
        "It has 35 Parts, 308 Articles and 9 Schedules.",
        "Article 1 says the Constitution is the fundamental law of Nepal.",
        "Article 2 says the sovereignty and state power of Nepal belong to the Nepali people."
      ]
    },
    {
      topic: "Fundamental rights and duties",
      points: [
        "Fundamental rights are in Part 3, from Article 16 to Article 46.",
        "There are 31 fundamental rights.",
        "Article 16 is the right to live with dignity. Article 17 is the right to freedom. Article 18 is the right to equality.",
        "Article 48 lists the 4 duties of citizens.",
        "Part 4 contains the directive principles, policies and obligations of the State."
      ]
    },
    {
      topic: "Federal structure",
      points: [
        "Nepal has three levels of government: federal, provincial and local.",
        "There are 7 provinces and 77 districts.",
        "There are 753 local levels in total.",
        "The local levels are 6 metropolitan cities, 11 sub-metropolitan cities, 276 municipalities and 460 rural municipalities."
      ]
    },
    {
      topic: "Parliament and President",
      points: [
        "The Federal Parliament has two houses: the House of Representatives and the National Assembly.",
        "The House of Representatives has 275 members: 165 elected directly and 110 through proportional representation.",
        "The term of the House of Representatives is 5 years.",
        "The National Assembly has 59 members: 56 elected (8 from each province) and 3 nominated by the President.",
        "The term of a National Assembly member is 6 years.",
        "The term of the President is 5 years. A person must be at least 45 years old to become President."
      ]
    },
    {
      topic: "Government and courts",
      points: [
        "The executive power of Nepal is used by the Council of Ministers, led by the Prime Minister.",
        "The Council of Ministers can have at most 25 members, including the Prime Minister.",
        "Nepal has three levels of courts: the Supreme Court, 7 High Courts and 77 District Courts.",
        "The Supreme Court has the Chief Justice and up to 20 other Justices.",
        "The term of the Chief Justice is 6 years. Judges of the Supreme Court retire at the age of 65."
      ]
    },
    {
      topic: "Key Articles to remember",
      points: [
        "Article 1: Constitution as the fundamental law.",
        "Article 2: Sovereignty and state power.",
        "Article 4: State of Nepal.",
        "Article 7: Official language (Nepali in the Devanagari script).",
        "Article 8: National flag. Article 9: National anthem and other national symbols.",
        "Articles 10 to 15: Citizenship (Part 2).",
        "Articles 16 to 46: Fundamental rights (Part 3).",
        "Article 48: Duties of citizens.",
        "Article 56: Structure of the State.",
        "Article 76: Formation of the Council of Ministers.",
        "Article 84: Composition of the House of Representatives. Article 86: Composition of the National Assembly.",
        "Article 128: Supreme Court.",
        "Articles 242 to 244: Public Service Commission.",
        "Article 274: Amendment of the Constitution."
      ]
    },
    {
      topic: "Constitutional bodies",
      points: [
        "Part 21: Commission for the Investigation of Abuse of Authority (CIAA).",
        "Part 22: Auditor General.",
        "Part 23: Public Service Commission (Lok Sewa Aayog), Articles 242 to 244.",
        "Part 24: Election Commission.",
        "Part 25: National Human Rights Commission.",
        "The Public Service Commission has a Chairperson and 4 other members. Their term is 6 years."
      ]
    }
  ],

  geography: [
    {
      topic: "Location and size",
      points: [
        "Nepal is a landlocked country in South Asia, between China in the north and India in the east, south and west.",
        "The total area is 147,516 square kilometres, according to the official map issued in 2077 BS.",
        "The average length from east to west is about 885 km. The average width from north to south is about 193 km.",
        "Nepal Standard Time is 5 hours 45 minutes ahead of UTC."
      ]
    },
    {
      topic: "Three geographical regions",
      points: [
        "Himalayan region (Himal): about 15% of the land, in the north.",
        "Hilly region (Pahad): about 68% of the land, in the middle.",
        "Terai region: about 17% of the land, in the south. It is the main farming area."
      ]
    },
    {
      topic: "Provinces and districts",
      points: [
        "Koshi Province: 14 districts, capital Biratnagar. It has the most districts.",
        "Madhesh Province: 8 districts, capital Janakpur. It has the fewest districts and the smallest area.",
        "Bagmati Province: 13 districts, capital Hetauda.",
        "Gandaki Province: 11 districts, capital Pokhara.",
        "Lumbini Province: 12 districts, capital Deukhuri.",
        "Karnali Province: 10 districts, capital Birendranagar. It is the largest province by area.",
        "Sudurpashchim Province: 9 districts, capital Godawari.",
        "Dolpa is the largest district and Bhaktapur is the smallest district by area."
      ]
    },
    {
      topic: "Mountains, rivers and lakes",
      points: [
        "Sagarmatha (Mount Everest) is the highest peak in the world at 8,848.86 metres.",
        "8 of the world's 14 mountains above 8,000 metres are in Nepal.",
        "Karnali is the longest river. Koshi is the largest river.",
        "Rara is the largest lake. Shey Phoksundo is the deepest lake.",
        "Tilicho is one of the highest lakes in the world."
      ]
    },
    {
      topic: "The eight highest peaks in Nepal",
      points: [
        "Sagarmatha (Everest): highest in the world.",
        "Kanchenjunga: 3rd highest in the world.",
        "Lhotse: 4th highest.",
        "Makalu: 5th highest.",
        "Cho Oyu: 6th highest.",
        "Dhaulagiri: 7th highest.",
        "Manaslu: 8th highest.",
        "Annapurna I: 10th highest."
      ]
    },
    {
      topic: "National parks",
      points: [
        "Nepal has 12 national parks, 1 wildlife reserve, 1 hunting reserve and 6 conservation areas.",
        "Protected areas cover about 23% of the country.",
        "Chitwan National Park is the first national park, established in 2030 BS (1973 AD).",
        "Shey Phoksundo National Park is the largest national park.",
        "Rara National Park is the smallest national park."
      ]
    }
  ],

  history: [
    {
      topic: "Unification of Nepal",
      points: [
        "Prithvi Narayan Shah was born in Gorkha in 1779 BS and became King of Gorkha in 1799 BS.",
        "He started the unification by conquering Nuwakot in 1801 BS.",
        "He conquered Kathmandu in 1825 BS and made it the capital.",
        "His advice to the nation is known as the Divya Upadesh.",
        "He died in 1831 BS."
      ]
    },
    {
      topic: "War with the British",
      points: [
        "The Anglo-Nepal War was fought from 1814 to 1816 AD.",
        "It ended with the Sugauli Treaty of 1816 AD.",
        "Nepal lost about one third of its land under this treaty.",
        "Bhimsen Thapa was the Mukhtiyar at that time. He is regarded as the first Prime Minister of Nepal."
      ]
    },
    {
      topic: "Rana rule",
      points: [
        "The Kot Parva (Kot Massacre) happened in 1903 BS (1846 AD).",
        "After it, Jung Bahadur Rana took power and started the Rana rule.",
        "The Rana rule lasted for 104 years.",
        "Chandra Shumsher abolished the Sati system in 1977 BS and slavery in 1981 BS.",
        "The Rana rule ended on 2007 Falgun 7. This day is celebrated as Democracy Day."
      ]
    },
    {
      topic: "Democracy to republic",
      points: [
        "The first general election was held in 2015 BS. B. P. Koirala became the first elected Prime Minister in 2016 BS.",
        "King Mahendra dissolved the elected government on 2017 Poush 1 and started the Panchayat system.",
        "The People's Movement of 2046 BS (Jana Andolan I) restored multi-party democracy.",
        "The armed conflict lasted from 2052 BS to 2063 BS. The Comprehensive Peace Accord was signed on 2063 Mangsir 5.",
        "Nepal was declared a federal democratic republic on 2065 Jestha 15.",
        "Dr. Ram Baran Yadav became the first President of Nepal."
      ]
    },
    {
      topic: "Important dates at a glance",
      points: [
        "1801 BS: Conquest of Nuwakot.",
        "1825 BS: Conquest of Kathmandu.",
        "1816 AD: Sugauli Treaty.",
        "1903 BS: Kot Parva and the start of the Rana rule.",
        "2007 BS: End of the Rana rule.",
        "2017 BS: Start of the Panchayat system.",
        "2046 BS: Jana Andolan I.",
        "2062/63 BS: Jana Andolan II.",
        "2065 BS: Nepal becomes a republic.",
        "2072 BS: Present Constitution promulgated."
      ]
    }
  ],

  gk: [
    {
      topic: "National symbols",
      points: [
        "National flower: Lali Gurans (Rhododendron).",
        "National bird: Danphe (Himalayan Monal).",
        "National animal: Cow.",
        "National colour: Simrik (crimson).",
        "National anthem: 'Sayaun Thunga Phulka'. The words are by Byakul Maila and the music is by Amber Gurung.",
        "The flag of Nepal is the only national flag in the world that is not a rectangle."
      ]
    },
    {
      topic: "Nepal and the world",
      points: [
        "The United Nations was founded on 24 October 1945. Its headquarters is in New York.",
        "Nepal became a member of the United Nations on 14 December 1955.",
        "SAARC was established in 1985 AD in Dhaka.",
        "SAARC has 8 member countries. Its Secretariat is in Kathmandu."
      ]
    },
    {
      topic: "Important institutions",
      points: [
        "Lok Sewa Aayog (Public Service Commission) was established on 2008 Asar 1.",
        "Nepal Rastra Bank, the central bank, was established in 2013 BS.",
        "Tribhuvan University, the first university of Nepal, was established in 2016 BS.",
        "The currency of Nepal is the Nepali Rupee, issued by Nepal Rastra Bank."
      ]
    },
    {
      topic: "People and places",
      points: [
        "Gautam Buddha was born in Lumbini.",
        "Tenzing Norgay Sherpa and Edmund Hillary first climbed Sagarmatha on 29 May 1953.",
        "Pasang Lhamu Sherpa was the first Nepali woman to climb Sagarmatha, in 1993 AD.",
        "Nepal has 4 UNESCO World Heritage Sites: Kathmandu Valley, Lumbini, Chitwan National Park and Sagarmatha National Park."
      ]
    }
  ]

};


// ---------- 3. LINKS ----------
// Each link has a title, a web address (url) and a short description (about).
// "exam" holds the Lok Sewa links. The other groups match the subjects.

const linkGroupNames = {
  exam: "Lok Sewa Aayog",
  constitution: "Constitution of Nepal",
  geography: "Geography of Nepal",
  history: "History of Nepal",
  gk: "General Knowledge"
};

const links = {

  exam: [
    { title: "Lok Sewa Aayog (Public Service Commission)", url: "https://psc.gov.np/", about: "Official website. Vacancy notices, syllabus, exam schedules and results." },
    { title: "PSC Online Application System", url: "https://psconline.psc.gov.np/", about: "Official website to apply for exams and download your admit card." },
    { title: "Government of Nepal portal", url: "https://nepal.gov.np/", about: "Official portal with links to every ministry and government office." }
  ],

  constitution: [
    { title: "Nepal Law Commission", url: "https://lawcommission.gov.np/", about: "Official source for the Constitution and all Acts of Nepal, in Nepali and English." },
    { title: "Constitution of Nepal, full English text", url: "https://en.wikisource.org/wiki/Constitution_of_Nepal_(2020)", about: "Every Part and Article on one page, easy to search." },
    { title: "Constitution of Nepal, overview", url: "https://en.wikipedia.org/wiki/Constitution_of_Nepal", about: "Background, main features and amendments." }
  ],

  geography: [
    { title: "Department of National Parks and Wildlife Conservation", url: "https://dnpwc.gov.np/", about: "Official website. National parks, reserves and conservation areas." },
    { title: "Geography of Nepal", url: "https://en.wikipedia.org/wiki/Geography_of_Nepal", about: "Regions, climate, rivers and mountains." },
    { title: "List of districts of Nepal", url: "https://en.wikipedia.org/wiki/List_of_districts_of_Nepal", about: "All 77 districts with province, headquarters and area." },
    { title: "List of protected areas of Nepal", url: "https://en.wikipedia.org/wiki/List_of_protected_areas_of_Nepal", about: "Every national park and reserve with size and year." }
  ],

  history: [
    { title: "History of Nepal", url: "https://en.wikipedia.org/wiki/History_of_Nepal", about: "From ancient times to the present republic." },
    { title: "Unification of Nepal", url: "https://en.wikipedia.org/wiki/Unification_of_Nepal", about: "The campaign started by Prithvi Narayan Shah." },
    { title: "Treaty of Sugauli", url: "https://en.wikipedia.org/wiki/Treaty_of_Sugauli", about: "The treaty that ended the Anglo-Nepal War." },
    { title: "Rana dynasty", url: "https://en.wikipedia.org/wiki/Rana_dynasty", about: "The 104 years of Rana rule." }
  ],

  gk: [
    { title: "Ministry of Foreign Affairs", url: "https://mofa.gov.np/", about: "Official website. Nepal's foreign policy, SAARC and UN relations." },
    { title: "Nepal Rastra Bank", url: "https://www.nrb.org.np/", about: "Official website of the central bank. Exchange rates and economic data." },
    { title: "SAARC Secretariat", url: "https://www.saarc-sec.org/", about: "Official website of SAARC, based in Kathmandu." },
    { title: "United Nations", url: "https://www.un.org/en/about-us", about: "About the UN, its member states and main bodies." },
    { title: "UNESCO World Heritage Sites in Nepal", url: "https://whc.unesco.org/en/statesparties/np", about: "Official list of Nepal's World Heritage Sites." }
  ]

};


// ---------- 4. QUIZ QUESTIONS ----------
// Each question has:
//   q       = the question text
//   options = four possible answers
//   answer  = the position of the correct option (0 = first, 1 = second ...)
// To add a new question, copy one line and change it.

const questions = {

  constitution: [
    { q: "When was the present Constitution of Nepal promulgated?", options: ["2063 Magh 1", "2072 Asoj 3", "2047 Kartik 23", "2074 Falgun 3"], answer: 1 },
    { q: "How many Parts are there in the Constitution of Nepal?", options: ["25", "30", "35", "40"], answer: 2 },
    { q: "How many Articles are there in the Constitution of Nepal?", options: ["308", "295", "167", "133"], answer: 0 },
    { q: "How many Schedules are there in the Constitution of Nepal?", options: ["5", "7", "9", "11"], answer: 2 },
    { q: "How many provinces does Nepal have?", options: ["5", "7", "9", "14"], answer: 1 },
    { q: "How many members are there in the House of Representatives?", options: ["165", "205", "275", "601"], answer: 2 },
    { q: "How many members are there in the National Assembly?", options: ["59", "56", "75", "110"], answer: 0 },
    { q: "Which Part of the Constitution is about the Public Service Commission?", options: ["Part 3", "Part 11", "Part 20", "Part 23"], answer: 3 },
    { q: "In which Part of the Constitution are the fundamental rights?", options: ["Part 1", "Part 2", "Part 3", "Part 4"], answer: 2 },
    { q: "How many fundamental rights are given by the Constitution?", options: ["21", "27", "31", "35"], answer: 2 },
    { q: "How many members of the House of Representatives are elected directly (first past the post)?", options: ["110", "165", "175", "240"], answer: 1 },
    { q: "What is the term of the House of Representatives?", options: ["4 years", "5 years", "6 years", "7 years"], answer: 1 },
    { q: "What is the term of a member of the National Assembly?", options: ["4 years", "5 years", "6 years", "2 years"], answer: 2 },
    { q: "How many local levels are there in Nepal?", options: ["744", "753", "761", "775"], answer: 1 },
    { q: "What is the minimum age to become the President of Nepal?", options: ["25 years", "35 years", "40 years", "45 years"], answer: 3 }
  ],

  geography: [
    { q: "How many districts are there in Nepal?", options: ["75", "76", "77", "78"], answer: 2 },
    { q: "Which is the largest district of Nepal by area?", options: ["Humla", "Dolpa", "Taplejung", "Mustang"], answer: 1 },
    { q: "Which is the smallest district of Nepal by area?", options: ["Lalitpur", "Kathmandu", "Bhaktapur", "Parsa"], answer: 2 },
    { q: "Which is the largest lake of Nepal?", options: ["Rara", "Phewa", "Tilicho", "Begnas"], answer: 0 },
    { q: "Which is the deepest lake of Nepal?", options: ["Rara", "Gosaikunda", "Phewa", "Shey Phoksundo"], answer: 3 },
    { q: "What is the official height of Sagarmatha (Mount Everest)?", options: ["8,848.86 m", "8,586 m", "8,611 m", "8,850.50 m"], answer: 0 },
    { q: "Which is the longest river of Nepal?", options: ["Koshi", "Gandaki", "Karnali", "Bagmati"], answer: 2 },
    { q: "How far ahead of UTC is Nepal Standard Time?", options: ["5 hours 30 minutes", "5 hours 45 minutes", "6 hours", "5 hours 15 minutes"], answer: 1 },
    { q: "Which province has the most districts?", options: ["Bagmati", "Lumbini", "Koshi", "Gandaki"], answer: 2 },
    { q: "Which province has the fewest districts?", options: ["Madhesh", "Karnali", "Sudurpashchim", "Gandaki"], answer: 0 },
    { q: "Which is the largest province of Nepal by area?", options: ["Koshi", "Lumbini", "Bagmati", "Karnali"], answer: 3 },
    { q: "Which is the smallest province of Nepal by area?", options: ["Madhesh", "Bagmati", "Gandaki", "Sudurpashchim"], answer: 0 },
    { q: "What is the total area of Nepal according to the official map issued in 2077 BS?", options: ["141,181 sq km", "147,181 sq km", "147,516 sq km", "150,516 sq km"], answer: 2 },
    { q: "Which is the first national park of Nepal?", options: ["Sagarmatha National Park", "Chitwan National Park", "Rara National Park", "Bardiya National Park"], answer: 1 },
    { q: "Which is the largest national park of Nepal?", options: ["Shey Phoksundo National Park", "Chitwan National Park", "Langtang National Park", "Sagarmatha National Park"], answer: 0 }
  ],

  history: [
    { q: "Who started the unification of modern Nepal?", options: ["Bahadur Shah", "Jung Bahadur Rana", "Prithvi Narayan Shah", "Ram Shah"], answer: 2 },
    { q: "In which year (AD) was the Sugauli Treaty signed?", options: ["1814", "1816", "1846", "1923"], answer: 1 },
    { q: "Who started the Rana rule in Nepal?", options: ["Jung Bahadur Rana", "Chandra Shumsher", "Bhimsen Thapa", "Mohan Shumsher"], answer: 0 },
    { q: "For how many years did the Rana rule last?", options: ["30 years", "77 years", "104 years", "240 years"], answer: 2 },
    { q: "In which year (BS) did the Rana rule end and democracy begin?", options: ["2007", "2017", "2046", "2063"], answer: 0 },
    { q: "Who was the first elected Prime Minister of Nepal?", options: ["Matrika Prasad Koirala", "B. P. Koirala", "Tanka Prasad Acharya", "Girija Prasad Koirala"], answer: 1 },
    { q: "When was Nepal declared a federal democratic republic?", options: ["2063 Baisakh 11", "2064 Poush 13", "2065 Jestha 15", "2072 Asoj 3"], answer: 2 },
    { q: "Who was the first President of Nepal?", options: ["Bidya Devi Bhandari", "Girija Prasad Koirala", "Paramananda Jha", "Dr. Ram Baran Yadav"], answer: 3 },
    { q: "In which year (BS) did the Kot Parva (Kot Massacre) take place?", options: ["1863", "1903", "1942", "2007"], answer: 1 },
    { q: "In which year (BS) did Prithvi Narayan Shah conquer Kathmandu?", options: ["1801", "1814", "1825", "1831"], answer: 2 },
    { q: "Where was Prithvi Narayan Shah born?", options: ["Gorkha", "Nuwakot", "Kathmandu", "Lamjung"], answer: 0 },
    { q: "Whose advice to the nation is known as the Divya Upadesh?", options: ["Bhimsen Thapa", "Jung Bahadur Rana", "King Tribhuvan", "Prithvi Narayan Shah"], answer: 3 },
    { q: "Who is regarded as the first Prime Minister of Nepal?", options: ["Jung Bahadur Rana", "Bhimsen Thapa", "Mathbar Singh Thapa", "B. P. Koirala"], answer: 1 },
    { q: "Which Rana Prime Minister abolished the Sati system?", options: ["Jung Bahadur Rana", "Juddha Shumsher", "Chandra Shumsher", "Bir Shumsher"], answer: 2 },
    { q: "Which King started the Panchayat system in Nepal?", options: ["King Tribhuvan", "King Mahendra", "King Birendra", "King Gyanendra"], answer: 1 }
  ],

  gk: [
    { q: "What is the national flower of Nepal?", options: ["Lotus", "Lali Gurans (Rhododendron)", "Marigold", "Orchid"], answer: 1 },
    { q: "What is the national bird of Nepal?", options: ["Danphe", "Peacock", "Kalij", "Spiny Babbler"], answer: 0 },
    { q: "Who wrote the national anthem 'Sayaun Thunga Phulka'?", options: ["Amber Gurung", "Madhav Prasad Ghimire", "Byakul Maila", "Laxmi Prasad Devkota"], answer: 2 },
    { q: "In which year (AD) did Nepal become a member of the United Nations?", options: ["1945", "1950", "1955", "1961"], answer: 2 },
    { q: "Where is the SAARC Secretariat located?", options: ["New Delhi", "Dhaka", "Colombo", "Kathmandu"], answer: 3 },
    { q: "Which is the central bank of Nepal?", options: ["Nepal Bank Limited", "Nepal Rastra Bank", "Rastriya Banijya Bank", "Agricultural Development Bank"], answer: 1 },
    { q: "Where was Gautam Buddha born?", options: ["Lumbini", "Bodh Gaya", "Janakpur", "Sarnath"], answer: 0 },
    { q: "In which year (BS) was the Lok Sewa Aayog established?", options: ["2007", "2008", "2015", "2019"], answer: 1 },
    { q: "What is the national animal of Nepal?", options: ["One-horned rhinoceros", "Tiger", "Cow", "Yak"], answer: 2 },
    { q: "Who composed the music of the national anthem of Nepal?", options: ["Amber Gurung", "Byakul Maila", "Narayan Gopal", "Nati Kaji"], answer: 0 },
    { q: "In which year (AD) was SAARC established?", options: ["1975", "1980", "1985", "1990"], answer: 2 },
    { q: "How many member countries are there in SAARC?", options: ["6", "7", "8", "10"], answer: 2 },
    { q: "What is the national colour of Nepal?", options: ["Blue", "Simrik (crimson)", "White", "Green"], answer: 1 },
    { q: "Where is the headquarters of the United Nations?", options: ["Geneva", "Paris", "London", "New York"], answer: 3 },
    { q: "Who was the first Nepali woman to climb Sagarmatha?", options: ["Pasang Lhamu Sherpa", "Lhakpa Sherpa", "Pemba Doma Sherpa", "Maya Sherpa"], answer: 0 }
  ]

};
