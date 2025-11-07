import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Calendar, Calculator, HelpCircle, BookOpen } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const StickyMobileFooter: React.FC = () => {
  const { t } = useLanguage();
  
  const getLinkClasses = ({ isActive }: { isActive: boolean }) => {
    const baseClasses = "flex flex-col items-center text-xs font-medium transition-colors w-1/5 text-center";
    const activeClasses = "text-primary-dark";
    const inactiveClasses = "text-text-secondary hover:text-text-primary";
    return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-surface z-40 p-2 border-t border-divider shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-start">
        <NavLink to="/" className={getLinkClasses} data-evt="sticky_footer_home" end>
          <Home size={20} className="mb-1" />
          <span>{t('sticky_footer.home')}</span>
        </NavLink>
        <NavLink to="/booking" className={getLinkClasses} data-evt="sticky_footer_booking">
          <Calendar size={20} className="mb-1 text-primary" />
          <span>{t('sticky_footer.booking')}</span>
        </NavLink>
        <NavLink to="/thyroid/calculator" className={getLinkClasses} data-evt="sticky_footer_calculator">
          <Calculator size={20} className="mb-1" />
          <span>{t('sticky_footer.calculator')}</span>
        </NavLink>
        <NavLink to="/thyroid/booklet" className={getLinkClasses} data-evt="sticky_footer_booklet">
          <BookOpen size={20} className="mb-1 text-primary" />
          <span>{t('sticky_footer.booklet')}</span>
        </NavLink>
        <NavLink to="/faq" className={getLinkClasses} data-evt="sticky_footer_faq">
          <HelpCircle size={20} className="mb-1" />
          <span>{t('sticky_footer.faq')}</span>
        </NavLink>
      </div>
    </div>
  );
};

export default StickyMobileFooter;