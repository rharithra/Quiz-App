import React from 'react';
import { Question, QuizState } from '../types';

interface QuizProps {
  questions: Question[];
  quizState: QuizState;
  onAnswerSelect: (answerIndex: number) => void;
  onNextQuestion: () => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, quizState, onAnswerSelect, onNextQuestion }) => {
  const currentQuestion = questions[quizState.currentQuestionIndex];
  const selectedAnswer = quizState.selectedAnswers[quizState.currentQuestionIndex];
  const isLastQuestion = quizState.currentQuestionIndex === questions.length - 1;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    return ((quizState.currentQuestionIndex + 1) / questions.length) * 100;
  };

  return (
    <div className="container">
      <div className="card">
        {/* Timer */}
        <div className="timer">
          ⏰ Time Remaining: {formatTime(quizState.timeRemaining)}
        </div>

        {/* Progress Bar */}
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${getProgressPercentage()}%` }}
          ></div>
        </div>

        {/* Question Counter */}
        <div style={{ textAlign: 'center', marginBottom: '20px', color: '#666' }}>
          Question {quizState.currentQuestionIndex + 1} of {questions.length}
        </div>

        {/* Score */}
        <div className="score">
          Score: {quizState.score} / {questions.length}
        </div>

        {/* Question */}
        <div className="question">
          {currentQuestion.question}
        </div>

        {/* Options */}
        <div>
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${selectedAnswer === index ? 'selected' : ''}`}
              onClick={() => onAnswerSelect(index)}
              disabled={selectedAnswer !== undefined}
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          {selectedAnswer !== undefined && (
            <button 
              className="btn" 
              onClick={onNextQuestion}
            >
              {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz; 