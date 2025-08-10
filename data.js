// Data for LearnlishPlay English Learning Game

// Vocabulary data with different difficulty levels
const vocabularyData = {
    level1: [
        {
            word: "Ambiguous",
            correctDefinition: "Open to more than one interpretation; not clear or decided",
            options: [
                "Open to more than one interpretation; not clear or decided",
                "Showing strong determination or willpower",
                "Relating to or affecting the senses",
                "Extremely surprising or impressive"
            ]
        },
        {
            word: "Benevolent",
            correctDefinition: "Kind, helpful, and generous",
            options: [
                "Kind, helpful, and generous",
                "Showing a lack of courage or confidence",
                "Causing great harm or suffering",
                "Relating to or denoting the faculty of reason"
            ]
        },
        {
            word: "Concise",
            correctDefinition: "Giving a lot of information clearly and in a few words",
            options: [
                "Giving a lot of information clearly and in a few words",
                "Showing a lack of respect; rude",
                "Lasting for a very short time",
                "Careful and methodical"
            ]
        },
        {
            word: "Diligent",
            correctDefinition: "Having or showing care and conscientiousness in one's work or duties",
            options: [
                "Having or showing care and conscientiousness in one's work or duties",
                "Showing a lack of respect for people or things that are generally taken seriously",
                "Feeling or showing suspicion",
                "Showing a lack of courage or confidence"
            ]
        },
        {
            word: "Eloquent",
            correctDefinition: "Fluent or persuasive in speaking or writing",
            options: [
                "Fluent or persuasive in speaking or writing",
                "Lasting for a very short time",
                "Showing strong determination or willpower",
                "Causing great harm or suffering"
            ]
        },
        {
            word: "Frugal",
            correctDefinition: "Economical with money or food; thrifty",
            options: [
                "Economical with money or food; thrifty",
                "Showing a lack of respect; rude",
                "Extremely surprising or impressive",
                "Relating to or affecting the senses"
            ]
        },
        {
            word: "Gregarious",
            correctDefinition: "Fond of company; sociable",
            options: [
                "Fond of company; sociable",
                "Careful and methodical",
                "Showing a lack of courage or confidence",
                "Relating to or denoting the faculty of reason"
            ]
        },
        {
            word: "Hypothetical",
            correctDefinition: "Based on or serving as a hypothesis; supposed",
            options: [
                "Based on or serving as a hypothesis; supposed",
                "Showing a lack of respect for people or things that are generally taken seriously",
                "Causing great harm or suffering",
                "Feeling or showing suspicion"
            ]
        },
        {
            word: "Innovative",
            correctDefinition: "Featuring new methods; advanced and original",
            options: [
                "Featuring new methods; advanced and original",
                "Lasting for a very short time",
                "Showing a lack of respect; rude",
                "Careful and methodical"
            ]
        },
        {
            word: "Jubilant",
            correctDefinition: "Feeling or expressing great happiness and triumph",
            options: [
                "Feeling or expressing great happiness and triumph",
                "Showing strong determination or willpower",
                "Relating to or affecting the senses",
                "Showing a lack of courage or confidence"
            ]
        }
    ],
    level2: [
        {
            word: "Stakeholder",
            correctDefinition: "A person or group with an interest or concern in a business or project",
            options: [
                "A person or group with an interest or concern in a business or project",
                "Someone who manages financial investments",
                "A person who holds property in trust for another",
                "An employee responsible for company assets"
            ]
        },
        {
            word: "Deliverable",
            correctDefinition: "A tangible or intangible product or service produced as a result of a project",
            options: [
                "A tangible or intangible product or service produced as a result of a project",
                "Something that can be shipped or transported",
                "A package that can be delivered",
                "A goal that can be achieved"
            ]
        },
        {
            word: "Synergy",
            correctDefinition: "The interaction of elements that when combined produce a total effect greater than the sum of individual elements",
            options: [
                "The interaction of elements that when combined produce a total effect greater than the sum of individual elements",
                "A strategy for reducing operational costs",
                "The process of combining two companies",
                "A method for improving team communication"
            ]
        },
        {
            word: "Scalability",
            correctDefinition: "The capability of a system or process to handle a growing amount of work",
            options: [
                "The capability of a system or process to handle a growing amount of work",
                "The ability to reduce the size of operations",
                "A measurement system for business growth",
                "The process of weighing business decisions"
            ]
        },
        {
            word: "Leverage",
            correctDefinition: "The use of borrowed capital or influence to increase the potential return of an investment or action",
            options: [
                "The use of borrowed capital or influence to increase the potential return of an investment or action",
                "A tool used to move heavy objects",
                "The process of negotiating better terms",
                "A method for reducing business risk"
            ]
        },
        {
            word: "Bandwidth",
            correctDefinition: "The capacity to take on or process new information, tasks, or projects",
            options: [
                "The capacity to take on or process new information, tasks, or projects",
                "The speed of an internet connection",
                "The range of frequencies used in communication",
                "The amount of data that can be transmitted"
            ]
        },
        {
            word: "Incentivize",
            correctDefinition: "To motivate or encourage someone to do something by offering rewards",
            options: [
                "To motivate or encourage someone to do something by offering rewards",
                "To penalize poor performance",
                "To create a competitive environment",
                "To implement a new payment structure"
            ]
        },
        {
            word: "Streamline",
            correctDefinition: "To make a system, organization, or process more efficient and effective by removing unnecessary elements",
            options: [
                "To make a system, organization, or process more efficient and effective by removing unnecessary elements",
                "To design something with a smooth aerodynamic shape",
                "To simplify a complex problem into manageable parts",
                "To organize resources in a sequential order"
            ]
        },
        {
            word: "ROI",
            correctDefinition: "Return on Investment - a performance measure used to evaluate the efficiency of an investment",
            options: [
                "Return on Investment - a performance measure used to evaluate the efficiency of an investment",
                "Rate of Inflation - a measure of price increases in an economy",
                "Risk of Insolvency - a measure of a company's financial stability",
                "Range of Influence - the scope of a company's market impact"
            ]
        },
        {
            word: "KPI",
            correctDefinition: "Key Performance Indicator - a measurable value that demonstrates how effectively a company is achieving key business objectives",
            options: [
                "Key Performance Indicator - a measurable value that demonstrates how effectively a company is achieving key business objectives",
                "Knowledge Process Integration - combining information systems across departments",
                "Key Project Initiative - a major undertaking that aligns with strategic goals",
                "Knowledge Proficiency Index - a measure of employee expertise"
            ]
        },
        {
            word: "Agile",
            correctDefinition: "A project management approach characterized by short phases of work with frequent reassessment and adaptation",
            options: [
                "A project management approach characterized by short phases of work with frequent reassessment and adaptation",
                "The ability to move quickly and easily in physical space",
                "A software development methodology focused on documentation",
                "A business strategy focused on cost reduction"
            ]
        },
        {
            word: "Impetuous",
            correctDefinition: "Acting or done quickly and without thought or care",
            options: [
                "Acting or done quickly and without thought or care",
                "Preventing success or development; harmful",
                "Showing a lack of courage or confidence",
                "Relating to or denoting the faculty of reason"
            ]
        },
        {
            word: "Paradigm",
            correctDefinition: "A typical example or pattern of something; a model or framework",
            options: [
                "A typical example or pattern of something; a model or framework",
                "A contradictory statement or proposition",
                "A method of logical reasoning",
                "A complex problem requiring innovative solutions"
            ]
        }
    ],
    level3: [
        {
            word: "Abstruse",
            correctDefinition: "Difficult to understand; obscure",
            options: [
                "Difficult to understand; obscure",
                "Preventing success or development; harmful",
                "Relating to or affecting the senses",
                "Showing a lack of respect for people or things that are generally taken seriously"
            ]
        },
        {
            word: "Bellicose",
            correctDefinition: "Demonstrating aggression and willingness to fight",
            options: [
                "Demonstrating aggression and willingness to fight",
                "Showing a lack of courage or confidence",
                "Causing great harm or suffering",
                "Careful and methodical"
            ]
        },
        {
            word: "Circumlocution",
            correctDefinition: "The use of many words where fewer would do, especially in a deliberate attempt to be vague or evasive",
            options: [
                "The use of many words where fewer would do, especially in a deliberate attempt to be vague or evasive",
                "A strong criticism of someone",
                "A long, angry speech expressing disapproval",
                "A situation requiring a choice between equally undesirable alternatives"
            ]
        },
        {
            word: "Deleterious",
            correctDefinition: "Causing harm or damage",
            options: [
                "Causing harm or damage",
                "Showing a lack of respect; rude",
                "Feeling or showing suspicion",
                "Showing strong determination or willpower"
            ]
        },
        {
            word: "Equivocate",
            correctDefinition: "Use ambiguous language so as to conceal the truth or avoid committing oneself",
            options: [
                "Use ambiguous language so as to conceal the truth or avoid committing oneself",
                "Extremely surprising or impressive",
                "Relating to or denoting the faculty of reason",
                "Showing a lack of courage or confidence"
            ]
        },
        {
            word: "Fatuous",
            correctDefinition: "Silly and pointless",
            options: [
                "Silly and pointless",
                "Showing a lack of respect for people or things that are generally taken seriously",
                "Causing great harm or suffering",
                "Fond of company; sociable"
            ]
        },
        {
            word: "Compliance",
            correctDefinition: "The act of conforming to rules, regulations, standards, or requirements",
            options: [
                "The act of conforming to rules, regulations, standards, or requirements",
                "The willingness to agree with others to avoid conflict",
                "The process of implementing security measures",
                "A measure of how well a system meets user expectations"
            ]
        },
        {
            word: "Grandiloquent",
            correctDefinition: "Using high-flown or bombastic language",
            options: [
                "Using high-flown or bombastic language",
                "Careful and methodical",
                "Showing a lack of respect; rude",
                "Feeling or showing suspicion"
            ]
        },
        {
            word: "Harangue",
            correctDefinition: "A lengthy and aggressive speech",
            options: [
                "A lengthy and aggressive speech",
                "A strong criticism of someone",
                "A long, angry speech expressing disapproval",
                "A situation requiring a choice between equally undesirable alternatives"
            ]
        },
        {
            word: "Meticulous",
            correctDefinition: "Showing great attention to detail; very careful and precise",
            options: [
                "Showing great attention to detail; very careful and precise",
                "Excessively concerned with minor details",
                "Careless or negligent in work habits",
                "Rapidly changing or fluctuating"
            ]
        },
        {
            word: "Ubiquitous",
            correctDefinition: "Present, appearing, or found everywhere",
            options: [
                "Present, appearing, or found everywhere",
                "Rare or uncommon in occurrence",
                "Existing only in theory or as an idea",
                "Changing rapidly and unpredictably"
            ]
        }
    ],
    level4: [
        {
            word: "Due Diligence",
            correctDefinition: "A comprehensive appraisal of a business undertaken by a prospective buyer to establish assets and liabilities",
            options: [
                "A comprehensive appraisal of a business undertaken by a prospective buyer to establish assets and liabilities",
                "The legal obligation to meet a standard of reasonable care while performing actions",
                "A systematic review of financial records to identify discrepancies",
                "The process of verifying employee credentials before hiring"
            ]
        },
        {
            word: "Amortization",
            correctDefinition: "The gradual reduction of a debt by regular payments of interest and principal",
            options: [
                "The gradual reduction of a debt by regular payments of interest and principal",
                "The process of writing off an intangible asset's cost over its useful life",
                "A financial strategy to minimize tax liability",
                "The depreciation of physical assets over time"
            ]
        },
        {
            word: "Procurement",
            correctDefinition: "The action of obtaining or acquiring something, especially for business purposes",
            options: [
                "The action of obtaining or acquiring something, especially for business purposes",
                "The process of developing new products for market",
                "The management of existing inventory and supplies",
                "The outsourcing of business operations to third-party vendors"
            ]
        },
        {
            word: "Diversification",
            correctDefinition: "The strategy of investing in a variety of assets to reduce risk exposure",
            options: [
                "The strategy of investing in a variety of assets to reduce risk exposure",
                "The process of expanding a business into new markets or products",
                "The practice of hiring employees from various backgrounds",
                "The distribution of resources across multiple projects"
            ]
        },
        {
            word: "Liquidation",
            correctDefinition: "The process of bringing a business to an end and distributing its assets to claimants",
            options: [
                "The process of bringing a business to an end and distributing its assets to claimants",
                "Converting assets into cash or cash equivalents",
                "The restructuring of a company's debt obligations",
                "The process of dissolving a partnership agreement"
            ]
        },
        {
            word: "Collateral",
            correctDefinition: "Property or other assets that a borrower offers as a way to secure a loan",
            options: [
                "Property or other assets that a borrower offers as a way to secure a loan",
                "Secondary or additional benefits resulting from a business action",
                "Unintended consequences of a business decision",
                "Supporting documentation for financial transactions"
            ]
        },
        {
            word: "Depreciation",
            correctDefinition: "The decrease in value of an asset over time due to use, wear and tear, or obsolescence",
            options: [
                "The decrease in value of an asset over time due to use, wear and tear, or obsolescence",
                "The process of reducing the price of products to increase sales",
                "A reduction in currency value relative to other currencies",
                "The gradual decline in market demand for a product"
            ]
        },
        {
            word: "Arbitrage",
            correctDefinition: "The simultaneous buying and selling of securities, currency, or commodities in different markets to profit from price differences",
            options: [
                "The simultaneous buying and selling of securities, currency, or commodities in different markets to profit from price differences",
                "A legal process for resolving disputes outside of courts",
                "The practice of manipulating market prices for personal gain",
                "A financial strategy involving high-risk investments"
            ]
        },
        {
            word: "Nuance",
            correctDefinition: "A subtle difference in or shade of meaning, expression, or sound",
            options: [
                "A subtle difference in or shade of meaning, expression, or sound",
                "A new or recent development",
                "A small, unimportant detail",
                "An annoying or irritating quality"
            ]
        },
        {
            word: "Pragmatic",
            correctDefinition: "Dealing with things sensibly and realistically in a way that is based on practical considerations",
            options: [
                "Dealing with things sensibly and realistically in a way that is based on practical considerations",
                "Relating to the study of language in use",
                "Overly concerned with rules or details",
                "Focused on theoretical rather than practical considerations"
            ]
        }
    ],
    level5: [
        {
            word: "Fiduciary",
            correctDefinition: "A person who holds a legal or ethical relationship of trust with another party",
            options: [
                "A person who holds a legal or ethical relationship of trust with another party",
                "A financial advisor who works exclusively with high-net-worth clients",
                "A legal document that outlines terms of financial agreements",
                "A banking professional specializing in investment management"
            ]
        },
        {
            word: "Acquisition",
            correctDefinition: "The purchase of one company by another, either through acquiring majority shares or buying assets",
            options: [
                "The purchase of one company by another, either through acquiring majority shares or buying assets",
                "The process of gaining new customers or clients",
                "The collection of resources necessary for business operations",
                "The legal process of obtaining intellectual property rights"
            ]
        },
        {
            word: "Indemnification",
            correctDefinition: "Security or protection against a loss or other financial burden",
            options: [
                "Security or protection against a loss or other financial burden",
                "The process of identifying potential business risks",
                "A legal clause that prevents lawsuits between parties",
                "Financial compensation for damages incurred"
            ]
        },
        {
            word: "Conglomerate",
            correctDefinition: "A corporation consisting of several different companies that operate in diversified fields",
            options: [
                "A corporation consisting of several different companies that operate in diversified fields",
                "A business partnership between two major corporations",
                "A large mass formed by the aggregation of smaller particles",
                "A business structure with centralized management and operations"
            ]
        },
        {
            word: "Debenture",
            correctDefinition: "An unsecured loan certificate issued by a company, backed by general credit rather than specific assets",
            options: [
                "An unsecured loan certificate issued by a company, backed by general credit rather than specific assets",
                "A financial instrument that represents ownership in a corporation",
                "A legal document that transfers property ownership",
                "A type of bond issued by government entities"
            ]
        },
        {
            word: "Divestiture",
            correctDefinition: "The partial or full disposal of a business unit through sale, exchange, closure, or bankruptcy",
            options: [
                "The partial or full disposal of a business unit through sale, exchange, closure, or bankruptcy",
                "The process of reducing investment in a particular market sector",
                "A strategy to minimize financial losses during economic downturns",
                "The legal separation of a company into multiple entities"
            ]
        },
        {
            word: "Extrapolation",
            correctDefinition: "The process of estimating future values based on extending observed trends",
            options: [
                "The process of estimating future values based on extending observed trends",
                "The extraction of key information from complex data sets",
                "A method of financial forecasting using multiple variables",
                "The practice of expanding business operations into new territories"
            ]
        },
        {
            word: "Promissory",
            correctDefinition: "Containing or conveying a promise or assurance, especially regarding financial obligations",
            options: [
                "Containing or conveying a promise or assurance, especially regarding financial obligations",
                "Showing potential for future success or profitability",
                "Relating to promotional activities or marketing",
                "Indicating likelihood of positive financial returns"
            ]
        },
        {
            word: "Securitization",
            correctDefinition: "The process of transforming illiquid assets into securities that can be traded in financial markets",
            options: [
                "The process of transforming illiquid assets into securities that can be traded in financial markets",
                "The implementation of security measures to protect company assets",
                "The legal process of establishing ownership rights",
                "A method of insuring high-risk investments against loss"
            ]
        },
        {
            word: "Underwriting",
            correctDefinition: "The process by which investment bankers raise investment capital from investors on behalf of corporations and governments",
            options: [
                "The process by which investment bankers raise investment capital from investors on behalf of corporations and governments",
                "The practice of insuring against potential business losses",
                "The evaluation of risk for insurance purposes",
                "The process of guaranteeing minimum sales for a product launch"
            ]
        }
    ]
};

// Sentence formation data with different difficulty levels
const sentenceData = {
    level1: [
        {
            prompt: "Form a sentence about daily routine",
            words: ["I", "usually", "wake", "up", "at", "seven", "in", "the", "morning", "."],
            correctSentence: "I usually wake up at seven in the morning."
        },
        {
            prompt: "Form a sentence about hobbies",
            words: ["My", "favorite", "hobby", "is", "reading", "books", "in", "my", "free", "time", "."],
            correctSentence: "My favorite hobby is reading books in my free time."
        },
        {
            prompt: "Form a sentence about food preferences",
            words: ["I", "enjoy", "eating", "Italian", "food", "because", "it", "is", "delicious", "."],
            correctSentence: "I enjoy eating Italian food because it is delicious."
        },
        {
            prompt: "Form a sentence about weekend activities",
            words: ["On", "weekends", ",", "I", "like", "to", "go", "hiking", "with", "my", "friends", "."],
            correctSentence: "On weekends, I like to go hiking with my friends."
        },
        {
            prompt: "Form a sentence about weather",
            words: ["The", "weather", "is", "sunny", "and", "warm", "today", "."],
            correctSentence: "The weather is sunny and warm today."
        },
        {
            prompt: "Form a sentence about transportation",
            words: ["I", "usually", "take", "the", "bus", "to", "work", "every", "morning", "."],
            correctSentence: "I usually take the bus to work every morning."
        },
        {
            prompt: "Form a sentence about learning English",
            words: ["Learning", "English", "is", "important", "for", "my", "career", "development", "."],
            correctSentence: "Learning English is important for my career development."
        },
        {
            prompt: "Form a sentence about future plans",
            words: ["I", "plan", "to", "travel", "to", "Japan", "next", "summer", "."],
            correctSentence: "I plan to travel to Japan next summer."
        }
    ],
    level2: [
        {
            prompt: "Form a sentence about a business meeting",
            words: ["The", "quarterly", "review", "meeting", "will", "be", "held", "in", "the", "conference", "room", "tomorrow", "."],
            correctSentence: "The quarterly review meeting will be held in the conference room tomorrow."
        },
        {
            prompt: "Form a sentence about project management",
            words: ["We", "need", "to", "identify", "the", "key", "deliverables", "before", "finalizing", "the", "project", "timeline", "."],
            correctSentence: "We need to identify the key deliverables before finalizing the project timeline."
        },
        {
            prompt: "Form a sentence with business terminology",
            words: ["The", "stakeholders", "expect", "a", "detailed", "report", "on", "our", "quarterly", "performance", "."],
            correctSentence: "The stakeholders expect a detailed report on our quarterly performance."
        },
        {
            prompt: "Form a sentence about team collaboration",
            words: ["Effective", "communication", "is", "essential", "for", "successful", "team", "collaboration", "."],
            correctSentence: "Effective communication is essential for successful team collaboration."
        },
        {
            prompt: "Form a sentence about business strategy",
            words: ["Our", "company", "is", "implementing", "a", "new", "strategy", "to", "increase", "market", "share", "."],
            correctSentence: "Our company is implementing a new strategy to increase market share."
        },
        {
            prompt: "Form a sentence about professional development",
            words: ["Continuous", "learning", "and", "skill", "development", "are", "crucial", "in", "today's", "competitive", "job", "market", "."],
            correctSentence: "Continuous learning and skill development are crucial in today's competitive job market."
        },
        {
            prompt: "Form a sentence about workplace efficiency",
            words: ["We", "should", "streamline", "our", "processes", "to", "improve", "operational", "efficiency", "."],
            correctSentence: "We should streamline our processes to improve operational efficiency."
        },
        {
            prompt: "Form a sentence about corporate responsibility",
            words: ["The", "company", "has", "launched", "several", "initiatives", "to", "reduce", "its", "environmental", "impact", "."],
            correctSentence: "The company has launched several initiatives to reduce its environmental impact."
        }
    ],
    level3: [
        {
            prompt: "Form a complex sentence with multiple clauses",
            words: ["While", "I", "was", "working", "on", "the", "project", ",", "which", "had", "been", "assigned", "to", "me", "last", "week", ",", "I", "realized", "that", "there", "were", "several", "errors", "in", "the", "initial", "design", "."],
            correctSentence: "While I was working on the project, which had been assigned to me last week, I realized that there were several errors in the initial design."
        },
        {
            prompt: "Form a sentence with inverted conditional",
            words: ["Had", "I", "known", "about", "the", "meeting", "earlier", ",", "I", "would", "have", "prepared", "a", "more", "detailed", "presentation", "."],
            correctSentence: "Had I known about the meeting earlier, I would have prepared a more detailed presentation."
        },
        {
            prompt: "Form a sentence with a subjunctive mood",
            words: ["It", "is", "essential", "that", "every", "student", "submit", "their", "assignment", "before", "the", "deadline", "."],
            correctSentence: "It is essential that every student submit their assignment before the deadline."
        },
        {
            prompt: "Form a sentence with a cleft structure",
            words: ["It", "was", "not", "until", "the", "end", "of", "the", "conference", "that", "the", "CEO", "announced", "the", "company's", "new", "strategic", "direction", "."],
            correctSentence: "It was not until the end of the conference that the CEO announced the company's new strategic direction."
        },
        {
            prompt: "Form a sentence with a participle clause",
            words: ["Having", "finished", "all", "my", "assignments", ",", "I", "decided", "to", "take", "a", "short", "break", "and", "go", "for", "a", "walk", "in", "the", "park", "."],
            correctSentence: "Having finished all my assignments, I decided to take a short break and go for a walk in the park."
        },
        {
            prompt: "Form a sentence with a complex noun phrase",
            words: ["The", "innovative", "approach", "to", "problem-solving", "that", "was", "introduced", "by", "the", "new", "management", "team", "has", "significantly", "improved", "our", "company's", "performance", "."],
            correctSentence: "The innovative approach to problem-solving that was introduced by the new management team has significantly improved our company's performance."
        },
        {
            prompt: "Form a sentence with mixed conditionals",
            words: ["If", "I", "had", "studied", "harder", "in", "school", ",", "I", "would", "be", "in", "a", "better", "position", "now", "."],
            correctSentence: "If I had studied harder in school, I would be in a better position now."
        },
        {
            prompt: "Form a sentence with emphatic inversion",
            words: ["Never", "before", "have", "I", "seen", "such", "an", "impressive", "display", "of", "talent", "and", "creativity", "."],
            correctSentence: "Never before have I seen such an impressive display of talent and creativity."
        }
    ],
    level4: [
        {
            prompt: "Form a sentence with a reduced relative clause",
            words: ["The", "research", "paper", "published", "in", "the", "journal", "last", "month", "has", "received", "significant", "attention", "from", "the", "scientific", "community", "."],
            correctSentence: "The research paper published in the journal last month has received significant attention from the scientific community."
        },
        {
            prompt: "Form a sentence with a nominalized verb phrase",
            words: ["The", "rapid", "development", "of", "artificial", "intelligence", "has", "raised", "important", "ethical", "questions", "about", "its", "future", "applications", "."],
            correctSentence: "The rapid development of artificial intelligence has raised important ethical questions about its future applications."
        },
        {
            prompt: "Form a sentence with a fronted adverbial",
            words: ["Despite", "the", "numerous", "challenges", "faced", "during", "the", "project", ",", "the", "team", "managed", "to", "deliver", "exceptional", "results", "."],
            correctSentence: "Despite the numerous challenges faced during the project, the team managed to deliver exceptional results."
        },
        {
            prompt: "Form a sentence with a complex adjectival phrase",
            words: ["The", "remarkably", "well-preserved", "artifacts", "discovered", "at", "the", "archaeological", "site", "provide", "valuable", "insights", "into", "ancient", "civilizations", "."],
            correctSentence: "The remarkably well-preserved artifacts discovered at the archaeological site provide valuable insights into ancient civilizations."
        },
        {
            prompt: "Form a sentence with a passive infinitive",
            words: ["The", "new", "policy", "is", "expected", "to", "be", "implemented", "across", "all", "departments", "by", "the", "end", "of", "the", "fiscal", "year", "."],
            correctSentence: "The new policy is expected to be implemented across all departments by the end of the fiscal year."
        },
        {
            prompt: "Form a sentence with a complex prepositional phrase",
            words: ["In", "light", "of", "the", "recent", "developments", "in", "the", "global", "market", ",", "the", "company", "has", "decided", "to", "revise", "its", "strategic", "plan", "."],
            correctSentence: "In light of the recent developments in the global market, the company has decided to revise its strategic plan."
        },
        {
            prompt: "Form a sentence with a non-finite clause",
            words: ["Hoping", "to", "expand", "their", "market", "share", ",", "the", "executives", "invested", "heavily", "in", "research", "and", "development", "."],
            correctSentence: "Hoping to expand their market share, the executives invested heavily in research and development."
        },
        {
            prompt: "Form a sentence with a complex adverbial clause",
            words: ["As", "soon", "as", "the", "quarterly", "financial", "reports", "were", "released", ",", "the", "analysts", "began", "preparing", "their", "recommendations", "for", "investors", "."],
            correctSentence: "As soon as the quarterly financial reports were released, the analysts began preparing their recommendations for investors."
        }
    ],
    level5: [
        {
            prompt: "Form a sentence with multiple subordinate clauses",
            words: ["Although", "the", "evidence", "that", "was", "presented", "during", "the", "trial", "seemed", "convincing", ",", "the", "jury", "remained", "skeptical", "about", "whether", "it", "was", "sufficient", "to", "prove", "guilt", "beyond", "reasonable", "doubt", "."],
            correctSentence: "Although the evidence that was presented during the trial seemed convincing, the jury remained skeptical about whether it was sufficient to prove guilt beyond reasonable doubt."
        },
        {
            prompt: "Form a sentence with a complex noun phrase and post-modification",
            words: ["The", "intricate", "network", "of", "relationships", "between", "multinational", "corporations", "operating", "in", "emerging", "markets", "has", "become", "a", "subject", "of", "intense", "scrutiny", "by", "economic", "analysts", "worldwide", "."],
            correctSentence: "The intricate network of relationships between multinational corporations operating in emerging markets has become a subject of intense scrutiny by economic analysts worldwide."
        },
        {
            prompt: "Form a sentence with a subjunctive in a that-clause",
            words: ["It", "is", "imperative", "that", "the", "board", "of", "directors", "reconsider", "its", "position", "on", "the", "proposed", "merger", "before", "the", "shareholders'", "meeting", "next", "month", "."],
            correctSentence: "It is imperative that the board of directors reconsider its position on the proposed merger before the shareholders' meeting next month."
        },
        {
            prompt: "Form a sentence with a complex perfect aspect",
            words: ["By", "the", "time", "the", "new", "regulations", "come", "into", "effect", "next", "year", ",", "most", "companies", "will", "have", "been", "preparing", "for", "the", "changes", "for", "at", "least", "eighteen", "months", "."],
            correctSentence: "By the time the new regulations come into effect next year, most companies will have been preparing for the changes for at least eighteen months."
        },
        {
            prompt: "Form a sentence with a complex passive construction",
            words: ["The", "revolutionary", "new", "treatment", "protocol", ",", "which", "had", "been", "being", "developed", "in", "secret", "for", "over", "a", "decade", ",", "was", "finally", "unveiled", "at", "the", "international", "medical", "conference", "."],
            correctSentence: "The revolutionary new treatment protocol, which had been being developed in secret for over a decade, was finally unveiled at the international medical conference."
        },
        {
            prompt: "Form a sentence with a complex conditional structure",
            words: ["Had", "the", "economic", "indicators", "been", "correctly", "interpreted", "when", "they", "first", "appeared", ",", "the", "financial", "crisis", "might", "have", "been", "mitigated", ",", "if", "not", "entirely", "prevented", "."],
            correctSentence: "Had the economic indicators been correctly interpreted when they first appeared, the financial crisis might have been mitigated, if not entirely prevented."
        },
        {
            prompt: "Form a sentence with a complex parenthetical element",
            words: ["The", "CEO's", "vision", "for", "the", "company", ",", "ambitious", "and", "forward-thinking", "though", "it", "undoubtedly", "is", ",", "fails", "to", "address", "several", "critical", "challenges", "facing", "the", "industry", "today", "."],
            correctSentence: "The CEO's vision for the company, ambitious and forward-thinking though it undoubtedly is, fails to address several critical challenges facing the industry today."
        },
        {
            prompt: "Form a sentence with a complex rhetorical structure",
            words: ["Not", "only", "did", "the", "research", "team", "identify", "the", "underlying", "cause", "of", "the", "phenomenon", ",", "but", "they", "also", "developed", "an", "innovative", "methodology", "for", "predicting", "its", "occurrence", "in", "diverse", "environments", "."],
            correctSentence: "Not only did the research team identify the underlying cause of the phenomenon, but they also developed an innovative methodology for predicting its occurrence in diverse environments."
        }
    ]
};