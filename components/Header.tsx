import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Phone, MessageSquare, Menu, X, MapPin, ChevronDown, 
  Home, CalendarDays, BookOpen, Stethoscope, HelpCircle, 
  ShoppingBag, UserCircle2, HeartPulse, Feather, Ear, TestTube2
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const navLinkKeys = [
  'nav.home', 'nav.ent_services', 'nav.thyroid', 'nav.ear_surgery', 
  'nav.rhinoplasty', 'nav.thyroid_booklet', 'nav.store', 'nav.booking', 'nav.faq', 
  'nav.contact', 'nav.about', 'nav.thyroid_test'
];

const paths = [
  '/', '/ent-services', '/thyroid', '/ear-surgery', '/rhinoplasty',
  '/thyroid/booklet', '/store', '/booking', '/faq', '/booking', '/about',
  '/thyroid/home-test'
];


const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEntServicesOpen, setIsEntServicesOpen] = useState(false);
  const [isDesktopEntServicesOpen, setIsDesktopEntServicesOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);
  
  const navLinks = navLinkKeys.map((key, i) => ({
      key,
      path: paths[i]
  }));

  const getMobileLinkClasses = ({ isActive }: { isActive: boolean }) => 
    `py-2 px-3 font-medium transition-colors text-left flex items-center gap-4 rounded-xl ${
      isActive 
      ? 'bg-soft text-text-primary' 
      : 'text-text-secondary hover:text-text-primary hover:bg-soft'
    }`;
    
  const getMobileSubLinkClasses = ({ isActive }: { isActive: boolean }) => 
    `py-1.5 px-3 text-base font-medium transition-colors text-left flex items-center gap-3 rounded-lg ${
      isActive 
      ? 'bg-soft/80 text-text-primary' 
      : 'text-text-secondary hover:text-text-primary hover:bg-soft/80'
    }`;
  
  const getDesktopNavLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `text-base font-medium transition-colors ${
      isActive
      ? 'text-text-primary'
      : 'text-text-secondary hover:text-text-primary'
    }`;
    
  const getDesktopDropdownLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `block w-full text-left px-4 py-2 text-base font-medium transition-colors rounded-lg ${
      isActive
      ? 'bg-soft text-text-primary'
      : 'text-text-secondary hover:text-text-primary hover:bg-soft'
    }`;


  return (
    <header className={`sticky top-0 z-50 transition-shadow duration-300 bg-surface text-text-primary border-b border-divider ${isScrolled ? 'shadow-soft' : ''}`}>
      <div className="container mx-auto px-4">
        
        {/* --- MOBILE HEADER --- */}
        <div className="md:hidden flex items-center justify-center relative h-16">
          <div className="absolute left-0">
            <button onClick={() => setIsMenuOpen(true)} className="text-text-primary p-1" aria-label="Open menu" aria-expanded={isMenuOpen}>
              <Menu size={24} />
            </button>
          </div>
          <NavLink to="/" className="text-lg font-sans font-bold text-text-primary whitespace-nowrap">
            Dr Muntasir Mahbub
          </NavLink>
          <div className="absolute right-0">
            <button onClick={toggleLanguage} className="bg-primary text-white text-sm font-bold px-3 py-1 rounded-full transition-colors hover:bg-primary-dark">
              {language === 'bn' ? 'EN' : 'BN'}
            </button>
          </div>
        </div>

        {/* --- DESKTOP HEADER --- */}
        <div className="hidden md:flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="text-xl font-sans font-bold text-text-primary whitespace-nowrap">
              Dr Muntasir Mahbub
            </NavLink>
            <nav className="hidden md:flex items-center space-x-2 lg:space-x-5 ml-6 lg:ml-8">
              <NavLink to={paths[0]} className={getDesktopNavLinkClasses}>
                  {t(navLinkKeys[0])}
              </NavLink>

              <div className="relative" onMouseEnter={() => setIsDesktopEntServicesOpen(true)} onMouseLeave={() => setIsDesktopEntServicesOpen(false)}>
                <NavLink to={paths[1]} className={props => `${getDesktopNavLinkClasses(props)} flex items-center gap-1`}>
                    {t(navLinkKeys[1])}
                    <ChevronDown size={16} className={`transition-transform duration-200 ${isDesktopEntServicesOpen ? 'rotate-180' : ''}`} />
                </NavLink>
                {isDesktopEntServicesOpen && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-surface rounded-xl shadow-card border border-divider p-2 animate-fade-in z-10">
                        <NavLink to={paths[1]} onClick={() => setIsDesktopEntServicesOpen(false)} className={getDesktopDropdownLinkClasses}>{t(navLinkKeys[1])}</NavLink>
                        <hr className="my-1 border-divider" />
                        <NavLink to={paths[2]} onClick={() => setIsDesktopEntServicesOpen(false)} className={getDesktopDropdownLinkClasses}>{t(navLinkKeys[2])}</NavLink>
                        <NavLink to={paths[3]} onClick={() => setIsDesktopEntServicesOpen(false)} className={getDesktopDropdownLinkClasses}>{t(navLinkKeys[3])}</NavLink>
                        <NavLink to={paths[4]} onClick={() => setIsDesktopEntServicesOpen(false)} className={getDesktopDropdownLinkClasses}>{t(navLinkKeys[4])}</NavLink>
                    </div>
                )}
              </div>
              
              <NavLink to={paths[5]} className={getDesktopNavLinkClasses}>{t(navLinkKeys[5])}</NavLink>
              <NavLink to={paths[7]} className={getDesktopNavLinkClasses}>{t(navLinkKeys[7])}</NavLink>
              <NavLink to={paths[8]} className={getDesktopNavLinkClasses}>{t(navLinkKeys[8])}</NavLink>
              <NavLink to={paths[10]} className={getDesktopNavLinkClasses}>{t(navLinkKeys[10])}</NavLink>
            </nav>
          </div>
          
          <div className="flex items-center">
            <div className="hidden md:flex items-center space-x-2">
              <a href="https://api.whatsapp.com/send?phone=8801303801712" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-soft transition-colors">
                <MessageSquare className="h-5 w-5 text-text-secondary" />
              </a>
              <a href="tel:+8801303801712" className="p-2 rounded-full hover:bg-soft transition-colors">
                <Phone className="h-5 w-5 text-text-secondary" />
              </a>
              <button onClick={toggleLanguage} className="bg-primary text-white font-bold text-sm px-4 py-1.5 rounded-full transition-all duration-150 hover:-translate-y-px shadow-soft">
                {language === 'bn' ? 'EN' : 'BN'}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-surface z-50 text-text-primary overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-menu-title"
        >
          <div className="container mx-auto px-4 py-4 flex flex-col min-h-full">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-between h-16 mb-8">
                <NavLink to="/" onClick={() => setIsMenuOpen(false)} className="text-xl font-sans font-bold text-text-primary whitespace-nowrap" id="mobile-menu-title">
                  Dr Muntasir Mahbub
                </NavLink>
                <button onClick={() => setIsMenuOpen(false)} className="text-text-primary p-1" aria-label="Close menu">
                  <X size={28} />
                </button>
              </div>
            </div>
            
            <div className="flex-grow">
              <nav>
                <div className="grid grid-cols-2">
                  {/* Left Column */}
                  <div className="flex flex-col space-y-2 pr-2 border-r border-divider">
                    <NavLink to={paths[0]} onClick={() => setIsMenuOpen(false)} className={props => `${getMobileLinkClasses(props)} text-lg`}><Home size={20} className="shrink-0" /><span>{t(navLinkKeys[0])}</span></NavLink>
                    <NavLink to={paths[7]} onClick={() => setIsMenuOpen(false)} className={props => `${getMobileLinkClasses(props)} text-lg`}><CalendarDays size={20} className="shrink-0" /><span>{t(navLinkKeys[7])}</span></NavLink>
                    <NavLink to={paths[5]} onClick={() => setIsMenuOpen(false)} className={props => `${getMobileLinkClasses(props)} text-lg`}><BookOpen size={20} className="shrink-0" /><span>{t(navLinkKeys[5])}</span></NavLink>
                    
                    {/* Collapsible Section */}
                    <div>
                      <button 
                        onClick={() => setIsEntServicesOpen(prev => !prev)}
                        className={`w-full py-2 px-3 font-medium transition-colors text-left flex items-center justify-between gap-4 rounded-xl text-lg text-text-secondary hover:text-text-primary hover:bg-soft`}
                        aria-expanded={isEntServicesOpen}
                      >
                        <span className="flex items-center gap-4"><Stethoscope size={20} className="shrink-0" /><span>{t(navLinkKeys[1])}</span></span>
                        <ChevronDown
                          className={`transform transition-transform duration-300 shrink-0 ${isEntServicesOpen ? 'rotate-180' : ''}`}
                          size={20}
                        />
                      </button>
                      {isEntServicesOpen && (
                        <div className="mt-2 pl-6 border-l-2 border-divider flex flex-col space-y-1 animate-fade-in">
                          <NavLink to={paths[1]} onClick={() => setIsMenuOpen(false)} className={getMobileSubLinkClasses}><Stethoscope size={16} className="shrink-0" /><span>{t(navLinkKeys[1])}</span></NavLink>
                          <NavLink to={paths[2]} onClick={() => setIsMenuOpen(false)} className={getMobileSubLinkClasses}><HeartPulse size={16} className="shrink-0" /><span>{t(navLinkKeys[2])}</span></NavLink>
                          <NavLink to={paths[4]} onClick={() => setIsMenuOpen(false)} className={getMobileSubLinkClasses}><Feather size={16} className="shrink-0" /><span>{t(navLinkKeys[4])}</span></NavLink>
                          <NavLink to={paths[3]} onClick={() => setIsMenuOpen(false)} className={getMobileSubLinkClasses}><Ear size={16} className="shrink-0" /><span>{t(navLinkKeys[3])}</span></NavLink>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="flex flex-col space-y-2 pl-2">
                    <NavLink to={paths[8]} onClick={() => setIsMenuOpen(false)} className={props => `${getMobileLinkClasses(props)} text-base`}><HelpCircle size={18} className="shrink-0" /><span>{t(navLinkKeys[8])}</span></NavLink>
                    <NavLink to={paths[6]} onClick={() => setIsMenuOpen(false)} className={props => `${getMobileLinkClasses(props)} text-base`}><ShoppingBag size={18} className="shrink-0" /><span>{t(navLinkKeys[6])}</span></NavLink>
                    <NavLink to={paths[11]} onClick={() => setIsMenuOpen(false)} className={props => `${getMobileLinkClasses(props)} text-base`}><TestTube2 size={18} className="shrink-0" /><span>{t(navLinkKeys[11])}</span></NavLink>
                    <NavLink to={paths[10]} onClick={() => setIsMenuOpen(false)} className={props => `${getMobileLinkClasses(props)} text-base`}><UserCircle2 size={18} className="shrink-0" /><span>{t(navLinkKeys[10])}</span></NavLink>
                  </div>
                </div>
              </nav>
      
              <hr className="my-8 border-divider" />
      
              <div>
                <h3 className="text-2xl font-sans font-medium text-text-primary mb-4">{t('header.contact_location')}</h3>
                <address className="text-base text-text-secondary not-italic">
                  {t('header.address_line')}
                </address>
                <div className="mt-4 space-y-3 text-base">
                  <p className="font-semibold">{t('header.hours')}</p>
                  <a href="tel:+8801303801712" className="flex items-center gap-2 hover:text-primary-dark transition-colors"><Phone size={16} /> +8801303801712</a>
                  <a href="https://api.whatsapp.com/send?phone=8801303801712" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary-dark transition-colors"><MessageSquare size={16} /> WhatsApp</a>
                  <a href="https://maps.app.goo.gl/rwaXrBAahSVuJbiq7" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary-dark transition-colors"><MapPin size={16} /> View on Map</a>
                </div>
              </div>
            </div>
      
            <div className="flex-shrink-0 mt-8">
              <div className="pt-8 border-t border-divider flex justify-center">
                <button onClick={() => { toggleLanguage(); setIsMenuOpen(false); }} className="bg-primary text-white font-bold text-base px-6 py-2.5 rounded-full transition-all duration-150 hover:-translate-y-px shadow-soft">
                  {language === 'bn' ? t('header.view_in_english') : t('header.view_in_bangla')}
                </button>
              </div>
              <div className="text-center mt-8 pb-4">
                <p className="text-xs text-text-secondary/70">{t('header.copyright').replace('{year}', new Date().getFullYear().toString())}</p>
                <p className="text-xs mt-2 text-text-secondary/70">{t('header.disclaimer')}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;