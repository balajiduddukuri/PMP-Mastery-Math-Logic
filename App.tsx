
import React, { useState, useEffect, useRef } from 'react';
import { Category, Formula, PracticeQuestion, DrillState, NodeData } from './types';
import { FORMULAS, SAMPLE_QUESTIONS } from './studyData';
import { PMPAssistant } from './geminiService';

const tutorService = new PMPAssistant();

// --- Sub-components ---

const Header: React.FC = () => (
  <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-30">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200 rotate-3">P</div>
      <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">PMP Mastery</h1>
    </div>
    <div className="flex items-center gap-4">
       <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold border border-emerald-100 flex items-center gap-1.5">
         <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
         Exam Mode Ready
       </div>
    </div>
  </header>
);

const Sidebar: React.FC<{ activeTab: string; setActiveTab: (t: string) => void }> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'formulas', label: 'Formula Bank', icon: '📝' },
    { id: 'practice', label: 'Practice Lab', icon: '🏋️' },
    { id: 'network', label: 'Network Diagrams', icon: '🕸️' },
    { id: 'tutor', label: 'AI Coach', icon: '🤖' },
    { id: 'drill', label: 'Boot Camp', icon: '⏱️' },
  ];

  return (
    <nav className="w-64 bg-slate-900 text-slate-300 min-h-screen p-6 flex flex-col gap-2 shadow-2xl">
      <div className="mb-10 px-2">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Learning Path</p>
      </div>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
            activeTab === tab.id 
              ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-900/40 translate-x-1' 
              : 'hover:bg-slate-800 hover:text-white'
          }`}
        >
          <span className="text-xl group-hover:scale-110 transition-transform">{tab.icon}</span>
          <span className="font-semibold text-sm">{tab.label}</span>
          {activeTab === tab.id && <span className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></span>}
        </button>
      ))}
    </nav>
  );
};

const NetworkNode: React.FC<{ node: NodeData; showCalcs: boolean }> = ({ node, showCalcs }) => {
  const isCritical = showCalcs && node.isCritical;
  
  return (
    <div 
      style={{ left: node.x, top: node.y }}
      className={`absolute w-32 bg-white border-2 rounded-xl overflow-hidden transition-all duration-500 shadow-md z-10 ${
        isCritical ? 'border-red-500 ring-4 ring-red-100' : 'border-slate-300'
      }`}
    >
      <div className={`text-[10px] font-black text-center py-1 border-b ${isCritical ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
        Node {node.id}
      </div>
      <div className="grid grid-cols-3 text-[10px] font-mono border-b border-slate-100">
        <div className="p-1 border-r border-slate-100 text-center bg-indigo-50/50" title="Early Start">
          {showCalcs ? node.es : '?'}
        </div>
        <div className="p-1 border-r border-slate-100 text-center font-bold" title="Duration">
          {node.duration}
        </div>
        <div className="p-1 text-center bg-indigo-50/50" title="Early Finish">
          {showCalcs ? node.ef : '?'}
        </div>
      </div>
      <div className="grid grid-cols-3 text-[10px] font-mono">
        <div className="p-1 border-r border-slate-100 text-center bg-orange-50/50" title="Late Start">
          {showCalcs ? node.ls : '?'}
        </div>
        <div className="p-1 border-r border-slate-100 text-center font-black text-slate-400" title="Float">
          {showCalcs ? node.float : 'F'}
        </div>
        <div className="p-1 text-center bg-orange-50/50" title="Late Finish">
          {showCalcs ? node.lf : '?'}
        </div>
      </div>
    </div>
  );
};

// --- Main Pages ---

const Dashboard: React.FC<{ onNavigate: (tab: string) => void }> = ({ onNavigate }) => (
  <div className="p-8 max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="flex flex-col gap-2">
      <h2 className="text-3xl font-black text-slate-900">Welcome Back, PM</h2>
      <p className="text-slate-500">You're deep in your math mastery path. Keep the momentum.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <button 
        onClick={() => onNavigate('formulas')}
        className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm text-left hover:border-indigo-400 hover:shadow-2xl transition-all group relative overflow-hidden"
      >
        <div className="relative z-10">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Knowledge Base</p>
          <p className="text-5xl font-black text-slate-900">{FORMULAS.length}</p>
          <p className="text-sm font-bold text-slate-600 mt-2">Detailed Formula Sheets</p>
        </div>
        <div className="absolute -bottom-4 -right-4 text-8xl opacity-[0.03] group-hover:rotate-12 transition-transform">📝</div>
      </button>

      <button 
        onClick={() => onNavigate('practice')}
        className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm text-left hover:border-emerald-400 hover:shadow-2xl transition-all group relative overflow-hidden"
      >
        <div className="relative z-10">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Simulation Pool</p>
          <p className="text-5xl font-black text-slate-900">{SAMPLE_QUESTIONS.length}</p>
          <p className="text-sm font-bold text-slate-600 mt-2">Scenario Lab</p>
        </div>
        <div className="absolute -bottom-4 -right-4 text-8xl opacity-[0.03] group-hover:rotate-12 transition-transform">🏋️</div>
      </button>

      <button 
        onClick={() => onNavigate('drill')}
        className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm text-left hover:border-orange-400 hover:shadow-2xl transition-all group relative overflow-hidden"
      >
        <div className="relative z-10">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Consistency</p>
          <p className="text-5xl font-black text-slate-900">4D</p>
          <p className="text-sm font-bold text-slate-600 mt-2">Study Streak</p>
        </div>
        <div className="absolute -bottom-4 -right-4 text-8xl opacity-[0.03] group-hover:rotate-12 transition-transform">🔥</div>
      </button>
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-125 transition-transform">🤖</div>
        <h3 className="text-2xl font-bold mb-6">AI Coach Briefing</h3>
        <p className="text-slate-400 leading-relaxed text-lg mb-8">
          Master the <span className="text-indigo-400 font-bold">PTA</span> and <span className="text-indigo-400 font-bold">EMV</span> today. These quantitative methods are the high-yield questions that separate a pass from an above-target.
        </p>
        <button 
          onClick={() => onNavigate('tutor')}
          className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all"
        >
          Consult PM-Bot
        </button>
      </div>

      <div className="bg-indigo-50 border border-indigo-100 p-10 rounded-[2.5rem] flex flex-col justify-between">
        <div>
          <h3 className="text-2xl font-bold text-indigo-900 mb-6">Mastery Focus</h3>
          <div className="space-y-4">
            {[
              { label: 'EVM: Mastering EAC Forecasts', color: 'bg-indigo-600' },
              { label: 'PERT: Standard Deviation Risks', color: 'bg-indigo-600' },
              { label: 'Decision Trees & Risk Costing', color: 'bg-indigo-600' }
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/60 p-4 rounded-2xl border border-indigo-100">
                <div className={`w-2 h-2 rounded-full ${f.color}`}></div>
                <span className="text-sm font-bold text-indigo-900">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-10 text-xs text-indigo-500 font-medium italic">Click into Formulas to see deep context and exam strategies.</p>
      </div>
    </div>
  </div>
);

const FormulaCard: React.FC<{ formula: Formula }> = ({ formula }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`bg-white rounded-[2rem] border transition-all duration-500 flex flex-col group overflow-hidden ${
      expanded ? 'border-indigo-400 shadow-2xl ring-2 ring-indigo-50' : 'border-slate-200 hover:border-indigo-400 hover:shadow-xl'
    }`}>
      <div className="p-8 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-4">
          <span className="text-[9px] uppercase font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">{formula.category}</span>
          <span className="text-[10px] text-slate-300 font-mono">#{formula.id}</span>
        </div>
        <h4 className="font-black text-slate-800 text-xl mb-4 group-hover:text-indigo-600 transition-colors">{formula.name}</h4>
        
        <div className="bg-slate-900 text-indigo-300 p-6 rounded-3xl font-mono text-sm mb-6 border border-slate-800 shadow-inner group-hover:scale-[1.01] transition-transform">
          {formula.formula}
        </div>
        
        <p className="text-sm text-slate-500 mb-6 leading-relaxed line-clamp-2">{formula.description}</p>

        {expanded ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-300 border-t border-slate-100 pt-6">
            <div>
              <h5 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2">Management Context</h5>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">{formula.context}</p>
            </div>
            <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100">
              <h5 className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-2">Exam Strategy & Traps</h5>
              <p className="text-xs text-amber-800 leading-relaxed font-bold">{formula.examStrategy}</p>
            </div>
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
              <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Mini-Scenario</h5>
              <p className="text-xs text-slate-500 italic leading-relaxed">{formula.exampleScenario}</p>
            </div>
            {formula.memoryTip && (
              <div className="bg-violet-50 p-4 rounded-xl border border-violet-100 flex gap-3 items-start">
                <span className="text-lg">🧠</span>
                <p className="text-[10px] text-violet-800 font-black italic">{formula.memoryTip}</p>
              </div>
            )}
            <button 
              onClick={() => setExpanded(false)}
              className="w-full py-3 bg-slate-100 text-slate-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
            >
              Show Less
            </button>
          </div>
        ) : (
          <div className="mt-auto flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-xs">🎯</div>
              <div>
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest block">Exam Trigger</span>
                <span className="text-xs font-bold text-amber-700">{formula.trigger}</span>
              </div>
            </div>
            <button 
              onClick={() => setExpanded(true)}
              className="w-full py-3 bg-indigo-50 text-indigo-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
            >
              Expand Deep Dive
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const FormulaBank: React.FC = () => {
  const [filter, setFilter] = useState<Category | 'All'>('All');
  const filteredFormulas = filter === 'All' ? FORMULAS : FORMULAS.filter(f => f.category === filter);
  const categories = ['All', ...Object.values(Category)];

  return (
    <div className="p-8 animate-in fade-in duration-500 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-10">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Knowledge DNA</h2>
          <p className="text-slate-500 mt-1">Deep analysis and exam strategies for every core formula.</p>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-5 py-2 rounded-2xl text-[10px] uppercase font-black tracking-widest transition-all ${
                filter === cat ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-white border border-slate-200 text-slate-400 hover:border-indigo-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredFormulas.map(f => (
          <FormulaCard key={f.id} formula={f} />
        ))}
      </div>
    </div>
  );
};

const PracticeProblems: React.FC = () => {
  const [questions, setQuestions] = useState<PracticeQuestion[]>(SAMPLE_QUESTIONS);
  const [selectedQuestion, setSelectedQuestion] = useState<PracticeQuestion | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [generating, setGenerating] = useState(false);

  const generateAIQuestion = async () => {
    setGenerating(true);
    try {
      const result = await tutorService.generatePracticeQuestion(selectedQuestion?.category || Category.EVM);
      const newQ = JSON.parse(result) as PracticeQuestion;
      newQ.id = `ai-${Date.now()}`;
      newQ.category = selectedQuestion?.category || Category.EVM;
      setQuestions(prev => [newQ, ...prev]);
      setSelectedQuestion(newQ);
      setShowSolution(false);
    } catch (e) {
      alert("AI failed to generate a question. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Simulation Lab</h2>
          <p className="text-slate-500 mt-1">Practice high-fidelity math scenarios.</p>
        </div>
        <button 
          onClick={generateAIQuestion}
          disabled={generating}
          className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 disabled:opacity-50 transition-all flex items-center gap-2 shadow-xl shadow-slate-200"
        >
          {generating ? '🧬 Synthesizing...' : '🤖 Generate AI Question'}
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-4 max-h-[calc(100vh-250px)] overflow-y-auto pr-2 custom-scrollbar">
          {questions.map(q => (
            <button
              key={q.id}
              onClick={() => { setSelectedQuestion(q); setShowSolution(false); }}
              className={`w-full text-left p-6 rounded-[2rem] border transition-all duration-300 ${
                selectedQuestion?.id === q.id 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-2xl translate-x-1' 
                  : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-400'
              }`}
            >
              <span className={`text-[8px] px-3 py-1 rounded-full font-black uppercase tracking-widest mb-3 inline-block ${selectedQuestion?.id === q.id ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {q.category}
              </span>
              <p className="text-xs font-bold line-clamp-2 leading-relaxed">{q.question}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8">
          {selectedQuestion ? (
            <div className="bg-white border border-slate-200 rounded-[3rem] shadow-2xl overflow-hidden min-h-[600px] flex flex-col animate-in zoom-in-95 duration-300">
              <div className="p-10 md:p-16 flex-1">
                <div className="flex items-center gap-4 mb-10">
                   <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-2xl shadow-inner">🎯</div>
                   <div>
                     <h3 className="text-2xl font-black text-slate-900">Scenario</h3>
                     <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{selectedQuestion.category}</p>
                   </div>
                </div>
                
                <div className="text-xl text-slate-700 leading-relaxed mb-12 bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 font-medium shadow-inner">
                  {selectedQuestion.question}
                </div>

                {!showSolution ? (
                  <button 
                    onClick={() => setShowSolution(true)}
                    className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] hover:bg-indigo-600 transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-4"
                  >
                    🚀 Reveal Steps
                  </button>
                ) : (
                  <div className="space-y-12 animate-in slide-in-from-bottom-8 duration-500">
                    <div>
                      <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] mb-8 flex items-center gap-4">
                        <span className="h-px bg-slate-100 flex-1"></span>
                        Computational Logic
                        <span className="h-px bg-slate-100 flex-1"></span>
                      </h4>
                      <div className="space-y-4">
                        {selectedQuestion.steps.map((step, i) => (
                          <div key={i} className="flex gap-6 items-center group">
                            <span className="shrink-0 w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-sm font-black text-white shadow-lg group-hover:rotate-6 transition-transform">{i+1}</span>
                            <div className="text-slate-800 font-mono bg-indigo-50/20 px-6 py-4 rounded-3xl border border-indigo-100/50 w-full overflow-x-auto text-sm shadow-sm">
                              {step}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="p-10 bg-emerald-600 rounded-[2.5rem] text-center shadow-2xl shadow-emerald-200">
                      <p className="text-[10px] font-black text-emerald-100 uppercase tracking-[0.3em] mb-2">Final Answer</p>
                      <p className="text-5xl font-black text-white">{selectedQuestion.finalAnswer}</p>
                    </div>

                    <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Explanation</h4>
                      <p className="text-slate-600 leading-relaxed italic text-sm font-medium">{selectedQuestion.explanation}</p>
                    </div>

                    <button 
                      onClick={() => setShowSolution(false)}
                      className="w-full text-indigo-500 hover:text-indigo-700 font-black text-[10px] uppercase tracking-widest py-6 border-2 border-dashed border-indigo-100 rounded-[2rem] hover:bg-indigo-50 transition-all"
                    >
                      🔄 Try Another
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-slate-300 p-20 text-center border-2 border-dashed border-slate-200 rounded-[3rem] bg-white/50">
              <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mb-10 shadow-inner">
                 <div className="text-6xl opacity-20">🏋️</div>
              </div>
              <h3 className="text-2xl font-black text-slate-500 mb-4">Select a Simulation</h3>
              <p className="text-slate-400 max-w-sm mx-auto text-sm font-medium leading-relaxed">Choose a scenario to test your ability to apply math to management decisions.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const AITutor: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => { scrollToBottom(); }, [messages, loading]);

  const handleSend = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim()) return;
    
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setLoading(true);

    let fullResponse = "";
    setMessages(prev => [...prev, { role: 'ai', text: "" }]);

    try {
      const stream = tutorService.explainConceptStream(textToSend);
      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => {
          const last = prev[prev.length - 1];
          return [...prev.slice(0, -1), { ...last, text: fullResponse }];
        });
      }
    } catch (error) {
      setMessages(prev => [...prev.slice(0, -1), { role: 'ai', text: "Error connecting to AI. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 h-[calc(100vh-100px)] flex flex-col max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-2xl shadow-xl shadow-indigo-200">🤖</div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">PM-Bot Coach</h2>
            <p className="text-xs text-emerald-500 font-black uppercase tracking-widest">Active Tutoring Mode</p>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-10 space-y-8 bg-slate-50/30 custom-scrollbar">
          {messages.length === 0 && (
            <div className="text-center py-20 max-w-xl mx-auto">
              <h3 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">Need deep math logic?</h3>
              <p className="text-slate-500 text-lg leading-relaxed mb-12">
                Ask about the logic behind EAC (Both CPI & SPI) or how PTA impacts seller risk in Fixed Price contracts.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {['Deep dive on PTA', 'Explain EMV Decision Trees', 'EAC Atypical vs Typical', 'Agile Cycle Time'].map(q => (
                  <button 
                    key={q} 
                    onClick={() => handleSend(q)}
                    className="px-6 py-4 bg-white hover:bg-indigo-600 text-slate-600 hover:text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-all border border-slate-100 hover:border-indigo-600 text-left shadow-sm hover:shadow-xl"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
              <div className={`max-w-[85%] p-8 rounded-[2rem] shadow-sm ${
                m.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
              }`}>
                <div className="whitespace-pre-wrap text-sm leading-relaxed prose prose-sm prose-slate max-w-none">{m.text}</div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="px-8 py-4 bg-white border border-slate-100 rounded-full flex items-center gap-3">
                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
        <div className="p-8 border-t border-slate-100 bg-white">
          <div className="flex gap-4 p-2 bg-slate-50 border border-slate-200 rounded-[2rem] focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask the PM Coach..."
              className="flex-1 bg-transparent px-6 py-4 text-sm focus:outline-none font-medium placeholder:text-slate-400"
            />
            <button 
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              className="bg-indigo-600 text-white px-10 py-4 rounded-[1.5rem] text-xs font-black uppercase tracking-widest hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg active:scale-95"
            >
              Ask
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const NetworkDiagrams: React.FC = () => {
  const [showCalcs, setShowCalcs] = useState(false);
  const [activeScenario, setActiveScenario] = useState(0);

  const scenarios = [
    {
      name: "Standard Branch",
      nodes: [
        { id: 'A', duration: 4, es: 0, ef: 4, ls: 0, lf: 4, float: 0, isCritical: true, dependencies: [], x: 40, y: 150 },
        { id: 'B', duration: 6, es: 4, ef: 10, ls: 4, lf: 10, float: 0, isCritical: true, dependencies: ['A'], x: 240, y: 60 },
        { id: 'C', duration: 5, es: 4, ef: 9, ls: 5, lf: 10, float: 1, isCritical: false, dependencies: ['A'], x: 240, y: 240 },
        { id: 'D', duration: 5, es: 10, ef: 15, ls: 10, lf: 15, float: 0, isCritical: true, dependencies: ['B', 'C'], x: 440, y: 150 },
      ]
    }
  ];

  const currentNodes = scenarios[activeScenario].nodes;

  return (
    <div className="p-8 max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Logic Flowmaps</h2>
          <p className="text-slate-500 mt-1">Visualize precedence relations and floating slack.</p>
        </div>
        <button
          onClick={() => setShowCalcs(!showCalcs)}
          className={`px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${showCalcs ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'}`}
        >
          {showCalcs ? 'Reset' : 'Execute Path Analysis'}
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-[3rem] shadow-2xl p-16 h-[500px] relative overflow-hidden overflow-x-auto custom-scrollbar">
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {currentNodes.map(node => node.dependencies.map(depId => {
            const dep = currentNodes.find(n => n.id === depId);
            if (!dep) return null;
            const isCriticalLink = node.isCritical && dep.isCritical && showCalcs;
            return (
              <line
                key={`${depId}-${node.id}`}
                x1={dep.x + 128} y1={dep.y + 40}
                x2={node.x} y2={node.y + 40}
                stroke={isCriticalLink ? "#ef4444" : "#cbd5e1"}
                strokeWidth={isCriticalLink ? "4" : "2"}
                markerEnd="url(#arrowhead)"
              />
            );
          }))}
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
            </marker>
          </defs>
        </svg>
        
        {currentNodes.map(node => (
          <NetworkNode key={node.id} node={node} showCalcs={showCalcs} />
        ))}
      </div>
    </div>
  );
};

const DailyDrill: React.FC = () => {
  const [phase, setPhase] = useState<'intro' | 'active'>('intro');
  const [timer, setTimer] = useState(0);
  const [drillStep, setDrillStep] = useState(1);

  const steps = [
    { id: 1, title: 'Formula Recall', desc: 'Brain-dump all EVM & Risk formulas from memory.', duration: 600 },
    { id: 2, title: 'Logic Sprints', desc: 'Solve 3 math problems as fast as possible.', duration: 1200 },
    { id: 3, title: 'Review Traps', desc: 'Read 3 "Deep Dive" strategies you haven\'t reviewed today.', duration: 600 },
  ];

  const startStep = (step: number, duration: number) => {
    setDrillStep(step);
    setTimer(duration);
    setPhase('active');
  };

  useEffect(() => {
    let interval: any;
    if (phase === 'active' && timer > 0) interval = setInterval(() => setTimer(t => t - 1), 1000);
    return () => clearInterval(interval);
  }, [phase, timer]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-8 max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-black text-slate-900 mb-2">Math Boot Camp</h2>
        <p className="text-slate-500">Rigorous memory and logic drills.</p>
      </div>

      {phase === 'intro' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map(s => (
            <div key={s.id} className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm relative group hover:shadow-2xl transition-all">
              <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-xl font-black mb-10 transition-transform group-hover:rotate-12">{s.id}</div>
              <h4 className="font-black text-2xl mb-4 text-slate-900">{s.title}</h4>
              <p className="text-sm text-slate-500 mb-10 leading-relaxed font-medium">{s.desc}</p>
              <div className="inline-block px-5 py-2 bg-slate-100 text-slate-400 rounded-full text-[10px] font-black uppercase tracking-widest">{s.duration / 60} MINS</div>
            </div>
          ))}
          <div className="md:col-span-3 mt-12">
            <button 
              onClick={() => startStep(1, 600)}
              className="w-full py-8 bg-indigo-600 text-white rounded-[3rem] font-black text-2xl uppercase tracking-[0.2em] hover:bg-indigo-700 shadow-xl active:scale-95 transition-all"
            >
              Start Session
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-[5rem] p-24 text-center shadow-2xl">
          <div className="inline-block px-8 py-3 bg-indigo-50 text-indigo-700 rounded-full text-xs font-black uppercase tracking-[0.3em] mb-12 border border-indigo-100">
            {steps[drillStep-1].title}
          </div>
          <div className="text-[160px] font-black text-slate-900 font-mono mb-16 tabular-nums tracking-tighter leading-none">
            {formatTime(timer)}
          </div>
          
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <button onClick={() => setPhase('intro')} className="px-12 py-6 bg-slate-100 text-slate-400 font-black uppercase tracking-widest text-xs rounded-[2rem] hover:bg-slate-200 transition-all">End Drill</button>
            {drillStep < 3 ? (
              <button onClick={() => startStep(drillStep + 1, steps[drillStep].duration)} className="px-12 py-6 bg-indigo-600 text-white font-black uppercase tracking-widest text-xs rounded-[2rem] hover:bg-indigo-700 shadow-2xl active:scale-95">Next Phase</button>
            ) : (
              <button onClick={() => setPhase('intro')} className="px-12 py-6 bg-emerald-600 text-white font-black uppercase tracking-widest text-xs rounded-[2rem] hover:bg-emerald-700 shadow-2xl">Done</button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// --- App Entry ---

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard onNavigate={setActiveTab} />;
      case 'formulas': return <FormulaBank />;
      case 'practice': return <PracticeProblems />;
      case 'network': return <NetworkDiagrams />;
      case 'tutor': return <AITutor />;
      case 'drill': return <DailyDrill />;
      default: return <Dashboard onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-900">
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; height: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
      `}</style>
      <div className="hidden lg:block fixed h-full z-40">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
      <div className="flex-1 lg:ml-64 flex flex-col">
        <Header />
        <main className="flex-1 pb-32 lg:pb-12">
          {renderContent()}
        </main>
      </div>
      
      {/* Mobile Nav */}
      <div className="lg:hidden fixed bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur-xl border border-white/10 flex justify-around p-4 z-50 rounded-[2.5rem] shadow-2xl">
        {[
          { id: 'dashboard', icon: '📊' },
          { id: 'formulas', icon: '📝' },
          { id: 'practice', icon: '🏋️' },
          { id: 'tutor', icon: '🤖' },
          { id: 'drill', icon: '⏱️' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`p-4 rounded-2xl text-xl transition-all active:scale-90 ${activeTab === tab.id ? 'bg-indigo-600 text-white scale-110 shadow-xl' : 'text-slate-500'}`}
          >
            {tab.icon}
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
