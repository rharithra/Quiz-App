import React from 'react';
import { QuizCategory } from '../types';

interface CategorySelectorProps {
  categories: QuizCategory[];
  onCategorySelect: (categoryId: string) => void;
  onAdminMode: () => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ categories, onCategorySelect, onAdminMode }) => {
  return (
    <div className="container">
      <div className="card">
        <h1 style={{ textAlign: 'center', color: '#667eea', marginBottom: '30px' }}>
          🎯 Quiz App
        </h1>
        <p style={{ textAlign: 'center', fontSize: '18px', marginBottom: '20px', color: '#666' }}>
          Choose a category to start your quiz adventure!
        </p>
        
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <button 
            className="btn btn-secondary" 
            onClick={onAdminMode}
            style={{ fontSize: '14px', padding: '10px 20px' }}
          >
            🔧 Admin Panel
          </button>
        </div>
        
        <div className="category-selector">
          {categories.map((category) => (
            <div
              key={category.id}
              className="category-card"
              onClick={() => onCategorySelect(category.id)}
            >
              <h3>{category.name}</h3>
              <p style={{ color: '#666', marginBottom: '15px' }}>
                {category.description}
              </p>
              <span style={{ 
                background: '#667eea', 
                color: 'white', 
                padding: '5px 15px', 
                borderRadius: '15px',
                fontSize: '14px'
              }}>
                {category.questionCount} questions
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySelector; 