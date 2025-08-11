import React, { useState, useEffect } from 'react';
import { QuizState, QuizResult } from './types';
import { questions, quizCategories } from './data/quizData';
import CategorySelector from './components/CategorySelector';
import Quiz from './components/Quiz';
import Results from './components/Results';
import AdminPanel from './components/AdminPanel';
import AdminLogin from './components/AdminLogin';

const App: React.FC = () => {
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestionIndex: 0,
    score: 0,
    selectedAnswers: [],
    timeRemaining: 0,
    isQuizComplete: false,
    category: null
  });

  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [currentQuestions, setCurrentQuestions] = useState(questions);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const startQuiz = (category: string) => {
    const categoryQuestions = questions.filter(q => q.category === category);
    setCurrentQuestions(categoryQuestions);
    setQuizState({
      currentQuestionIndex: 0,
      score: 0,
      selectedAnswers: [],
      timeRemaining: 300, // 5 minutes
      isQuizComplete: false,
      category
    });
  };

  const resetQuiz = () => {
    setQuizState({
      currentQuestionIndex: 0,
      score: 0,
      selectedAnswers: [],
      timeRemaining: 0,
      isQuizComplete: false,
      category: null
    });
    setQuizResult(null);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const newSelectedAnswers = [...quizState.selectedAnswers];
    newSelectedAnswers[quizState.currentQuestionIndex] = answerIndex;
    
    setQuizState(prev => ({
      ...prev,
      selectedAnswers: newSelectedAnswers
    }));
  };

  const handleNextQuestion = () => {
    const currentQuestion = currentQuestions[quizState.currentQuestionIndex];
    const selectedAnswer = quizState.selectedAnswers[quizState.currentQuestionIndex];
    
    let newScore = quizState.score;
    if (selectedAnswer === currentQuestion.correctAnswer) {
      newScore += 1;
    }

    const nextQuestionIndex = quizState.currentQuestionIndex + 1;
    
    if (nextQuestionIndex >= currentQuestions.length) {
      // Quiz completed
      const result: QuizResult = {
        totalQuestions: currentQuestions.length,
        correctAnswers: newScore,
        score: Math.round((newScore / currentQuestions.length) * 100),
        timeTaken: 300 - quizState.timeRemaining,
        category: quizState.category!
      };
      
      setQuizResult(result);
      setQuizState(prev => ({
        ...prev,
        score: newScore,
        isQuizComplete: true
      }));
    } else {
      setQuizState(prev => ({
        ...prev,
        currentQuestionIndex: nextQuestionIndex,
        score: newScore
      }));
    }
  };

  const handleTimeUp = () => {
    const result: QuizResult = {
      totalQuestions: currentQuestions.length,
      correctAnswers: quizState.score,
      score: Math.round((quizState.score / currentQuestions.length) * 100),
      timeTaken: 300,
      category: quizState.category!
    };
    
    setQuizResult(result);
    setQuizState(prev => ({
      ...prev,
      isQuizComplete: true
    }));
  };

  // Timer effect
  useEffect(() => {
    if (quizState.category && !quizState.isQuizComplete && quizState.timeRemaining > 0) {
      const timer = setInterval(() => {
        setQuizState(prev => {
          if (prev.timeRemaining <= 1) {
            handleTimeUp();
            return prev;
          }
          return {
            ...prev,
            timeRemaining: prev.timeRemaining - 1
          };
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [quizState.category, quizState.isQuizComplete, quizState.timeRemaining]);

  if (showAdminLogin) {
    return (
      <AdminLogin
        onLogin={() => {
          setIsAuthenticated(true);
          setShowAdminLogin(false);
          setIsAdminMode(true);
        }}
        onCancel={() => {
          setShowAdminLogin(false);
        }}
      />
    );
  }

  if (isAdminMode && isAuthenticated) {
    return <AdminPanel onBack={() => {
      setIsAdminMode(false);
      setIsAuthenticated(false);
    }} />;
  }

  if (quizResult) {
    return <Results result={quizResult} onRestart={resetQuiz} />;
  }

  if (quizState.category && !quizState.isQuizComplete) {
    return (
      <Quiz
        questions={currentQuestions}
        quizState={quizState}
        onAnswerSelect={handleAnswerSelect}
        onNextQuestion={handleNextQuestion}
      />
    );
  }

  return <CategorySelector categories={quizCategories} onCategorySelect={startQuiz} onAdminMode={() => setShowAdminLogin(true)} />;
};

export default App; 