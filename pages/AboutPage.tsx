import React from 'react';
import Head from '../components/Head';
import { NavLink } from 'react-router-dom';
import { Phone, MessageSquare } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import WaveDivider from '../components/WaveDivider';
import OptimizedImage from '../components/OptimizedImage';

const AboutPage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <>
      <Head
        title={t('about.meta_title')}
        description={t('about.meta_description')}
      />

      <div className="bg-pastel-gradient">
        <div className="container mx-auto px-4 pt-12 md:pt-20">
          <section className="text-center">
              <OptimizedImage
                src="/images/about-dr-muntasir-portrait.jpg"
                baseWidth={150}
                baseHeight={150}
                alt="Dr. Muntasir in clinic."
                className="mx-auto rounded-full mb-6 w-36 h-36 object-cover shadow-lg shadow-primary/20 ring-4 ring-white"
                eager={true}
                sizes="144px"
              />
              <h1 className="text-3xl md:text-5xl font-sans font-semibold leading-heading mb-2">{t('about.hero_name')}</h1>
              <p className="md:text-lg text-text-secondary max-w-2xl mx-auto mb-8">{t('about.hero_motto')}</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <NavLink to="/booking" className="bg-primary text-white font-bold h-12 px-6 rounded-full text-base flex items-center justify-center transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]" data-evt="about_hero_cta">{t('about.cta_booking')}</NavLink>
                  <a href="https://api.whatsapp.com/send?phone=8801303801712" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center bg-surface text-text-primary border border-divider font-bold h-12 px-6 rounded-full text-base transition-all duration-150 shadow-soft hover:bg-secondary hover:-translate-y-[1px]" data-evt="about_whatsapp_click"><MessageSquare className="mr-2" /> {t('about.cta_whatsapp')}</a>
              </div>
          </section>
        </div>
        <WaveDivider color="#F8F6F2" />
      </div>

      <div className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-16">
              <section>
                  <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading mb-6">{t('about.section_bio_title')}</h2>
                  <p className="text-text-secondary text-base md:text-lg">{t('about.section_bio_content')}</p>
              </section>

              <section>
                  <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading mb-6">{t('about.section_credentials_title')}</h2>
                  <ul className="list-disc list-inside text-text-secondary space-y-2 text-base md:text-lg">
                      {t('about.credentials_list').map((item: string, index: number) => (
                         <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
                      ))}
                  </ul>
                  <OptimizedImage
                    src="/images/about-awards.jpg"
                    baseWidth={600}
                    baseHeight={150}
                    alt="Professional milestones."
                    className="mt-6 rounded-3xl shadow-card w-full h-auto object-cover"
                    sizes="(max-width: 800px) 90vw, 768px"
                  />
              </section>
              
              <section>
                  <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading mb-6">{t('about.section_philosophy_title')}</h2>
                   <OptimizedImage
                      src="/images/about-patient-education.jpg"
                      baseWidth={600}
                      baseHeight={300}
                      alt="Explaining thyroid report to patient."
                      className="float-right ml-6 mb-4 rounded-3xl shadow-card w-full md:w-1/3 h-auto object-cover"
                      sizes="(max-width: 768px) 90vw, 30vw"
                   />
                  <ul className="list-disc list-inside text-text-secondary space-y-2 text-base md:text-lg">
                      {t('about.philosophy_list').map((item: string, index: number) => (
                         <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
                      ))}
                  </ul>
              </section>

              <section>
                  <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading mb-6">{t('about.section_treat_title')}</h2>
                  <OptimizedImage
                    src="/images/about-surgery-prep.jpg"
                    baseWidth={600}
                    baseHeight={300}
                    alt="Preparing for endoscopic ear surgery."
                    className="float-left mr-6 mb-4 rounded-3xl shadow-card w-full md:w-1/3 h-auto object-cover"
                    sizes="(max-width: 768px) 90vw, 30vw"
                  />
                  <p className="text-text-secondary text-base md:text-lg">{t('about.treat_content')}</p>
              </section>

              <section>
                   <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading mb-6">{t('about.section_community_title')}</h2>
                   <OptimizedImage
                      src="/images/about-teaching.jpg"
                      baseWidth={600}
                      baseHeight={300}
                      alt="Teaching ENT & Head–Neck surgery."
                      className="float-right ml-6 mb-4 rounded-3xl shadow-card w-full md:w-1/3 h-auto object-cover"
                      sizes="(max-width: 768px) 90vw, 30vw"
                   />
                  <p className="text-text-secondary text-base md:text-lg">{t('about.community_content')}</p>
              </section>
              
              <section>
                  <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading mb-6">{t('about.section_contact_title')}</h2>
                   <div className="bg-surface p-6 rounded-3xl shadow-card border border-divider">
                      <p className="font-semibold text-text-primary">{t('about.contact_address_label')} <span className="font-normal text-text-secondary">{t('about.contact_address_value')}</span></p>
                      <p className="font-semibold text-text-primary mt-2">{t('about.contact_phone_label')} <a href="tel:+8801303801712" className="text-primary-dark hover:underline">{t('about.contact_phone_value')}</a></p>
                      <p className="font-semibold text-text-primary mt-2">{t('about.contact_maps_label')} <a href="https://maps.app.goo.gl/rwaXrBAahSVuJbiq7" target="_blank" rel="noopener noreferrer" className="text-primary-dark hover:underline">{t('about.contact_maps_value')}</a></p>
                      <p className="font-semibold text-text-primary mt-2">{t('about.contact_hours_label')} <span className="font-normal text-text-secondary">{t('about.contact_hours_value')}</span></p>
                      <p className="mt-4 text-sm bg-soft p-3 rounded-2xl"><strong>{t('about.contact_before_visit_title')}</strong> {t('about.contact_before_visit_content')}</p>
                  </div>
              </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;