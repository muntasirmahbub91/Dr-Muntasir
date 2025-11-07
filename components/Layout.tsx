
import React, { ReactNode, useState, useEffect, useRef } from 'react';
import Header from './Header';
import Footer from './Footer';
import StickyMobileFooter from './StickyMobileFooter';
import StickyGuideBubble from './StickyGuideBubble';
import BookPopup from './BookPopup';
import ThyroidTestPopup from './ThyroidTestPopup';
import { useQuiz } from '../contexts/QuizContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [activePopup, setActivePopup] = useState<'book' | 'test' | null>(null);
  const { quizStatus } = useQuiz();
  const timers = useRef<{ test?: number; book?: number }>({});

  // This effect handles timers that react to state changes (like quiz status)
  useEffect(() => {
    const bookPopupShown = sessionStorage.getItem('bookPopupShown') === 'true';
    const testPopupAction = sessionStorage.getItem('testPopupAction'); // 'clicked' or 'closed'

    const clearTimers = () => {
      if (timers.current.test) clearTimeout(timers.current.test);
      if (timers.current.book) clearTimeout(timers.current.book);
    };
    clearTimers();

    // --- QUIZ-RELATED BOOKLET POPUP (Highest priority) ---
    if (!bookPopupShown && (quizStatus === 'finished' || quizStatus === 'abandoned')) {
      timers.current.book = window.setTimeout(() => {
        setActivePopup('book');
      }, 3000); // 3 seconds after quiz finished/abandoned
      return clearTimers; // Exit early
    }

    // --- INITIAL VISIT TEST POPUP ---
    if (!testPopupAction) {
      timers.current.test = window.setTimeout(() => {
        setActivePopup(p => p === null ? 'test' : p); // Show only if nothing else is active
      }, 3000); // 3 seconds
    }
    
    return clearTimers;
  }, [quizStatus]);

  // This effect handles the static 10-second timer set on initial mount
  useEffect(() => {
    const bookPopupShown = sessionStorage.getItem('bookPopupShown') === 'true';
    if (bookPopupShown) return;

    const timer = window.setTimeout(() => {
      // At the 10s mark, check if the test popup was just closed
      if (sessionStorage.getItem('testPopupAction') === 'closed') {
        setActivePopup(p => p === null ? 'book' : p); // Show only if no other popup is active
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  const handleCloseTestPopup = () => {
    setActivePopup(null);
    if (sessionStorage.getItem('testPopupAction') !== 'clicked') {
      sessionStorage.setItem('testPopupAction', 'closed');
    }
  };

  const handleTestCtaClick = () => {
    sessionStorage.setItem('testPopupAction', 'clicked');
    setActivePopup(null);
  };

  const handleCloseBookPopup = () => {
    setActivePopup(null);
    sessionStorage.setItem('bookPopupShown', 'true');
  };


  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <StickyGuideBubble />
      <div className="pb-16 md:pb-0"> {/* Padding to prevent content from being hidden by sticky footer */}
        <StickyMobileFooter />
      </div>
      <BookPopup isOpen={activePopup === 'book'} onClose={handleCloseBookPopup} />
      <ThyroidTestPopup 
        isOpen={activePopup === 'test'} 
        onClose={handleCloseTestPopup} 
        onCtaClick={handleTestCtaClick} 
      />
    </div>
  );
};

export default Layout;