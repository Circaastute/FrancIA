import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LessonView from './components/LessonView';
import ChatTutor from './components/ChatTutor';
import { INITIAL_CURRICULUM } from './constants';
import { LevelData, Topic, CEFRLevel } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'learn' | 'chat' | 'profile'>('learn');
  const [levels, setLevels] = useState<LevelData[]>(INITIAL_CURRICULUM);
  const [currentLesson, setCurrentLesson] = useState<{level: CEFRLevel, topic: Topic} | null>(null);

  const handleStartLesson = (level: LevelData, topic: Topic) => {
    setCurrentLesson({ level: level.level, topic });
  };

  const handleLessonComplete = () => {
    if (!currentLesson) return;

    // Update state to mark lesson as completed and unlock next one
    setLevels(prevLevels => {
      const newLevels = JSON.parse(JSON.stringify(prevLevels)) as LevelData[]; // Deep copy
      const levelIdx = newLevels.findIndex(l => l.level === currentLesson.level);
      
      if (levelIdx !== -1) {
        const topicIdx = newLevels[levelIdx].topics.findIndex(t => t.id === currentLesson.topic.id);
        if (topicIdx !== -1) {
          // Mark current as completed
          newLevels[levelIdx].topics[topicIdx].completed = true;

          // Unlock next topic in same level
          if (topicIdx + 1 < newLevels[levelIdx].topics.length) {
            newLevels[levelIdx].topics[topicIdx + 1].locked = false;
          } 
          // Or unlock first topic of next level if this was the last one
          else if (levelIdx + 1 < newLevels.length) {
             newLevels[levelIdx + 1].topics[0].locked = false;
          }
        }
      }
      return newLevels;
    });

    setCurrentLesson(null);
  };

  // Determine user's current highest level for the chat context
  const getUserLevel = (): CEFRLevel => {
    // Simple logic: return the level of the first incomplete or locked topic
    for (const lvl of levels) {
      if (lvl.topics.some(t => !t.completed)) return lvl.level;
    }
    return CEFRLevel.C2; // Finished everything
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar activeTab={activeTab} setActiveTab={(tab) => {
        setActiveTab(tab);
        setCurrentLesson(null); // Exit lesson if switching tabs
      }} />

      <main className="flex-1 overflow-hidden relative">
        {activeTab === 'learn' && !currentLesson && (
          <div className="h-full overflow-y-auto">
            <Dashboard levels={levels} onStartLesson={handleStartLesson} />
          </div>
        )}

        {activeTab === 'learn' && currentLesson && (
          <div className="h-full bg-white absolute inset-0 z-20">
             <LessonView 
               level={currentLesson.level}
               topicId={currentLesson.topic.id}
               topicTitle={currentLesson.topic.title}
               onComplete={handleLessonComplete}
               onBack={() => setCurrentLesson(null)}
             />
          </div>
        )}

        {activeTab === 'chat' && (
          <ChatTutor userLevel={getUserLevel()} />
        )}
        
        {activeTab === 'profile' && (
            <div className="flex items-center justify-center h-full text-slate-500">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">Profile & Stats</h2>
                    <p>Feature coming in the next update.</p>
                </div>
            </div>
        )}
      </main>
    </div>
  );
};

export default App;
