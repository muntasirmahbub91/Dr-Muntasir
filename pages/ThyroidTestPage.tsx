
import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import Head from '../components/Head';
import { Check, X, RotateCw, ArrowRight, ChevronLeft, ChevronRight, Phone, UserCheck, BookOpen } from 'lucide-react';
import { useQuiz } from '../contexts/QuizContext';

const quizData = {
  "questions": [
    {"id":"H1","polarity":"hyper","weight":3,"en":{"q":"Have you lost weight without trying?"},"bn":{"q":"কারণ ছাড়াই কি আপনার ওজন কমেছে?"}},
    {"id":"H2","polarity":"hyper","weight":3,"en":{"q":"Do you feel your heart racing or pounding?"},"bn":{"q":"বুক ধড়ফড় বা হৃদস্পন্দন কি বেড়ে যায়?"}},
    {"id":"H3","polarity":"hyper","weight":2,"en":{"q":"Do your hands or fingers tremble/shake?"},"bn":{"q":"হাত বা আঙুল কি কাঁপে?"}},
    {"id":"H4","polarity":"hyper","weight":3,"en":{"q":"Do you feel unusually restless, nervous, or irritable?"},"bn":{"q":"আপনি কি অস্বাভাবিক অস্থির, নার্ভাস বা রেগে যান?"}},
    {"id":"H5","polarity":"hyper","weight":3,"en":{"q":"Do you feel muscle weakness (e.g., climbing stairs, lifting)?"},"bn":{"q":"পেশিতে দুর্বলতা কি টের পান (যেমন সিঁড়ি ওঠা, জিনিস তোলা)?"}},
    {"id":"H6","polarity":"hyper","weight":3,"en":{"q":"Do you have frequent or loose stools?"},"bn":{"q":"বারবার বা পাতলা পায়খানা কি হয়?"}},
    {"id":"H7","polarity":"hyper","weight":3,"en":{"q":"Do you have trouble falling asleep or staying asleep?"},"bn":{"q":"ঘুমাতে সমস্যা হয় বা ঘুম ভেঙে যায়?"}},
    {"id":"H8","polarity":"hyper","weight":3,"en":{"q":"Is your neck swollen in the thyroid area (goiter)?"},"bn":{"q":"থাইরয়েডের জায়গায় গলায় কি ফোলা আছে (গইটার)?"}},
    {"id":"H9","polarity":"hyper","weight":2,"en":{"q":"Do you feel heat-intolerant or sweat more than usual?"},"bn":{"q":"গরম সহ্য হয় না বা স্বাভাবিকের চেয়ে বেশি ঘামেন?"}},
    {"id":"H10","polarity":"hyper","weight":2,"en":{"q":"Do your eyes look puffy, prominent, or feel irritated?"},"bn":{"q":"চোখ কি ফোলা/বেরিয়ে আসা মনে হয় বা জ্বালা করে?"}},
    {"id":"L1","polarity":"hypo","weight":-3,"en":{"q":"Do you feel persistently tired or low on energy?"},"bn":{"q":"সবসময় ক্লান্তি বা শক্তি কম লাগে?"}},
    {"id":"L2","polarity":"hypo","weight":-2,"en":{"q":"Has your weight increased or become hard to reduce?"},"bn":{"q":"ওজন কি বেড়েছে বা কমানো কঠিন হয়েছে?"}},
    {"id":"L3","polarity":"hypo","weight":-2,"en":{"q":"Do you feel unusually sensitive to cold (cold hands/feet)?"},"bn":{"q":"ঠান্ডা কি বেশি লাগে (হাত-পা ঠান্ডা থাকে)?"}},
    {"id":"L4","polarity":"hypo","weight":-1,"en":{"q":"Are you noticing hair fall or thinning/brittle hair?"},"bn":{"q":"চুল ঝরা, পাতলা বা ভঙ্গুর হয়েছে কি?"}},
    {"id":"L5","polarity":"hypo","weight":-1,"en":{"q":"Do you have constipation?"},"bn":{"q":"কোষ্ঠকাঠিন্য আছে কি?"}},
    {"id":"L6","polarity":"hypo","weight":-1,"en":{"q":"Do you feel low mood, sadness, or lack of motivation?"},"bn":{"q":"মন খারাপ/উদাসীনতা বা উদ্দীপনা কম লাগে?"}},
    {"id":"L7","polarity":"hypo","weight":-1,"en":{"q":"Do you have body aches, muscle cramps, or joint pains?"},"bn":{"q":"শরীর ব্যথা, পেশি টান বা জয়েন্ট ব্যথা আছে?"}},
    {"id":"L8","polarity":"hypo","weight":-1,"en":{"q":"Do you feel forgetful or have poor concentration?"},"bn":{"q":"ভুলে যান বা মনোযোগ কমে গেছে?"}}
  ],
  "scoring": {
    "hyper_threshold_min": 5,
    "hypo_threshold_max": -8,
    "result_text": {
      "en": { "hyper":"Your score suggests a possibility of Hyperthyroidism.", "hypo":"Your score suggests a possibility of Hypothyroidism.", "none":"Your score is inconclusive. Please consult a doctor for a proper evaluation." },
      "bn": { "hyper":"আপনার স্কোর অনুযায়ী হাইপারথাইরয়েডিজম হওয়ার সম্ভাবনা রয়েছে।", "hypo":"আপনার স্কোর অনুযায়ী হাইপোথাইরয়েডিজম হওয়ার সম্ভাবনা রয়েছে।", "none":"আপনার স্কোরটি নির্দিষ্ট কোনো ইঙ্গিত দিচ্ছে না। সঠিক মূল্যায়নের জন্য চিকিৎসকের পরামর্শ নিন।" }
    },
    "labs_note": { "en":"Consider checking TSH, Free T4, and Free T3.", "bn":"প্রয়োজনে TSH, Free T4 ও Free T3 পরীক্ষা করুন।" }
  },
  "ui_copy": {
    "en": { "title":"Thyroid Self-Check", "start":"We’ll show one symptom per slide. Tap ✓ if you have it, ✗ if not.", "submit":"See Result", "restart":"Restart Quiz", "get_help": "Get Our Help", "call_now": "Call Now", "thyroid_guide": "Thyroid Guide", "progress":"Question {i} of {n}", "disclaimer":"This is for educational purposes and is not a medical diagnosis. Please see a doctor if you have concerns.", "start_button": "Start Quiz" },
    "bn": { "title":"বাসায় বসে থাইরয়েড পরীক্ষা", "start":"প্রতি স্লাইডে একটি করে উপসর্গ দেখানো হবে। আপনার থাকলে ✓ চাপুন, না থাকলে ✗ চাপুন।", "submit":"ফলাফল দেখুন", "restart":"আবার শুরু করুন", "get_help": "আমাদের সাহায্য নিন", "call_now": "কল করুন", "thyroid_guide": "থাইরয়েড গাইড", "progress":"প্রশ্ন {i} / {n}", "disclaimer":"এটি শুধুমাত্র শিক্ষামূলক উদ্দেশ্যে এবং এটি কোনো ডাক্তারি রোগ নির্ণয় নয়। আপনার উদ্বেগ থাকলে অনুগ্রহ করে একজন ডাক্তারের সাথে দেখা করুন।", "start_button": "শুরু করুন" }
  }
};

type Language = 'en' | 'bn';

const ThyroidTestPage: React.FC = () => {
    const { language } = useLanguage();
    const { setQuizStatus } = useQuiz();
    const [status, setStatus] = useState<'idle' | 'playing' | 'finished'>('idle');
    const [answers, setAnswers] = useState<Record<string, boolean>>({});
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const statusRef = useRef(status);
    useEffect(() => {
        statusRef.current = status;
    }, [status]);

    useEffect(() => {
        setQuizStatus('started');
        return () => {
            if (statusRef.current !== 'finished') {
                setQuizStatus('abandoned');
            }
        };
    }, [setQuizStatus]);

    const questions = quizData.questions;
    const uiText = quizData.ui_copy[language as Language];
    const totalQuestions = questions.length;

    const handleAnswer = (answer: boolean) => {
        if (isAnimating) return;
        setIsAnimating(true);
        const currentQuestion = questions[currentIndex];
        setAnswers(prev => ({...prev, [currentQuestion.id]: answer }));
        
        setTimeout(() => {
            if (currentIndex < totalQuestions - 1) {
                setCurrentIndex(prev => prev + 1);
            } else {
                setStatus('finished');
                setQuizStatus('finished');
            }
            setIsAnimating(false);
        }, 300);
    };

    const handlePrevious = useCallback(() => {
        if (isAnimating || currentIndex === 0) return;
        setIsAnimating(true);
        setTimeout(() => {
            setCurrentIndex(prev => prev - 1);
            setIsAnimating(false);
        }, 300);
    }, [isAnimating, currentIndex]);

    const handleNext = useCallback(() => {
        const currentQuestionAnswered = answers[questions[currentIndex]?.id] !== undefined;
        if (isAnimating || currentIndex >= totalQuestions - 1 || !currentQuestionAnswered) return;
        setIsAnimating(true);
        setTimeout(() => {
            setCurrentIndex(prev => prev + 1);
            setIsAnimating(false);
        }, 300);
    }, [isAnimating, currentIndex, totalQuestions, answers, questions]);


    const handleRestart = () => {
        setAnswers({});
        setCurrentIndex(0);
        setStatus('idle');
        setQuizStatus('started'); // Restarting the quiz
    };
    
    const score = useMemo(() => {
        return questions.reduce((acc, q) => {
            if (answers[q.id]) {
                return acc + q.weight;
            }
            return acc;
        }, 0);
    }, [answers, questions]);

    const result = useMemo(() => {
        const { hyper_threshold_min, hypo_threshold_max, result_text } = quizData.scoring;
        const langResultText = result_text[language as Language];
        if (score >= hyper_threshold_min) return { type: 'hyper', text: langResultText.hyper, color: 'text-danger-text' };
        if (score <= hypo_threshold_max) return { type: 'hypo', text: langResultText.hypo, color: 'text-warning-text' };
        return { type: 'none', text: langResultText.none, color: 'text-text-secondary' };
    }, [score, language]);

    return (
        <>
            <Head
                title={uiText.title}
                description={uiText.disclaimer}
            />
            <div className="bg-secondary min-h-screen pt-12 sm:pt-16 pb-8 px-4 flex flex-col items-center">
                <div className="w-full max-w-md mx-auto">
                    {status === 'idle' && (
                        <div className="text-center bg-surface p-8 rounded-3xl shadow-card animate-fade-in">
                            <h1 className="text-3xl font-sans font-semibold mb-4">{uiText.title}</h1>
                            <p className="text-text-secondary mb-6">{uiText.start}</p>
                            <button onClick={() => setStatus('playing')} className="w-full bg-primary text-white font-bold h-14 px-8 rounded-full text-xl flex items-center justify-center gap-2 transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px]">
                                {uiText.start_button} <ArrowRight size={24} />
                            </button>
                        </div>
                    )}

                    {status === 'playing' && (
                        <div className="bg-surface rounded-3xl shadow-card p-6 min-h-[420px] flex flex-col">
                            <div>
                                <p className="text-center text-sm text-text-secondary mb-2">{uiText.progress.replace('{i}', String(currentIndex + 1)).replace('{n}', String(totalQuestions))}</p>
                                <div className="w-full bg-soft rounded-full h-2 mb-4 overflow-hidden">
                                    <div className="bg-primary h-2 rounded-full transition-all duration-300" style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}></div>
                                </div>
                            </div>

                            <div className="flex-grow flex items-center justify-between">
                                <button onClick={handlePrevious} disabled={currentIndex === 0 || isAnimating} className="text-text-secondary disabled:opacity-20 p-2 transition-opacity" aria-label="Previous question">
                                    <ChevronLeft size={32} />
                                </button>
                                <div className="relative flex-grow flex items-center justify-center">
                                    {questions.map((q, index) => (
                                        <p key={q.id} className={`text-2xl text-center font-semibold text-text-primary absolute w-full px-2 transition-all duration-300 ease-in-out ${
                                            index === currentIndex ? 'opacity-100 translate-x-0' : 
                                            index < currentIndex ? 'opacity-0 -translate-x-full' : 'opacity-0 translate-x-full'
                                        }`}>
                                            {q[language as Language].q}
                                        </p>
                                    ))}
                                </div>
                                <button onClick={handleNext} disabled={currentIndex >= totalQuestions - 1 || answers[questions[currentIndex].id] === undefined || isAnimating} className="text-text-secondary disabled:opacity-20 p-2 transition-opacity" aria-label="Next question">
                                    <ChevronRight size={32} />
                                </button>
                            </div>

                            <div className="flex justify-around items-center gap-4 mt-6">
                                <button onClick={() => handleAnswer(false)} className="w-24 h-24 rounded-full bg-danger-bg text-danger-text flex items-center justify-center shadow-soft transition-transform hover:scale-105" aria-label="No">
                                    <X size={48} strokeWidth={3} />
                                </button>
                                <button onClick={() => handleAnswer(true)} className="w-24 h-24 rounded-full bg-success-bg text-success-text flex items-center justify-center shadow-soft transition-transform hover:scale-105" aria-label="Yes">
                                    <Check size={48} strokeWidth={3} />
                                </button>
                            </div>
                        </div>
                    )}
                    
                    {status === 'finished' && (
                        <div className="animate-fade-in">
                            <div className="bg-surface p-6 rounded-3xl shadow-card mb-6">
                                <h2 className="text-2xl font-sans font-semibold text-center mb-4">{uiText.submit}</h2>
                                <div className={`text-center p-4 rounded-xl mb-4 font-bold ${result.type === 'hyper' ? 'bg-danger-bg' : result.type === 'hypo' ? 'bg-warning-bg' : 'bg-soft'}`}>
                                    <p className={`${result.color} text-lg`}>{result.text}</p>
                                    <p className="text-sm font-normal text-text-secondary mt-1">{quizData.scoring.labs_note[language as Language]}</p>
                                </div>
                                <div className="text-sm text-text-secondary text-center">{`Total Score: ${score}`}</div>
                            </div>
                             <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <button onClick={handleRestart} className="w-full sm:w-auto flex-1 text-center bg-soft text-text-primary font-bold py-3 px-6 rounded-full transition shadow-soft hover:bg-soft/70 text-base flex items-center justify-center gap-2">
                                    <RotateCw size={18} /> {uiText.restart}
                                </button>
                                <NavLink to="/thyroid/booklet" className="w-full sm:w-auto flex-1 text-center bg-soft text-text-primary font-bold py-3 px-6 rounded-full transition shadow-soft hover:bg-soft/70 text-base flex items-center justify-center gap-2">
                                    <BookOpen size={18} /> {uiText.thyroid_guide}
                                </NavLink>
                            </div>
                            <div className="mt-4 flex flex-col sm:flex-row gap-4">
                                <NavLink
                                    to="/booking"
                                    className="w-full sm:w-auto flex-grow text-center bg-surface text-text-primary border border-divider font-bold py-3 px-6 rounded-full transition-all duration-150 shadow-soft hover:bg-secondary hover:-translate-y-[1px] flex items-center justify-center gap-2"
                                >
                                    <UserCheck size={18} />
                                    {uiText.get_help}
                                </NavLink>
                                <a
                                    href="tel:+8801303801712"
                                    className="w-full sm:w-auto flex-grow text-center bg-primary text-white font-bold py-3 px-6 rounded-full transition-all duration-150 shadow-soft hover:brightness-105 hover:-translate-y-[1px] flex items-center justify-center gap-2"
                                >
                                    <Phone size={18} />
                                    {uiText.call_now}
                                </a>
                            </div>
                        </div>
                    )}
                    <p className="text-center text-xs text-text-secondary/80 mt-6">{uiText.disclaimer}</p>
                </div>
            </div>
        </>
    );
};

export default ThyroidTestPage;