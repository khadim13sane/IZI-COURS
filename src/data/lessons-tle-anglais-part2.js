export const LESSONS_TLE_ANGLAIS_PART2 = [
  {
    id: 'tle-ang-13-prefixes-suffixes',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Word Building: Prefixes and Suffixes',
    subtitle: 'Expanding vocabulary and decoding unfamiliar words in Bac texts',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Form antonyms and nuanced meanings using common prefixes (un-, in-/im-, dis-, mis-, re-, over-)',
      'Identify word classes from suffixes (-tion, -ment, -ness, -able, -ful/-less, -ize, -ly)',
      'Apply word formation accurately in Bacclauréat gap-fill tasks'
    ],
    memo: [
      'Prefixes usually change MEANING (happy → unhappy, understand → misunderstand), while suffixes usually change WORD CLASS (create [V] → creation [N] → creative [Adj] → creatively [Adv]).'
    ],
    sections: [
      {
        id: 'sec-tle-ang-13-1',
        title: '1. Essential Prefixes and Suffixes',
        paragraphs: [
          'Knowing word families helps you guess unknown words in reading comprehension and transform base words accurately in grammar exercises.'
        ],
        table: {
          headers: ['Affix', 'Meaning / Class', 'Examples'],
          rows: [
            ['un-, in-/im-/il-/ir-, dis-', 'Negative / opposite', 'unfair, impossible, illegal, irregular, dishonest'],
            ['mis-, over-, under-', 'Wrongly / too much / too little', 'misunderstand, overcrowded, underpaid'],
            ['-tion, -ment, -ness, -ity', 'Noun suffixes', 'education, development, awareness, equality'],
            ['-able/-ible, -ful, -less, -ous', 'Adjective suffixes', 'renewable, hopeful, homeless, dangerous'],
            ['-ize/-ise, -ify, -en', 'Verb suffixes', 'modernize, simplify, strengthen']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-13-1',
        title: 'Exercice 1 : Negative prefixes',
        statement: 'Give the negative forms of: responsible, polite, able, agree.',
        solution: 'irresponsible, impolite, unable, disagree.'
      },
      {
        id: 'ex-tle-ang-13-2',
        title: 'Exercice 2 : Word family',
        statement: 'Transform "employ" to fit: "Youth ___ is a major challenge, so the government supports ___ creation."',
        solution: 'unemployment / employment.'
      },
      {
        id: 'ex-tle-ang-13-3',
        title: 'Exercice 3 : Adjective to verb',
        statement: 'Form verbs from: wide, pure, modern.',
        solution: 'widen, purify, modernize.'
      }
    ],
    quiz: [
      {
        question: 'Which prefix means "wrongly" or "badly"?',
        options: ['re-', 'mis-', 'pre-', 'sub-'],
        correctIndex: 1,
        explanation: 'E.g., mispronounce, mismanage, misunderstand.'
      },
      {
        question: 'Form a noun from the adjective "aware":',
        options: ['awarement', 'awareness', 'awarion', 'awareless'],
        correctIndex: 1,
        explanation: 'Many adjectives form abstract nouns with -ness.'
      },
      {
        question: 'Which negative prefix goes with "legal"?',
        options: ['unlegal', 'inlegal', 'illegal', 'dislegal'],
        correctIndex: 2,
        explanation: 'Before l-, in- assimilates to il- (illegal, illogical).'
      },
      {
        question: 'Complete: "Solar energy is clean and ___ (renew)."',
        options: ['renewment', 'renewable', 'renewless', 'unrenew'],
        correctIndex: 1,
        explanation: 'Renewable = that can be renewed.'
      }
    ],
    lexicon: [
      { term: 'Prefix', definition: 'Letter group added to the beginning of a root word to alter its meaning.' },
      { term: 'Suffix', definition: 'Letter group added to the end of a root word, usually changing its grammatical category.' }
    ]
  },
  {
    id: 'tle-ang-14-prepositions-phrasals',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Prepositions and Phrasal Verbs Consolidation',
    subtitle: 'Key dependent prepositions and B2 phrasal verbs for Terminale',
    duration: '35 min',
    difficulty: 'Moyen',
    objectives: [
      'Consolidate dependent prepositions with verbs, nouns and adjectives',
      'Master essential B2 phrasal verbs (carry out, bring about, come up with, cope with)',
      'Place pronoun objects accurately in separable phrasal verbs'
    ],
    memo: [
      'Remember: succeed IN, insist ON, rely ON, suffer FROM, prevent FROM, accuse OF. With separable phrasal verbs, pronouns go in the middle ("carry it out").'
    ],
    sections: [
      {
        id: 'sec-tle-ang-14-1',
        title: '1. High-Frequency B2 Phrasal Verbs & Prepositions',
        paragraphs: [
          'Academic and essay English frequently uses phrasal verbs to describe social change, research and problem-solving.'
        ],
        table: {
          headers: ['Phrasal Verb', 'Meaning', 'Example'],
          rows: [
            ['bring about', 'cause to happen', 'Education can bring about lasting change.'],
            ['carry out', 'conduct / perform', 'Scientists carried out an experiment.'],
            ['come up with', 'invent / propose (an idea)', 'Students came up with a clever solution.'],
            ['cope with / deal with', 'manage a difficulty', 'Farmers must cope with irregular rains.'],
            ['cut down on', 'reduce consumption of', 'We should cut down on single-use plastics.']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-14-1',
        title: 'Exercice 1 : Dependent prepositions',
        statement: 'Fill in: "She succeeded ___ convincing the jury, though she suffered ___ stage fright."',
        solution: 'in / from.'
      },
      {
        id: 'ex-tle-ang-14-2',
        title: 'Exercice 2 : Phrasal verb substitution',
        statement: 'Replace "reduce" with a 3-word phrasal verb: "Factories must reduce carbon emissions."',
        solution: 'cut down on.'
      },
      {
        id: 'ex-tle-ang-14-3',
        title: 'Exercice 3 : Pronoun placement',
        statement: 'Replace "the survey" with "it": "We will carry out the survey next week."',
        solution: 'We will carry it out next week.'
      }
    ],
    quiz: [
      {
        question: 'Complete: "Heavy rains prevented the villagers ___ reaching the town."',
        options: ['to', 'of', 'from', 'on'],
        correctIndex: 2,
        explanation: '"Prevent someone from + V-ing".'
      },
      {
        question: 'What does "bring about" mean in "Technology has brought about major changes"?',
        options: ['prevented', 'caused / produced', 'postponed', 'cancelled'],
        correctIndex: 1,
        explanation: '"Bring about" means to cause something to happen.'
      },
      {
        question: 'Complete: "We must ___ a practical plan before Friday."',
        options: ['come up with', 'put up with', 'run out of', 'look down on'],
        correctIndex: 0,
        explanation: '"Come up with" = devise or propose an idea/plan.'
      },
      {
        question: 'Choose the right preposition: "Rural communities rely heavily ___ rainfall."',
        options: ['of', 'in', 'on', 'at'],
        correctIndex: 2,
        explanation: '"Rely on" = depend on.'
      }
    ],
    lexicon: [
      { term: 'Phrasal verb', definition: 'Verb + particle combination whose idiomatic meaning differs from the base verb.' },
      { term: 'Collocation', definition: 'Natural pairing of words (e.g., carry out a study, cope with stress).' }
    ]
  },
  {
    id: 'tle-ang-15-trade-professions',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Theme: Trade, Professions and Occupations',
    subtitle: 'Careers, entrepreneurship, fair trade and the changing workplace',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Master vocabulary of careers, skills, entrepreneurship and working conditions',
      'Discuss youth employment, vocational training and informal vs formal jobs',
      'Compare conventional commerce and fair trade'
    ],
    memo: [
      'Key terms: vocational training (formation professionnelle), entrepreneurship, self-employed, fair trade, living wage, brain drain, glass ceiling.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-15-1',
        title: '1. Careers, Entrepreneurship and Fair Trade',
        paragraphs: [
          'Across Senegal and West Africa, rapid population growth makes job creation a top priority. Alongside traditional professions (teaching, medicine, law, civil service), young graduates increasingly turn to entrepreneurship, agribusiness, renewable energy and digital freelancing.',
          'In international trade, Fair Trade guarantees small producers (cocoa, coffee, cotton, mango growers) a fair minimum price and safer working conditions.'
        ],
        table: {
          headers: ['Term', 'Meaning'],
          rows: [
            ['Vocational training', 'Practical training preparing directly for a skilled trade'],
            ['Self-employed / Freelancer', 'Working independently rather than for a single employer'],
            ['Fair trade', 'Ethical trade ensuring fair prices and sustainable conditions for producers'],
            ['Brain drain', 'Emigration of highly skilled professionals abroad']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-15-1',
        title: 'Exercice 1 : Vocabulary match',
        statement: 'Give the English term for: "formation professionnelle" and "travailleur indépendant".',
        solution: 'vocational training / self-employed (or freelancer).'
      },
      {
        id: 'ex-tle-ang-15-2',
        title: 'Exercice 2 : Short essay idea',
        statement: 'State two advantages of vocational training for young people in Senegal.',
        solution: '1) Faster transition into practical jobs (solar installation, mechanics, IT, carpentry); 2) Encourages self-employment and reduces youth unemployment.'
      },
      {
        id: 'ex-tle-ang-15-3',
        title: 'Exercice 3 : Fair trade',
        statement: 'Why is Fair Trade important for rural cooperatives?',
        solution: 'It shields farmers from volatile market prices and funds community projects (schools, wells).'
      }
    ],
    quiz: [
      {
        question: 'What does "self-employed" mean?',
        options: [
          'Unemployed',
          'Working for oneself rather than an employer',
          'Retired',
          'Working only part-time for the state'
        ],
        correctIndex: 1,
        explanation: 'Entrepreneurs and freelancers are self-employed.'
      },
      {
        question: 'The emigration of doctors and engineers from developing nations to richer countries is called :',
        options: ['Fair trade', 'Brain drain', 'Vocational training', 'Outsourcing'],
        correctIndex: 1,
        explanation: '"Brain drain" deprives home countries of vital expertise.'
      },
      {
        question: 'Fair Trade aims primarily to :',
        options: [
          'Lower farmers’ incomes',
          'Ensure fair prices and decent conditions for small-scale producers',
          'Eliminate all exports',
          'Replace agriculture with mining'
        ],
        correctIndex: 1,
        explanation: 'It promotes equitable global trade.'
      },
      {
        question: 'A formal document listing a job applicant’s education and experience is :',
        options: ['A CV / résumé', 'A receipt', 'A passport', 'A prescription'],
        correctIndex: 0,
        explanation: 'Sent alongside a cover letter (lettre de motivation).'
      }
    ],
    lexicon: [
      { term: 'Cover letter', definition: 'Formal letter accompanying a CV to explain motivation and suitability for a job.' },
      { term: 'Living wage', definition: 'Income sufficient to afford a decent standard of living (food, housing, health, education).' }
    ]
  },
  {
    id: 'tle-ang-16-free-time-entertainment',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L',
    title: 'Theme: Free Time and Entertainment',
    subtitle: 'Sports, arts, digital leisure and work-life balance (Série L)',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Discuss the benefits and risks of modern leisure (sports, music, cinema, gaming, social media)',
      'Contrast active cultural/sporting hobbies with passive screen consumption',
      'Express preferences and habits in rich idiomatic English'
    ],
    memo: [
      'Key terms: leisure activities, sedentary lifestyle, screen addiction, live performance, sportsmanship, unwind, binge-watching.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-16-1',
        title: '1. From Traditional Leisure to Digital Entertainment',
        paragraphs: [
          'Leisure is essential to physical and mental health: team sports (football, basketball), traditional wrestling (laamb), reading, theatre and music festivals (like Saint-Louis Jazz) foster social cohesion and creativity.',
          'However, smartphones and streaming platforms have made entertainment instant and individual, raising concerns about sedentary habits and screen addiction among youth.'
        ],
        table: {
          headers: ['Active Leisure', 'Passive / Digital Leisure'],
          rows: [
            ['Sports, dancing, playing kora/guitar, reading, volunteering', 'Binge-watching series, endless scrolling, sedentary gaming'],
            ['Builds fitness, teamwork, creativity', 'Risk of eye strain, sleep loss, social isolation if excessive']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-16-1',
        title: 'Exercice 1 : Vocabulary',
        statement: 'Explain "binge-watching" and "sedentary lifestyle" in simple English.',
        solution: 'Binge-watching = watching many episodes of a series in one sitting. Sedentary lifestyle = spending most of the day sitting with little physical exercise.'
      },
      {
        id: 'ex-tle-ang-16-2',
        title: 'Exercice 2 : Essay argument',
        statement: 'Give two reasons why team sports benefit high school students.',
        solution: 'They relieve exam stress and teach discipline, cooperation and fair play.'
      },
      {
        id: 'ex-tle-ang-16-3',
        title: 'Exercice 3 : Balance',
        statement: 'How can teenagers enjoy digital entertainment responsibly?',
        solution: 'By setting daily screen-time limits, avoiding phones before sleep, and balancing online time with outdoor sports or reading.'
      }
    ],
    quiz: [
      {
        question: 'Which phrase means "to relax after work or stress"?',
        options: ['to burn out', 'to unwind', 'to binge-watch', 'to overwork'],
        correctIndex: 1,
        explanation: '"Unwind" = relax and let go of tension.'
      },
      {
        question: 'A "sedentary lifestyle" increases the risk of :',
        options: ['Better fitness', 'Obesity and cardiovascular disease', 'Team spirit', 'Higher stamina'],
        correctIndex: 1,
        explanation: 'Lack of physical activity harms long-term health.'
      },
      {
        question: 'Respecting rules and opponents in sport is called :',
        options: ['Sportsmanship / fair play', 'Addiction', 'Plagiarism', 'Censorship'],
        correctIndex: 0,
        explanation: 'Sportsmanship values fairness and respect.'
      },
      {
        question: 'Which hobby is an example of active cultural participation?',
        options: [
          'Sleeping all Sunday',
          'Acting in a school drama club',
          'Scrolling feeds for 5 hours',
          'Skipping class'
        ],
        correctIndex: 1,
        explanation: 'Drama clubs develop expression, confidence and teamwork.'
      }
    ],
    lexicon: [
      { term: 'Unwind', definition: 'Relax after a period of work or tension.' },
      { term: 'Couch potato', definition: 'Informal idiom for someone who spends excessive free time sitting and watching TV.' }
    ]
  },
  {
    id: 'tle-ang-17-economy-development',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Theme: Economy and Sustainable Development',
    subtitle: 'Growth, inflation, debt, regional integration and green economy',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Use precise economic English (GDP, inflation, purchasing power, microfinance, foreign investment)',
      'Discuss challenges of African economies (raw material dependency, value addition, youth jobs)',
      'Connect economic growth with environmental sustainability'
    ],
    memo: [
      'Key terms: GDP (Gross Domestic Product), inflation, purchasing power, raw materials, value-added processing, sustainable development, microcredit.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-17-1',
        title: '1. From Raw Exports to Value-Added Growth',
        paragraphs: [
          'Economists distinguish economic growth (rise in GDP) from genuine human development (health, education, decent jobs). Many developing nations seek to move beyond exporting unprocessed raw materials (groundnuts, cocoa, minerals) toward local industrial processing so that value added and skilled jobs stay at home.',
          'Meanwhile, microfinance empowers women and small traders to launch income-generating activities.'
        ],
        table: {
          headers: ['Economic Term', 'Definition'],
          rows: [
            ['Inflation / Purchasing power', 'General rise in prices / what a household’s income can actually buy'],
            ['Value-added processing', 'Transforming raw goods locally (e.g. peanuts into oil) before export'],
            ['Microfinance', 'Small loans and savings services for low-income entrepreneurs'],
            ['Sustainable development', 'Meeting present needs without compromising future generations']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-17-1',
        title: 'Exercice 1 : Translation / Term',
        statement: 'Translate into English: "pouvoir d’achat" and "matières premières".',
        solution: 'purchasing power / raw materials.'
      },
      {
        id: 'ex-tle-ang-17-2',
        title: 'Exercice 2 : Essay argument',
        statement: 'Why is local processing of agricultural products crucial for West African economies?',
        solution: 'It creates industrial jobs, reduces vulnerability to global commodity price swings, and retains higher profits locally.'
      },
      {
        id: 'ex-tle-ang-17-3',
        title: 'Exercice 3 : Microfinance',
        statement: 'How does microcredit support rural women’s cooperatives?',
        solution: 'It provides start-up capital without requiring heavy bank collateral, enabling food processing, gardening or trade.'
      }
    ],
    quiz: [
      {
        question: 'What does GDP stand for?',
        options: [
          'Global Debt Plan',
          'Gross Domestic Product',
          'General Development Policy',
          'Green Digital Project'
        ],
        correctIndex: 1,
        explanation: 'GDP = Produit Intérieur Brut (PIB).'
      },
      {
        question: 'When inflation rises faster than wages, people’s purchasing power :',
        options: ['Doubles', 'Decreases', 'Stays identical', 'Becomes infinite'],
        correctIndex: 1,
        explanation: 'Higher prices mean the same salary buys fewer goods.'
      },
      {
        question: 'Transforming raw cashews or cocoa locally before exporting is an example of :',
        options: ['Value-added processing', 'Brain drain', 'Deforestation', 'Thésaurisation'],
        correctIndex: 0,
        explanation: 'Processing adds economic value and local jobs.'
      },
      {
        question: 'Sustainable development balances three pillars:',
        options: [
          'Economic growth, social equity and environmental protection',
          'Only oil, coal and gas',
          'Only banking and stocks',
          'Imports without exports'
        ],
        correctIndex: 0,
        explanation: 'Economy, society and environment form the three pillars.'
      }
    ],
    lexicon: [
      { term: 'Gross Domestic Product (GDP)', definition: 'Total monetary value of goods and services produced within a country in a year.' },
      { term: 'Commodity', definition: 'Basic raw material or agricultural product traded in bulk (oil, gold, coffee, cotton).' }
    ]
  },
  {
    id: 'tle-ang-18-health-welfare-environment',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Theme: Health, Welfare and Environment',
    subtitle: 'Public health, climate change, renewable energy and eco-citizenship',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Discuss public health issues (prevention, vaccination, clean water, malaria, nutrition)',
      'Explain climate challenges in the Sahel (desertification, coastal erosion, droughts)',
      'Argue for renewable energy, reforestation and waste reduction'
    ],
    memo: [
      'Key terms: life expectancy, prevention, clean water, greenhouse gases, global warming, desertification, coastal erosion, renewable energy.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-18-1',
        title: '1. Public Health and Environmental Threats',
        paragraphs: [
          'Human health and environmental health are deeply linked: access to safe drinking water, sanitation and balanced nutrition prevents waterborne diseases, while air pollution and heatwaves worsen respiratory and cardiovascular illnesses.',
          'In West Africa, climate change intensifies irregular rainfall, desertification in the Sahel and coastal erosion threatening towns like Saint-Louis and Bargny.'
        ],
        table: {
          headers: ['Challenge', 'Concrete Solutions'],
          rows: [
            ['Infectious & chronic diseases', 'Vaccination, mosquito nets, health education, balanced diet'],
            ['Desertification & deforestation', 'Great Green Wall reforestation, drip irrigation, clean cooking'],
            ['Plastic & urban waste', 'Sorting, recycling, banning single-use plastics, eco-citizenship'],
            ['Fossil fuel emissions', 'Solar and wind power (e.g. Taïba Ndiaye), public transit (TER/BRT)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-18-1',
        title: 'Exercice 1 : Vocabulary',
        statement: 'Translate into English: "énergies renouvelables", "effet de serre", "érosion côtière".',
        solution: 'renewable energies / greenhouse effect / coastal erosion.'
      },
      {
        id: 'ex-tle-ang-18-2',
        title: 'Exercice 2 : Prevention',
        statement: 'Explain the proverb: "Prevention is better than cure" in public health.',
        solution: 'Investing in clean water, vaccination, sanitation and nutrition costs less and saves far more lives than treating advanced illnesses.'
      },
      {
        id: 'ex-tle-ang-18-3',
        title: 'Exercice 3 : Sahel climate',
        statement: 'Name two concrete actions against desertification in the Sahel.',
        solution: 'Planting drought-resistant trees (Great Green Wall) and adopting water-saving drip irrigation.'
      }
    ],
    quiz: [
      {
        question: 'Which term describes fertile land turning into desert due to drought and overgrazing?',
        options: ['Urbanization', 'Desertification', 'Vaccination', 'Recycling'],
        correctIndex: 1,
        explanation: 'Desertification threatens Sahelian agriculture and pastoralism.'
      },
      {
        question: 'Gases like CO₂ and methane that trap heat in the atmosphere are called :',
        options: ['Greenhouse gases', 'Noble gases', 'Fertilizers', 'Antibiotics'],
        correctIndex: 0,
        explanation: 'Greenhouse gases drive global warming.'
      },
      {
        question: 'Which energy source is renewable and abundant in Senegal?',
        options: ['Coal', 'Solar energy', 'Natural gas', 'Uranium'],
        correctIndex: 1,
        explanation: 'Senegal receives high year-round sunshine ideal for solar plants.'
      },
      {
        question: 'Access to clean drinking water and sanitation primarily prevents :',
        options: ['Waterborne diseases', 'Traffic jams', 'Literacy', 'Earthquakes'],
        correctIndex: 0,
        explanation: 'Clean water reduces cholera, dysentery and typhoid.'
      }
    ],
    lexicon: [
      { term: 'Carbon footprint', definition: 'Total amount of greenhouse gases generated by an individual, product or activity.' },
      { term: 'Sanitation', definition: 'Systems for safe disposal of sewage and waste to protect public health.' }
    ]
  },
  {
    id: 'tle-ang-19-events-changes',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L',
    title: 'Theme: Events and Social Changes',
    subtitle: 'Urbanization, gender equality, youth activism and shifting values (Série L)',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Analyze major social transformations (urbanization, women’s empowerment, generation gap)',
      'Use cause-and-effect language to describe historical and social change',
      'Discuss civic participation and peaceful social progress'
    ],
    memo: [
      'Key terms: social mobility, gender equality, women’s empowerment, generation gap, rural exodus, grassroots movement, civic engagement.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-19-1',
        title: '1. Drivers of Social Change in Contemporary Africa',
        paragraphs: [
          'Societies evolve continuously under the impact of education, urbanization, migration and digital connectivity. Women’s access to secondary and university education has strengthened women’s empowerment and leadership in business, science and politics.',
          'At the same time, rapid urban growth sometimes widens the generation gap between traditional family expectations and modern individual aspirations.'
        ],
        table: {
          headers: ['Social Trend', 'Positive Impact', 'Challenge'],
          rows: [
            ['Women’s empowerment', 'Higher literacy, economic independence, civic leadership', 'Combating remaining stereotypes and pay gaps'],
            ['Youth civic activism', 'Community clean-ups, voter awareness, tech innovation', 'Need for sustained institutional support'],
            ['Urbanization', 'Access to universities, hospitals, cultural diversity', 'Housing pressure, weakening of rural solidarity']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-19-1',
        title: 'Exercice 1 : Definitions',
        statement: 'Define "generation gap" and "grassroots movement".',
        solution: 'Generation gap = differences in values and habits between younger and older generations. Grassroots movement = collective action initiated by ordinary citizens at local level.'
      },
      {
        id: 'ex-tle-ang-19-2',
        title: 'Exercice 2 : Essay sentence',
        statement: 'Write two sentences showing how girls’ education transforms a community.',
        solution: 'Educating girls improves family health and child nutrition while boosting household income. Moreover, educated women participate actively in civic decision-making.'
      },
      {
        id: 'ex-tle-ang-19-3',
        title: 'Exercice 3 : Rural exodus',
        statement: 'State one push factor and one pull factor of rural-to-urban migration.',
        solution: 'Push: irregular harvests / lack of local jobs. Pull: universities, hospitals and perceived job opportunities in cities.'
      }
    ],
    quiz: [
      {
        question: 'What does "women’s empowerment" mean?',
        options: [
          'Restricting women to unpaid chores',
          'Enabling women to gain control over their lives, education, economy and rights',
          'Excluding men from school',
          'Preventing women from voting'
        ],
        correctIndex: 1,
        explanation: 'Empowerment builds autonomy, equality and representation.'
      },
      {
        question: 'Differences in outlook between parents and teenagers are often called the :',
        options: ['Digital divide', 'Generation gap', 'Glass ceiling', 'Trade deficit'],
        correctIndex: 1,
        explanation: 'Generation gap = fossé des générations.'
      },
      {
        question: 'A "grassroots initiative" is started by :',
        options: [
          'Ordinary local citizens and communities',
          'Foreign armies',
          'Only billionaires',
          'Secret monopolies'
        ],
        correctIndex: 0,
        explanation: 'Grassroots actions grow from the local base upward.'
      },
      {
        question: 'The movement of people from villages to big cities is :',
        options: ['Reforestation', 'Rural exodus / rural-to-urban migration', 'Brainstorming', 'Outsourcing'],
        correctIndex: 1,
        explanation: 'Rural exodus accelerates urban growth.'
      }
    ],
    lexicon: [
      { term: 'Social mobility', definition: 'Ability of individuals or families to move up (or down) the socioeconomic ladder.' },
      { term: 'Advocacy', definition: 'Public support for or recommendation of a particular cause or policy.' }
    ]
  },
  {
    id: 'tle-ang-20-cultural-heritage',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L',
    title: 'Theme: Cultural Heritage and Identity',
    subtitle: 'Oral tradition, UNESCO sites, cultural diversity and globalization (Série L)',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Define tangible and intangible cultural heritage with Senegalese examples',
      'Discuss the tension between globalization and preserving local languages/traditions',
      'Argue for cultural dialogue and heritage preservation'
    ],
    memo: [
      'Key terms: tangible heritage (Gorée Island, Saint-Louis, Stone Circles of Senegambia), intangible heritage (oral tradition, griots, teranga, festivals), cultural identity, standardization.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-20-1',
        title: '1. Preserving Heritage in a Globalized World',
        paragraphs: [
          'Cultural heritage includes tangible monuments (the Island of Gorée, the historic town of Saint-Louis, the Megalithic Stone Circles of Sine-Ngayène) and intangible heritage (oral storytelling, griot music, traditional wrestling, wrestling songs, and Senegalese teranga—hospitality).',
          'While globalization encourages cultural exchange, unchecked standardization threatens minority languages and local crafts unless young generations document and modernize them.'
        ],
        table: {
          headers: ['Heritage Type', 'Examples', 'Preservation Action'],
          rows: [
            ['Tangible (material)', 'Gorée, Saint-Louis, Djoudj Bird Sanctuary, museums', 'Restoration, sustainable tourism, UNESCO protection'],
            ['Intangible (living)', 'Oral epics, kora music, local languages, culinary arts', 'Recording elders, teaching national languages, cultural festivals']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-20-1',
        title: 'Exercice 1 : Tangible vs Intangible',
        statement: 'Classify: Gorée Island, Wolof proverbs, Saint-Louis colonial architecture, sabar drumming.',
        solution: 'Tangible: Gorée Island, Saint-Louis architecture. Intangible: Wolof proverbs, sabar drumming.'
      },
      {
        id: 'ex-tle-ang-20-2',
        title: 'Exercice 2 : Globalization debate',
        statement: 'How can digital technology actually HELP preserve African oral heritage?',
        solution: 'By recording, archiving and sharing elders’ stories, songs and languages worldwide via podcasts, videos and digital libraries.'
      },
      {
        id: 'ex-tle-ang-20-3',
        title: 'Exercice 3 : Teranga',
        statement: 'Explain in English what "teranga" represents in Senegalese culture.',
        solution: 'Teranga embodies generous hospitality, respect for guests, solidarity and peaceful coexistence.'
      }
    ],
    quiz: [
      {
        question: 'Which of the following is an example of INTANGIBLE cultural heritage?',
        options: [
          'A stone monument',
          'Oral storytelling and traditional music',
          'An ancient fortress',
          'A bronze statue'
        ],
        correctIndex: 1,
        explanation: 'Intangible heritage consists of living practices, knowledge, music and languages.'
      },
      {
        question: 'Which Senegalese island is a UNESCO World Heritage site symbolizing the memory of the Atlantic slave trade?',
        options: ['Madagascar', 'Gorée Island', 'Zanzibar', 'Robben Island'],
        correctIndex: 1,
        explanation: 'Gorée Island was inscribed in 1978.'
      },
      {
        question: 'The main risk of cultural globalization for local cultures is :',
        options: [
          'Cultural homogenization / standardization',
          'Too many museums',
          'Excessive language diversity',
          'Higher literacy'
        ],
        correctIndex: 0,
        explanation: 'Global consumer trends can overshadow local traditions and languages.'
      },
      {
        question: 'Preserving cultural heritage matters because it :',
        options: [
          'Prevents all scientific progress',
          'Anchors collective memory, identity and intercultural dialogue',
          'Bans foreign languages',
          'Stops tourism'
        ],
        correctIndex: 1,
        explanation: 'Knowing one’s roots fosters confident openness to the world.'
      }
    ],
    lexicon: [
      { term: 'Intangible heritage', definition: 'Traditions, oral expressions, performing arts and rituals passed down across generations.' },
      { term: 'Standardization', definition: 'Process of making cultures, products or habits uniform across the globe.' }
    ]
  },
  {
    id: 'tle-ang-21-science-technology',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'S',
    title: 'Theme: Science and Technology',
    subtitle: 'Artificial intelligence, biotechnology, space and ethical limits (Série S)',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Master scientific and technological vocabulary (breakthrough, AI, genetic engineering, automation)',
      'Weigh benefits (medicine, agriculture, efficiency) against ethical risks (privacy, job loss, bioethics)',
      'Write balanced argumentative paragraphs for Série S Bac exams'
    ],
    memo: [
      'Key terms: breakthrough, artificial intelligence (AI), automation, genetic engineering, renewable tech, ethical boundaries, double-edged sword.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-21-1',
        title: '1. Innovation as a Double-Edged Sword',
        paragraphs: [
          'Scientific breakthroughs transform medicine (vaccines, telemedicine, medical imaging), agriculture (drought-tolerant crops, precision sensors) and clean energy. However, rapid advances in Artificial Intelligence (AI), robotics and biotechnology raise urgent ethical questions regarding data privacy, algorithmic bias, job automation and genetic editing.'
        ],
        table: {
          headers: ['Field', 'Promise / Benefit', 'Ethical or Social Concern'],
          rows: [
            ['Artificial Intelligence', 'Faster diagnosis, translation, educational tutoring', 'Job displacement, deepfakes, loss of human oversight'],
            ['Biotechnology', 'Disease-resistant crops, targeted therapies', 'Bioethical limits, biodiversity, unequal access'],
            ['Automation / Robotics', 'Eliminates hazardous physical tasks', 'Widening inequality if workers aren’t reskilled']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-21-1',
        title: 'Exercice 1 : Idiom in context',
        statement: 'Explain why Artificial Intelligence is often called a "double-edged sword".',
        solution: 'It brings immense benefits (efficiency, medical diagnosis, learning tools) while simultaneously creating risks (misinformation, privacy loss, job disruption).'
      },
      {
        id: 'ex-tle-ang-21-2',
        title: 'Exercice 2 : Vocabulary',
        statement: 'Translate into English: "percée scientifique" and "respect de la vie privée".',
        solution: 'scientific breakthrough / privacy (or data privacy).'
      },
      {
        id: 'ex-tle-ang-21-3',
        title: 'Exercice 3 : Agriculture tech',
        statement: 'How can technology help smallholder farmers in Africa?',
        solution: 'Satellite weather alerts, mobile market-price apps, solar-powered cold storage and drip irrigation.'
      }
    ],
    quiz: [
      {
        question: 'A sudden, important scientific discovery that removes a major barrier is :',
        options: ['A setback', 'A breakthrough', 'A blackout', 'A bias'],
        correctIndex: 1,
        explanation: 'E.g., a medical breakthrough in vaccine research.'
      },
      {
        question: 'Which concern is most closely linked to Artificial Intelligence and facial recognition?',
        options: ['Soil erosion', 'Data privacy and algorithmic bias', 'Coastal flooding', 'Overfishing'],
        correctIndex: 1,
        explanation: 'AI systems rely on vast personal data and can reproduce human biases.'
      },
      {
        question: '"Telemedicine" allows patients in remote areas to :',
        options: [
          'Consult doctors remotely using digital tools',
          'Avoid all medical treatment',
          'Buy non-medical gadgets',
          'Replace hospitals with cinemas'
        ],
        correctIndex: 0,
        explanation: 'Telemedicine bridges the gap between rural clinics and specialists.'
      },
      {
        question: 'Calling technology a "double-edged sword" means it :',
        options: [
          'Is completely useless',
          'Has both major advantages and serious potential dangers',
          'Only works in laboratories',
          'Is outdated'
        ],
        correctIndex: 1,
        explanation: 'It cuts both ways depending on how humanity regulates and uses it.'
      }
    ],
    lexicon: [
      { term: 'Breakthrough', definition: 'Major advance or discovery in science or technology.' },
      { term: 'Algorithmic bias', definition: 'Systematic unfairness in AI decisions caused by skewed training data.' }
    ]
  },
  {
    id: 'tle-ang-22-information-communication',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Theme: Information and Communication',
    subtitle: 'Press freedom, social media, fake news and digital literacy',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Analyze the role of traditional media and social networks in democracy',
      'Identify mechanisms of misinformation (fake news, clickbait, echo chambers)',
      'Promote fact-checking and responsible digital citizenship'
    ],
    memo: [
      'Key terms: press freedom, reliable source, fake news / misinformation, fact-checking, echo chamber, digital divide, cyberbullying.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-22-1',
        title: '1. Press Freedom vs Misinformation',
        paragraphs: [
          'Independent journalism acts as a watchdog in democratic societies by investigating facts and holding institutions accountable. Meanwhile, social media democratized expression—anyone can publish instantly—but also accelerated the spread of unverified rumours, clickbait and fake news.',
          'Developing media literacy means checking sources, dates, evidence and cross-referencing reports before sharing.'
        ],
        table: {
          headers: ['Digital Risk', 'Healthy Habit (Media Literacy)'],
          rows: [
            ['Fake news & deepfakes', 'Verify the original source, author and independent fact-checkers'],
            ['Echo chambers (filter bubbles)', 'Read diverse, credible viewpoints to avoid polarization'],
            ['Cyberbullying & oversharing', 'Protect personal data, show empathy online, report abuse']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-22-1',
        title: 'Exercice 1 : Fact-checking',
        statement: 'List three quick checks you should perform before sharing a shocking news post on WhatsApp.',
        solution: '1) Check if reputable news outlets report it; 2) Verify the date and original source; 3) Watch for sensationalist/emotional headlines without evidence.'
      },
      {
        id: 'ex-tle-ang-22-2',
        title: 'Exercice 2 : Vocabulary',
        statement: 'Explain "clickbait" and "echo chamber".',
        solution: 'Clickbait = misleadingly sensational headline designed to attract clicks. Echo chamber = online space where algorithms mostly show opinions you already agree with.'
      },
      {
        id: 'ex-tle-ang-22-3',
        title: 'Exercice 3 : Digital divide',
        statement: 'Why is bridging the digital divide important for equal opportunity?',
        solution: 'Because students without reliable internet or devices miss out on online courses, scholarships and civic information.'
      }
    ],
    quiz: [
      {
        question: 'Deliberately false or misleading stories presented as news are called :',
        options: ['Fact-checking', 'Fake news / disinformation', 'Editorials', 'Press freedom'],
        correctIndex: 1,
        explanation: 'Disinformation spreads false claims intentionally.'
      },
      {
        question: 'A "watchdog" role of the press means journalists :',
        options: [
          'Only publish advertisements',
          'Monitor power and expose corruption or abuse on behalf of the public',
          'Censor citizens',
          'Avoid investigating facts'
        ],
        correctIndex: 1,
        explanation: 'A free press protects transparency and accountability.'
      },
      {
        question: 'Which practice demonstrates good media literacy?',
        options: [
          'Forwarding every sensational rumour immediately',
          'Cross-checking a claim against reliable sources before sharing',
          'Believing anonymous screenshots blindly',
          'Ignoring dates on articles'
        ],
        correctIndex: 1,
        explanation: 'Verification stops the viral spread of falsehoods.'
      },
      {
        question: 'Unequal access to affordable high-speed internet and digital tools is the :',
        options: ['Echo chamber', 'Digital divide', 'Clickbait', 'Copyright'],
        correctIndex: 1,
        explanation: 'Digital divide = fracture numérique.'
      }
    ],
    lexicon: [
      { term: 'Fact-checking', definition: 'Process of verifying the factual accuracy of claims and news reports.' },
      { term: 'Media literacy', definition: 'Critical ability to access, analyze, evaluate and create media responsibly.' }
    ]
  },
  {
    id: 'tle-ang-23-education',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L',
    title: 'Theme: Education and Lifelong Learning',
    subtitle: 'Access, quality, girls’ schooling, STEM and civic values (Série L)',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Argue why education is a fundamental right and an investment in human capital',
      'Discuss challenges in education (overcrowded classrooms, dropout rates, relevance to jobs)',
      'Highlight the transformative impact of girls’ education and lifelong learning'
    ],
    memo: [
      'Key terms: literacy rate, compulsory schooling, dropout rate, scholarship, human capital, lifelong learning, equal opportunity.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-23-1',
        title: '1. Education as Emancipation and Development',
        paragraphs: [
          'As Nelson Mandela famously stated, "Education is the most powerful weapon which you can use to change the world." Beyond teaching literacy and numeracy, school fosters critical thinking, tolerance and civic responsibility.',
          'Key priorities include keeping girls in secondary school, reducing dropout rates, adapting curricula to modern STEM and vocational needs, and promoting lifelong learning.'
        ],
        table: {
          headers: ['Educational Issue', 'Proposed Policy / Solution'],
          rows: [
            ['Girls’ school dropout', 'Scholarships, safe transport, community awareness against early marriage'],
            ['Mismatch with job market', 'Integrate STEM, digital literacy, entrepreneurship and internships'],
            ['Overcrowded classes', 'Build classrooms, train and value teachers, hybrid digital resources']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-23-1',
        title: 'Exercice 1 : Vocabulary',
        statement: 'Translate: "taux d’alphabétisation", "bourse d’études", "abandon scolaire".',
        solution: 'literacy rate / scholarship / school dropout.'
      },
      {
        id: 'ex-tle-ang-23-2',
        title: 'Exercice 2 : Essay paragraph',
        statement: 'Write a short paragraph explaining why lifelong learning matters in the 21st century.',
        solution: 'Because technology and job requirements evolve rapidly, workers cannot rely solely on degrees earned at age twenty. Lifelong learning—through workshops, online courses and reading—allows citizens to adapt, innovate and stay active.'
      },
      {
        id: 'ex-tle-ang-23-3',
        title: 'Exercice 3 : Girls’ schooling',
        statement: 'Name two social benefits of keeping girls in high school.',
        solution: 'Lower maternal/infant mortality and higher family income and civic participation.'
      }
    ],
    quiz: [
      {
        question: 'What does "compulsory education" mean?',
        options: [
          'Optional schooling for rich families',
          'Education required by law for children up to a certain age',
          'University research only',
          'Private tutoring at home'
        ],
        correctIndex: 1,
        explanation: 'Compulsory = obligatoire.'
      },
      {
        question: 'Financial aid awarded to a student based on merit or need is :',
        options: ['A dropout', 'A scholarship / grant', 'A curriculum', 'A fine'],
        correctIndex: 1,
        explanation: 'Scholarships help talented students from modest backgrounds continue studying.'
      },
      {
        question: 'The percentage of people aged 15+ who can read and write is the :',
        options: ['Birth rate', 'Literacy rate', 'Inflation rate', 'Dropout rate'],
        correctIndex: 1,
        explanation: 'Literacy = alphabétisation.'
      },
      {
        question: '"Lifelong learning" emphasizes that :',
        options: [
          'Learning stops permanently after the Baccalauréat',
          'People continue acquiring skills and knowledge throughout adulthood',
          'Only children can use libraries',
          'Exams are unnecessary'
        ],
        correctIndex: 1,
        explanation: 'Continuous learning is vital in a fast-changing economy.'
      }
    ],
    lexicon: [
      { term: 'Curriculum', definition: 'Subjects and content taught in a school or educational program.' },
      { term: 'Dropout', definition: 'Student who leaves school or university before completing a course or degree.' }
    ]
  }
];
