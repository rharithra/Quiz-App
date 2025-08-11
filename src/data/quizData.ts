import { Question, QuizCategory } from '../types';

export const quizCategories: QuizCategory[] = [
  {
    id: 'general',
    name: 'General Knowledge',
    description: 'Test your knowledge about various topics',
    questionCount: 12
  },
  {
    id: 'science',
    name: 'Science & Technology',
    description: 'Explore the world of science and technology',
    questionCount: 12
  },
  {
    id: 'history',
    name: 'History',
    description: 'Journey through time with historical facts',
    questionCount: 12
  },
  {
    id: 'geography',
    name: 'Geography',
    description: 'Discover the world around us',
    questionCount: 12
  },
  {
    id: 'sports',
    name: 'Sports & Athletics',
    description: 'Test your knowledge about sports and athletes',
    questionCount: 10
  }
];

export const questions: Question[] = [
  // General Knowledge
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2,
    category: "general",
    difficulty: "easy"
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
    category: "general",
    difficulty: "easy"
  },
  {
    id: 3,
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctAnswer: 3,
    category: "general",
    difficulty: "easy"
  },
  {
    id: 4,
    question: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
    correctAnswer: 2,
    category: "general",
    difficulty: "medium"
  },
  {
    id: 5,
    question: "What is the chemical symbol for gold?",
    options: ["Ag", "Au", "Fe", "Cu"],
    correctAnswer: 1,
    category: "general",
    difficulty: "medium"
  },
  {
    id: 6,
    question: "Which year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    correctAnswer: 2,
    category: "general",
    difficulty: "medium"
  },
  {
    id: 7,
    question: "What is the largest mammal in the world?",
    options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
    correctAnswer: 1,
    category: "general",
    difficulty: "easy"
  },
  {
    id: 8,
    question: "Which country is home to the kangaroo?",
    options: ["New Zealand", "South Africa", "Australia", "India"],
    correctAnswer: 2,
    category: "general",
    difficulty: "easy"
  },
  {
    id: 9,
    question: "What is the currency of Japan?",
    options: ["Yuan", "Won", "Yen", "Ringgit"],
    correctAnswer: 2,
    category: "general",
    difficulty: "medium"
  },
  {
    id: 10,
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    correctAnswer: 1,
    category: "general",
    difficulty: "medium"
  },
  {
    id: 11,
    question: "What is the largest organ in the human body?",
    options: ["Heart", "Brain", "Liver", "Skin"],
    correctAnswer: 3,
    category: "general",
    difficulty: "easy"
  },
  {
    id: 12,
    question: "Which country has the most time zones?",
    options: ["United States", "Russia", "France", "China"],
    correctAnswer: 1,
    category: "general",
    difficulty: "hard"
  },

  // Science & Technology
  {
    id: 11,
    question: "What is the hardest natural substance on Earth?",
    options: ["Steel", "Diamond", "Granite", "Iron"],
    correctAnswer: 1,
    category: "science",
    difficulty: "easy"
  },
  {
    id: 12,
    question: "What is the chemical formula for water?",
    options: ["H2O", "CO2", "O2", "N2"],
    correctAnswer: 0,
    category: "science",
    difficulty: "easy"
  },
  {
    id: 13,
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    correctAnswer: 2,
    category: "science",
    difficulty: "easy"
  },
  {
    id: 14,
    question: "What is the speed of light?",
    options: ["299,792 km/s", "199,792 km/s", "399,792 km/s", "499,792 km/s"],
    correctAnswer: 0,
    category: "science",
    difficulty: "medium"
  },
  {
    id: 15,
    question: "Which programming language was created by Guido van Rossum?",
    options: ["Java", "Python", "C++", "JavaScript"],
    correctAnswer: 1,
    category: "science",
    difficulty: "medium"
  },
  {
    id: 16,
    question: "What is the largest organ in the human body?",
    options: ["Heart", "Brain", "Liver", "Skin"],
    correctAnswer: 3,
    category: "science",
    difficulty: "easy"
  },
  {
    id: 17,
    question: "Which planet has the most moons in our solar system?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    correctAnswer: 1,
    category: "science",
    difficulty: "medium"
  },
  {
    id: 18,
    question: "What is the atomic number of carbon?",
    options: ["4", "6", "8", "12"],
    correctAnswer: 1,
    category: "science",
    difficulty: "medium"
  },
  {
    id: 19,
    question: "Which company developed the iPhone?",
    options: ["Samsung", "Apple", "Google", "Microsoft"],
    correctAnswer: 1,
    category: "science",
    difficulty: "easy"
  },
  {
    id: 20,
    question: "What is the study of fossils called?",
    options: ["Archaeology", "Paleontology", "Geology", "Anthropology"],
    correctAnswer: 1,
    category: "science",
    difficulty: "medium"
  },
  {
    id: 21,
    question: "What is the chemical symbol for oxygen?",
    options: ["O", "Ox", "O2", "Ox2"],
    correctAnswer: 0,
    category: "science",
    difficulty: "easy"
  },
  {
    id: 22,
    question: "Which planet is closest to the Sun?",
    options: ["Venus", "Mercury", "Earth", "Mars"],
    correctAnswer: 1,
    category: "science",
    difficulty: "easy"
  },

  // History
  {
    id: 21,
    question: "In which year did Christopher Columbus discover America?",
    options: ["1492", "1493", "1494", "1495"],
    correctAnswer: 0,
    category: "history",
    difficulty: "medium"
  },
  {
    id: 22,
    question: "Who was the first President of the United States?",
    options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
    correctAnswer: 2,
    category: "history",
    difficulty: "easy"
  },
  {
    id: 23,
    question: "Which ancient wonder was located in Alexandria?",
    options: ["Colossus of Rhodes", "Lighthouse of Alexandria", "Temple of Artemis", "Hanging Gardens"],
    correctAnswer: 1,
    category: "history",
    difficulty: "hard"
  },
  {
    id: 24,
    question: "What year did World War I begin?",
    options: ["1914", "1915", "1916", "1917"],
    correctAnswer: 0,
    category: "history",
    difficulty: "medium"
  },
  {
    id: 25,
    question: "Who was the first Emperor of Rome?",
    options: ["Julius Caesar", "Augustus", "Nero", "Caligula"],
    correctAnswer: 1,
    category: "history",
    difficulty: "medium"
  },
  {
    id: 26,
    question: "Which civilization built the pyramids?",
    options: ["Greeks", "Romans", "Egyptians", "Mayans"],
    correctAnswer: 2,
    category: "history",
    difficulty: "easy"
  },
  {
    id: 27,
    question: "What year did the Berlin Wall fall?",
    options: ["1987", "1988", "1989", "1990"],
    correctAnswer: 2,
    category: "history",
    difficulty: "medium"
  },
  {
    id: 28,
    question: "Who was the first woman to win a Nobel Prize?",
    options: ["Marie Curie", "Mother Teresa", "Jane Addams", "Pearl Buck"],
    correctAnswer: 0,
    category: "history",
    difficulty: "medium"
  },
  {
    id: 29,
    question: "Which empire was ruled by Genghis Khan?",
    options: ["Ottoman Empire", "Mongol Empire", "Persian Empire", "Roman Empire"],
    correctAnswer: 1,
    category: "history",
    difficulty: "medium"
  },
  {
    id: 30,
    question: "What year did the Titanic sink?",
    options: ["1910", "1911", "1912", "1913"],
    correctAnswer: 2,
    category: "history",
    difficulty: "medium"
  },

  // Geography
  {
    id: 31,
    question: "What is the largest country in the world by area?",
    options: ["China", "United States", "Canada", "Russia"],
    correctAnswer: 3,
    category: "geography",
    difficulty: "easy"
  },
  {
    id: 32,
    question: "Which mountain range runs through South America?",
    options: ["Rocky Mountains", "Alps", "Andes", "Himalayas"],
    correctAnswer: 2,
    category: "geography",
    difficulty: "medium"
  },
  {
    id: 33,
    question: "What is the capital of Brazil?",
    options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"],
    correctAnswer: 2,
    category: "geography",
    difficulty: "medium"
  },
  {
    id: 34,
    question: "Which desert is the largest in the world?",
    options: ["Sahara", "Arabian", "Gobi", "Antarctic"],
    correctAnswer: 0,
    category: "geography",
    difficulty: "easy"
  },
  {
    id: 35,
    question: "What is the longest river in the world?",
    options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
    correctAnswer: 1,
    category: "geography",
    difficulty: "medium"
  },
  {
    id: 36,
    question: "Which continent is the most populous?",
    options: ["Europe", "Africa", "Asia", "North America"],
    correctAnswer: 2,
    category: "geography",
    difficulty: "easy"
  },
  {
    id: 37,
    question: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
    correctAnswer: 2,
    category: "geography",
    difficulty: "medium"
  },
  {
    id: 38,
    question: "Which country has the most time zones?",
    options: ["United States", "Russia", "France", "China"],
    correctAnswer: 1,
    category: "geography",
    difficulty: "hard"
  },
  {
    id: 39,
    question: "What is the smallest country in the world?",
    options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
    correctAnswer: 2,
    category: "geography",
    difficulty: "medium"
  },
  {
    id: 40,
    question: "Which strait separates Asia from North America?",
    options: ["Bering Strait", "Strait of Gibraltar", "Strait of Malacca", "Strait of Hormuz"],
    correctAnswer: 0,
    category: "geography",
    difficulty: "medium"
  },

  // Sports & Athletics
  {
    id: 41,
    question: "Which country has won the most FIFA World Cups?",
    options: ["Germany", "Argentina", "Brazil", "Italy"],
    correctAnswer: 2,
    category: "sports",
    difficulty: "medium"
  },
  {
    id: 42,
    question: "In which year did the first modern Olympic Games take place?",
    options: ["1896", "1900", "1904", "1908"],
    correctAnswer: 0,
    category: "sports",
    difficulty: "medium"
  },
  {
    id: 43,
    question: "Which sport is known as 'The Beautiful Game'?",
    options: ["Basketball", "Football/Soccer", "Tennis", "Cricket"],
    correctAnswer: 1,
    category: "sports",
    difficulty: "easy"
  },
  {
    id: 44,
    question: "Who holds the record for most Grand Slam tennis titles?",
    options: ["Roger Federer", "Rafael Nadal", "Novak Djokovic", "Serena Williams"],
    correctAnswer: 0,
    category: "sports",
    difficulty: "medium"
  },
  {
    id: 45,
    question: "Which country invented basketball?",
    options: ["Canada", "United States", "England", "France"],
    correctAnswer: 1,
    category: "sports",
    difficulty: "easy"
  },
  {
    id: 46,
    question: "What is the national sport of Japan?",
    options: ["Sumo", "Karate", "Judo", "Baseball"],
    correctAnswer: 0,
    category: "sports",
    difficulty: "medium"
  },
  {
    id: 47,
    question: "Which athlete is known as 'The Greatest'?",
    options: ["Muhammad Ali", "Mike Tyson", "Floyd Mayweather", "Joe Frazier"],
    correctAnswer: 0,
    category: "sports",
    difficulty: "easy"
  },
  {
    id: 48,
    question: "In which year did Usain Bolt set the 100m world record?",
    options: ["2008", "2009", "2010", "2011"],
    correctAnswer: 1,
    category: "sports",
    difficulty: "medium"
  },
  {
    id: 49,
    question: "Which country has won the most Olympic medals in history?",
    options: ["Soviet Union", "United States", "China", "Germany"],
    correctAnswer: 1,
    category: "sports",
    difficulty: "medium"
  },
  {
    id: 50,
    question: "What is the highest score possible in a single game of bowling?",
    options: ["200", "250", "300", "350"],
    correctAnswer: 2,
    category: "sports",
    difficulty: "medium"
  }
]; 