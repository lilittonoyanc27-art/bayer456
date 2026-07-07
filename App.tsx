import { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  MessageSquare,
  GraduationCap,
  RefreshCw,
  ChevronRight,
  ChevronLeft,
  Volume2,
  VolumeX,
  CheckCircle,
  XCircle,
  Award,
  Sparkles,
  HelpCircle,
  Languages,
  Check,
  RotateCcw,
  Eye,
  EyeOff,
  User,
  ExternalLink,
  BookMarked
} from 'lucide-react';

import {
  dialogLines,
  readingSentences,
  quizQuestions,
  vocabularyWords,
  DialogLine,
  ReadingSentence,
  QuizQuestion,
  VocabularyWord
} from './data';

export default function App() {
  // Navigation & Tab state
  const [activeTab, setActiveTab] = useState<'dialog' | 'reading' | 'flashcards' | 'quiz'>('dialog');

  // Translation visibility states
  const [revealedDialogLines, setRevealedDialogLines] = useState<Record<number, boolean>>({});
  const [revealedReadingSentences, setRevealedReadingSentences] = useState<Record<number, boolean>>({});

  // Audio state
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [ttsSupported, setTtsSupported] = useState(false);

  // Flashcards state
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [learnedWords, setLearnedWords] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('es_hy_learned_words');
    return saved ? JSON.parse(saved) : {};
  });

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

  // Check TTS support on mount
  useEffect(() => {
    if ('speechSynthesis' in window) {
      setTtsSupported(true);
    }
  }, []);

  // Save learned words to localStorage
  const markAsLearned = (wordSpanish: string, val: boolean) => {
    const updated = { ...learnedWords, [wordSpanish]: val };
    setLearnedWords(updated);
    localStorage.setItem('es_hy_learned_words', JSON.stringify(updated));
  };

  // Categories list
  const categories = useMemo(() => {
    const cats = new Set<string>();
    cats.add('Todos');
    vocabularyWords.forEach((w) => cats.add(w.category));
    return Array.from(cats);
  }, []);

  // Filtered vocabulary list
  const filteredVocabulary = useMemo(() => {
    let list = vocabularyWords;
    if (selectedCategory !== 'Todos') {
      list = vocabularyWords.filter((w) => w.category === selectedCategory);
    }
    return list;
  }, [selectedCategory]);

  // Adjust card index when category changes
  useEffect(() => {
    setCurrentCardIndex(0);
    setIsFlipped(false);
  }, [selectedCategory]);

  // Speech synthesis play function
  const playSpanishText = (id: string, text: string) => {
    if (!ttsSupported) return;

    window.speechSynthesis.cancel();
    setSpeakingId(id);

    // Filter out names if in dialogue line
    const cleanText = text.replace(/^(Lucía:|Carlos:)/i, '').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'es-ES';
    utterance.rate = 0.85; // slightly slower for learners

    utterance.onend = () => {
      setSpeakingId(null);
    };

    utterance.onerror = () => {
      setSpeakingId(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setSpeakingId(null);
  };

  // Toggle dialogue line translation
  const toggleDialogLine = (id: number) => {
    setRevealedDialogLines((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Toggle reading sentence translation
  const toggleReadingSentence = (id: number) => {
    setRevealedReadingSentences((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Reveal / Hide all helpers
  const revealAllDialog = () => {
    const allRevealed: Record<number, boolean> = {};
    dialogLines.forEach((line) => {
      allRevealed[line.id] = true;
    });
    setRevealedDialogLines(allRevealed);
  };

  const hideAllDialog = () => {
    setRevealedDialogLines({});
  };

  const revealAllReading = () => {
    const allRevealed: Record<number, boolean> = {};
    readingSentences.forEach((sentence) => {
      allRevealed[sentence.id] = true;
    });
    setRevealedReadingSentences(allRevealed);
  };

  const hideAllReading = () => {
    setRevealedReadingSentences({});
  };

  // Quiz calculations
  const handleSelectAnswer = (questionId: number, answerKey: string) => {
    if (quizSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: answerKey
    }));
  };

  const submitQuiz = () => {
    let score = 0;
    quizQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        score += 1;
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
    setActiveQuestionIndex(0);
  };

  // Navigation for flashcards
  const handleNextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCardIndex((prev) => (prev + 1) % filteredVocabulary.length);
    }, 150);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCardIndex((prev) => (prev - 1 + filteredVocabulary.length) % filteredVocabulary.length);
    }, 150);
  };

  const handleRandomCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * filteredVocabulary.length);
      setCurrentCardIndex(randomIndex);
    }, 150);
  };

  // Progress metrics
  const dialogInteractedCount = Object.keys(revealedDialogLines).filter(k => revealedDialogLines[Number(k)]).length;
  const readingInteractedCount = Object.keys(revealedReadingSentences).filter(k => revealedReadingSentences[Number(k)]).length;
  const totalLearnedCount = Object.keys(learnedWords).filter(k => learnedWords[k]).length;

  return (
    <div className="min-h-screen bg-amber-50 text-slate-800 flex flex-col antialiased">
      {/* HEADER SECTION */}
      <header className="sticky top-0 z-50 bg-white border-b-4 border-amber-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-[0_4px_0_0_#c2410c] shrink-0">
              ES
            </div>
            <div>
              <h1 id="app-title" className="text-2xl font-black text-slate-800 tracking-tight flex items-center flex-wrap gap-1">
                Aprender Español <span className="text-orange-500">/</span> <span className="text-blue-600">Հայերեն</span>
              </h1>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ինտերակտիվ ուսուցում Լուսիայի և Կառլոսի հետ</p>
            </div>
          </div>

          {/* Quick Progress Dashboard */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-emerald-100 px-4 py-2 rounded-full border-2 border-emerald-200 text-emerald-700 font-bold text-xs uppercase tracking-wider shadow-xs" title="Երկխոսության բացահայտված նախադասություններ">
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>Երկխոսություն: {dialogInteractedCount}/{dialogLines.length}</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full border-2 border-blue-200 text-blue-700 font-bold text-xs uppercase tracking-wider shadow-xs" title="Ընթերցանության բացահայտված նախադասություններ">
              <BookOpen className="w-3.5 h-3.5 text-blue-600" />
              <span>Տեքստ: {readingInteractedCount}/{readingSentences.length}</span>
            </div>
            <div className="flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full border-2 border-orange-200 text-orange-700 font-bold text-xs uppercase tracking-wider shadow-xs" title="Սովորած բառեր">
              <BookMarked className="w-3.5 h-3.5 text-orange-600" />
              <span>Բառեր: {totalLearnedCount}/{vocabularyWords.length}</span>
            </div>
          </div>
        </div>

        {/* TOP NAVIGATION TABS WITH 3D BARS */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-3">
          <nav className="flex flex-wrap gap-2.5 py-2">
            <button
              id="tab-dialog"
              onClick={() => setActiveTab('dialog')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl border-b-4 font-black text-sm uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'dialog'
                  ? 'bg-orange-500 text-white border-orange-700 shadow-md transform translate-y-[-2px]'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:translate-y-[-1px]'
              }`}
            >
              <span>💬</span>
              <span>Երկխոսություն</span>
            </button>
            <button
              id="tab-reading"
              onClick={() => setActiveTab('reading')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl border-b-4 font-black text-sm uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'reading'
                  ? 'bg-orange-500 text-white border-orange-700 shadow-md transform translate-y-[-2px]'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:translate-y-[-1px]'
              }`}
            >
              <span>📖</span>
              <span>Ընթերցանություն</span>
            </button>
            <button
              id="tab-flashcards"
              onClick={() => setActiveTab('flashcards')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl border-b-4 font-black text-sm uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'flashcards'
                  ? 'bg-orange-500 text-white border-orange-700 shadow-md transform translate-y-[-2px]'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:translate-y-[-1px]'
              }`}
            >
              <span>🃏</span>
              <span>Բառաքարտեր</span>
            </button>
            <button
              id="tab-quiz"
              onClick={() => setActiveTab('quiz')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl border-b-4 font-black text-sm uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'quiz'
                  ? 'bg-orange-500 text-white border-orange-700 shadow-md transform translate-y-[-2px]'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:translate-y-[-1px]'
              }`}
            >
              <span>✏️</span>
              <span>Հարցաշար</span>
            </button>
          </nav>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* TAB CONTENT: 1. DIALOGUE */}
        {activeTab === 'dialog' && (
          <div className="space-y-6">
            {/* Tab header & controls */}
            <div className="bg-white rounded-[2.5rem] p-8 border-2 border-slate-100 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-orange-500">Մաս 1 • Ինտերակտիվ երկխոսություն</span>
                <h2 className="text-2xl font-black text-slate-850 mt-1">Diálogo: Lucía y Carlos en el hotel</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Կտտացրեք յուրաքանչյուր նախադասության վրա՝ հայերեն թարգմանությունը բացահայտելու համար։ Լսելու համար օգտագործեք նվագարկման կոճակը։
                </p>
              </div>
              <div className="flex items-center gap-2 self-start md:self-center">
                <button
                  id="btn-reveal-all-dialog"
                  onClick={revealAllDialog}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-black uppercase text-orange-700 bg-orange-100 border-2 border-orange-200 rounded-xl hover:bg-orange-200 transition"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Բացել բոլորը
                </button>
                <button
                  id="btn-hide-all-dialog"
                  onClick={hideAllDialog}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-black uppercase text-slate-600 bg-slate-50 border-2 border-slate-200 rounded-xl hover:bg-slate-100 transition"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  Թաքցնել բոլորը
                </button>
              </div>
            </div>

            {/* Conversation list */}
            <div className="space-y-6 max-w-3xl mx-auto bg-white rounded-[2.5rem] p-6 sm:p-10 border-2 border-slate-100 shadow-xl">
              {dialogLines.map((line) => {
                const isLucia = line.speaker === 'Lucía';
                const isRevealed = !!revealedDialogLines[line.id];
                const isSpeaking = speakingId === `dialog-${line.id}`;

                return (
                  <div
                    key={line.id}
                    className={`flex items-start gap-4 group transition ${
                      isLucia ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    {/* Speaker Avatar */}
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold shrink-0 shadow-sm select-none border-2 transition ${
                        isLucia
                          ? 'bg-pink-100 border-pink-200 text-pink-700'
                          : 'bg-blue-100 border-blue-200 text-blue-700'
                      }`}
                    >
                      {isLucia ? '👩‍🦰' : '👨'}
                    </div>

                    {/* Speech bubble */}
                    <div className="max-w-[85%] sm:max-w-[75%] flex flex-col">
                      <span className={`text-[10px] font-black uppercase tracking-widest mb-1.5 ${isLucia ? 'text-pink-500' : 'text-blue-500 text-right'}`}>
                        {line.speaker}
                      </span>
                      <div
                        onClick={() => toggleDialogLine(line.id)}
                        className={`cursor-pointer rounded-2xl px-5 py-4 transition-all relative border-2 ${
                          isLucia
                            ? 'bg-slate-50 border-transparent hover:border-orange-200 hover:bg-orange-50 rounded-tl-none'
                            : 'bg-blue-50/60 border-transparent hover:border-blue-200 hover:bg-blue-50 rounded-tr-none'
                        } ${isRevealed ? 'border-orange-300 bg-orange-50/40 shadow-xs' : ''}`}
                      >
                        <p className={`text-base sm:text-lg text-slate-700 leading-relaxed font-bold ${!isLucia ? 'text-right' : ''} select-text`}>
                          {line.spanish}
                        </p>

                        {/* Slide-down Armenian translation */}
                        <div
                          className={`overflow-hidden transition-all duration-300 ${
                            isRevealed ? 'max-h-24 opacity-100 mt-2.5 pt-2.5 border-t border-dashed border-slate-300/60' : 'max-h-0 opacity-0'
                          }`}
                        >
                          <p className={`text-[15px] text-blue-600 font-bold leading-relaxed ${!isLucia ? 'text-right' : 'text-left'}`}>
                            {line.armenian}
                          </p>
                        </div>
                      </div>

                      {/* Controls bar beneath the bubble */}
                      <div className={`flex items-center gap-3 mt-1.5 px-2 text-xs font-bold text-slate-400 ${isLucia ? 'justify-start' : 'justify-end'}`}>
                        <button
                          onClick={() => toggleDialogLine(line.id)}
                          className="hover:text-orange-500 flex items-center gap-1 transition"
                        >
                          {isRevealed ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              Թաքցնել
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              Թարգմանություն
                            </>
                          )}
                        </button>

                        {ttsSupported && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isSpeaking) {
                                stopSpeaking();
                              } else {
                                playSpanishText(`dialog-${line.id}`, line.spanish);
                              }
                            }}
                            className={`flex items-center gap-1 transition ${
                              isSpeaking ? 'text-orange-500 font-black' : 'hover:text-orange-500'
                            }`}
                          >
                            <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'animate-bounce' : ''}`} />
                            {isSpeaking ? 'Լսել...' : 'Արտասանել'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB CONTENT: 2. READING */}
        {activeTab === 'reading' && (
          <div className="space-y-6">
            {/* Header & Controls */}
            <div className="bg-white rounded-[2.5rem] p-8 border-2 border-slate-100 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-emerald-600">Մաս 2 • Ընթերցանության տեքստ</span>
                <h2 className="text-2xl font-black text-slate-850 mt-1">Lectura: El viaje de Lucía y Carlos</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Կտտացրեք յուրաքանչյուր նախադասության վրա՝ այն լսելու և հայերեն թարգմանությունը հենց դրա տակ բացելու համար։
                </p>
              </div>
              <div className="flex items-center gap-2 self-start md:self-center">
                <button
                  id="btn-reveal-all-reading"
                  onClick={revealAllReading}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-black uppercase text-emerald-700 bg-emerald-50 border-2 border-emerald-200 rounded-xl hover:bg-emerald-100 transition"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Բացել բոլորը
                </button>
                <button
                  id="btn-hide-all-reading"
                  onClick={hideAllReading}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-black uppercase text-slate-600 bg-slate-50 border-2 border-slate-200 rounded-xl hover:bg-slate-100 transition"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  Թաքցնել բոլորը
                </button>
              </div>
            </div>

            {/* Reading Book Layout */}
            <div className="max-w-3xl mx-auto bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-xl overflow-hidden">
              {/* Cover Banner */}
              <div className="bg-gradient-to-r from-orange-500 to-amber-600 px-8 py-10 text-white relative">
                <div className="absolute right-6 top-6 opacity-10">
                  <BookOpen className="w-32 h-32" />
                </div>
                <div className="flex items-center gap-2 mb-2 bg-white/20 w-max px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Ճանապարհորդական պատմություն
                </div>
                <h3 className="text-3xl font-black tracking-tight">El viaje de Lucía y Carlos</h3>
                <p className="text-sm text-amber-50 font-bold mt-1">Լուսիայի և Կառլոսի ճանապարհորդությունը հյուրանոցից մինչև խանութ</p>
              </div>

              {/* Text Blocks grouped by paragraph index */}
              <div className="p-6 sm:p-10 space-y-10">
                {[1, 2, 3, 4, 5].map((pIdx) => {
                  const paragraphSentences = readingSentences.filter((s) => s.paragraphIndex === pIdx);

                  return (
                    <div key={pIdx} className="space-y-4">
                      <div className="flex items-center gap-2 text-xs font-black uppercase text-slate-400 tracking-widest border-b-2 border-slate-100 pb-2 mb-2">
                        <span>ՊԱՐԲԵՐՈՒԹՅՈՒՆ {pIdx}</span>
                      </div>

                      {/* Paragraph sentences */}
                      <div className="space-y-4">
                        {paragraphSentences.map((sentence) => {
                          const isRevealed = !!revealedReadingSentences[sentence.id];
                          const isSpeaking = speakingId === `reading-${sentence.id}`;

                          return (
                            <div
                              key={sentence.id}
                              onClick={() => toggleReadingSentence(sentence.id)}
                              className={`group cursor-pointer p-4 rounded-2xl border-2 transition-all ${
                                isRevealed
                                  ? 'bg-orange-50/50 border-orange-200 shadow-xs'
                                  : 'bg-slate-50 border-transparent hover:bg-slate-100/50 hover:border-slate-200'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-4">
                                <div className="space-y-1 flex-1">
                                  {/* Spanish sentence */}
                                  <p className="text-base sm:text-lg font-bold text-slate-700 leading-relaxed">
                                    {sentence.spanish}
                                  </p>

                                  {/* Armenian translation nested right below */}
                                  {isRevealed && (
                                    <div className="mt-2.5 pt-2.5 border-t-2 border-dashed border-orange-200/60 animate-fade-in">
                                      <p className="text-base text-blue-600 font-bold leading-relaxed">
                                        {sentence.armenian}
                                      </p>
                                    </div>
                                  )}
                                </div>

                                {/* Speaker & Toggle icons */}
                                <div className="flex items-center space-x-1 shrink-0 opacity-80 group-hover:opacity-100 transition">
                                  {ttsSupported && (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (isSpeaking) {
                                          stopSpeaking();
                                        } else {
                                          playSpanishText(`reading-${sentence.id}`, sentence.spanish);
                                        }
                                      }}
                                      title="Արտասանել իսպաներեն"
                                      className={`p-2 rounded-xl transition ${
                                        isSpeaking
                                          ? 'bg-orange-100 text-orange-700 font-black'
                                          : 'hover:bg-slate-200/80 text-slate-400 hover:text-slate-800'
                                      }`}
                                    >
                                      <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
                                    </button>
                                  )}
                                  <div
                                    className={`p-2 rounded-xl text-slate-400 ${
                                      isRevealed ? 'text-orange-500' : ''
                                    }`}
                                  >
                                    {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT: 3. FLASHCARDS */}
        {activeTab === 'flashcards' && (
          <div className="space-y-6">
            {/* Header & Categories Selector */}
            <div className="bg-white rounded-[2.5rem] p-8 border-2 border-slate-100 shadow-xl space-y-5">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-orange-500">Մաս 3 • Ինտերակտիվ բառաքարտեր</span>
                <h2 className="text-2xl font-black text-slate-850 mt-1">Vocabulario: Tarjetas de memoria</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Սեղմեք քարտի վրա՝ թարգմանությունը տեսնելու համար։ Ընտրեք թեմաները ստորև։
                </p>
              </div>

              {/* Grid of categories */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 text-xs font-black uppercase rounded-xl border-b-4 transition cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-orange-500 text-white border-orange-700 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 border-2 hover:bg-slate-50'
                    }`}
                  >
                    {cat === 'Todos' ? 'Բոլոր բառերը' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Flashcard Component Container */}
            <div className="max-w-md mx-auto space-y-6">
              {filteredVocabulary.length === 0 ? (
                <div className="bg-white rounded-[2.5rem] p-8 border-2 border-slate-100 text-center">
                  <p className="text-slate-500">Այս թեմայով բառեր չկան։</p>
                </div>
              ) : (
                <>
                  {/* Current card indicators & learned counts */}
                  <div className="flex justify-between items-center text-sm font-bold px-1 text-slate-500 uppercase tracking-wider">
                    <span>
                      Քարտ {currentCardIndex + 1} / {filteredVocabulary.length}
                    </span>
                    <span className="bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-full text-xs font-black border-2 border-emerald-200 flex items-center gap-1">
                      <BookMarked className="w-3.5 h-3.5" />
                      Սովորած՝ {totalLearnedCount} բառ
                    </span>
                  </div>

                  {/* Flashcard Box */}
                  <div className="h-80 w-full relative group">
                    <div
                      onClick={() => setIsFlipped(!isFlipped)}
                      className={`w-full h-full relative cursor-pointer transform duration-500 rounded-[2.5rem] border-2 shadow-xl flex flex-col justify-between p-8 bg-white transition-all ${
                        isFlipped ? 'border-orange-400 ring-4 ring-orange-50' : 'border-slate-100 hover:border-orange-300'
                      }`}
                    >
                      {/* Category Label at top */}
                      <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100 pb-3 w-full">
                        <span>
                          {filteredVocabulary[currentCardIndex].category}
                        </span>
                        <span className="text-orange-500">
                          {isFlipped ? 'ՀԱՅԵՐԵՆ ԹԱՐԳՄԱՆՈՒԹՅՈՒՆ' : 'ԻՍՊԱՆԵՐԵՆ ԲԱՌ'}
                        </span>
                      </div>

                      {/* Content Section matching design pattern */}
                      <div className="flex-1 flex flex-col justify-center items-center text-center space-y-4 py-4">
                        {isFlipped ? (
                          <div className="animate-scale-in">
                            <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Թարգմանություն</span>
                            <p className="text-3xl sm:text-4xl font-black text-slate-800 mb-4">
                              {filteredVocabulary[currentCardIndex].armenian}
                            </p>
                            <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full mb-4"></div>
                            <span className="text-sm font-black text-blue-600 uppercase tracking-widest mt-2 block">
                              {filteredVocabulary[currentCardIndex].spanish}
                            </span>
                          </div>
                        ) : (
                          <div className="animate-scale-in">
                            <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Բառը</span>
                            <p className="text-4xl sm:text-5xl font-black text-slate-800 mb-4">
                              {filteredVocabulary[currentCardIndex].spanish}
                            </p>
                            <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full mb-4"></div>
                            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-[0_4px_0_0_#1d4ed8]">
                              Հպեք՝ թարգմանելու
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Footer controls & hint */}
                      <div className="border-t border-slate-100 pt-3 flex justify-between items-center w-full">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                          Կտտացրեք՝ շրջելու համար
                        </span>
                        
                        {/* Speaker inside the card */}
                        {ttsSupported && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              playSpanishText(`card-${currentCardIndex}`, filteredVocabulary[currentCardIndex].spanish);
                            }}
                            className={`p-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-600 transition ${
                              speakingId === `card-${currentCardIndex}` ? 'ring-2 ring-orange-300' : ''
                            }`}
                            title="Արտասանել բառը"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Learn Checklist and Play Navigation Buttons */}
                  <div className="flex flex-col gap-4">
                    {/* Mark Learned Box */}
                    <div className="bg-white p-5 rounded-2xl border-2 border-slate-100 flex items-center justify-between shadow-sm">
                      <div className="flex items-center space-x-3">
                        <input
                          id={`learned-checkbox-${currentCardIndex}`}
                          type="checkbox"
                          checked={!!learnedWords[filteredVocabulary[currentCardIndex].spanish]}
                          onChange={(e) => markAsLearned(filteredVocabulary[currentCardIndex].spanish, e.target.checked)}
                          className="w-5 h-5 rounded-lg border-2 border-slate-300 text-orange-500 focus:ring-orange-500 cursor-pointer"
                        />
                        <label
                          htmlFor={`learned-checkbox-${currentCardIndex}`}
                          className="text-sm font-black text-slate-700 cursor-pointer select-none"
                        >
                          Նշել որպես սովորած (Aprendido)
                        </label>
                      </div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                        Սարքում
                      </span>
                    </div>

                    {/* Navigation Buttons Row with 3D button styling */}
                    <div className="flex items-center justify-between gap-3">
                      <button
                        id="btn-prev-card"
                        onClick={handlePrevCard}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white hover:bg-slate-50 text-slate-700 border-b-4 border-slate-200 border-2 rounded-2xl transition font-black uppercase tracking-wider text-sm shadow-xs cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5 text-slate-400" />
                        <span>Նախորդ</span>
                      </button>

                      <button
                        id="btn-random-card"
                        onClick={handleRandomCard}
                        className="px-5 py-3 bg-white hover:bg-slate-50 text-slate-700 border-b-4 border-slate-200 border-2 rounded-2xl transition shadow-xs cursor-pointer"
                        title="Պատահական բառ"
                      >
                        <RefreshCw className="w-5 h-5 text-slate-500" />
                      </button>

                      <button
                        id="btn-next-card"
                        onClick={handleNextCard}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-orange-500 hover:bg-orange-600 text-white border-b-4 border-orange-700 rounded-2xl transition font-black uppercase tracking-wider text-sm shadow-md cursor-pointer"
                      >
                        <span>Հաջորդ</span>
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* TAB CONTENT: 4. QUIZ (INTERACTIVE 3D COMPONENT WITH INDIGO BASE) */}
        {activeTab === 'quiz' && (
          <div className="space-y-6">
            {/* Header / Intro */}
            <div className="bg-white rounded-[2.5rem] p-8 border-2 border-slate-100 shadow-xl">
              <span className="text-xs font-black uppercase tracking-widest text-orange-500">Մաս 4 • Գիտելիքի ստուգում</span>
              <h2 className="text-2xl font-black text-slate-850 mt-1">Cuestionario: Գիտելիքի ստուգման թեստ</h2>
              <p className="text-sm text-slate-500 mt-1">
                Պատասխանեք տեքստի վրա հիմնված 8 հարցերին և ստուգեք ձեր իսպաներենի առաջընթացը։
              </p>
            </div>

            {/* Quiz Progress Map */}
            <div className="max-w-2xl mx-auto flex items-center justify-between gap-2 px-1">
              {quizQuestions.map((q, idx) => {
                const isCurrent = idx === activeQuestionIndex;
                const isSelected = !!selectedAnswers[q.id];
                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      if (!quizSubmitted) setActiveQuestionIndex(idx);
                    }}
                    className={`flex-1 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                      isCurrent
                        ? 'bg-orange-500 ring-4 ring-orange-100 scale-y-125'
                        : isSelected
                        ? 'bg-indigo-600'
                        : 'bg-slate-200 hover:bg-slate-300'
                    }`}
                    title={`Հարց ${q.id}`}
                  />
                );
              })}
            </div>

            {/* Main Quiz Box with Indigo Theme matching Design Pattern */}
            <div className="max-w-2xl mx-auto bg-indigo-600 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden text-white border-b-8 border-indigo-800">
              {/* Design circles */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500 rounded-full opacity-40 pointer-events-none"></div>
              <div className="absolute top-10 -right-20 w-32 h-32 bg-indigo-400 rounded-full opacity-20 pointer-events-none"></div>

              {quizSubmitted ? (
                /* QUIZ RESULT PANEL */
                <div className="relative z-10 py-6 text-center space-y-6">
                  <div className="w-24 h-24 bg-indigo-500 rounded-full flex items-center justify-center text-5xl mx-auto shadow-xl animate-bounce border-4 border-indigo-400">
                    🏆
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-3xl font-black">Թեստն ավարտվեց:</h3>
                    <p className="text-xl text-indigo-100">
                      Ձեր արդյունքը՝ <span className="font-black text-orange-400 text-3xl">{quizScore}</span> / {quizQuestions.length} ճիշտ պատասխան
                    </p>
                  </div>

                  {/* Progress feedback message */}
                  <div className="max-w-md mx-auto p-5 bg-white/10 rounded-3xl border-2 border-white/20 text-base font-bold">
                    {quizScore === quizQuestions.length ? (
                      <p className="text-emerald-300">✨ Հիանալի՛ է: Դուք կատարյալ հասկացել եք տեքստը և երկխոսությունը:</p>
                    ) : quizScore >= 5 ? (
                      <p className="text-amber-300">👍 Շատ լավ արդյունք: Դուք լավ եք յուրացրել հիմնական բառապաշարը:</p>
                    ) : (
                      <p className="text-indigo-100">💪 Վատ չէ: Խորհուրդ է տրվում կրկին կարդալ տեքստը և նորից փորձել:</p>
                    )}
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      id="btn-retry-quiz"
                      onClick={resetQuiz}
                      className="flex items-center justify-center gap-2 px-6 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-2xl shadow-[0_4px_0_0_#c2410c] transition active:translate-y-1 active:shadow-none cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Փորձել նորից
                    </button>
                    <button
                      onClick={() => {
                        resetQuiz();
                        setActiveTab('dialog');
                      }}
                      className="px-6 py-3.5 bg-white/10 border-2 border-white/20 hover:bg-white/20 text-white font-black rounded-2xl transition cursor-pointer"
                    >
                      Վերադառնալ Երկխոսությանը
                    </button>
                  </div>
                </div>
              ) : (
                /* ACTIVE QUESTION PANEL */
                <div className="relative z-10">
                  {/* Header info */}
                  <div className="flex justify-between items-center text-indigo-200 text-xs font-black uppercase tracking-widest mb-4">
                    <span>ՀԱՐՑ {activeQuestionIndex + 1} / {quizQuestions.length}</span>
                    <span className="bg-indigo-500 text-white px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase">ԻՍՊԱՆԵՐԵՆ</span>
                  </div>

                  <div className="space-y-6">
                    {/* Question Statement */}
                    <div className="space-y-1">
                      <h4 className="text-2xl font-black text-white leading-snug">
                        {quizQuestions[activeQuestionIndex].question}
                      </h4>
                      <p className="text-xs text-indigo-200">Ընտրեք ճիշտ տարբերակը ստորև բերվածներից՝</p>
                    </div>

                    {/* Options list */}
                    <div className="space-y-3 pt-2">
                      {quizQuestions[activeQuestionIndex].options.map((opt) => {
                        const isSelected = selectedAnswers[quizQuestions[activeQuestionIndex].id] === opt.key;

                        return (
                          <button
                            key={opt.key}
                            onClick={() => handleSelectAnswer(quizQuestions[activeQuestionIndex].id, opt.key)}
                            className={`w-full text-left p-4 rounded-2xl border-2 font-bold text-base transition-all flex items-center justify-between group cursor-pointer ${
                              isSelected
                                ? 'bg-white border-white text-indigo-950 shadow-lg'
                                : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black border-2 ${
                                isSelected
                                  ? 'bg-emerald-500 border-emerald-500 text-white'
                                  : 'bg-white/10 border-white/20 text-white group-hover:border-white/40'
                              }`}>
                                {opt.key}
                              </span>
                              <span>{opt.text}</span>
                            </div>
                            <div className="shrink-0 ml-2">
                              {isSelected ? (
                                <span className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white text-[10px] font-bold">✓</span>
                              ) : (
                                <span className="w-6 h-6 rounded-full border-2 border-white/20"></span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Navigation inside quiz */}
                    <div className="pt-6 border-t-2 border-white/10 flex items-center justify-between gap-4">
                      <button
                        id="btn-quiz-prev"
                        disabled={activeQuestionIndex === 0}
                        onClick={() => setActiveQuestionIndex((prev) => prev - 1)}
                        className={`flex items-center gap-1.5 px-4 py-3 text-sm font-black rounded-2xl border-2 transition uppercase tracking-wider cursor-pointer ${
                          activeQuestionIndex === 0
                            ? 'bg-indigo-700/50 text-indigo-400 border-transparent cursor-not-allowed'
                            : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                        }`}
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Նախորդ
                      </button>

                      {activeQuestionIndex === quizQuestions.length - 1 ? (
                        <button
                          id="btn-quiz-submit"
                          disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
                          onClick={submitQuiz}
                          className={`flex items-center gap-1.5 px-6 py-3.5 text-sm font-black rounded-2xl text-white transition uppercase tracking-wider cursor-pointer ${
                            Object.keys(selectedAnswers).length < quizQuestions.length
                              ? 'bg-indigo-500/50 text-indigo-300 border-transparent cursor-not-allowed'
                              : 'bg-orange-500 hover:bg-orange-600 border-b-4 border-orange-700 shadow-md'
                          }`}
                        >
                          <Award className="w-4 h-4" />
                          Ավարտել թեստը
                        </button>
                      ) : (
                        <button
                          id="btn-quiz-next"
                          onClick={() => setActiveQuestionIndex((prev) => prev + 1)}
                          className="flex items-center gap-1.5 px-5 py-3 text-sm font-black rounded-2xl bg-orange-500 hover:bg-orange-600 text-white border-b-4 border-orange-700 shadow-md transition uppercase tracking-wider cursor-pointer"
                        >
                          Հաջորդ
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* If quiz is not submitted but some questions have been answered, let user submit anytime */}
            {!quizSubmitted && Object.keys(selectedAnswers).length > 0 && (
              <div className="text-center font-bold text-xs uppercase tracking-wider text-slate-400">
                <p>
                  Պատասխանել եք {Object.keys(selectedAnswers).length} / {quizQuestions.length} հարցերին
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-8 text-center text-xs mt-12">
        <div className="max-w-6xl mx-auto px-4 space-y-3">
          <div className="flex justify-center items-center space-x-2">
            <span className="text-slate-200 font-black tracking-wider uppercase">Aprende Español</span>
            <span className="text-slate-600">|</span>
            <span>Իսպաներենի ինտերակտիվ դասընթաց</span>
          </div>
          <p className="max-w-md mx-auto leading-relaxed">
            Այս հավելվածը մշակվել է իսպաներենի սկսնակների համար՝ օգնելու սովորել հյուրանոցի, գնումների և ճանապարհորդության թեմաներին առնչվող բառապաշարը։
          </p>
          <p className="text-slate-600 pt-2">© 2026 Իսպաներեն - Հայերեն Ինտերակտիվ Ուսուցում</p>
        </div>
      </footer>
    </div>
  );
}
