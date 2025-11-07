
import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import OptimizedImage from './OptimizedImage';

interface BookPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookPopup: React.FC<BookPopupProps> = ({ isOpen, onClose }) => {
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
      aria-labelledby="popup-title"
    >
      <div 
        className="bg-surface rounded-3xl shadow-card w-full max-w-sm relative text-center p-6 transform transition-transform duration-300 animate-slide-up border border-divider"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <button 
          onClick={onClose} 
          className="absolute top-2 right-2 text-text-secondary hover:text-text-primary p-1.5 rounded-full bg-soft/80 hover:bg-soft transition-colors z-10"
          aria-label={t('book_popup.close_aria')}
        >
          <X size={20} />
        </button>
        
        <h2 id="popup-title" className="text-xl font-sans font-bold mb-4">
          <span className="text-text-primary">{t('book_popup.headline_l1')}</span> <br/>
          <span className="text-primary-dark">{t('book_popup.headline_l2')}</span>
        </h2>
        
        <OptimizedImage
          src="/images/booklet-cover-promo.jpg"
          baseWidth={300}
          baseHeight={400}
          alt={t('book_popup.cover_alt')} 
          className="w-full max-w-[240px] h-auto mx-auto rounded-lg shadow-lg mb-6"
          sizes="240px"
        />

        <NavLink 
          to="/thyroid/booklet" 
          onClick={onClose}
          className="w-full bg-primary text-white font-bold h-12 px-6 rounded-full text-lg flex items-center justify-center transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]"
          data-evt="popup_booklet_click"
        >
          {t('book_popup.cta')}
        </NavLink>
      </div>
    </div>
  );
};

export default BookPopup;
