
import React from 'react';
import Head from '../components/Head';
import { NavLink } from 'react-router-dom';
import { Phone, MessageSquare, MapPin, Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import WaveDivider from '../components/WaveDivider';
import OptimizedImage from '../components/OptimizedImage';

const RhinoplastyPage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <>
      <Head
        title={t('rhino.meta_title')}
        description={t('rhino.meta_description')}
      />
      <div className="bg-primary-gradient">
        <div className="container mx-auto px-4 text-center pt-16 md:pt-20 pb-24 md:pb-32">
          <h1 className="text-3xl md:text-4xl font-sans font-semibold text-text-primary mb-3">{t('rhino.hero_title')}</h1>
          <p className="text-lg text-text-primary/90 max-w-3xl mx-auto mb-6">{t('rhino.hero_subtitle')}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <NavLink to="/booking" className="bg-surface text-text-primary font-bold h-12 px-6 rounded-full flex items-center justify-center text-base transition-all duration-150 shadow-soft hover:bg-secondary hover:-translate-y-[1px]">{t('rhino.cta_booking')}</NavLink>
            <a href={`https://api.whatsapp.com/send?phone=8801303801712&text=${encodeURIComponent(t('nav.rhinoplasty') + '?')}`} className="bg-white/20 border border-white/50 text-white font-bold h-12 px-6 rounded-full flex items-center justify-center text-base transition-all duration-150 hover:bg-white/30 hover:-translate-y-[1px]">{t('rhino.cta_whatsapp_ask')}</a>
          </div>
        </div>
        <WaveDivider color="#FFFFFF" className="-mt-24 md:-mt-32"/>
      </div>

      <div className="bg-pastel-gradient-rev">
        <div className="container mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              <section>
                <h2 className="text-3xl font-sans font-semibold text-text-primary mb-4">{t('rhino.indications_title')}</h2>
                <ul className="space-y-2 text-text-secondary">
                    {t('rhino.indications_list').map((item: string, index: number) => (
                      <li key={index} className="flex"><Check className="w-5 h-5 text-primary mr-2 shrink-0" />{item}</li>
                    ))}
                </ul>
              </section>
              
              <section>
                <h2 className="text-3xl font-sans font-semibold text-text-primary mb-4">{t('rhino.gallery_title')}</h2>
                <p className="text-sm text-text-secondary mb-4">{t('rhino.gallery_note')}</p>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                        <h4 className="font-semibold text-sm mb-1">{t('rhino.case1_title')}</h4>
                        <div className="grid grid-cols-2 gap-2">
                          <OptimizedImage src="/images/rhino-case1-before.jpg" baseWidth={200} baseHeight={250} alt="Dorsal hump before" className="rounded-3xl w-full h-auto shadow-card" sizes="(max-width: 640px) 20vw, 15vw"/>
                          <OptimizedImage src="/images/rhino-case1-after.jpg" baseWidth={200} baseHeight={250} alt="After rhinoplasty, smoother profile" className="rounded-3xl w-full h-auto shadow-card" sizes="(max-width: 640px) 20vw, 15vw"/>
                        </div>
                    </div>
                     <div>
                        <h4 className="font-semibold text-sm mb-1">{t('rhino.case2_title')}</h4>
                        <div className="grid grid-cols-2 gap-2">
                          <OptimizedImage src="/images/rhino-case2-before.jpg" baseWidth={200} baseHeight={250} alt="Deviated septum before" className="rounded-3xl w-full h-auto shadow-card" sizes="(max-width: 640px) 20vw, 15vw"/>
                          <OptimizedImage src="/images/rhino-case2-after.jpg" baseWidth={200} baseHeight={250} alt="Straighter nose after" className="rounded-3xl w-full h-auto shadow-card" sizes="(max-width: 640px) 20vw, 15vw"/>
                        </div>
                    </div>
                     <div>
                        <h4 className="font-semibold text-sm mb-1">{t('rhino.case3_title')}</h4>
                         <div className="grid grid-cols-2 gap-2">
                          <OptimizedImage src="/images/rhino-case3-before.jpg" baseWidth={200} baseHeight={250} alt="Previous surgery result" className="rounded-3xl w-full h-auto shadow-card" sizes="(max-width: 640px) 20vw, 15vw"/>
                          <OptimizedImage src="/images/rhino-case3-after.jpg" baseWidth={200} baseHeight={250} alt="After revision rhinoplasty" className="rounded-3xl w-full h-auto shadow-card" sizes="(max-width: 640px) 20vw, 15vw"/>
                        </div>
                    </div>
                </div>
              </section>
            </div>

            <aside className="lg:col-span-1 space-y-6">
              <div className="bg-surface p-5 rounded-3xl shadow-card border border-divider">
                <h3 className="text-xl font-sans font-bold text-text-primary mb-3">{t('rhino.prep_title')}</h3>
                <ul className="list-decimal list-inside space-y-2 text-sm text-text-secondary">
                  {t('rhino.prep_list').map((item: string, index: number) => <li key={index}>{item}</li>)}
                </ul>
              </div>
               <div className="bg-surface p-5 rounded-3xl shadow-card border border-divider">
                <h3 className="text-xl font-sans font-bold text-text-primary mb-3">{t('rhino.recovery_title')}</h3>
                <ul className="list-disc list-inside space-y-2 text-sm text-text-secondary">
                  {t('rhino.recovery_list').map((item: string, index: number) => (
                      <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
};

export default RhinoplastyPage;
