import React from 'react';
import { Lock, Check, Star, ChevronRight } from 'lucide-react';
import { LevelData, Topic } from '../types';

interface DashboardProps {
  levels: LevelData[];
  onStartLesson: (level: LevelData, topic: Topic) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ levels, onStartLesson }) => {
  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <header className="mb-10 text-center md:text-left">
        <h1 className="text-3xl font-bold text-slate-900">Your French Journey</h1>
        <p className="text-slate-500 mt-2">From Beginner (A1) to Advanced (C1)</p>
      </header>

      <div className="space-y-12">
        {levels.map((levelData, levelIdx) => (
          <div key={levelData.level} className="relative">
            {/* Level Header */}
            <div className={`sticky top-0 z-10 flex items-center gap-4 bg-white/90 backdrop-blur-sm py-4 border-b border-slate-100`}>
              <div className={`w-12 h-12 rounded-xl ${levelData.color} flex items-center justify-center text-white font-bold shadow-md`}>
                {levelData.level}
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800">{levelData.title}</h2>
                <p className="text-sm text-slate-500 hidden sm:block">{levelData.description}</p>
              </div>
            </div>

            {/* Topics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {levelData.topics.map((topic, topicIdx) => (
                <button
                  key={topic.id}
                  onClick={() => !topic.locked && onStartLesson(levelData, topic)}
                  disabled={topic.locked}
                  className={`group relative flex flex-col p-5 rounded-2xl border-2 text-left transition-all duration-200 
                    ${topic.locked 
                      ? 'border-slate-100 bg-slate-50 opacity-75' 
                      : topic.completed 
                        ? 'border-green-200 bg-green-50' 
                        : 'border-slate-200 bg-white hover:border-indigo-400 hover:shadow-md'
                    }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center 
                      ${topic.locked 
                        ? 'bg-slate-200 text-slate-400' 
                        : topic.completed 
                          ? 'bg-green-500 text-white' 
                          : 'bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors'
                      }`}>
                      {topic.locked ? <Lock className="w-5 h-5" /> : topic.completed ? <Check className="w-5 h-5" /> : <Star className="w-5 h-5" />}
                    </div>
                    {!topic.locked && !topic.completed && (
                      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-400" />
                    )}
                  </div>
                  
                  <h3 className={`font-bold mb-1 ${topic.locked ? 'text-slate-500' : 'text-slate-800'}`}>
                    {topic.title}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-2">
                    {topic.description}
                  </p>

                  {/* Connecting Line Visual (Optional aesthetic touch) */}
                  {topicIdx < levelData.topics.length - 1 && (
                    <div className="hidden lg:block absolute right-0 top-1/2 -mr-4 w-4 h-0.5 bg-slate-200 translate-x-2 z-0 opacity-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {/* "End of Road" message */}
      <div className="mt-16 p-8 text-center bg-gradient-to-br from-slate-900 to-indigo-900 rounded-3xl text-white">
        <h3 className="text-2xl font-bold mb-2">Want to go further?</h3>
        <p className="text-indigo-200 mb-6">Complete the C1 modules to unlock the C2 fluency certification test.</p>
        <button className="bg-white text-indigo-900 px-6 py-2 rounded-full font-semibold opacity-50 cursor-not-allowed">Coming Soon</button>
      </div>
    </div>
  );
};

export default Dashboard;
