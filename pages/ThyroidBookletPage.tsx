import React from 'react';
import Head from '../components/Head';
import { NavLink } from 'react-router-dom';
import { Check, Star, BookOpen, Calculator, UserCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import WaveDivider from '../components/WaveDivider';
import OptimizedImage from '../components/OptimizedImage';
import Carousel from '../components/Carousel';

const ThyroidBookletPage: React.FC = () => {
  const { t } = useLanguage();

  const copyBkashNumber = () => {
    navigator.clipboard.writeText('01303801712');
    alert(t('booklet_page.bkash_copied_alert'));
  };

  const whatsappLink = `https://api.whatsapp.com/send?phone=8801303801712&text=${encodeURIComponent(t('nav.thyroid_booklet') + ' ' + t('about.section_bio_content'))}`;

  return (
    <>
      <Head
        title={t('booklet_page.meta_title')}
        description={t('booklet_page.meta_description')}
      />
      <div className="bg-pastel-gradient">
        {/* Hero */}
        <section className="container mx-auto px-4 py-12 md:py-20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <OptimizedImage
                src="/images/booklet-cover.jpg"
                baseWidth={500}
                baseHeight={600}
                alt="Thyroid Booklet cover"
                className="rounded-3xl shadow-2xl w-full max-w-sm h-auto mx-auto"
                eager={true}
                sizes="(max-width: 400px) 90vw, 384px"
              />
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-sans font-semibold leading-heading text-text-primary mb-4">{t('booklet_page.hero_title')}</h1>
              <ul className="space-y-3 md:text-lg text-text-secondary mb-8">
                {t('booklet_page.hero_features').map((feature: string, index: number) => (
                    <li key={index} className="flex items-center"><Check className="w-6 h-6 text-primary mr-3" /><span>{feature}</span></li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-4">
                <NavLink to="/checkout" className="bg-primary text-white font-bold h-12 px-8 rounded-full text-lg flex items-center justify-center transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]" data-evt="booklet_order_click">{t('booklet_page.cta_order')}</NavLink>
                <a href={whatsappLink} className="bg-surface text-text-primary border border-divider font-bold h-12 px-8 rounded-full text-lg flex items-center justify-center transition-all duration-150 shadow-soft hover:bg-secondary hover:-translate-y-[1px]" data-evt="booklet_whatsapp_click">{t('booklet_page.cta_whatsapp')}</a>
              </div>
            </div>
          </div>
        </section>

        {/* Sample Pages Carousel */}
        <section className="container mx-auto px-4 pb-16">
          <div className="text-center">
            <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading text-text-primary mb-4">{t('booklet_page.sample_pages_title')}</h2>
            <p className="max-w-2xl mx-auto text-text-secondary md:text-lg mb-8">{t('booklet_page.sample_pages_desc')}</p>
            <div className="max-w-sm mx-auto">
              <Carousel 
                images={t('booklet_page.sample_images')} 
                baseWidth={400} 
                baseHeight={565}
              />
            </div>
          </div>
        </section>

        <WaveDivider color="#F4F6F8" />

        <section className="bg-secondary py-16">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading text-text-primary mb-4">{t('booklet_page.for_whom_title')}</h2>
              <p className="text-text-secondary md:text-lg">{t('booklet_page.for_whom_desc')}</p>
            </div>
             <div>
              <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading text-text-primary mb-4">{t('booklet_page.what_you_learn_title')}</h2>
              <p className="text-text-secondary mb-4 md:text-lg">{t('booklet_page.what_you_learn_desc')}</p>
              <ul className="list-disc list-inside space-y-2 text-text-secondary mb-4 md:text-lg">
                {t('booklet_page.what_you_learn_list').map((item: string, index: number) => <li key={index}>{item}</li>)}
              </ul>
              <p className="text-text-secondary font-semibold md:text-lg">{t('booklet_page.what_you_learn_conclusion')}</p>
            </div>
          </div>
        </section>
        
        <WaveDivider color="#FFFFFF" flip={true}/>

        <section className="container mx-auto px-4 py-16">
            <h2 className="text-2xl md:text-4xl text-center font-sans font-semibold leading-heading text-text-primary mb-6">{t('booklet_page.price_title')}</h2>
            <div className="max-w-md mx-auto bg-surface p-8 rounded-3xl shadow-card border border-divider text-center">
                <div className="mb-4">
                    <div className="relative inline-block px-2">
                        <span className="text-3xl text-text-secondary/50 font-medium">
                            {t('booklet_page.price_mrp')}
                        </span>
                        <div className="absolute top-1/2 left-0 w-full h-[3px] bg-danger-text/80 transform -rotate-6 scale-110"></div>
                    </div>
                    <p className="text-5xl font-bold text-primary-dark mt-2 animate-fade-in">
                        {t('booklet_page.price_today')}
                    </p>
                </div>
                <p className="text-sm text-text-secondary mt-2">{t('booklet_page.price_note')}</p>
                <NavLink to="/checkout" className="w-full mt-6 bg-primary text-white font-bold h-12 px-8 rounded-full text-lg flex items-center justify-center transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]" data-evt="booklet_checkout_click">{t('booklet_page.cta_order')}</NavLink>
                <div className="flex justify-center gap-4 mt-4">
                    <button onClick={copyBkashNumber} className="text-sm text-primary-dark font-semibold hover:underline">{t('booklet_page.copy_bkash')}</button>
                    <a href="tel:+8801303801712" className="text-sm text-primary-dark font-semibold hover:underline">{t('booklet_page.cta_call')}</a>
                </div>
            </div>
        </section>

        <WaveDivider color="#F4F6F8" />

        <section className="bg-secondary py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading text-text-primary mb-6">{t('booklet_page.need_help_title')}</h2>
            <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <NavLink to="/thyroid/calculator" className="block bg-surface p-5 rounded-3xl shadow-card hover:shadow-lg transition-all duration-300 border border-divider hover:-translate-y-1">
                <Calculator className="mx-auto h-10 w-10 text-accent mb-3"/>
                <h3 className="font-bold text-text-primary text-xl">{t('booklet_page.help_calculator_title')}</h3>
                <p className="text-sm text-text-secondary">{t('booklet_page.help_calculator_desc')}</p>
              </NavLink>
              <NavLink to="/booking" className="block bg-surface p-5 rounded-3xl shadow-card hover:shadow-lg transition-all duration-300 border border-divider hover:-translate-y-1">
                <UserCheck className="mx-auto h-10 w-10 text-accent mb-3"/>
                <h3 className="font-bold text-text-primary text-xl">{t('booklet_page.help_booking_title')}</h3>
                <p className="text-sm text-text-secondary">{t('booklet_page.help_booking_desc')}</p>
              </NavLink>
              <NavLink to="/faq" className="block bg-surface p-5 rounded-3xl shadow-card hover:shadow-lg transition-all duration-300 border border-divider hover:-translate-y-1">
                <BookOpen className="mx-auto h-10 w-10 text-accent mb-3"/>
                <h3 className="font-bold text-text-primary text-xl">{t('booklet_page.help_faq_title')}</h3>
                <p className="text-sm text-text-secondary">{t('booklet_page.help_faq_desc')}</p>
              </NavLink>
            </div>
             <p className="text-xs text-text-secondary mt-8">{t('booklet_page.disclaimer')}</p>
          </div>
        </section>
      </div>
    </>
  );
};

export default ThyroidBookletPage;