# 📝 How to Add Questions and Categories

## 🎯 Adding Questions to Existing Categories

### Step 1: Open the Quiz Data File
Open `src/data/quizData.ts` in your code editor.

### Step 2: Add New Questions
Find the section for the category you want to add questions to. For example, to add to "General Knowledge":

```typescript
// Add your new question after the existing ones
{
  id: 51, // Use the next available ID
  question: "Your question here?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  correctAnswer: 0, // Index of correct answer (0-3)
  category: "general", // Must match the category ID
  difficulty: "easy" // "easy", "medium", or "hard"
},
```

### Step 3: Update Question Count
In the `quizCategories` array, update the `questionCount` for that category:

```typescript
{
  id: 'general',
  name: 'General Knowledge',
  description: 'Test your knowledge about various topics',
  questionCount: 15 // Update this number
}
```

## 🆕 Creating a New Category

### Step 1: Add Category Definition
In the `quizCategories` array, add your new category:

```typescript
{
  id: 'movies', // Unique ID for the category
  name: 'Movies & Entertainment',
  description: 'Test your knowledge about films and entertainment',
  questionCount: 10 // Number of questions in this category
}
```

### Step 2: Add Questions for the New Category
Add questions with the matching category ID:

```typescript
{
  id: 61,
  question: "Who directed the movie 'Titanic'?",
  options: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Quentin Tarantino"],
  correctAnswer: 1,
  category: "movies", // Must match the category ID
  difficulty: "medium"
},
```

## 📋 Question Format

Each question must follow this structure:

```typescript
{
  id: number,           // Unique ID (increment from last question)
  question: string,     // The question text
  options: string[],    // Array of 4 answer options
  correctAnswer: number, // Index of correct answer (0-3)
  category: string,     // Category ID (must match quizCategories)
  difficulty: "easy" | "medium" | "hard"
}
```

## 🔧 Important Notes

1. **Unique IDs**: Always use unique IDs for questions (increment from the last question)
2. **Category Matching**: The `category` field must exactly match the `id` in `quizCategories`
3. **Question Count**: Update the `questionCount` in `quizCategories` to match the actual number of questions
4. **Correct Answer Index**: `correctAnswer` should be 0, 1, 2, or 3 (corresponding to the options array)

## 🎮 Example: Adding to Science Category

```typescript
// In quizCategories array
{
  id: 'science',
  name: 'Science & Technology',
  description: 'Explore the world of science and technology',
  questionCount: 15 // Updated from 12 to 15
}

// In questions array
{
  id: 51,
  question: "What is the chemical symbol for carbon?",
  options: ["C", "Ca", "Co", "Cr"],
  correctAnswer: 0,
  category: "science",
  difficulty: "easy"
},
{
  id: 52,
  question: "Which gas makes up about 78% of Earth's atmosphere?",
  options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
  correctAnswer: 2,
  category: "science",
  difficulty: "medium"
}
```

## 🚀 After Making Changes

1. Save the file
2. The app will automatically reload with your new questions
3. Test your new questions by selecting the category

## 📊 Current Categories

- `general` - General Knowledge
- `science` - Science & Technology  
- `history` - History
- `geography` - Geography
- `sports` - Sports & Athletics

You can add any new category by following the steps above! 