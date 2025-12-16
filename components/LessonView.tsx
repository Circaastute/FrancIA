import React, { useState, useEffect } from 'react';
import { ArrowLeft, Play, CheckCircle, Volume2, Loader2, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { LessonContent, CEFRLevel } from '../types';
import { generateLesson, generateSpeech, playAudioBuffer } from '../services/geminiService';

interface LessonViewProps {
  level: CEFRLevel;
  topicId: string;
  topicTitle: string;
  onComplete: () => void;
  onBack: () => void;
}

const LessonView: React.FC<LessonViewProps> = ({ level, topicId, topicTitle, onComplete, onBack }) => {
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState<LessonContent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState<'intro' | 'vocab' | 'grammar' | 'quiz' | 'success'>('intro');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [speakingText, setSpeakingText] = useState<string | null>(null);

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        setLoading(true);
        const data = await generateLesson(level, topicTitle);
        setContent(data);
      } catch (err) {
        setError("Failed to generate lesson content. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchLesson();
  }, [level, topicTitle]);

  const handleSpeak = async (text: string) => {
    if (speakingText) return; // Prevent double click
    setSpeakingText(text);
    try {
      const buffer = await generateSpeech(text);
      if (buffer) {
        playAudioBuffer(buffer);
      }
    } catch (e) {
      console.error("Audio error", e);
    } finally {
      setSpeakingText(null);
    }
  };

  const handleQuizAnswer = (questionIndex: number, optionId: string) => {
    setQuizAnswers(prev => ({ ...prev, [questionIndex]: optionId }));
  };

  const submitQuiz = () => {
    // Simple validation: all must be correct to pass? Or just mark complete.
    // Let's just mark complete for this demo flow.
    setCurrentStep('success');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-6 text-slate-500 animate-in fade-in duration-700">
        <Loader2 className="w-12 h-12 animate-spin text-indigo-600" />
        <div className="text-center">
          <h3 className="text-lg font-semibold text-slate-800">Generating Lesson...</h3>
          <p className="text-sm">Building a custom curriculum for "{topicTitle}"</p>
        </div>
      </div>
    );
  }

  if (error || !content) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <p>{error}</p>
        <button onClick={onBack} className="mt-4 text-indigo-600 hover:underline">Go Back</button>
      </div>
    );
  }

  const steps = [
    { id: 'intro', label: 'Introduction' },
    { id: 'vocab', label: 'Vocabulary' },
    { id: 'grammar', label: 'Grammar' },
    { id: 'quiz', label: 'Quiz' },
  ];

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 py-6 border-b border-slate-200">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-slate-600" />
        </button>
        <div>
          <span className="text-sm font-bold text-indigo-600 uppercase tracking-wide">{level} Level</span>
          <h1 className="text-2xl font-bold text-slate-900">{content.title}</h1>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="flex gap-2 mt-6">
        {steps.map((step, idx) => {
          const isActive = step.id === currentStep;
          const isCompleted = steps.findIndex(s => s.id === currentStep) > idx || currentStep === 'success';
          return (
            <div key={step.id} className={`h-2 flex-1 rounded-full transition-all duration-300 ${
              isActive ? 'bg-indigo-600' : isCompleted ? 'bg-indigo-200' : 'bg-slate-200'
            }`} />
          );
        })}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto py-8 pr-2">
        <div className="animate-in slide-in-from-bottom-4 duration-500">
          
          {currentStep === 'intro' && (
            <div className="prose prose-slate max-w-none">
              <h2 className="text-xl font-bold mb-4">Introduction</h2>
              <ReactMarkdown>{content.introduction}</ReactMarkdown>
              {content.culturalNote && (
                <div className="mt-8 bg-amber-50 border border-amber-200 p-4 rounded-xl">
                  <h4 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
                    🇫🇷 Cultural Note
                  </h4>
                  <p className="text-amber-900 text-sm">{content.culturalNote}</p>
                </div>
              )}
            </div>
          )}

          {currentStep === 'vocab' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold mb-6">Key Vocabulary</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {content.vocabulary.map((item, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-indigo-700">{item.french}</h3>
                      <button 
                        onClick={() => handleSpeak(item.french)}
                        disabled={speakingText !== null}
                        className={`p-2 rounded-full transition-colors ${speakingText === item.french ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-50 text-slate-400 hover:text-indigo-600'}`}
                      >
                        {speakingText === item.french ? <Loader2 className="w-4 h-4 animate-spin"/> : <Volume2 className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-slate-600 italic mb-2">{item.english}</p>
                    <p className="text-sm text-slate-500 border-t border-slate-100 pt-2 mt-2">"{item.example}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 'grammar' && (
            <div className="prose prose-slate max-w-none">
              <h2 className="text-xl font-bold mb-4">Grammar Focus</h2>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <ReactMarkdown>{content.grammarExplanation}</ReactMarkdown>
              </div>
            </div>
          )}

          {currentStep === 'quiz' && (
            <div className="space-y-8">
              <h2 className="text-xl font-bold">Knowledge Check</h2>
              {content.quiz.map((q, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200">
                  <h3 className="font-medium text-lg mb-4">{q.question}</h3>
                  <div className="space-y-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleQuizAnswer(idx, opt.id)}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                          quizAnswers[idx] === opt.id
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                            : 'border-slate-100 hover:border-slate-300'
                        }`}
                      >
                        {opt.text}
                      </button>
                    ))}
                  </div>
                  {quizAnswers[idx] && (
                     <div className={`mt-4 p-3 rounded-lg text-sm ${
                        quizAnswers[idx] === q.correctOptionId 
                        ? 'bg-green-50 text-green-700 border border-green-200' 
                        : 'bg-red-50 text-red-700 border border-red-200'
                     }`}>
                        {quizAnswers[idx] === q.correctOptionId 
                          ? "Correct! " + q.explanation 
                          : "Not quite. " + q.explanation}
                     </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {currentStep === 'success' && (
            <div className="text-center py-12 animate-in zoom-in duration-500">
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Félicitations!</h2>
              <p className="text-slate-600 mb-8">You've completed this lesson.</p>
              <button 
                onClick={onComplete}
                className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-indigo-700 hover:scale-105 transition-all"
              >
                Continue Learning
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Footer Navigation */}
      {currentStep !== 'success' && (
        <div className="py-6 border-t border-slate-200 flex justify-end">
          <button
            onClick={() => {
              const idx = steps.findIndex(s => s.id === currentStep);
              if (idx < steps.length - 1) {
                setCurrentStep(steps[idx + 1].id as any);
              } else {
                submitQuiz();
              }
            }}
            disabled={currentStep === 'quiz' && Object.keys(quizAnswers).length < content.quiz.length}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700 transition-colors"
          >
            {currentStep === 'quiz' ? 'Finish Lesson' : 'Next Step'}
            <Play className="w-4 h-4 fill-current" />
          </button>
        </div>
      )}
    </div>
  );
};

export default LessonView;
