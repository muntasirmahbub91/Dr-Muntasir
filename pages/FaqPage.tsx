import React from 'react';
import Head from '../components/Head';
import { NavLink } from 'react-router-dom';
import Accordion from '../components/Accordion';
import { useLanguage } from '../contexts/LanguageContext';

const FaqPage: React.FC = () => {
    const { t } = useLanguage();
    const thyroidFaqs: {q: string, a: string}[] = t('faq_thyroid.faqs');
    return (
        <>
        <Head
            title={t('faq_thyroid.meta_title')}
            description={t('faq_thyroid.meta_description')}
        />
        <div className="bg-pastel-gradient">
            <div className="container mx-auto px-4 py-12 md:py-20">
                <header className="text-center mb-10">
                    <h1 className="text-3xl md:text-5xl font-sans font-semibold leading-heading mb-3">{t('faq_thyroid.hero_title')}</h1>
                    <p className="md:text-lg text-text-secondary max-w-3xl mx-auto">{t('faq_thyroid.hero_subtitle')}</p>
                </header>
                
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-8 p-4 bg-soft rounded-2xl">
                        <NavLink to="/faq/ent" className="font-bold text-primary-dark hover:underline text-lg">{t('faq_thyroid.switch_to_ent')}</NavLink>
                    </div>

                    <div className="bg-surface rounded-3xl shadow-card border border-divider">
                        {thyroidFaqs.map((faq, index) => (
                            <Accordion key={index} title={faq.q}>
                                <p>{faq.a}</p>
                            </Accordion>
                        ))}
                    </div>

                    <div className="mt-12 text-center bg-surface p-8 rounded-3xl border border-divider shadow-card">
                        <h2 className="text-2xl md:text-4xl font-sans font-semibold leading-heading text-text-primary mb-4">{t('faq_thyroid.next_step_title')}</h2>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                            <NavLink to="/thyroid/calculator" className="w-full sm:w-auto bg-surface text-text-primary border border-divider font-bold py-3 px-8 rounded-full text-base transition-all duration-150 shadow-soft hover:bg-soft hover:-translate-y-[1px]">🔢 {t('nav.thyroid')} Calculator</NavLink>
                            <NavLink to="/thyroid/booklet" className="w-full sm-w-auto bg-primary text-white font-bold py-3 px-8 rounded-full text-base transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]">📘 {t('nav.thyroid_booklet')}</NavLink>
                            <NavLink to="/booking" className="w-full sm:w-auto bg-soft border border-divider text-text-primary font-bold py-3 px-8 rounded-full text-base transition-all duration-150 shadow-soft hover:bg-white/50 hover:-translate-y-[1px]">👨‍⚕️ {t('nav.booking')}</NavLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default FaqPage;