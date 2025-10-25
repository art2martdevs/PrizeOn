import React, { useState, useEffect } from 'react';
import { Contest, Question } from '../types';
import { getFilterQuestion } from '../data/questions';

interface FilterQuestionProps {
  contest: Contest;
  onContinue: () => void;
}

const FilterQuestion: React.FC<FilterQuestionProps> = ({ contest, onContinue }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showError, setShowError] = useState(false);
  const [filterQuestion, setFilterQuestion] = useState<Question | null>(null);

  useEffect(() => {
    // Cargar pregunta filtro del concurso
    const question = getFilterQuestion(contest.id);
    if (question) {
      setFilterQuestion(question);
    }
  }, [contest.id]);

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
    setShowError(false);
  };

  const handleContinue = () => {
    if (!selectedAnswer) {
      setShowError(true);
      return;
    }

    if (!filterQuestion) {
      console.error('No se pudo cargar la pregunta filtro');
      return;
    }

    if (selectedAnswer === filterQuestion.correctAnswer) {
      // Respuesta correcta, continuar al quiz
      onContinue();
    } else {
      // Respuesta incorrecta, mostrar mensaje
      alert(`Respuesta incorrecta. La respuesta correcta es: ${filterQuestion.correctAnswer}\n\n${filterQuestion.explanation}`);
      setSelectedAnswer(null);
    }
  };

  if (!filterQuestion) {
    return (
      <div className="loading-container">
        <div className="spinner-large"></div>
        <p>Cargando pregunta...</p>
      </div>
    );
  }

  return (
    <div className="filter-question-container">
      <div className="filter-question-header">
        <h2>Pregunta de Clasificación</h2>
        <p className="filter-question-subtitle">
          Responde correctamente para participar en: <strong>{contest.name}</strong>
        </p>
      </div>

      <div className="filter-question-card">
        <div className="question-badge">
          <span className="badge-icon">🎯</span>
          <span className="badge-text">Pregunta Filtro</span>
        </div>

        <h3 className="filter-question-text">{filterQuestion.question}</h3>

        <div className="filter-options">
          {filterQuestion.options.map((option, index) => (
            <button
              key={index}
              className={`filter-option ${selectedAnswer === option ? 'selected' : ''}`}
              onClick={() => handleAnswerSelect(option)}
            >
              <span className="option-letter">{String.fromCharCode(65 + index)}</span>
              <span className="option-text">{option}</span>
              {selectedAnswer === option && (
                <span className="option-check">✓</span>
              )}
            </button>
          ))}
        </div>

        {showError && (
          <div className="filter-error">
            <span className="error-icon">⚠️</span>
            Por favor selecciona una respuesta
          </div>
        )}

        <div className="filter-info">
          <p className="info-text">
            💡 Esta pregunta verifica tu conocimiento básico sobre el tema
          </p>
        </div>
      </div>

      <div className="filter-actions">
        <button 
          className="btn-primary btn-large"
          onClick={handleContinue}
          disabled={!selectedAnswer}
        >
          Continuar al Quiz
        </button>
      </div>

      <div className="contest-info-footer">
        <div className="info-item">
          <span className="info-label">Premio:</span>
          <span className="info-value">{contest.prize} WLD</span>
        </div>
        <div className="info-item">
          <span className="info-label">Preguntas:</span>
          <span className="info-value">{contest.totalQuestions}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Categoría:</span>
          <span className="info-value">{contest.category}</span>
        </div>
      </div>
    </div>
  );
};

export default FilterQuestion;
