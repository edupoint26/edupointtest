/*
 EDUPOINT PERMANENT EXAMINATIONS

 Add new tests inside PREDEFINED_TESTS.
 correct: 0 = A, 1 = B, 2 = C, 3 = D.
 active: true = visible to candidates.
*/

window.PREDEFINED_TESTS = [






  {
    id: "t-gk",
    title: "General Knowledge Basics",
    subject: "General Knowledge",
    description: "General knowledge examination.",
    duration: 10,
    passPct: 60,
    active: true,
    questions: [
      {
        id: "gk-q1",
        text: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        correct: 2,
        explanation: "Paris is the capital of France."
      },
      {
        id: "gk-q2",
        text: "How many continents are there on Earth?",
        options: ["5", "6", "7", "8"],
        correct: 2,
        explanation: "There are seven commonly recognised continents."
      },
      {
        id: "gk-q3",
        text: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1,
        explanation: "Mars is known as the Red Planet."
      },
      {
        id: "gk-q4",
        text: "What is the largest ocean?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correct: 3,
        explanation: "The Pacific is the largest ocean."
      },
      {
        id: "gk-q5",
        text: "Who wrote Romeo and Juliet?",
        options: [
          "Charles Dickens",
          "William Shakespeare",
          "Jane Austen",
          "Mark Twain"
        ],
        correct: 1,
        explanation: "William Shakespeare wrote Romeo and Juliet."
      }
    ]
  },






{
  id: "t-GK(CA+STGK)",
  title: "General Knowledge (Current Affairs + Static GK)",
  subject: "General Knowledge",
  description: "40 questions covering Current Affairs and Static General Knowledge.",
  duration: 10,
  passPct: 60,
  active: true,
  questions: [

    {
      id: "gkca-q1",
      text: "Who is the current Prime Minister of India?",
      options: ["Manmohan Singh", "Narendra Modi", "Rahul Gandhi", "Arvind Kejriwal"],
      correct: 1
    },
    {
      id: "gkca-q2",
      text: "Which country hosted the 2024 Summer Olympics?",
      options: ["Japan", "France", "USA", "Australia"],
      correct: 1
    },
    {
      id: "gkca-q3",
      text: "What is the capital of Assam?",
      options: ["Guwahati", "Dispur", "Shillong", "Imphal"],
      correct: 1
    },
    {
      id: "gkca-q4",
      text: "Which company is known for developing the popular AI model ChatGPT?",
      options: ["Microsoft", "Google", "OpenAI", "IBM"],
      correct: 2
    },
    {
      id: "gkca-q5",
      text: "Who won the Nobel Prize in Literature in 2022?",
      options: ["Salman Rushdie", "Annie Ernaux", "Margaret Atwood", "Haruki Murakami"],
      correct: 1
    },
    {
      id: "gkca-q6",
      text: "Which river is the longest in the world?",
      options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
      correct: 1
    },
    {
      id: "gkca-q7",
      text: "Which of these is an official language of the United Nations?",
      options: ["French", "Spanish", "Arabic", "All of the above"],
      correct: 3
    },
    {
      id: "gkca-q8",
      text: "Who was the President of the United States in 2024?",
      options: ["Joe Biden", "Donald Trump", "Kamala Harris", "Barack Obama"],
      correct: 0
    },
    {
      id: "gkca-q9",
      text: "Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Jupiter", "Mercury"],
      correct: 1
    },
    {
      id: "gkca-q10",
      text: "What is the currency of Japan?",
      options: ["Yen", "Won", "Ringgit", "Peso"],
      correct: 0
    },
    {
      id: "gkca-q11",
      text: "Which country is the largest producer of coffee in the world?",
      options: ["Vietnam", "Colombia", "Brazil", "Ethiopia"],
      correct: 2
    },
    {
      id: "gkca-q12",
      text: "In which year did India gain independence from British rule?",
      options: ["1942", "1947", "1950", "1965"],
      correct: 1
    },
    {
      id: "gkca-q13",
      text: "What is the chemical symbol for gold?",
      options: ["Au", "Ag", "Fe", "Hg"],
      correct: 0
    },
    {
      id: "gkca-q14",
      text: "Which ocean is the largest by surface area?",
      options: ["Atlantic", "Indian", "Arctic", "Pacific"],
      correct: 3
    },
    {
      id: "gkca-q15",
      text: "Who is the author of the book A Brief History of Time?",
      options: ["Richard Dawkins", "Stephen Hawking", "Carl Sagan", "Neil deGrasse Tyson"],
      correct: 1
    },
    {
      id: "gkca-q16",
      text: "Which country had the highest population in the world as of 2024?",
      options: ["China", "India", "USA", "Indonesia"],
      correct: 1
    },
    {
      id: "gkca-q17",
      text: "What is the capital of Canada?",
      options: ["Toronto", "Vancouver", "Montreal", "Ottawa"],
      correct: 3
    },
    {
      id: "gkca-q18",
      text: "Which element is represented by the symbol N?",
      options: ["Neon", "Nitrogen", "Nickel", "Sodium"],
      correct: 1
    },
    {
      id: "gkca-q19",
      text: "Which organization is responsible for international public health?",
      options: ["UNESCO", "IMF", "WHO", "WTO"],
      correct: 2
    },
    {
      id: "gkca-q20",
      text: "Who was the first human to journey into outer space?",
      options: ["Neil Armstrong", "Yuri Gagarin", "Alan Shepard", "Valentina Tereshkova"],
      correct: 1
    },
    {
      id: "gkca-q21",
      text: "Which is the largest state in India by area?",
      options: ["Uttar Pradesh", "Maharashtra", "Rajasthan", "Madhya Pradesh"],
      correct: 2
    },
    {
      id: "gkca-q22",
      text: "Who is known as the Missile Man of India?",
      options: ["Homi J. Bhabha", "Vikram Sarabhai", "A. P. J. Abdul Kalam", "Satish Dhawan"],
      correct: 2
    },
    {
      id: "gkca-q23",
      text: "What is the smallest unit of life?",
      options: ["Organism", "Cell", "Molecule", "Tissue"],
      correct: 1
    },
    {
      id: "gkca-q24",
      text: "Which Indian state is known as the Spice Garden of India?",
      options: ["Kerala", "Assam", "Karnataka", "Tamil Nadu"],
      correct: 0
    },
    {
      id: "gkca-q25",
      text: "Who was the Chief Minister of Assam in 2024?",
      options: ["Tarun Gogoi", "Himanta Biswa Sarma", "Sarbananda Sonowal", "Prafulla Kumar Mahanta"],
      correct: 1
    },
    {
      id: "gkca-q26",
      text: "Which is the official currency used by many European Union member countries?",
      options: ["Euro", "Pound", "Franc", "Lira"],
      correct: 0
    },
    {
      id: "gkca-q27",
      text: "Which country won the FIFA World Cup in 2022?",
      options: ["France", "Brazil", "Argentina", "Germany"],
      correct: 2
    },
    {
      id: "gkca-q28",
      text: "What is the main constituent gas of Earth's atmosphere?",
      options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
      correct: 1
    },
    {
      id: "gkca-q29",
      text: "Who wrote the Indian National Anthem, Jana Gana Mana?",
      options: ["Bankim Chandra Chattopadhyay", "Rabindranath Tagore", "Mahatma Gandhi", "Jawaharlal Nehru"],
      correct: 1
    },
    {
      id: "gkca-q30",
      text: "Which river is generally considered the longest river in India?",
      options: ["Ganga", "Yamuna", "Godavari", "Brahmaputra"],
      correct: 0
    },
    {
      id: "gkca-q31",
      text: "Who was the Secretary-General of the United Nations in 2024?",
      options: ["António Guterres", "Ban Ki-moon", "Kofi Annan", "Boutros Boutros-Ghali"],
      correct: 0
    },
    {
      id: "gkca-q32",
      text: "Which is the largest mammal in the world?",
      options: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
      correct: 1
    },
    {
      id: "gkca-q33",
      text: "Which Indian state had the highest literacy rate according to the 2011 Census?",
      options: ["Kerala", "Tamil Nadu", "Maharashtra", "Punjab"],
      correct: 0
    },
    {
      id: "gkca-q34",
      text: "Which country is the largest producer of rice in the world?",
      options: ["India", "China", "Indonesia", "Bangladesh"],
      correct: 1
    },
    {
      id: "gkca-q35",
      text: "Who was the first President of India?",
      options: ["Dr. Rajendra Prasad", "Dr. S. Radhakrishnan", "Zakir Husain", "V. V. Giri"],
      correct: 0
    },
    {
      id: "gkca-q36",
      text: "What is the capital of Australia?",
      options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
      correct: 2
    },
    {
      id: "gkca-q37",
      text: "Which vitamin is produced in human skin when exposed to sunlight?",
      options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
      correct: 3
    },
    {
      id: "gkca-q38",
      text: "Which organization is responsible for regulating monetary policy in India?",
      options: ["State Bank of India", "Ministry of Finance", "Reserve Bank of India (RBI)", "SEBI"],
      correct: 2
    },
    {
      id: "gkca-q39",
      text: "Who developed the first successful smallpox vaccine?",
      options: ["Louis Pasteur", "Edward Jenner", "Alexander Fleming", "Robert Koch"],
      correct: 1
    },
    {
      id: "gkca-q40",
      text: "Which of the following countries is not a member of the G7?",
      options: ["Canada", "Russia", "Japan", "Italy"],
      correct: 1
    }

  ]
},







{
  id: "t-COI",
  title: "CONSTITUTION OF INDIA Quiz",
  subject: "Indian polity",
  description: "20 multiple-choice questions on the Constitution of India.",
  duration: 8,
  passPct: 60,
  active: true,
  questions: [
    {
      id: "coi-q1",
      text: "When was the Constitution of India adopted?",
      options: ["15 August 1947", "26 November 1949", "26 January 1950", "2 October 1949"],
      correct: 1,
      explanation: "The Constituent Assembly adopted the Constitution on 26 November 1949."
    },
    {
      id: "coi-q2",
      text: "When did the Constitution of India come into force?",
      options: ["15 August 1947", "26 November 1949", "26 January 1950", "1 January 1950"],
      correct: 2,
      explanation: "The Constitution came into force on 26 January 1950."
    },
    {
      id: "coi-q3",
      text: "Who is known as the chief architect of the Indian Constitution?",
      options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Dr. B. R. Ambedkar", "Dr. Rajendra Prasad"],
      correct: 2,
      explanation: "Dr. B. R. Ambedkar chaired the Drafting Committee."
    },
    {
      id: "coi-q4",
      text: "Who was the President of the Constituent Assembly?",
      options: ["Dr. Rajendra Prasad", "Dr. B. R. Ambedkar", "Sardar Vallabhbhai Patel", "Jawaharlal Nehru"],
      correct: 0,
      explanation: "Dr. Rajendra Prasad was the President of the Constituent Assembly."
    },
    {
      id: "coi-q5",
      text: "Which part of the Constitution deals with Fundamental Rights?",
      options: ["Part I", "Part II", "Part III", "Part IV"],
      correct: 2,
      explanation: "Fundamental Rights are included in Part III of the Constitution."
    },
    {
      id: "coi-q6",
      text: "Which Article guarantees equality before the law?",
      options: ["Article 14", "Article 19", "Article 21", "Article 32"],
      correct: 0,
      explanation: "Article 14 guarantees equality before the law and equal protection of the laws."
    },
    {
      id: "coi-q7",
      text: "Which Article deals with the Right to Constitutional Remedies?",
      options: ["Article 14", "Article 21", "Article 32", "Article 44"],
      correct: 2,
      explanation: "Article 32 allows citizens to approach the Supreme Court for enforcement of Fundamental Rights."
    },
    {
      id: "coi-q8",
      text: "Who described Article 32 as the heart and soul of the Constitution?",
      options: ["Mahatma Gandhi", "Dr. B. R. Ambedkar", "Jawaharlal Nehru", "Dr. Rajendra Prasad"],
      correct: 1,
      explanation: "Dr. B. R. Ambedkar described Article 32 as the heart and soul of the Constitution."
    },
    {
      id: "coi-q9",
      text: "Which part of the Constitution contains the Directive Principles of State Policy?",
      options: ["Part II", "Part III", "Part IV", "Part V"],
      correct: 2,
      explanation: "Directive Principles of State Policy are contained in Part IV."
    },
    {
      id: "coi-q10",
      text: "Fundamental Duties were added to the Constitution by which amendment?",
      options: ["42nd Amendment", "44th Amendment", "52nd Amendment", "61st Amendment"],
      correct: 0,
      explanation: "The 42nd Constitutional Amendment Act, 1976 added Fundamental Duties."
    },
    {
      id: "coi-q11",
      text: "How many Fundamental Duties are currently listed in the Indian Constitution?",
      options: ["10", "11", "12", "9"],
      correct: 1,
      explanation: "There are 11 Fundamental Duties under Article 51A."
    },
    {
      id: "coi-q12",
      text: "Which Article deals with the abolition of untouchability?",
      options: ["Article 15", "Article 16", "Article 17", "Article 18"],
      correct: 2,
      explanation: "Article 17 abolishes untouchability and forbids its practice."
    },
    {
      id: "coi-q13",
      text: "What is the minimum age required to become the President of India?",
      options: ["25 years", "30 years", "35 years", "40 years"],
      correct: 2,
      explanation: "A person must be at least 35 years old to become President of India."
    },
    {
      id: "coi-q14",
      text: "Who appoints the Prime Minister of India?",
      options: ["Chief Justice of India", "President of India", "Lok Sabha Speaker", "Governor"],
      correct: 1,
      explanation: "The President appoints the Prime Minister of India."
    },
    {
      id: "coi-q15",
      text: "Which Article deals with the constitutional amendment procedure?",
      options: ["Article 352", "Article 356", "Article 368", "Article 370"],
      correct: 2,
      explanation: "Article 368 provides the procedure for amending the Constitution."
    },
    {
      id: "coi-q16",
      text: "Which is the highest judicial authority in India?",
      options: ["High Court", "District Court", "Supreme Court", "Lok Adalat"],
      correct: 2,
      explanation: "The Supreme Court is the highest court in India."
    },
    {
      id: "coi-q17",
      text: "Which Schedule of the Constitution deals with the allocation of seats in the Rajya Sabha?",
      options: ["Third Schedule", "Fourth Schedule", "Fifth Schedule", "Seventh Schedule"],
      correct: 1,
      explanation: "The Fourth Schedule deals with the allocation of seats in the Council of States (Rajya Sabha)."
    },
    {
      id: "coi-q18",
      text: "How many languages are currently listed in the Eighth Schedule of the Constitution?",
      options: ["18", "20", "22", "24"],
      correct: 2,
      explanation: "The Eighth Schedule recognizes 22 languages."
    },
    {
      id: "coi-q19",
      text: "Which Article provides for the Election Commission of India?",
      options: ["Article 280", "Article 324", "Article 356", "Article 370"],
      correct: 1,
      explanation: "Article 324 provides for the Election Commission of India."
    },
    {
      id: "coi-q20",
      text: "Which words were added to the Preamble by the 42nd Amendment?",
      options: [
        "Justice, Liberty and Equality",
        "Socialist, Secular and Integrity",
        "Democratic and Republic",
        "Sovereign and Democratic"
      ],
      correct: 1,
      explanation: "The 42nd Amendment added the words Socialist, Secular and Integrity to the Preamble."
    }
  ]
},





{
  id: "Padmaawards",
  title: "PADMA AWARDS QUIZ",
  subject: "General Knowledge",
  description: "20 multiple-choice questions about the Padma Awards of India.",
  duration: 10,
  passPct: 60,
  active: true,
  questions: [
    {
      id: "pa-q1",
      text: "In which year were the Padma Awards instituted?",
      options: ["1947", "1950", "1954", "1962"],
      correct: 2,
      explanation: "The Padma Awards were instituted in 1954."
    },
    {
      id: "pa-q2",
      text: "How many categories of Padma Awards are there?",
      options: ["Two", "Three", "Four", "Five"],
      correct: 1,
      explanation: "There are three categories: Padma Vibhushan, Padma Bhushan and Padma Shri."
    },
    {
      id: "pa-q3",
      text: "Which is the highest category among the Padma Awards?",
      options: ["Padma Shri", "Padma Bhushan", "Padma Vibhushan", "Bharat Ratna"],
      correct: 2,
      explanation: "Padma Vibhushan is the highest category among the Padma Awards."
    },
    {
      id: "pa-q4",
      text: "Which is the third-highest civilian award in India?",
      options: ["Padma Shri", "Padma Bhushan", "Padma Vibhushan", "Bharat Ratna"],
      correct: 1,
      explanation: "Padma Bhushan is the third-highest civilian award in India."
    },
    {
      id: "pa-q5",
      text: "Which is the fourth-highest civilian award in India?",
      options: ["Padma Shri", "Padma Bhushan", "Padma Vibhushan", "Bharat Ratna"],
      correct: 0,
      explanation: "Padma Shri is the fourth-highest civilian award in India."
    },
    {
      id: "pa-q6",
      text: "On which occasion are the Padma Awards traditionally announced?",
      options: ["Independence Day", "Republic Day", "Gandhi Jayanti", "Constitution Day"],
      correct: 1,
      explanation: "The Padma Awards are traditionally announced on the occasion of Republic Day."
    },
    {
      id: "pa-q7",
      text: "Who presents the Padma Awards to the recipients?",
      options: ["Prime Minister", "President of India", "Chief Justice of India", "Home Minister"],
      correct: 1,
      explanation: "The President of India presents the Padma Awards at a ceremonial function."
    },
    {
      id: "pa-q8",
      text: "Where are the Padma Awards generally presented?",
      options: ["Parliament House", "India Gate", "Rashtrapati Bhavan", "Red Fort"],
      correct: 2,
      explanation: "The awards are generally presented at Rashtrapati Bhavan."
    },
    {
      id: "pa-q9",
      text: "Which of the following fields is covered by the Padma Awards?",
      options: ["Art", "Literature and Education", "Sports", "All of the above"],
      correct: 3,
      explanation: "The Padma Awards recognize achievements in many fields, including art, education, sports, science and public affairs."
    },
    {
      id: "pa-q10",
      text: "Which award is India's highest civilian honour?",
      options: ["Padma Shri", "Padma Bhushan", "Padma Vibhushan", "Bharat Ratna"],
      correct: 3,
      explanation: "Bharat Ratna is the highest civilian award in India."
    },
    {
      id: "pa-q11",
      text: "Can the Padma Awards be given posthumously?",
      options: ["Yes", "No", "Only Padma Shri", "Only Padma Vibhushan"],
      correct: 0,
      explanation: "Padma Awards may be conferred posthumously."
    },
    {
      id: "pa-q12",
      text: "Which ministry administers the Padma Awards?",
      options: ["Ministry of Culture", "Ministry of Home Affairs", "Ministry of Education", "Ministry of External Affairs"],
      correct: 1,
      explanation: "The Ministry of Home Affairs administers the Padma Awards."
    },
    {
      id: "pa-q13",
      text: "Who heads the Padma Awards Committee?",
      options: ["President of India", "Prime Minister", "Cabinet Secretary", "Home Minister"],
      correct: 2,
      explanation: "The Padma Awards Committee is headed by the Cabinet Secretary."
    },
    {
      id: "pa-q14",
      text: "Which Padma Award recognizes distinguished service of a high order?",
      options: ["Padma Shri", "Padma Bhushan", "Padma Vibhushan", "Bharat Ratna"],
      correct: 1,
      explanation: "Padma Bhushan is awarded for distinguished service of a high order."
    },
       {
      id: "pa-q15",
      text: "Which Padma Award recognizes exceptional and distinguished service?",
      options: ["Padma Shri", "Padma Bhushan", "Padma Vibhushan", "Arjuna Award"],
      correct: 2,
      explanation: "Padma Vibhushan recognizes exceptional and distinguished service."
    },
    {
      id: "pa-q16",
      text: "Which Padma Award recognizes distinguished service in any field?",
      options: ["Padma Shri", "Padma Bhushan", "Padma Vibhushan", "Dronacharya Award"],
      correct: 0,
      explanation: "Padma Shri recognizes distinguished service in various fields."
    },
    {
      id: "pa-q17",
      text: "Can foreign nationals receive Padma Awards?",
      options: ["Yes", "No", "Only citizens of neighbouring countries", "Only diplomats"],
      correct: 0,
      explanation: "Foreign nationals, including non-resident Indians and persons of Indian origin, may receive Padma Awards."
    },
    {
      id: "pa-q18",
      text: "Are Padma Awards considered titles under the Indian Constitution?",
      options: ["Yes", "No", "Only Padma Vibhushan", "Only Padma Shri"],
      correct: 1,
      explanation: "Padma Awards are not titles and cannot be used as prefixes or suffixes to recipients' names."
    },
    {
      id: "pa-q19",
      text: "Which article of the Indian Constitution prohibits the State from conferring titles?",
      options: ["Article 14", "Article 18", "Article 21", "Article 32"],
      correct: 1,
      explanation: "Article 18 of the Constitution deals with the abolition of titles."
    },
    {
      id: "pa-q20",
      text: "Which of the following is true about Padma Award nominations?",
      options: [
        "Only government officials can nominate people",
        "Only state governments can nominate people",
        "Self-nomination is also allowed",
        "Only previous award winners can nominate people"
      ],
      correct: 2,
      explanation: "The Padma Awards nomination process allows self-nominations as well as nominations from others."
    }
  ]
},






  {
    id: "t-mathematics",
    title: "Mathematics Basics",
    subject: "Mathematics",
    description: "Basic mathematics examination.",
    duration: 10,
    passPct: 60,
    active: true,
    questions: [
      {
        id: "math-q1",
        text: "What is 12 × 5?",
        options: ["50", "55", "60", "65"],
        correct: 2,
        explanation: "12 multiplied by 5 equals 60."
      },
      {
        id: "math-q2",
        text: "What is 100 ÷ 4?",
        options: ["20", "25", "30", "40"],
        correct: 1,
        explanation: "100 divided by 4 equals 25."
      },
      {
        id: "math-q3",
        text: "What is the square of 9?",
        options: ["18", "27", "72", "81"],
        correct: 3,
        explanation: "9 multiplied by 9 equals 81."
      }
    ]
  }

];
