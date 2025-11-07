import React from 'react';
import Head from '../components/Head';
import { Phone, MessageSquare, MapPin, Calendar, Clock, Building } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import OptimizedImage from '../components/OptimizedImage';

const ContactPage: React.FC = () => {
    const { t } = useLanguage();
    
    const addressLines = [
        t('contact.address_l1'),
        t('contact.address_l2'),
        t('contact.address_l3'),
        t('contact.address_l4')
    ];
    const whatsappLink = `https://api.whatsapp.com/send?phone=880${t('links.phone').substring(1)}&text=${encodeURIComponent(t('booking.whatsapp_prefill_header'))}`;

    return (
        <>
            <Head
                title={t('contact.meta_title')}
                description={t('contact.meta_description')}
            />
            <div className="bg-pastel-gradient">
                <div className="container mx-auto px-4 py-12 md:py-20">
                    <header className="text-center mb-12">
                        <h1 className="text-3xl md:text-5xl font-sans font-semibold leading-heading mb-3">{t('contact.hero_title')}</h1>
                        <p className="md:text-lg text-text-secondary max-w-3xl mx-auto">{t('contact.hero_subtitle')}</p>
                    </header>

                    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
                        
                        {/* Left Column: Details */}
                        <div className="lg:col-span-2 bg-surface p-6 rounded-3xl shadow-card border border-divider space-y-6">
                            <div>
                                <h2 className="text-xl font-sans font-bold text-text-primary flex items-center gap-2 mb-3">
                                    <Building size={22} className="text-primary" />
                                    <span>{t('contact.chamber_address_title')}</span>
                                </h2>
                                <address className="not-italic text-text-secondary">
                                    {addressLines.map((line, i) => <span key={i}>{line}<br/></span>)}
                                </address>
                            </div>
                            <div>
                                <h2 className="text-xl font-sans font-bold text-text-primary flex items-center gap-2 mb-3">
                                    <Clock size={22} className="text-primary" />
                                    <span>{t('about.contact_hours_label')}</span>
                                </h2>
                                <p className="text-text-secondary">{t('about.contact_hours_value')}</p>
                            </div>
                            <div className="pt-4 border-t border-divider">
                                 <h3 className="text-base font-bold text-text-primary mb-2">{t('contact.before_visit_title')}</h3>
                                <ul className="list-disc list-inside space-y-1 text-sm text-text-secondary">
                                    {t('contact.before_visit_items').map((item: string, i: number) => <li key={i}>{item}</li>)}
                                </ul>
                            </div>
                        </div>

                        {/* Right Column: Actions & Map */}
                        <div className="lg:col-span-3 bg-surface p-6 rounded-3xl shadow-card border border-divider space-y-6">
                            <div className="space-y-4">
                                <a href={`tel:${t('links.phone')}`} className="flex items-center gap-4 text-lg font-semibold bg-soft p-4 rounded-2xl hover:bg-soft/70 transition w-full text-left" data-evt="contact_call_click">
                                    <Phone size={24} className="text-primary"/> 
                                    <div>
                                        <span className="block">{t('contact.cta_call_label')}</span>
                                        <span className="text-base font-normal text-text-secondary">{t('links.phone')}</span>
                                    </div>
                                </a>
                                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-lg font-semibold bg-soft p-4 rounded-2xl hover:bg-soft/70 transition w-full text-left" data-evt="contact_whatsapp_click">
                                    <MessageSquare size={24} className="text-primary"/> 
                                    <div>
                                        <span className="block">{t('contact.cta_whatsapp_label')}</span>
                                         <span className="text-base font-normal text-text-secondary">{t('contact.message_on_whatsapp')}</span>
                                    </div>
                                </a>
                            </div>
                             <div className="relative">
                                <a href={t('links.maps')} target="_blank" rel="noopener noreferrer" className="block group" data-evt="contact_maps_click">
                                    <OptimizedImage
                                        src="/images/contact-map.jpg"
                                        baseWidth={600}
                                        baseHeight={400}
                                        alt="Biolab Diagnostics & Consultation Center location on Google Maps"
                                        className="rounded-2xl shadow-lg w-full h-auto object-cover border-4 border-white group-hover:opacity-90 transition-opacity"
                                        sizes="(max-width: 1024px) 90vw, 45vw"
                                    />
                                </a>
                                <NavLink to="/booking" className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4/5 max-w-xs flex items-center justify-center gap-2 text-lg font-bold bg-primary text-white p-3 rounded-full transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]" data-evt="contact_booking_click">
                                    <Calendar size={20} /> 
                                    <span>{t('contact.cta_booking_label')}</span>
                                </NavLink>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ContactPage;
