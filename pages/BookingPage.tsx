import React, { useState } from 'react';
import Head from '../components/Head';
import { Phone, MessageSquare, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const BookingPage: React.FC = () => {
    const { t } = useLanguage();
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [date, setDate] = useState('');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const validate = () => {
        const newErrors: { [key: string]: string } = {};
        if (!name.trim()) newErrors.name = t('booking.form_name_error');
        
        const phoneRegex = /^(?:\+?88)?01[3-9]\d{8}$/;
        if (!phone.trim()) {
            newErrors.phone = t('booking.form_phone_error_required');
        } else if (!phoneRegex.test(phone.trim())) {
            newErrors.phone = t('booking.form_phone_error_invalid');
        }

        if (!message.trim() || message.trim().length < 5) {
            newErrors.message = t('booking.form_problem_error');
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            const prefilledText = `${t('booking.whatsapp_prefill_header')}:\n• ${t('booking.whatsapp_prefill_name')}: ${name}\n• ${t('booking.whatsapp_prefill_phone')}: ${phone}\n• ${t('booking.whatsapp_prefill_date')}: ${date || '-'}\n• ${t('booking.whatsapp_prefill_problem')}: ${message}`;
            const encodedText = encodeURIComponent(prefilledText);
            window.open(`https://api.whatsapp.com/send?phone=8801303801712&text=${encodedText}`, '_blank');
        }
    };
    
    return (
        <>
        <Head
            title={t('booking.meta_title')}
            description={t('booking.meta_description')}
        />
        <div className="bg-pastel-gradient">
            <div className="container mx-auto px-4 py-12 md:py-20">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Contact Info */}
                    <div className="space-y-6">
                        <div className="bg-surface p-5 rounded-3xl shadow-card border border-divider">
                            <h2 className="text-xl font-sans font-bold text-text-primary mb-3">{t('booking.contact_info_title')}</h2>
                            <address className="not-italic text-text-secondary">
                                {t('booking.address_l1')}<br/>
                                {t('booking.address_l2')}<br/>
                                {t('booking.address_l3')}<br/>
                                {t('booking.address_l4')}
                            </address>
                            <p className="mt-4 text-center">{t('booking.phone_label')} <strong>{t('booking.phone_value')}</strong></p>
                            <div className="mt-4 flex flex-row gap-3">
                                <a href={`https://api.whatsapp.com/send?phone=8801303801712&text=${encodeURIComponent(t('booking.whatsapp_prefill_header'))}`} className="flex-1 text-center bg-primary text-white font-bold h-12 px-4 rounded-full text-base transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px] flex items-center justify-center gap-2"><MessageSquare size={20} /> WhatsApp</a>
                                <a href="tel:+8801303801712" className="flex-1 text-center bg-surface text-text-primary border border-divider font-bold h-12 px-4 rounded-full text-base transition-all duration-150 shadow-soft hover:bg-secondary hover:-translate-y-[1px] flex items-center justify-center gap-2"><Phone size={20} /> Call</a>
                            </div>
                        </div>
                        <div className="bg-soft p-6 rounded-3xl border border-divider">
                            <h2 className="text-xl font-sans font-bold text-text-primary mb-3">{t('booking.before_visit_title')}</h2>
                            <ul className="list-disc list-inside space-y-2 text-text-primary">
                                {t('booking.before_visit_list').map((item: string, i: number) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>
                    </div>

                    {/* Booking Form */}
                    <div className="bg-surface p-6 md:p-8 rounded-3xl shadow-card border border-divider">
                        <h2 className="text-xl font-sans font-bold text-text-primary mb-4">{t('booking.form_title')}</h2>
                        <form onSubmit={handleSubmit} noValidate>
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-bold text-text-primary mb-1">{t('booking.form_name_label')}</label>
                                    <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-2 border bg-soft border-divider rounded-xl focus:ring-2 focus:ring-primary focus:border-primary shadow-inner-field" required />
                                    {errors.name && <p className="text-danger-text text-xs mt-1">{errors.name}</p>}
                                </div>
                                 <div>
                                    <label htmlFor="phone" className="block text-sm font-bold text-text-primary mb-1">{t('booking.form_phone_label')}</label>
                                    <input type="tel" id="phone" value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-4 py-2 border bg-soft border-divider rounded-xl focus:ring-2 focus:ring-primary focus:border-primary shadow-inner-field" required />
                                    <p className="text-label text-text-secondary mt-1">{t('booking.form_phone_helper')}</p>
                                    {errors.phone && <p className="text-danger-text text-xs mt-1">{errors.phone}</p>}
                                </div>
                                 <div>
                                    <label htmlFor="date" className="block text-sm font-bold text-text-primary mb-1">{t('booking.form_date_label')}</label>
                                    <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} className="w-full px-4 py-2 border bg-soft border-divider rounded-xl focus:ring-2 focus:ring-primary focus:border-primary shadow-inner-field" />
                                </div>
                                 <div>
                                    <label htmlFor="message" className="block text-sm font-bold text-text-primary mb-1">{t('booking.form_problem_label')}</label>
                                    <textarea id="message" value={message} onChange={e => setMessage(e.target.value)} rows={3} className="w-full px-4 py-2 border bg-soft border-divider rounded-xl focus:ring-2 focus:ring-primary focus:border-primary shadow-inner-field" placeholder={t('booking.form_problem_placeholder')} required></textarea>
                                    {errors.message && <p className="text-danger-text text-xs mt-1">{errors.message}</p>}
                                </div>
                            </div>
                            <button type="submit" className="w-full mt-6 bg-primary text-white font-bold h-12 px-8 rounded-full text-lg flex items-center justify-center transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]" data-evt="booking_submit">{t('booking.form_submit_button')}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default BookingPage;