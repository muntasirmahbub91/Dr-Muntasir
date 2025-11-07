
import React from 'react';
import Head from '../components/Head';
import { NavLink } from 'react-router-dom';
import { Phone, MessageSquare, Check, HelpCircle } from 'lucide-react';
import Accordion from '../components/Accordion';
import { useLanguage } from '../contexts/LanguageContext';
import WaveDivider from '../components/WaveDivider';
import OptimizedImage from '../components/OptimizedImage';

const EarSurgeryPage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <>
      <Head
        title={t('ear_surg.meta_title')}
        description={t('ear_surg.meta_description')}
      />

      <div className="bg-primary-gradient">
        <div className="container mx-auto px-4 text-center pt-16 md:pt-20 pb-24 md:pb-32">
          <h1 className="text-3xl md:text-4xl font-sans font-semibold text-text-primary mb-3">{t('ear_surg.hero_title')}</h1>
          <p className="text-lg text-text-primary/90 max-w-3xl mx-auto mb-6">{t('ear_surg.hero_subtitle')}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <NavLink to="/booking" className="bg-surface text-text-primary font-bold h-12 px-6 rounded-full flex items-center justify-center text-base transition-all duration-150 shadow-soft hover:bg-secondary hover:-translate-y-[1px]">{t('ear_surg.cta_booking')}</NavLink>
            <a href={`https://api.whatsapp.com/send?phone=8801303801712&text=${encodeURIComponent(t('ear_surg.hero_title') + '?')}`} className="bg-white/20 border border-white/50 text-white font-bold h-12 px-6 rounded-full flex items-center justify-center text-base transition-all duration-150 hover:bg-white/30 hover:-translate-y-[1px]">{t('ear_surg.cta_whatsapp_ask')}</a>
          </div>
        </div>
        <WaveDivider color="#FFFFFF" className="-mt-24 md:-mt-32"/>
      </div>

      <div className="bg-pastel-gradient-rev">
        <div className="container mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <section className="mb-10">
                <h2 className="text-3xl font-sans font-semibold text-text-primary mb-4">{t('ear_surg.benefits_title')}</h2>
                <div className="grid sm:grid-cols-3 gap-6 text-center">
                    <div className="bg-surface p-5 rounded-3xl shadow-card border border-divider">
                        <OptimizedImage src="/images/ear-no-scar.jpg" baseWidth={100} baseHeight={100} alt="Canal approach—no outer incision" className="mx-auto rounded-full mb-3" sizes="100px" />
                        <h3 className="font-bold text-text-primary">{t('ear_surg.benefit1')}</h3>
                    </div>
                    <div className="bg-surface p-5 rounded-3xl shadow-card border border-divider">
                        <OptimizedImage src="/images/ear-fast-recovery.jpg" baseWidth={100} baseHeight={100} alt="Ear surgery recovery at a glance" className="mx-auto rounded-full mb-3" sizes="100px" />
                        <h3 className="font-bold text-text-primary">{t('ear_surg.benefit2')}</h3>
                    </div>
                    <div className="bg-surface p-5 rounded-3xl shadow-card border border-divider">
                        <OptimizedImage src="/images/ear-precision.jpg" baseWidth={100} baseHeight={100} alt="Endoscopic ear surgery setup" className="mx-auto rounded-full mb-3" sizes="100px" />
                        <h3 className="font-bold text-text-primary">{t('ear_surg.benefit3')}</h3>
                    </div>
                </div>
              </section>
               <section>
                <h2 className="text-3xl font-sans font-semibold text-text-primary mb-4">{t('ear_surg.faq_title')}</h2>
                <div className="bg-surface rounded-3xl shadow-card border border-divider">
                   {t('ear_surg.faq_list').map((faq: {q: string, a: string}, index: number) => (
                      <Accordion key={index} title={faq.q}>
                          {faq.a}
                      </Accordion>
                   ))}
                </div>
              </section>
            </div>
            <aside className="lg:col-span-2 space-y-6">
              <div className="bg-surface p-5 rounded-3xl shadow-card border border-divider">
                <h3 className="text-xl font-sans font-bold text-text-primary mb-3">{t('ear_surg.indications_title')}</h3>
                <ul className="space-y-2 text-text-secondary">
                  {t('ear_surg.indications_list').map((item: string, index: number) => (
                      <li key={index} className="flex"><Check className="w-5 h-5 text-primary mr-2 shrink-0" />{item}</li>
                  ))}
                </ul>
              </div>
               <div className="bg-surface p-5 rounded-3xl shadow-card border border-divider">
                <h3 className="text-xl font-sans font-bold text-text-primary mb-3">{t('ear_surg.procedures_title')}</h3>
                <ul className="list-disc list-inside space-y-2 text-text-secondary">
                  {t('ear_surg.procedures_list').map((item: string, index: number) => (
                      <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
                  ))}
                </ul>
              </div>
               <p className="text-xs text-center text-text-secondary">{t('ear_surg.disclaimer')}</p>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
};

export default EarSurgeryPage;
