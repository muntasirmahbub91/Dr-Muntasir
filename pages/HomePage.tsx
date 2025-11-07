
import React from 'react';
import Head from '../components/Head';
import { NavLink } from 'react-router-dom';
import { Ear, Beaker, HeartPulse, Phone, MessageSquare, MapPin, Youtube, Mic } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import WaveDivider from '../components/WaveDivider';
import OptimizedImage from '../components/OptimizedImage';
import Carousel from '../components/Carousel';

const youtubeLinks = [
  'https://youtu.be/ZJe2RoprvCA?si=MtO6OkgF8Hc1kTar',
  'https://youtu.be/x-uHDgPACBs?si=Vl8ftb85nXJWkOH_',
  'https://youtu.be/d7msCgF088I?si=cvMy6GoqVRsSr89O',
  'https://youtu.be/soF3icBunfU?si=AYPDlT-yTkYUdvmH',
  'https://youtu.be/1PWUauYEjnQ?si=OEDXD8lU5Uuq2IBT',
  'https://youtu.be/m1DUonkFLRE?si=wDwfPw_yCNf9rKd5'
];

const getYouTubeVideoId = (url: string): string | null => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

const HomePage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <Head
        title={t('home.meta_title')}
        description={t('home.meta_description')}
      />

      {/* Hero Section */}
      <section className="bg-pastel-gradient relative overflow-hidden">
        <div className="container mx-auto px-4 pt-16 pb-12 md:pt-24 md:pb-16">
          <div className="max-w-lg mx-auto">
            <OptimizedImage 
              src="/images/hero-doctor-consultation.jpg"
              baseWidth={500}
              baseHeight={300}
              alt="Dr Muntasir in clinic" 
              className="rounded-3xl mb-8 w-full h-auto object-cover shadow-card"
              eager={true}
              sizes="(max-width: 550px) 90vw, 500px"
            />
            <div className="text-center px-2">
              <h1 className="text-3xl md:text-5xl font-sans font-semibold leading-heading mb-4">{t('home.hero_name')}</h1>
              <p className="font-sans text-base text-text-secondary">{t('home.hero_credentials1')}</p>
              <p className="font-sans text-base text-text-secondary mb-6">{t('home.hero_credentials2')}</p>
              <p className="text-xl md:text-2xl text-text-primary font-semibold mb-8">
                {t('home.hero_motto')}
              </p>
            </div>
            <div className="flex flex-row flex-wrap justify-center items-center gap-4">
              <a 
                href={`tel:${t('links.phone')}`}
                className="w-auto bg-surface text-text-primary border border-divider font-bold h-12 px-6 rounded-full text-base flex items-center justify-center transition-all duration-150 shadow-soft hover:bg-soft hover:-translate-y-[1px]" 
                data-evt="hero_cta_call">{t('home.hero_cta_call')}
              </a>
              <NavLink 
                to="/thyroid/home-test" 
                className="w-auto bg-primary text-white font-bold h-12 px-6 rounded-full text-base flex items-center justify-center transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]" 
                data-evt="hero_cta_free_test">{t('home.hero_cta_booking')}
              </NavLink>
              <NavLink to="/thyroid/booklet" 
                className="w-auto bg-warning-bg text-text-primary border border-warning-text/50 font-bold h-12 px-6 rounded-full text-base flex items-center justify-center transition-all duration-150 shadow-soft hover:bg-warning-text/10 hover:-translate-y-[1px]" data-evt="hero_cta_booklet">{t('nav.thyroid_booklet')}
              </NavLink>
            </div>
          </div>
        </div>
        <WaveDivider color="#F4F6F8" className="-mt-16 md:-mt-24"/>
      </section>

      {/* Trust Paragraph & Service Tiles */}
      <section className="bg-secondary pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="container mx-auto px-4">
            <p className="max-w-3xl mx-auto md:text-lg text-text-secondary text-center mb-12" dangerouslySetInnerHTML={{ __html: t('home.trust_paragraph') }} />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                <ServiceTile icon={Ear} titleKey="home.service_ear_title" descKey="home.service_ear_desc" link="/ent-services" />
                <ServiceTile icon={NoseIcon} titleKey="home.service_nose_title" descKey="home.service_nose_desc" link="/ent-services" />
                <ServiceTile icon={Mic} titleKey="home.service_throat_title" descKey="home.service_throat_desc" link="/ent-services" />
                <ServiceTile icon={HeartPulse} titleKey="home.service_thyroid_title" descKey="home.service_thyroid_desc" link="/thyroid" />
            </div>
        </div>
      </section>

      {/* Booklet Promo */}
      <section className="bg-secondary pb-16">
        <div className="container mx-auto px-4 text-center">
             <NavLink to="/thyroid/booklet" className="block w-full max-w-sm mx-auto group" data-evt="home_booklet_promo_click">
                <OptimizedImage
                    src="/images/booklet-cover-promo.jpg"
                    baseWidth={300}
                    baseHeight={400}
                    alt={t('booklet_page.hero_title')} 
                    className="rounded-3xl shadow-card w-full h-auto object-cover transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1 border-4 border-surface"
                    sizes="(max-width: 420px) 90vw, 384px"
                />
            </NavLink>
            <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading text-text-primary mt-8 mb-6">{t('home.booklet_promo_title')}</h2>
            <p className="max-w-2xl mx-auto text-text-secondary md:text-lg">
                {t('home.promo_booklet_desc')}
            </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="bg-secondary pb-16">
        <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading text-text-primary text-center mb-8">{t('home.gallery_title')}</h2>
            <Carousel images={t('home.gallery_images')} baseWidth={600} baseHeight={600} aspectRatio="1:1" />
        </div>
      </section>

      {/* Clinic Preview */}
      <section className="bg-secondary pt-0 pb-24">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading text-text-primary mb-4">{t('home.contact_section_title')}</h2>
            <p className="max-w-2xl mx-auto md:text-lg text-text-secondary mb-8">
                {t('home.contact_section_address')}
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
                <a href="tel:+8801303801712" className="flex items-center justify-center w-full sm:w-auto bg-surface text-text-primary border border-divider font-bold h-12 px-6 rounded-full transition-all duration-150 shadow-soft hover:bg-secondary hover:-translate-y-[1px]" data-evt="contact_call_click"><Phone className="mr-2" size={20} /> {t('home.contact_cta_call')}</a>
                <a href="https://api.whatsapp.com/send?phone=8801303801712" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full sm:w-auto bg-primary text-white font-bold h-12 px-6 rounded-full transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]" data-evt="contact_whatsapp_click"><MessageSquare className="mr-2" size={20} /> {t('home.contact_cta_whatsapp')}</a>
            </div>
            <p className="text-sm text-text-secondary">{t('home.contact_before_visit')}</p>
        </div>
      </section>
      
       {/* YouTube Strip */}
      <section className="bg-secondary pb-16 relative">
        <WaveDivider color="#FFFFFF" flip={true} className="-mt-32 md:-mt-40" />
        <div className="container mx-auto px-4 pt-16">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading text-text-primary">{t('home.youtube_section_title')}</h2>
            <a href="https://www.youtube.com/@drmuntasirmahbub2385" target="_blank" rel="noopener noreferrer" className="font-bold text-primary-dark hover:underline text-base">{t('home.youtube_view_more')}</a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {youtubeLinks.map((link, index) => {
              const videoId = getYouTubeVideoId(link);
              if (!videoId) return null;
              const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
              return (
                <a key={index} href={link} target="_blank" rel="noopener noreferrer" className="block">
                  <OptimizedImage 
                    src={thumbnailUrl} 
                    baseWidth={480} 
                    baseHeight={360} 
                    alt={`YouTube video thumbnail ${index + 1}`} 
                    className="rounded-3xl shadow-card hover:shadow-lg transition-shadow duration-200 w-full h-auto" 
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expanded Service Blurb */}
      <section className="bg-surface py-16">
        <div className="container mx-auto px-4 max-w-4xl text-text-secondary md:text-lg space-y-5">
            <p dangerouslySetInnerHTML={{ __html: t('home.service_blurb_p1') }} />
            <p dangerouslySetInnerHTML={{ __html: t('home.service_blurb_p2') }} />
            <p>{t('home.service_blurb_p3')}</p>
            <p dangerouslySetInnerHTML={{ __html: t('home.service_blurb_p4') }} />
        </div>
      </section>
    </>
  );
};

const NoseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-10 w-10 text-primary mb-3" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 0-4 4v0a4 4 0 0 0 4 4Z"/><path d="M18.5 13a8 8 0 1 0-13 0"/><path d="M12 11v11"/></svg>
);

interface ServiceTileProps {
    icon: React.ElementType;
    titleKey: string;
    descKey: string;
    link: string;
}

const ServiceTile: React.FC<ServiceTileProps> = ({ icon: Icon, titleKey, descKey, link }) => {
    const { t } = useLanguage();
    return (
        <NavLink 
            to={link} 
            className="group bg-surface p-5 rounded-3xl shadow-card text-center hover:shadow-lg transition-all duration-300 flex flex-col border border-divider hover:-translate-y-1"
        >
            <Icon className="mx-auto h-10 w-10 text-primary mb-3" />
            <h3 className="text-xl md:text-2xl font-sans font-medium leading-heading mb-2 text-text-primary">{t(titleKey)}</h3>
            <p className="text-base text-text-secondary mb-4 flex-grow">{t(descKey)}</p>
            <span className="font-bold text-primary-dark group-hover:underline text-base mt-auto">{t('home.learn_more')}</span>
        </NavLink>
    );
};


export default HomePage;