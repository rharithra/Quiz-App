import React, { useState } from 'react';
import { Question, QuizCategory } from '../types';
import { questions, quizCategories } from '../data/quizData';

interface AdminPanelProps {
  onBack: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'questions' | 'categories'>('questions');
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [editingCategory, setEditingCategory] = useState<QuizCategory | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);

  const [localQuestions, setLocalQuestions] = useState<Question[]>(questions);
  const [localCategories, setLocalCategories] = useState<QuizCategory[]>(quizCategories);

  const [newQuestion, setNewQuestion] = useState({
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    category: 'general',
    difficulty: 'easy' as 'easy' | 'medium' | 'hard'
  });

  const [newCategory, setNewCategory] = useState({
    id: '',
    name: '',
    description: '',
    questionCount: 0
  });

  const handleAddQuestion = () => {
    const question: Question = {
      id: Math.max(...localQuestions.map(q => q.id)) + 1,
      ...newQuestion
    };
    setLocalQuestions([...localQuestions, question]);
    setNewQuestion({
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      category: 'general',
      difficulty: 'easy' as 'easy' | 'medium' | 'hard'
    });
    setShowAddForm(false);
  };

  const handleAddCategory = () => {
    const category: QuizCategory = {
      ...newCategory,
      questionCount: localQuestions.filter(q => q.category === newCategory.id).length
    };
    setLocalCategories([...localCategories, category]);
    setNewCategory({
      id: '',
      name: '',
      description: '',
      questionCount: 0
    });
    setShowCategoryForm(false);
  };

  const handleEditQuestion = (question: Question) => {
    setEditingQuestion(question);
    setNewQuestion({
      question: question.question,
      options: [...question.options],
      correctAnswer: question.correctAnswer,
      category: question.category,
      difficulty: question.difficulty as 'easy' | 'medium' | 'hard'
    });
    setShowAddForm(true);
  };

  const handleUpdateQuestion = () => {
    if (!editingQuestion) return;
    
    const updatedQuestion: Question = {
      ...editingQuestion,
      ...newQuestion
    };
    
    setLocalQuestions(localQuestions.map(q => 
      q.id === editingQuestion.id ? updatedQuestion : q
    ));
    
    setEditingQuestion(null);
    setNewQuestion({
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      category: 'general',
      difficulty: 'easy' as 'easy' | 'medium' | 'hard'
    });
    setShowAddForm(false);
  };

  const handleDeleteQuestion = (id: number) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      setLocalQuestions(localQuestions.filter(q => q.id !== id));
    }
  };

  const handleDeleteCategory = (id: string) => {
    if (window.confirm('Are you sure you want to delete this category? This will also delete all questions in this category.')) {
      setLocalQuestions(localQuestions.filter(q => q.category !== id));
      setLocalCategories(localCategories.filter(c => c.id !== id));
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1 style={{ color: '#667eea' }}>🔧 Admin Panel</h1>
          <button className="btn btn-secondary" onClick={onBack}>
            ← Back to Quiz
          </button>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', marginBottom: '30px', borderBottom: '2px solid #e9ecef' }}>
          <button
            className={`btn ${activeTab === 'questions' ? '' : 'btn-secondary'}`}
            style={{ margin: '0 10px 0 0', borderRadius: '10px 10px 0 0' }}
            onClick={() => setActiveTab('questions')}
          >
            📝 Questions
          </button>
          <button
            className={`btn ${activeTab === 'categories' ? '' : 'btn-secondary'}`}
            style={{ margin: '0 10px 0 0', borderRadius: '10px 10px 0 0' }}
            onClick={() => setActiveTab('categories')}
          >
            📂 Categories
          </button>
        </div>

        {activeTab === 'questions' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>Manage Questions ({localQuestions.length} total)</h3>
              <button 
                className="btn" 
                onClick={() => {
                  setShowAddForm(true);
                  setEditingQuestion(null);
                  setNewQuestion({
                    question: '',
                    options: ['', '', '', ''],
                    correctAnswer: 0,
                    category: 'general',
                    difficulty: 'easy'
                  });
                }}
              >
                ➕ Add Question
              </button>
            </div>

            {showAddForm && (
              <div style={{ 
                background: '#f8f9fa', 
                padding: '20px', 
                borderRadius: '10px', 
                marginBottom: '20px' 
              }}>
                <h4>{editingQuestion ? 'Edit Question' : 'Add New Question'}</h4>
                
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                    Question:
                  </label>
                  <textarea
                    value={newQuestion.question}
                    onChange={(e) => setNewQuestion({...newQuestion, question: e.target.value})}
                    style={{ 
                      width: '100%', 
                      padding: '10px', 
                      borderRadius: '5px', 
                      border: '1px solid #ddd',
                      minHeight: '80px'
                    }}
                    placeholder="Enter your question here..."
                  />
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                    Options:
                  </label>
                  {newQuestion.options.map((option, index) => (
                    <input
                      key={index}
                      type="text"
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...newQuestion.options];
                        newOptions[index] = e.target.value;
                        setNewQuestion({...newQuestion, options: newOptions});
                      }}
                      style={{ 
                        width: '100%', 
                        padding: '10px', 
                        borderRadius: '5px', 
                        border: '1px solid #ddd',
                        marginBottom: '5px'
                      }}
                      placeholder={`Option ${index + 1}`}
                    />
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '20px', marginBottom: '15px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                      Correct Answer:
                    </label>
                    <select
                      value={newQuestion.correctAnswer}
                      onChange={(e) => setNewQuestion({...newQuestion, correctAnswer: parseInt(e.target.value)})}
                      style={{ 
                        padding: '10px', 
                        borderRadius: '5px', 
                        border: '1px solid #ddd',
                        width: '150px'
                      }}
                    >
                      {newQuestion.options.map((option, index) => (
                        <option key={index} value={index}>
                          Option {index + 1}: {option || 'Empty'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                      Category:
                    </label>
                    <select
                      value={newQuestion.category}
                      onChange={(e) => setNewQuestion({...newQuestion, category: e.target.value})}
                      style={{ 
                        padding: '10px', 
                        borderRadius: '5px', 
                        border: '1px solid #ddd',
                        width: '150px'
                      }}
                    >
                      {localCategories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                      Difficulty:
                    </label>
                    <select
                      value={newQuestion.difficulty}
                      onChange={(e) => setNewQuestion({...newQuestion, difficulty: e.target.value as any})}
                      style={{ 
                        padding: '10px', 
                        borderRadius: '5px', 
                        border: '1px solid #ddd',
                        width: '150px'
                      }}
                    >
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    className="btn" 
                    onClick={editingQuestion ? handleUpdateQuestion : handleAddQuestion}
                    disabled={!newQuestion.question || newQuestion.options.some(opt => !opt)}
                  >
                    {editingQuestion ? 'Update Question' : 'Add Question'}
                  </button>
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingQuestion(null);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {localQuestions.map((question) => (
                <div key={question.id} style={{ 
                  border: '1px solid #e9ecef', 
                  borderRadius: '10px', 
                  padding: '15px', 
                  marginBottom: '10px',
                  background: 'white'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ marginBottom: '10px' }}>{question.question}</h4>
                      <div style={{ marginBottom: '10px' }}>
                        {question.options.map((option, index) => (
                          <div key={index} style={{ 
                            color: index === question.correctAnswer ? '#28a745' : '#666',
                            fontWeight: index === question.correctAnswer ? 'bold' : 'normal'
                          }}>
                            {String.fromCharCode(65 + index)}. {option}
                          </div>
                        ))}
                      </div>
                      <div style={{ fontSize: '14px', color: '#666' }}>
                        Category: {localCategories.find(c => c.id === question.category)?.name} | 
                        Difficulty: {question.difficulty} | 
                        ID: {question.id}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '5px' }}>
                      <button 
                        className="btn btn-secondary" 
                        style={{ padding: '5px 10px', fontSize: '12px' }}
                        onClick={() => handleEditQuestion(question)}
                      >
                        ✏️ Edit
                      </button>
                      <button 
                        className="btn" 
                        style={{ 
                          padding: '5px 10px', 
                          fontSize: '12px',
                          background: '#dc3545'
                        }}
                        onClick={() => handleDeleteQuestion(question.id)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>Manage Categories ({localCategories.length} total)</h3>
              <button 
                className="btn" 
                onClick={() => {
                  setShowCategoryForm(true);
                  setEditingCategory(null);
                  setNewCategory({
                    id: '',
                    name: '',
                    description: '',
                    questionCount: 0
                  });
                }}
              >
                ➕ Add Category
              </button>
            </div>

            {showCategoryForm && (
              <div style={{ 
                background: '#f8f9fa', 
                padding: '20px', 
                borderRadius: '10px', 
                marginBottom: '20px' 
              }}>
                <h4>{editingCategory ? 'Edit Category' : 'Add New Category'}</h4>
                
                <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                      Category ID:
                    </label>
                    <input
                      type="text"
                      value={newCategory.id}
                      onChange={(e) => setNewCategory({...newCategory, id: e.target.value})}
                      style={{ 
                        width: '100%', 
                        padding: '10px', 
                        borderRadius: '5px', 
                        border: '1px solid #ddd'
                      }}
                      placeholder="e.g., movies, music, etc."
                    />
                  </div>
                  <div style={{ flex: 2 }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                      Category Name:
                    </label>
                    <input
                      type="text"
                      value={newCategory.name}
                      onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                      style={{ 
                        width: '100%', 
                        padding: '10px', 
                        borderRadius: '5px', 
                        border: '1px solid #ddd'
                      }}
                      placeholder="e.g., Movies & Entertainment"
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                    Description:
                  </label>
                  <textarea
                    value={newCategory.description}
                    onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
                    style={{ 
                      width: '100%', 
                      padding: '10px', 
                      borderRadius: '5px', 
                      border: '1px solid #ddd',
                      minHeight: '60px'
                    }}
                    placeholder="Brief description of the category..."
                  />
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    className="btn" 
                    onClick={handleAddCategory}
                    disabled={!newCategory.id || !newCategory.name || !newCategory.description}
                  >
                    Add Category
                  </button>
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => setShowCategoryForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div>
              {localCategories.map((category) => (
                <div key={category.id} style={{ 
                  border: '1px solid #e9ecef', 
                  borderRadius: '10px', 
                  padding: '15px', 
                  marginBottom: '10px',
                  background: 'white'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ marginBottom: '5px' }}>{category.name}</h4>
                      <p style={{ color: '#666', marginBottom: '5px' }}>{category.description}</p>
                      <div style={{ fontSize: '14px', color: '#667eea' }}>
                        ID: {category.id} | Questions: {localQuestions.filter(q => q.category === category.id).length}
                      </div>
                    </div>
                    <button 
                      className="btn" 
                      style={{ 
                        padding: '5px 10px', 
                        fontSize: '12px',
                        background: '#dc3545'
                      }}
                      onClick={() => handleDeleteCategory(category.id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel; 