import React, { useState } from 'react';
import Head from '../components/Head';
import { Phone, MessageSquare, MapPin, Copy } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const divisions = ["Dhaka", "Chattogram", "Rajshahi", "Khulna", "Barishal", "Sylhet", "Rangpur", "Mymensingh"];

const CheckoutPage: React.FC = () => {
    const { t } = useLanguage();
    const [form, setForm] = useState({
        copies: '1',
        name: '',
        phone: '',
        division: 'Dhaka',
        district: '',
        thana: '',
        address: '',
        notes: '',
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const copyBkashNumber = () => {
        navigator.clipboard.writeText(t('checkout.bkash_number'));
        alert(t('checkout.bkash_copied_alert'));
    };
    
    const validate = () => {
        const newErrors: { [key: string]: string } = {};
        if (!form.name) newErrors.name = t('checkout.form_name_error');
        if (!form.phone) newErrors.phone = t('checkout.form_phone_error');
        if (!form.district) newErrors.district = t('checkout.form_district_error');
        if (!form.thana) newErrors.thana = t('checkout.form_thana_error');
        if (!form.address) newErrors.address = t('checkout.form_address_error');
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(validate()) {
            const fullAddress = `${form.address}, ${form.thana}, ${form.district}, ${form.division}`;
            const message = `
${t('checkout.whatsapp_prefill_header')}
${t('checkout.whatsapp_prefill_product')}
${t('checkout.whatsapp_prefill_copies')}: ${form.copies}

${t('checkout.whatsapp_prefill_name')}: ${form.name}
${t('checkout.whatsapp_prefill_phone')}: ${form.phone}
${t('checkout.whatsapp_prefill_address_full')}: ${fullAddress}

${t('checkout.whatsapp_prefill_payment')}
${t('checkout.whatsapp_prefill_notes')}: ${form.notes || "-"}
${t('checkout.whatsapp_prefill_footer')}
            `.trim();

            const encodedMessage = encodeURIComponent(message);
            window.open(`https://api.whatsapp.com/send?phone=8801303801712&text=${encodedMessage}`, '_blank');
        }
    };

  return (
    <>
      <Head
        title={t('checkout.meta_title')}
        description={t('checkout.meta_description')}
      />

      <div className="bg-pastel-gradient">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <header className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-sans font-semibold text-text-primary mb-3">{t('checkout.hero_title')}</h1>
              <p className="text-text-secondary max-w-2xl mx-auto">{t('checkout.hero_subtitle')}</p>
          </header>
          
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="bg-soft p-6 rounded-3xl border border-divider shadow-card">
                <h3 className="text-xl font-sans font-bold text-text-primary mb-3">{t('checkout.price_box_title')}</h3>
                <p className="text-lg text-text-secondary"><span className="line-through">{t('checkout.price_mrp')}</span></p>
                <p className="text-2xl font-bold text-text-primary">{t('checkout.price_today')}</p>
                <p className="mt-3"><strong>{t('checkout.price_advance_label')}</strong> {t('checkout.price_advance_value')}</p>
                <p><strong>{t('checkout.price_cod_label')}</strong> {t('checkout.price_cod_value')}</p>
            </div>
            
            <div className="bg-surface p-6 rounded-3xl shadow-card border border-divider">
              <h3 className="text-xl font-sans font-bold text-text-primary mb-3">{t('checkout.instructions_title')}</h3>
              <ol className="list-decimal list-inside space-y-2 text-text-secondary">
                  <li>{t('checkout.instructions_list')[0]}</li>
                  <li dangerouslySetInnerHTML={{ __html: t('checkout.instructions_list')[1] }} />
                  <li className="flex items-center gap-2 font-bold text-lg text-primary bg-soft p-2 rounded-xl">
                      <span>{t('checkout.bkash_number')}</span>
                      <button onClick={copyBkashNumber} className="p-1 hover:bg-surface rounded-md" title="Copy Number"><Copy size={16}/></button>
                  </li>
                    <li>{t('checkout.instructions_list')[2]}</li>
                  <li>{t('checkout.instructions_list')[3]}</li>
                  <li>{t('checkout.instructions_list')[4]}</li>
              </ol>
            </div>

            <form onSubmit={handleSubmit} className="bg-surface p-6 rounded-3xl shadow-card border border-divider space-y-4">
                <h2 className="text-xl font-sans font-bold text-text-primary mb-2">{t('checkout.form_title')}</h2>
                <div>
                    <label className="block text-sm font-bold text-text-primary">{t('checkout.form_name_label')}</label>
                    <input name="name" value={form.name} onChange={handleChange} className="w-full mt-1 p-2 border bg-soft border-divider rounded-xl shadow-inner-field" />
                    {errors.name && <p className="text-danger-text text-xs">{errors.name}</p>}
                </div>
                <div>
                    <label className="block text-sm font-bold text-text-primary">{t('checkout.form_phone_label')}</label>
                    <input name="phone" type="tel" value={form.phone} onChange={handleChange} className="w-full mt-1 p-2 border bg-soft border-divider rounded-xl shadow-inner-field" />
                    {errors.phone && <p className="text-danger-text text-xs">{errors.phone}</p>}
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold text-text-primary">{t('checkout.form_division_label')}</label>
                        <select name="division" value={form.division} onChange={handleChange} className="w-full mt-1 p-2 border bg-soft border-divider rounded-xl shadow-inner-field">
                            {divisions.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>
                      <div>
                        <label className="block text-sm font-bold text-text-primary">{t('checkout.form_copies_label')}</label>
                          <select name="copies" value={form.copies} onChange={handleChange} className="w-full mt-1 p-2 border bg-soft border-divider rounded-xl shadow-inner-field">
                            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                    </div>
                </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold text-text-primary">{t('checkout.form_district_label')}</label>
                        <input name="district" value={form.district} onChange={handleChange} className="w-full mt-1 p-2 border bg-soft border-divider rounded-xl shadow-inner-field" />
                        {errors.district && <p className="text-danger-text text-xs">{errors.district}</p>}
                    </div>
                      <div>
                        <label className="block text-sm font-bold text-text-primary">{t('checkout.form_thana_label')}</label>
                        <input name="thana" value={form.thana} onChange={handleChange} className="w-full mt-1 p-2 border bg-soft border-divider rounded-xl shadow-inner-field" />
                          {errors.thana && <p className="text-danger-text text-xs">{errors.thana}</p>}
                    </div>
                </div>
                  <div>
                    <label className="block text-sm font-bold text-text-primary">{t('checkout.form_address_label')}</label>
                    <textarea name="address" value={form.address} onChange={handleChange} rows={3} className="w-full mt-1 p-2 border bg-soft border-divider rounded-xl shadow-inner-field" />
                    {errors.address && <p className="text-danger-text text-xs">{errors.address}</p>}
                </div>
                  <div>
                    <label className="block text-sm font-bold text-text-primary">{t('checkout.form_notes_label')}</label>
                    <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} className="w-full mt-1 p-2 border bg-soft border-divider rounded-xl shadow-inner-field" />
                </div>
                <button type="submit" className="w-full mt-4 bg-primary text-white font-bold h-12 px-8 rounded-full text-lg flex items-center justify-center gap-2 transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]" data-evt="checkout_wa_click"><MessageSquare /> {t('checkout.form_submit_button')}</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CheckoutPage;