import React, { useState, useMemo, useRef } from 'react';
import Head from '../components/Head';
import { NavLink } from 'react-router-dom';
import { evaluateThyroid } from '../services/thyroidCalculator';
import { ResultType, Severity } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { Youtube, Phone, UserCheck, Video } from 'lucide-react';

type Inputs = { tsh: string; ft4: string; };
type InputKey = keyof Inputs;
type ModalType = "normal_path" | "help_choices" | "abnormal_path" | "appointment_details" | null;

const RANGES = {
  tsh: { lo: 0.4, hi: 4.0, unit: "mIU/L" },
  ft4: { lo: 0.8, hi: 1.8, unit: "ng/dL" },
} as const;

type Result = {
    type: ResultType;
    headlineKey: string;
    advisoryKey: string;
    severity: Severity;
}

const severityClasses: { [key in Severity]: { bg: string, text: string, border: string } } = {
  green: { bg: 'bg-success-bg', text: 'text-success-text', border: 'border-green-300' },
  amber: { bg: 'bg-warning-bg', text: 'text-yellow-800', border: 'border-yellow-400' },
  red: { bg: 'bg-danger-bg', text: 'text-danger-text', border: 'border-red-300' },
};

const Field: React.FC<{
    id: InputKey;
    label: string;
    value: string;
    unit: string;
    inputRef?: React.RefObject<HTMLInputElement>;
    onChange: (key: InputKey, value: string) => void;
    placeholder: string;
}> = ({ id, label, value, unit, inputRef, onChange, placeholder }) => (
    <div className="py-3 border-b border-divider last:border-b-0">
        <label htmlFor={id} className="block text-sm font-medium text-text-primary mb-2">{label}</label>
        <div className="flex items-center gap-4">
            <div className="flex-grow">
                <input
                    id={id}
                    ref={inputRef}
                    className="w-full px-4 py-2 bg-soft text-text-primary border border-divider rounded-xl focus:ring-2 focus:ring-primary focus:border-primary shadow-inner-field text-lg"
                    inputMode="decimal"
                    value={value}
                    onChange={(e) => onChange(id, e.target.value)}
                    placeholder={placeholder}
                />
            </div>
            <div className="w-20 text-text-secondary font-semibold text-right">{unit}</div>
        </div>
    </div>
);

const Modal: React.FC<{ children: React.ReactNode; onClose: () => void; ariaLabel: string; }> = ({ children, onClose, ariaLabel }) => (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in" role="dialog" aria-modal="true" aria-label={ariaLabel}>
        <div className="bg-surface rounded-3xl shadow-card w-full max-w-md relative text-center p-6 transform transition-transform duration-300 animate-slide-up border border-divider">
            <button className="absolute top-2 right-2 text-text-secondary hover:text-text-primary p-1.5 rounded-full bg-soft/80 hover:bg-soft transition-colors z-10" aria-label="Close" onClick={onClose}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            {children}
        </div>
    </div>
);

const ThyroidCalculatorPage: React.FC = () => {
    const { t } = useLanguage();
    const [inputs, setInputs] = useState<Inputs>({ tsh: "", ft4: "" });
    const [result, setResult] = useState<Result | null>(null);
    const [hasCalculated, setHasCalculated] = useState<boolean>(false);
    const [activeModal, setActiveModal] = useState<ModalType>(null);
    const firstInputRef = useRef<HTMLInputElement>(null!);

    const enteredCount = useMemo(
        () => (Object.keys(inputs) as InputKey[]).reduce((n, k) => n + (inputs[k] ? 1 : 0), 0),
        [inputs]
    );

    const onChange = (key: InputKey, v: string) => {
        const next = String(v).replace(",", ".");
        if (next === "" || /^[0-9]*\.?[0-9]*$/.test(next)) {
            setInputs((p) => ({ ...p, [key]: next }));
            setHasCalculated(false);
        }
    };
    
    const resetAll = () => {
        setInputs({ tsh: "", ft4: "" });
        setResult(null);
        setHasCalculated(false);
        setActiveModal(null);
        setTimeout(() => firstInputRef.current?.focus(), 0);
    };

    const parseNum = (v: string): number | undefined => {
        if (v === "" || v == null) return undefined;
        const n = Number(v);
        return Number.isFinite(n) ? n : undefined;
    }

    const onCalculate = () => {
        const tshNum = parseNum(inputs.tsh);
        const ft4Num = parseNum(inputs.ft4);
        const evalResult = evaluateThyroid({ tsh: tshNum, ft4: ft4Num });
        setResult(evalResult);
        setHasCalculated(true);
    };
    
    return (
        <>
            <Head title={t('calc.meta_title')} description={t('calc.meta_description')} />
            <div className="bg-secondary min-h-screen p-4 sm:p-6 md:p-8">
                <div className="max-w-3xl mx-auto">
                    <header className="text-center mb-6">
                        <h1 className="text-base font-semibold text-primary">{t('calc.title_script')}</h1>
                        <h2 className="text-3xl md:text-5xl font-sans font-semibold leading-heading text-text-primary">{t('calc.title_main')}</h2>
                    </header>
                    
                    <main className="bg-surface rounded-3xl shadow-card p-4 sm:p-6 md:p-8">
                        <Field id="tsh" label={`${t('calc.label_tsh')} (${t('calc.normal_range')} ${RANGES.tsh.lo}–${RANGES.tsh.hi})`} value={inputs.tsh} unit={RANGES.tsh.unit} inputRef={firstInputRef} onChange={onChange} placeholder={t('calc.placeholder_enter_value')} />
                        <Field id="ft4" label={`${t('calc.label_ft4')} (${t('calc.normal_range')} ${RANGES.ft4.lo}–${RANGES.ft4.hi})`} value={inputs.ft4} unit={RANGES.ft4.unit} onChange={onChange} placeholder={t('calc.placeholder_enter_value')} />
                        
                        <div className="mt-6 flex flex-col sm:flex-row gap-4">
                            <button
                                className="order-2 sm:order-1 w-full sm:w-auto bg-soft border border-divider text-text-primary font-bold h-14 px-8 rounded-full text-lg flex items-center justify-center transition-all duration-150 shadow-soft hover:bg-soft/70 disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={enteredCount < 1}
                                onClick={resetAll}
                            >
                                {t('calc.reset_btn')}
                            </button>
                            <button
                                className="order-1 sm:order-2 w-full flex-grow bg-primary text-white font-bold h-14 px-8 rounded-full text-xl flex items-center justify-center transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                                disabled={enteredCount < 1}
                                onClick={onCalculate}
                            >
                                {t('calc.calculate_btn')}
                            </button>
                        </div>

                        {hasCalculated && result && (
                            <div className="mt-6 p-4 bg-soft rounded-2xl animate-fade-in" role="region" aria-live="polite">
                                <div className={`text-center font-bold p-3 rounded-xl ${severityClasses[result.severity].bg} ${severityClasses[result.severity].text}`}>
                                    {t('calc.result_title')}: {t(result.headlineKey)}
                                </div>
                                <div className="mt-4 text-center">
                                    <p className="text-text-primary md:text-lg leading-relaxed">{result.type !== 'normal' && '⚠️ '} {t(result.advisoryKey)}</p>
                                </div>
                                <button className="w-full mt-4 bg-primary-dark text-white font-bold h-12 px-8 rounded-full text-lg flex items-center justify-center transition-all duration-150 shadow-soft hover:brightness-110 hover:-translate-y-[1px]" onClick={() => setActiveModal(result.type === 'normal' ? 'normal_path' : 'abnormal_path')}>
                                    {t('calc.next_btn')}
                                </button>
                            </div>
                        )}
                    </main>

                    <footer className="text-center text-xs text-text-secondary/80 mt-6 px-4">
                        {t('calc.footer_disclaimer')}
                    </footer>
                </div>

                {/* Modals */}
                {activeModal === "normal_path" && (
                    <Modal onClose={() => setActiveModal(null)} ariaLabel={String(t('calc.modal_a_title'))}>
                        <h3 className="text-2xl font-semibold text-text-primary">{t('calc.modal_a_title')}</h3>
                        <p className="mt-4 text-text-secondary">{t('calc.modal_a_p1')}</p>
                        <p className="mt-2 text-text-secondary">{t('calc.modal_a_p2')}</p>
                        <p className="mt-2 text-text-secondary">{t('calc.modal_a_p3')}</p>
                        <div className="flex gap-4 mt-6">
                            <button className="flex-1 bg-soft border border-divider text-text-primary font-bold py-3 px-4 rounded-full transition shadow-soft hover:bg-soft/70" onClick={resetAll}>{t('calc.modal_a_finish')}</button>
                            <button className="flex-1 bg-primary text-white font-bold py-3 px-4 rounded-full transition shadow-soft hover:brightness-105" onClick={() => setActiveModal("help_choices")}>{t('calc.modal_a_help')}</button>
                        </div>
                    </Modal>
                )}

                {activeModal === "abnormal_path" && (
                     <Modal onClose={() => setActiveModal(null)} ariaLabel={String(t('calc.modal_c_title'))}>
                        <h3 className="text-2xl font-semibold text-danger-text">{t('calc.modal_c_title')}</h3>
                        <p className="mt-4 text-text-secondary">{t('calc.modal_c_p1')}</p>
                        <p className="mt-2 text-text-secondary">{t('calc.modal_c_p2')}</p>
                        <div className="flex gap-4 mt-6">
                            <button className="flex-1 bg-soft border border-divider text-text-primary font-bold py-3 px-4 rounded-full transition shadow-soft hover:bg-soft/70" onClick={resetAll}>{t('calc.modal_c_finish')}</button>
                            <button className="flex-1 bg-primary text-white font-bold py-3 px-4 rounded-full transition shadow-soft hover:brightness-105" onClick={() => setActiveModal("help_choices")}>{t('calc.modal_c_help')}</button>
                        </div>
                    </Modal>
                )}

                {activeModal === "help_choices" && (
                    <Modal onClose={() => setActiveModal(null)} ariaLabel={String(t('calc.modal_b_title'))}>
                        <h3 className="text-2xl font-semibold text-text-primary mb-4">{t('calc.modal_b_title')}</h3>
                        <div className="space-y-3 text-left">
                            <a className="flex items-center gap-4 p-3 bg-soft rounded-xl hover:bg-soft/70 transition" href={t('links.youtube')} target="_blank" rel="noreferrer">
                                <Youtube className="w-8 h-8 text-red-600"/> <div><h4 className="font-semibold text-text-primary">{t('calc.modal_b_item1_title')}</h4><p className="text-sm text-text-secondary">{t('calc.modal_b_item1_desc')}</p></div>
                            </a>
                            <a className="flex items-center gap-4 p-3 bg-soft rounded-xl hover:bg-soft/70 transition" href={`tel:${t('links.phone')}`}>
                                <Phone className="w-8 h-8 text-green-600"/> <div><h4 className="font-semibold text-text-primary">{t('calc.modal_b_item2_title')}</h4><p className="text-sm text-text-secondary">{t('calc.modal_b_item2_desc')}</p></div>
                            </a>
                            <button className="w-full text-left flex items-center gap-4 p-3 bg-soft rounded-xl hover:bg-soft/70 transition" onClick={() => setActiveModal("appointment_details")}>
                                <UserCheck className="w-8 h-8 text-primary"/> <div><h4 className="font-semibold text-text-primary">{t('calc.modal_b_item3_title')}</h4><p className="text-sm text-text-secondary">{t('calc.modal_b_item3_desc')}</p></div>
                            </button>
                             <a className="flex items-center gap-4 p-3 bg-soft rounded-xl hover:bg-soft/70 transition" href={`tel:${t('links.phone')}`}>
                                <Video className="w-8 h-8 text-blue-600"/> <div><h4 className="font-semibold text-text-primary">{t('calc.modal_b_item4_title')}</h4><p className="text-sm text-text-secondary">{t('calc.modal_b_item4_desc')}</p></div>
                            </a>
                        </div>
                        <button className="w-full mt-6 bg-soft border border-divider text-text-primary font-bold py-3 px-4 rounded-full transition shadow-soft hover:bg-soft/70" onClick={() => setActiveModal(null)}>{t('calc.modal_b_close')}</button>
                    </Modal>
                )}

                {activeModal === "appointment_details" && (
                     <Modal onClose={() => setActiveModal(null)} ariaLabel={String(t('calc.modal_d_title'))}>
                         <h3 className="text-2xl font-semibold text-text-primary mb-4">{t('calc.modal_d_title')}</h3>
                         <div className="text-left text-text-secondary text-sm space-y-1 bg-soft p-4 rounded-xl">
                            <p className="font-bold text-base text-text-primary">{t('calc.modal_d_dr_name')}</p>
                            <p>{t('calc.modal_d_dr_credentials')}</p>
                            <p>{t('calc.modal_d_dr_specialty')}</p>
                             <p className="font-bold text-text-primary pt-2">{t('calc.modal_d_chamber_title')}</p>
                            <p>{t('calc.modal_d_chamber_l1')}</p>
                            <p>{t('calc.modal_d_chamber_l2')}</p>
                            <p>📍 <a href={t('links.maps')} target="_blank" rel="noreferrer" className="text-primary-dark hover:underline">{t('calc.modal_d_maps_link')}</a></p>
                            <p className="font-bold text-text-primary pt-2">{t('calc.modal_d_hours_title')}</p>
                            <p>{t('calc.modal_d_hours_days')}</p>
                            <p>⏰ {t('calc.modal_d_hours_time')}</p>
                         </div>
                         <div className="flex flex-col gap-3 mt-4">
                            <a className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-full transition shadow-soft hover:bg-green-700 flex items-center justify-center gap-2" href={`tel:${t('links.phone')}`}>
                                <Phone size={20}/> {t('calc.modal_d_call_btn')}
                            </a>
                            <button className="w-full bg-soft border border-divider text-text-primary font-bold py-3 px-4 rounded-full transition shadow-soft hover:bg-soft/70" onClick={() => setActiveModal("help_choices")}>
                                {t('calc.modal_d_back_btn')}
                            </button>
                         </div>
                    </Modal>
                )}
            </div>
        </>
    );
};

export default ThyroidCalculatorPage;