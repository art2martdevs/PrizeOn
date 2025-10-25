import React, { useState, useEffect } from 'react';
import { Contest } from '../types';

interface ContestListProps {
  onSelectContest: (contest: Contest) => void;
}

const ContestList: React.FC<ContestListProps> = ({ onSelectContest }) => {
  const [contests, setContests] = useState<Contest[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simular carga de concursos
    // En producción, esto sería una llamada a tu API
    const loadContests = async () => {
      setIsLoading(true);
      
      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 1000));

      const mockContests: Contest[] = [
        {
          id: '1',
          name: 'Cultura General',
          description: 'Demuestra tus conocimientos sobre diversos temas',
          category: 'General',
          prize: 500,
          totalQuestions: 10,
          difficulty: 'medium',
          participants: 234,
          endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          image: '🌍',
        },
        {
          id: '2',
          name: 'Historia Mundial',
          description: 'Pon a prueba tus conocimientos históricos',
          category: 'Historia',
          prize: 750,
          totalQuestions: 15,
          difficulty: 'hard',
          participants: 156,
          endsAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
          image: '📚',
        },
        {
          id: '3',
          name: 'Ciencia y Tecnología',
          description: 'Descubre cuánto sabes sobre ciencia',
          category: 'Ciencia',
          prize: 1000,
          totalQuestions: 20,
          difficulty: 'hard',
          participants: 89,
          endsAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          image: '🔬',
        },
        {
          id: '4',
          name: 'Deportes',
          description: 'Demuestra tu pasión por los deportes',
          category: 'Deportes',
          prize: 300,
          totalQuestions: 8,
          difficulty: 'easy',
          participants: 412,
          endsAt: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
          image: '⚽',
        },
        {
          id: '5',
          name: 'Arte y Cultura',
          description: 'Explora el mundo del arte',
          category: 'Arte',
          prize: 600,
          totalQuestions: 12,
          difficulty: 'medium',
          participants: 178,
          endsAt: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
          image: '🎨',
        },
      ];

      setContests(mockContests);
      setIsLoading(false);
    };

    loadContests();
  }, []);

  const categories = ['all', ...Array.from(new Set(contests.map(c => c.category)))];

  const filteredContests = selectedCategory === 'all' 
    ? contests 
    : contests.filter(c => c.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'difficulty-easy';
      case 'medium': return 'difficulty-medium';
      case 'hard': return 'difficulty-hard';
      default: return '';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'Fácil';
      case 'medium': return 'Medio';
      case 'hard': return 'Difícil';
      default: return difficulty;
    }
  };

  const formatTimeRemaining = (date: Date) => {
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    return `${hours}h`;
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner-large"></div>
        <p>Cargando concursos...</p>
      </div>
    );
  }

  return (
    <div className="contest-list-container">
      <div className="contest-list-header">
        <h1>Concursos Disponibles</h1>
        <p className="contest-list-subtitle">
          Elige un concurso y demuestra tus conocimientos
        </p>
      </div>

      <div className="category-filter">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category === 'all' ? '🎯 Todos' : category}
          </button>
        ))}
      </div>

      <div className="contests-grid">
        {filteredContests.map((contest) => (
          <div 
            key={contest.id} 
            className="contest-card"
            onClick={() => onSelectContest(contest)}
          >
            <div className="contest-card-header">
              <span className="contest-icon">{contest.image}</span>
              <div className="contest-badge-group">
                <span className={`difficulty-badge ${getDifficultyColor(contest.difficulty)}`}>
                  {getDifficultyLabel(contest.difficulty)}
                </span>
              </div>
            </div>

            <div className="contest-card-body">
              <h3 className="contest-title">{contest.name}</h3>
              <p className="contest-description">{contest.description}</p>

              <div className="contest-stats">
                <div className="stat-item">
                  <span className="stat-icon">💰</span>
                  <div className="stat-content">
                    <span className="stat-label">Premio</span>
                    <span className="stat-value">{contest.prize} WLD</span>
                  </div>
                </div>

                <div className="stat-item">
                  <span className="stat-icon">📝</span>
                  <div className="stat-content">
                    <span className="stat-label">Preguntas</span>
                    <span className="stat-value">{contest.totalQuestions}</span>
                  </div>
                </div>

                <div className="stat-item">
                  <span className="stat-icon">👥</span>
                  <div className="stat-content">
                    <span className="stat-label">Participantes</span>
                    <span className="stat-value">{contest.participants}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="contest-card-footer">
              <div className="time-remaining">
                <span className="time-icon">⏰</span>
                <span className="time-text">
                  Termina en {formatTimeRemaining(contest.endsAt)}
                </span>
              </div>
              <button className="btn-primary btn-small">
                Participar →
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredContests.length === 0 && (
        <div className="no-contests">
          <span className="no-contests-icon">🔍</span>
          <p>No hay concursos en esta categoría</p>
        </div>
      )}
    </div>
  );
};

export default ContestList;
