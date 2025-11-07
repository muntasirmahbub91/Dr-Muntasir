

import React from 'react';
import Head from '../components/Head';
import { NavLink } from 'react-router-dom';
import { Ear, HeartPulse, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import WaveDivider from '../components/WaveDivider';
import OptimizedImage from '../components/OptimizedImage';

const EntServicesPage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <>
      <Head
        title={t('ent.meta_title')}
        description={t('ent.meta_description')}
      />
      <div className='bg-pastel-gradient'>
        <div className="container mx-auto px-4 pt-12 md:pt-20">
          <header className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-sans font-semibold leading-heading mb-3">{t('ent.hero_title')}</h1>
            <p className="md:text-lg text-text-secondary max-w-3xl mx-auto">{t('ent.hero_subtitle')}</p>
          </header>
        </div>
        <WaveDivider color="#F4F6F8" />
      </div>

      <div className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {/* Ear Services */}
            <section className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center mb-4">
                  <Ear className="w-10 h-10 text-primary mr-3"/>
                  <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading text-text-primary">{t('ent.ear_section_title')}</h2>
                </div>
                <p className="text-text-secondary mb-4 text-base md:text-lg">
                  {t('ent.ear_section_desc')}
                </p>
                <ul className="list-disc list-inside text-text-secondary space-y-1 mb-6 text-base md:text-lg">
                    {t('ent.ear_benefits').map((benefit: string, index: number) => (
                      <li key={index}>{benefit}</li>
                    ))}
                </ul>
                <div className="flex gap-4">
                  <NavLink to="/booking" className="bg-primary text-white font-bold h-12 px-5 rounded-full flex text-base items-center justify-center transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]">{t('ent.cta_booking')}</NavLink>
                  <NavLink to="/ear-surgery" className="bg-surface text-text-primary border border-divider font-bold h-12 px-5 rounded-full flex text-base items-center justify-center transition-all duration-150 shadow-soft hover:bg-secondary/80 hover:-translate-y-[1px]">{t('ent.cta_ear_details')}</NavLink>
                </div>
              </div>
              <OptimizedImage
                src="/images/ent-ear-exam.jpg"
                baseWidth={500}
                baseHeight={350}
                alt="Endoscopic ear surgery setup"
                className="rounded-3xl shadow-card w-full h-auto object-cover"
                sizes="(max-width: 768px) 90vw, 45vw"
                eager={true}
              />
            </section>

            {/* Nose & Sinus Services */}
            <section className="grid md:grid-cols-2 gap-8 items-center">
              <OptimizedImage
                src="/images/ent-sinus-exam.jpg"
                baseWidth={500}
                baseHeight={350}
                alt="FESS & septoplasty overview"
                className="rounded-3xl shadow-card w-full h-auto object-cover order-last md:order-first"
                sizes="(max-width: 768px) 90vw, 45vw"
              />
              <div>
                <div className="flex items-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-primary mr-3" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 0-4 4v0a4 4 0 0 0 4 4Z"/><path d="M18.5 13a8 8 0 1 0-13 0"/><path d="M12 11v11"/></svg>
                  <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading text-text-primary">{t('ent.nose_section_title')}</h2>
                </div>
                <p className="text-text-secondary mb-6 text-base md:text-lg">
                  {t('ent.nose_section_desc')}
                </p>
                <div className="flex gap-4">
                  <NavLink to="/booking" className="bg-primary text-white font-bold h-12 px-5 rounded-full flex text-base items-center justify-center transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]">{t('ent.cta_booking')}</NavLink>
                  <NavLink to="/booking" className="bg-surface text-text-primary border border-divider font-bold h-12 px-5 rounded-full flex text-base items-center justify-center transition-all duration-150 shadow-soft hover:bg-secondary/80 hover:-translate-y-[1px]">{t('ent.cta_contact')}</NavLink>
                </div>
              </div>
            </section>

            {/* Other Services */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-surface rounded-3xl shadow-card border border-divider overflow-hidden flex flex-col">
                <OptimizedImage
                  src="/images/ent-tonsil-exam.jpg"
                  baseWidth={400}
                  baseHeight={400}
                  alt={t('ent.other_services_tonsil_title')}
                  className="w-full aspect-square object-cover"
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 30vw"
                />
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-xl md:text-2xl font-sans font-medium leading-heading mb-2">{t('ent.other_services_tonsil_title')}</h3>
                  <p className="text-text-secondary text-base flex-grow mb-4">{t('ent.other_services_tonsil_desc')}</p>
                   <div className="flex gap-3 mt-auto pt-4">
                     <NavLink to="/booking" className="flex-1 text-center bg-primary text-white font-bold h-10 px-4 rounded-full text-sm transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-px flex items-center justify-center">{t('ent.cta_booking')}</NavLink>
                     <a href={`tel:${t('links.phone')}`} className="flex-1 text-center bg-surface text-text-primary border border-divider font-bold h-10 px-4 rounded-full text-sm transition-all duration-150 shadow-soft hover:bg-secondary/80 hover:-translate-y-px flex items-center justify-center">{t('home.hero_cta_call')}</a>
                  </div>
                </div>
              </div>
              <div className="bg-surface rounded-3xl shadow-card border border-divider overflow-hidden flex flex-col">
                 <OptimizedImage
                  src="/images/ent-voice-laryngoscopy.jpg"
                  baseWidth={400}
                  baseHeight={400}
                  alt={t('ent.other_services_voice_title')}
                  className="w-full aspect-square object-cover"
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 30vw"
                />
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-xl md:text-2xl font-sans font-medium leading-heading mb-2">{t('ent.other_services_voice_title')}</h3>
                  <p className="text-text-secondary text-base flex-grow mb-4">{t('ent.other_services_voice_desc')}</p>
                   <div className="flex gap-3 mt-auto pt-4">
                     <NavLink to="/booking" className="flex-1 text-center bg-primary text-white font-bold h-10 px-4 rounded-full text-sm transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-px flex items-center justify-center">{t('ent.cta_booking')}</NavLink>
                     <a href={`tel:${t('links.phone')}`} className="flex-1 text-center bg-surface text-text-primary border border-divider font-bold h-10 px-4 rounded-full text-sm transition-all duration-150 shadow-soft hover:bg-secondary/80 hover:-translate-y-px flex items-center justify-center">{t('home.hero_cta_call')}</a>
                  </div>
                </div>
              </div>
              <div className="bg-surface rounded-3xl shadow-card border border-divider overflow-hidden flex flex-col">
                <OptimizedImage
                  src="/images/ent-pediatric-care.jpg"
                  baseWidth={400}
                  baseHeight={400}
                  alt={t('ent.other_services_peds_title')}
                  className="w-full aspect-square object-cover"
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 30vw"
                />
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-xl md:text-2xl font-sans font-medium leading-heading mb-2">{t('ent.other_services_peds_title')}</h3>
                  <p className="text-text-secondary text-base flex-grow mb-4">{t('ent.other_services_peds_desc')}</p>
                   <div className="flex gap-3 mt-auto pt-4">
                     <NavLink to="/booking" className="flex-1 text-center bg-primary text-white font-bold h-10 px-4 rounded-full text-sm transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-px flex items-center justify-center">{t('ent.cta_booking')}</NavLink>
                     <a href={`tel:${t('links.phone')}`} className="flex-1 text-center bg-surface text-text-primary border border-divider font-bold h-10 px-4 rounded-full text-sm transition-all duration-150 shadow-soft hover:bg-secondary/80 hover:-translate-y-px flex items-center justify-center">{t('home.hero_cta_call')}</a>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Thyroid Pointer */}
            <section className="bg-surface p-8 rounded-3xl text-center shadow-card">
              <HeartPulse className="w-12 h-12 text-primary mx-auto mb-3"/>
              <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading mb-2">{t('ent.thyroid_promo_title')}</h2>
              <p className="text-text-secondary mb-6 max-w-xl mx-auto md:text-lg">{t('ent.thyroid_promo_desc')}</p>
              <div className="flex flex-wrap justify-center gap-4">
                  <NavLink to="/thyroid" className="bg-primary text-white font-bold py-2 px-5 rounded-full text-base transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]">{t('ent.thyroid_promo_cta_clinic')}</NavLink>
                  <NavLink to="/thyroid/calculator" className="bg-surface text-text-primary border border-divider font-bold py-2 px-5 rounded-full text-base transition-all duration-150 shadow-soft hover:bg-secondary hover:-translate-y-[1px]">{t('ent.thyroid_promo_cta_calculator')}</NavLink>
                  <NavLink to="/thyroid/booklet" className="bg-surface text-text-primary border border-divider font-bold py-2 px-5 rounded-full text-base transition-all duration-150 shadow-soft hover:bg-secondary hover:-translate-y-[1px]">{t('ent.thyroid_promo_cta_booklet')}</NavLink>
              </div>
            </section>

            {/* Why Choose */}
            <section>
              <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading mb-8 text-center">{t('ent.why_choose_title')}</h2>
              <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {t('ent.why_choose_reasons').map((reason: string, index: number) => (
                    <div key={index} className="flex items-center bg-surface p-4 rounded-2xl shadow-soft border border-divider">
                      <CheckCircle className="w-6 h-6 text-primary mr-3 shrink-0" />
                      <span className="font-medium text-text-primary">{reason}</span>
                    </div>
                  ))}
              </div>
            </section>
            
            {/* CTA Section */}
            <section className="text-center py-10 bg-surface rounded-3xl mt-12 border border-divider shadow-card">
                <NavLink to="/booking" className="bg-primary text-white font-bold py-4 px-10 rounded-full text-lg transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]" data-evt="ent_book_click">{t('ent.final_cta_button')}</NavLink>
                <div className="mt-6 flex justify-center gap-6">
                   <a href="https://api.whatsapp.com/send?phone=8801303801712" className="font-semibold text-primary-dark hover:underline" data-evt="ent_whatsapp_click">{t('ent.final_cta_whatsapp')}</a>
                   <span className="text-divider">|</span>
                   <a href="tel:+8801303801712" className="font-semibold text-primary-dark hover:underline" data-evt="ent_call_click">{t('ent.final_cta_call')}</a>
                </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default EntServicesPage;