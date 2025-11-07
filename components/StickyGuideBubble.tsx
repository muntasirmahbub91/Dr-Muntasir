import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const StickyGuideBubble: React.FC = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(
    () => sessionStorage.getItem('guideBubbleDismissed') === 'true'
  );

  useEffect(() => {
    if (isDismissed) return;

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000); // Appear after 2 seconds

    return () => clearTimeout(timer);
  }, [isDismissed]);

  const handleDismiss = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent NavLink navigation
    e.stopPropagation();
    setIsVisible(false);
    setIsDismissed(true);
    sessionStorage.setItem('guideBubbleDismissed', 'true');
  };

  if (!isVisible || isDismissed) {
    return null;
  }

  return (
    <NavLink
      to="/thyroid/booklet"
      className="hidden md:flex fixed bottom-5 right-5 z-40 items-center gap-3 bg-primary text-white font-bold h-12 px-5 rounded-full shadow-lg transition-transform hover:-translate-y-1 animate-slide-up"
      aria-label={t('sticky_guide.title')}
      data-evt="sticky_guide_click"
    >
      <span>📘</span>
      <span>{t('sticky_guide.title')}</span>
      <button
        onClick={handleDismiss}
        className="ml-2 -mr-2 p-1 rounded-full bg-white/20 hover:bg-white/40 transition-colors"
        aria-label={t('sticky_guide.close_aria')}
      >
        <X size={16} />
      </button>
    </NavLink>
  );
};

export default StickyGuideBubble;
