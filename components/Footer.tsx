
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Phone, MessageSquare, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
    const { t } = useLanguage();

  return (
    <footer className="bg-secondary text-text-primary pt-12 pb-8 px-4">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <h3 className="text-2xl font-sans font-medium text-text-primary mb-4">Dr. Muntasir</h3>
          <p className="text-base text-text-secondary">
            {t('footer.address_line')}
          </p>
          <div className="mt-4 space-y-2 text-base">
            <p className="font-semibold text-text-primary">{t('footer.hours')}</p>
            <div className="flex items-center space-x-2">
                <a href="tel:+8801303801712" className="flex items-center text-text-secondary hover:text-primary-dark transition-colors"><Phone size={16} className="mr-2" /> +8801303801712</a>
            </div>
             <div className="flex items-center space-x-2">
                <a href="https://api.whatsapp.com/send?phone=8801303801712" target="_blank" rel="noopener noreferrer" className="flex items-center text-text-secondary hover:text-primary-dark transition-colors"><MessageSquare size={16} className="mr-2" /> WhatsApp</a>
            </div>
             <div className="flex items-center space-x-2">
                <a href="https://maps.app.goo.gl/rwaXrBAahSVuJbiq7" target="_blank" rel="noopener noreferrer" className="flex items-center text-text-secondary hover:text-primary-dark transition-colors"><MapPin size={16} className="mr-2" /> View on Map</a>
            </div>
          </div>
        </div>
        <div className="md:col-span-3">
            <h3 className="text-2xl font-sans font-medium text-text-primary mb-4">{t('footer.quick_links')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {/* Column 1 (Matches left side of hamburger menu) */}
                <div className="flex flex-col space-y-2">
                    <NavLink to="/" className="text-base text-text-secondary hover:text-primary-dark hover:underline transition-colors">{t('nav.home')}</NavLink>
                    <NavLink to="/booking" className="text-base text-text-secondary hover:text-primary-dark hover:underline transition-colors">{t('nav.booking')}</NavLink>
                    <NavLink to="/thyroid/booklet" className="text-base text-text-secondary hover:text-primary-dark hover:underline transition-colors">{t('nav.thyroid_booklet')}</NavLink>
                    
                    <div className="pt-2">
                         <NavLink to="/ent-services" className="text-base font-semibold text-text-primary hover:text-primary-dark transition-colors">{t('nav.ent_services')}</NavLink>
                         <div className="flex flex-col space-y-2 mt-1">
                            <NavLink to="/thyroid" className="text-base text-text-secondary hover:text-primary-dark hover:underline transition-colors pl-2">- {t('nav.thyroid')}</NavLink>
                            <NavLink to="/ear-surgery" className="text-base text-text-secondary hover:text-primary-dark hover:underline transition-colors pl-2">- {t('nav.ear_surgery')}</NavLink>
                            <NavLink to="/rhinoplasty" className="text-base text-text-secondary hover:text-primary-dark hover:underline transition-colors pl-2">- {t('nav.rhinoplasty')}</NavLink>
                         </div>
                    </div>
                </div>
                {/* Column 2 (Matches right side of hamburger menu + extras) */}
                <div className="flex flex-col space-y-2">
                    <NavLink to="/faq" className="text-base text-text-secondary hover:text-primary-dark hover:underline transition-colors">{t('nav.faq')}</NavLink>
                    <NavLink to="/store" className="text-base text-text-secondary hover:text-primary-dark hover:underline transition-colors">{t('nav.store')}</NavLink>
                    <NavLink to="/about" className="text-base text-text-secondary hover:text-primary-dark hover:underline transition-colors">{t('nav.about')}</NavLink>
                    <NavLink to="/thyroid/calculator" className="text-base text-text-secondary hover:text-primary-dark hover:underline transition-colors">{t('sticky_footer.calculator')}</NavLink>
                    <NavLink to="/thyroid/home-test" className="text-base text-text-secondary hover:text-primary-dark hover:underline transition-colors">{t('nav.thyroid_test')}</NavLink>
                </div>
            </div>
        </div>
      </div>
      <div className="container mx-auto text-center mt-12 border-t border-divider pt-6">
        <p className="text-xs text-text-secondary/70">{t('footer.copyright').replace('{year}', new Date().getFullYear().toString())}</p>
        <p className="text-xs mt-2 text-text-secondary/70">{t('footer.disclaimer')}</p>
      </div>
    </footer>
  );
};

export default Footer;