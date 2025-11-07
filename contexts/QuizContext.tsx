
import React, { createContext, useState, useContext, ReactNode } from 'react';

export type QuizStatus = 'idle' | 'started' | 'finished' | 'abandoned';

interface QuizContextType {
  quizStatus: QuizStatus;
  setQuizStatus: React.Dispatch<React.SetStateAction<QuizStatus>>;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const QuizProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [quizStatus, setQuizStatus] = useState<QuizStatus>('idle');

  return (
    <QuizContext.Provider value={{ quizStatus, setQuizStatus }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};
