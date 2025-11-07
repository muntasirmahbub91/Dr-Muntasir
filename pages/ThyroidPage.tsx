import React from 'react';
import Head from '../components/Head';
import { NavLink } from 'react-router-dom';
import { Phone, MessageSquare, MapPin, CheckCircle, Search, Activity, Stethoscope } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import WaveDivider from '../components/WaveDivider';

const ThyroidPage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <>
      <Head
        title={t('thyroid_page.meta_title')}
        description={t('thyroid_page.meta_description')}
      />
      <div className="bg-pastel-gradient-rev">
        {/* Hero */}
        <section className="text-center pt-16 md:pt-24 bg-primary-gradient text-white relative overflow-hidden">
          <div className="container mx-auto px-4 pb-24 md:pb-32">
            <h1 className="text-3xl md:text-5xl font-sans font-semibold leading-heading mb-4">{t('thyroid_page.hero_title')}</h1>
            <div className="max-w-2xl mx-auto md:text-lg text-white/90 mb-8 bg-white/20 p-6 rounded-3xl shadow-soft border border-white/20 backdrop-blur-sm space-y-2">
                <p>{t('thyroid_page.hero_subtitle_l1')}</p>
                <p>{t('thyroid_page.hero_subtitle_l2')}</p>
                <p className="mt-4 font-bold text-white" dangerouslySetInnerHTML={{ __html: t('thyroid_page.hero_subtitle_l3') }} />
            </div>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <NavLink to="/booking" className="w-full sm:w-auto bg-surface text-text-primary font-bold h-12 px-8 rounded-full text-base flex items-center justify-center transition-all duration-150 shadow-soft hover:bg-secondary hover:-translate-y-[1px]" data-evt="thyroid_booking_click">{t('thyroid_page.cta_booking')}</NavLink>
                <NavLink to="/thyroid/calculator" className="w-full sm:w-auto bg-accent text-text-primary font-bold h-12 px-8 rounded-full text-base flex items-center justify-center transition-all duration-150 border-black/5 shadow-soft hover:bg-accent/80 hover:-translate-y-[1px]" data-evt="thyroid_calc_click">{t('thyroid_page.cta_calculator')}</NavLink>
            </div>
          </div>
          <WaveDivider color="#FFFFFF" className="-mt-24 md:-mt-32"/>
        </section>

        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* When to Visit */}
            <div className="bg-surface p-5 rounded-3xl shadow-card border border-divider">
              <h2 className="text-xl md:text-2xl font-sans font-medium leading-heading mb-4">{t('thyroid_page.when_to_visit_title')}</h2>
              <ul className="space-y-2 text-text-secondary text-base">
                {t('thyroid_page.when_to_visit_list').map((item: string, i: number) => (
                  <li key={i} className="flex items-start"><CheckCircle className="w-5 h-5 text-primary mr-2 mt-1 shrink-0" /><span>{item}</span></li>
                ))}
              </ul>
            </div>
            
            {/* Evaluation Process */}
            <div className="bg-surface p-5 rounded-3xl shadow-card border border-divider">
              <h2 className="text-xl md:text-2xl font-sans font-medium leading-heading mb-4">{t('thyroid_page.evaluation_process_title')}</h2>
              <ul className="space-y-2 text-text-secondary text-base">
                {t('thyroid_page.evaluation_process_list').map((item: string, i: number) => (
                  <li key={i} className="flex items-start"><Search className="w-5 h-5 text-primary mr-2 mt-1 shrink-0" /><span>{item}</span></li>
                ))}
              </ul>
            </div>

            {/* Surgery */}
            <div className="bg-surface p-5 rounded-3xl shadow-card border border-divider">
              <h2 className="text-xl md:text-2xl font-sans font-medium leading-heading mb-4">{t('thyroid_page.surgery_title')}</h2>
              <p className="text-text-secondary text-base">{t('thyroid_page.surgery_desc')}</p>
              <p className="mt-4 text-primary-dark font-semibold bg-primary/20 p-3 rounded-2xl text-base">{t('thyroid_page.surgery_motto')}</p>
            </div>
          </div>
          
          <div className="max-w-4xl mx-auto mt-16 text-text-secondary space-y-6 md:text-lg">
             <p>{t('thyroid_page.philosophy_p1')}</p>
             <p className="font-semibold text-text-primary text-lg md:text-xl border-t border-b border-divider py-4 my-6">{t('thyroid_page.philosophy_p2')}</p>
             <p>{t('thyroid_page.philosophy_p3')}</p>
          </div>

          {/* Appointment */}
          <section className="text-center py-12 mt-16 bg-soft rounded-3xl border border-divider">
              <div className="max-w-xl mx-auto">
                <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading text-text-primary">{t('thyroid_page.appointment_title')}</h2>
                <p className="text-text-secondary my-4 md:text-lg">{t('thyroid_page.appointment_subtitle')}</p>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                 <a href="https://api.whatsapp.com/send?phone=8801303801712" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center bg-primary text-white font-bold h-12 px-6 rounded-full text-base transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]" data-evt="thyroid_whatsapp_click"><MessageSquare className="mr-2" size={20} /> {t('thyroid_page.cta_whatsapp')}</a>
                 <NavLink to="/booking" className="flex items-center justify-center bg-surface text-text-primary border border-divider font-bold h-12 px-6 rounded-full text-base transition-all duration-150 shadow-soft hover:bg-white/50 hover:-translate-y-[1px]" data-evt="thyroid_booking_click">{t('thyroid_page.cta_booking')}</NavLink>
              </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default ThyroidPage;