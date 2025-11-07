
import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import OptimizedImage from './OptimizedImage';

interface ThyroidTestPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onCtaClick: () => void;
}

const ThyroidTestPopup: React.FC<ThyroidTestPopupProps> = ({ isOpen, onClose, onCtaClick }) => {
  const { t } = useLanguage();

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);

    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t('thyroid_test_popup.title')}
    >
      <div 
        className="bg-surface rounded-3xl shadow-card w-full max-w-sm relative text-center p-6 transform transition-transform duration-300 animate-slide-up border border-divider"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-2 right-2 text-text-secondary hover:text-text-primary p-1.5 rounded-full bg-soft/80 hover:bg-soft transition-colors z-10"
          aria-label={t('thyroid_test_popup.close_aria')}
        >
          <X size={20} />
        </button>
        
        {/* Title removed as per request */}
        
        <OptimizedImage
          src="/images/thyroid-test-promo.jpg"
          baseWidth={280}
          baseHeight={396}
          alt={t('thyroid_test_popup.image_alt')} 
          className="w-full max-w-[280px] h-auto mx-auto rounded-lg shadow-lg mb-6 mt-4"
          sizes="280px"
        />

        <NavLink 
          to="/thyroid/home-test" 
          onClick={onCtaClick}
          className="w-full bg-primary text-white font-bold h-12 px-6 rounded-full text-lg flex items-center justify-center transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]"
          data-evt="popup_thyroid_test_click"
        >
          {t('thyroid_test_popup.cta')}
        </NavLink>
      </div>
    </div>
  );
};

export default ThyroidTestPopup;