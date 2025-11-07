
import React from 'react';
import { NavLink } from 'react-router-dom';
import Head from '../components/Head';
import { useLanguage } from '../contexts/LanguageContext';
import OptimizedImage from '../components/OptimizedImage';

const StorePage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <>
      <Head
        title={t('store.meta_title')}
        description={t('store.meta_description')}
      />
      <div className="bg-pastel-gradient">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <header className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-sans font-semibold text-text-primary mb-3">{t('store.hero_title')}</h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">{t('store.hero_subtitle')}</p>
          </header>

          <div className="max-w-md mx-auto">
            <NavLink to="/thyroid/booklet" className="block bg-surface p-5 rounded-3xl shadow-card border border-divider hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-center gap-6">
                <OptimizedImage
                  src="/images/booklet-cover.jpg"
                  baseWidth={100}
                  baseHeight={125}
                  alt="Thyroid Booklet"
                  className="w-24 h-auto rounded-2xl shadow-soft"
                  sizes="96px"
                />
                <div>
                  <h2 className="text-xl font-sans font-bold text-text-primary">{t('store.booklet_title')}</h2>
                  <p className="text-text-secondary mt-1">{t('store.booklet_desc')}</p>
                  <p className="mt-3 text-primary-dark font-bold">{t('store.booklet_cta')}</p>
                </div>
              </div>
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
};

export default StorePage;
