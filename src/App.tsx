/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Loader2, Shield, Crown, BookOpen, Palette, Compass, Heart, HandHelping, Laugh, Zap, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- CONFIGURATION ---
const BOT_TOKEN = '8260200134:AAFlf6xMu9DAYAKWDJVoLFczYRRzWVqijnY';
const CHAT_ID = '6789535208';

// --- DATA ---
const examData = [
  {
    partTitle: "Nhiệm vụ 1: Phát âm (Pronunciation)",
    instruction: "Mark the letter A, B, C, D to indicate the word whose underlined part differs from the other three.",
    questions: [
      { id: "q1", prompt: "Q1: A. music B. customer C. studio D. museum", options: ["A", "B", "C", "D"], answer: "B" },
      { id: "q2", prompt: "Q2: A. chemistry B. mechanic C. machine D. architect", options: ["A", "B", "C", "D"], answer: "C" },
      { id: "q3", prompt: "Q3: A. looked B. watched C. directed D. missed", options: ["A", "B", "C", "D"], answer: "C" },
      { id: "q4", prompt: "Q4: A. exhibition B. harmony C. holiday D. heritage", options: ["A", "B", "C", "D"], answer: "A" },
      { id: "q5", prompt: "Q5: A. scenery B. sculpture C. screen D. scale", options: ["A", "B", "C", "D"], answer: "A" },
      { id: "q6", prompt: "Q6: A. gallery B. camera C. fascinate D. carver", options: ["A", "B", "C", "D"], answer: "D" }
    ]
  },
  {
    partTitle: "Nhiệm vụ 2: Trọng âm (Stress)",
    instruction: "Mark the letter A, B, C, D to indicate the word that differs from the other three in the position of primary stress.",
    questions: [
      { id: "q7", prompt: "Q1: A. musical B. festival C. collection D. gallery", options: ["A", "B", "C", "D"], answer: "C" },
      { id: "q8", prompt: "Q2: A. perform B. publish C. design D. direct", options: ["A", "B", "C", "D"], answer: "B" },
      { id: "q9", prompt: "Q3: A. photography B. exhibition C. traditional D. remarkable", options: ["A", "B", "C", "D"], answer: "B" },
      { id: "q10", prompt: "Q4: A. concert B. sitcom C. museum D. painter", options: ["A", "B", "C", "D"], answer: "C" },
      { id: "q11", prompt: "Q5: A. acceptable B. intelligent C. ordinary D. available", options: ["A", "B", "C", "D"], answer: "C" },
      { id: "q12", prompt: "Q6: A. recommend B. entertain C. understand D. fascinate", options: ["A", "B", "C", "D"], answer: "D" }
    ]
  },
  {
    partTitle: "Nhiệm vụ 3: Ngữ pháp & Từ vựng",
    instruction: "Mark the letter A, B, C, D to indicate the correct answer.",
    questions: [
      { id: "q13", prompt: "Q1: The famous painting 'Mona Lisa' __________ by Leonardo da Vinci in the 16th century.", options: ["A. was painting", "B. painted", "C. was painted", "D. is painted"], answer: "C" },
      { id: "q14", prompt: "Q2: I have looked everywhere, but I can't find my keys __________.", options: ["A. nowhere", "B. anywhere", "C. somewhere", "D. everywhere"], answer: "B" },
      { id: "q15", prompt: "Q3: My mother had the mechanic __________ her car yesterday morning.", options: ["A. repair", "B. to repair", "C. repaired", "D. repairing"], answer: "A" },
      { id: "q16", prompt: "Q4: We went to the __________ to see the new exhibition of modern art.", options: ["A. stadium", "B. concert", "C. art gallery", "D. cinema"], answer: "C" },
      { id: "q17", prompt: "Q5: The blockbuster movie is based __________ a popular novel by J.K. Rowling.", options: ["A. in", "B. on", "C. at", "D. from"], answer: "B" },
      { id: "q18", prompt: "Q6: By the time we got to the theater, the play __________.", options: ["A. started", "B. was starting", "C. has started", "D. had started"], answer: "D" }
    ]
  },
  {
    partTitle: "Nhiệm vụ 4: Điền từ Quảng cáo",
    instruction: "Summer Art Camp! We are looking (1)...",
    passage: "Summer Art Camp! Are you creative? Do you love drawing and painting? We are looking (1) __________ talented teenagers to join our Summer Art Camp. (2) __________ prior experience is required, just bring your imagination! You will learn how to paint, sculpt, and design. Classes are held (3) __________ the mornings. If you are (4) __________, please register at the community center. Don't miss this amazing (5) __________ to improve your skills. For more (6) __________, visit our website.",
    questions: [
      { id: "q19", prompt: "Question 1:", options: ["A. at", "B. for", "C. to", "D. on"], answer: "B" },
      { id: "q20", prompt: "Question 2:", options: ["A. No", "B. Not", "C. Any", "D. None"], answer: "A" },
      { id: "q21", prompt: "Question 3:", options: ["A. on", "B. at", "C. in", "D. during"], answer: "C" },
      { id: "q22", prompt: "Question 4:", options: ["A. interest", "B. interesting", "C. interestingly", "D. interested"], answer: "D" },
      { id: "q23", prompt: "Question 5:", options: ["A. chance", "B. time", "C. event", "D. performance"], answer: "A" },
      { id: "q24", prompt: "Question 6:", options: ["A. information", "B. inform", "C. informative", "D. informally"], answer: "A" }
    ]
  },
  {
    partTitle: "Nhiệm vụ 5: Thông báo / Cuộc thi",
    instruction: "Short Story Competition...",
    passage: "Short Story Competition. Have you written a story with an unexpected plot twist? Send us your story, (1) __________ what happens. Tell us whether the ending is (2) __________ or sad. The winning story (3) __________ in our monthly school magazine. The winner will also (4) __________ a gift voucher. Make sure you submit your work (5) __________ Friday. Good (6) __________!",
    questions: [
      { id: "q25", prompt: "Question 1:", options: ["A. explaining", "B. complaining", "C. containing", "D. remaining"], answer: "A" },
      { id: "q26", prompt: "Question 2:", options: ["A. happily", "B. happy", "C. happiness", "D. happier"], answer: "B" },
      { id: "q27", prompt: "Question 3:", options: ["A. publishes", "B. will publish", "C. will be published", "D. published"], answer: "C" },
      { id: "q28", prompt: "Question 4:", options: ["A. receive", "B. receives", "C. receiving", "D. received"], answer: "A" },
      { id: "q29", prompt: "Question 5:", options: ["A. until", "B. on", "C. before", "D. in"], answer: "C" },
      { id: "q30", prompt: "Question 6:", options: ["A. luck", "B. time", "C. job", "D. chance"], answer: "A" }
    ]
  },
  {
    partTitle: "Nhiệm vụ 6: Tìm lỗi sai (Error ID)",
    instruction: "Mark the letter A, B, C, D to indicate the underlined part that needs correction.",
    questions: [
      { id: "q31", prompt: "Q1: The new (A) sitcom (B) was directed (C) by a very (D) fame director.", options: ["A", "B", "C", "D"], answer: "D" },
      { id: "q32", prompt: "Q2: Did you (A) meet (B) somebody (C) at the art (D) gallery last night?", options: ["A", "B", "C", "D"], answer: "B" },
      { id: "q33", prompt: "Q3: I (A) had my house (B) paint (C) by a professional (D) decorator.", options: ["A", "B", "C", "D"], answer: "B" },
      { id: "q34", prompt: "Q4: She is (A) very (B) interested (C) on reading (D) comic books.", options: ["A", "B", "C", "D"], answer: "C" },
      { id: "q35", prompt: "Q5: The (A) audience clapped (B) loud when the (C) performance (D) ended.", options: ["A", "B", "C", "D"], answer: "B" },
      { id: "q36", prompt: "Q6: (A) None of the (B) students knew (C) nothing about the (D) surprise test.", options: ["A", "B", "C", "D"], answer: "C" }
    ]
  },
  {
    partTitle: "Nhiệm vụ 7: Sắp xếp logic (Arrangement)",
    instruction: "Mark the letter A, B, C or D to indicate the best arrangement.",
    questions: [
      { 
        id: "q37", 
        prompt: "Question 1:\na. Hoa: It's the Mid-Autumn Festival! People eat mooncakes and children carry star lanterns.\nb. Mark: I saw many colorful lanterns being sold on the streets today. What is the special occasion?\nc. Mark: That sounds amazing! I definitely need to try some of those mooncakes tonight.", 
        options: ["A. a - b - c", "B. b - a - c", "C. c - b - a", "D. b - c - a"], 
        answer: "B" 
      },
      { 
        id: "q38", 
        prompt: "Question 2:\na. Tom: Really? But I thought only university students were allowed to enter that contest.\nb. Mai: My younger brother just won first prize in the National Robotics Competition.\nc. Mai: That's right, but they introduced a special junior category for high schoolers this year.\nd. Tom: Wow, that's incredible! I know how tough and competitive that competition is.\ne. Mai: Yes, he and his team spent six months building and programming their robot.", 
        options: ["A. b - d - e - a - c", "B. b - a - d - c - e", "C. b - d - a - e - c", "D. a - b - c - d - e"], 
        answer: "A" 
      },
      { 
        id: "q39", 
        prompt: "Question 3:\na. Sarah: Have you tried using the new AI presentation maker? It saves so much time.\nb. John: Not yet. Does it actually create the slides and layouts for you?\nc. Sarah: Yes, you just type in your main topic, and it generates the text and images automatically.", 
        options: ["A. b - a - c", "B. a - c - b", "C. c - a - b", "D. a - b - c"], 
        answer: "D" 
      },
      { 
        id: "q40", 
        prompt: "Question 4 (Thư mời):\nDear Kevin,\na. That way, we won't have to wait in the long queue at the entrance and can secure a good viewing spot near the stage.\nb. I wanted to invite you to the City Music Festival taking place this weekend at Central Park.\nc. Please give me a call tonight if you can make it, so I can buy the tickets in advance.\nd. It promises to be an amazing night of live music, and it would be great to enjoy it together.\ne. If you are up for it, I suggest we meet at the main gate around 5 PM.\nBest wishes, Anna.", 
        options: ["A. b - c - d - a - e", "B. b - e - d - a - c", "C. b - e - a - d - c", "D. b - a - d - e - c"], 
        answer: "C" 
      },
      { 
        id: "q41", 
        prompt: "Question 5 (Tin tức):\na. The local authorities praised the brave teenager and promised to install more warning signs around the lake.\nb. Luckily, a high school student passing by heard the cries, jumped into the water, and pulled the boy to safety.\nc. Yesterday afternoon, a highly dangerous incident occurred at the deep lake near the edge of our town.\nd. Paramedics arrived shortly after to give the boy first aid, and he is now recovering well in the hospital.\ne. A young boy was trying to catch his runaway dog when he slipped on the wet grass and fell into the cold water.", 
        options: ["A. c - e - b - d - a", "B. e - c - b - d - a", "C. c - b - e - d - a", "D. c - e - d - b - a"], 
        answer: "A" 
      },
      { 
        id: "q42", 
        prompt: "Question 6 (Hành lý):\na. Passenger: Thank you. Do you know how long it usually takes to deliver the luggage?\nb. Clerk: I'm very sorry to hear that, sir. Please give me your baggage claim tag so I can track it in our system.\nc. Clerk: It normally takes about 24 hours, and we will contact you immediately as soon as it arrives.\nd. Passenger: Excuse me, my flight just landed from Tokyo, but I can't find my suitcase on the carousel.\ne. Passenger: Here it is. I also have my hotel address written down if you need to send it there.", 
        options: ["A. d - e - b - a - c", "B. b - d - e - c - a", "C. d - b - a - e - c", "D. d - b - e - a - c"], 
        answer: "D" 
      }
    ]
  }
];

const ARCHETYPES = [
  { id: 'warrior', name: 'Warrior', icon: <Shield className="w-8 h-8" />, color: 'bg-red-500' },
  { id: 'leader', name: 'Leader', icon: <Crown className="w-8 h-8" />, color: 'bg-yellow-500' },
  { id: 'sage', name: 'Sage', icon: <BookOpen className="w-8 h-8" />, color: 'bg-blue-500' },
  { id: 'creator', name: 'Creator', icon: <Palette className="w-8 h-8" />, color: 'bg-purple-500' },
  { id: 'explorer', name: 'Explorer', icon: <Compass className="w-8 h-8" />, color: 'bg-green-500' },
  { id: 'lover', name: 'Lover', icon: <Heart className="w-8 h-8" />, color: 'bg-pink-500' },
  { id: 'caregiver', name: 'Caregiver', icon: <HandHelping className="w-8 h-8" />, color: 'bg-orange-500' },
  { id: 'jester', name: 'Jester', icon: <Laugh className="w-8 h-8" />, description: 'Humorous, fun, makes everyone laugh', color: 'bg-indigo-500' },
];

export default function App() {
  const [state, setState] = useState<'WELCOME' | 'QUIZ' | 'COMPLETION' | 'SUBMITTED'>('WELCOME');
  const [name, setName] = useState('');
  const [selectedArchetype, setSelectedArchetype] = useState<any>(null);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const totalQuestions = 42;

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && state === 'QUIZ') {
        alert("Kỷ luật thép: Bạn đã thoát chế độ tập trung. Bài làm bị hủy!");
        handleReset();
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [state]);

  const handleStart = async () => {
    if (!name.trim() || !selectedArchetype) {
      alert("Chiến binh cần danh tính và hệ nhân vật!");
      return;
    }
    try {
      if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      setState('QUIZ');
    } catch (err) { setState('QUIZ'); }
  };

  const handleReset = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setState('WELCOME');
    setUserAnswers({});
    setFinalScore(0);
  };

  const handleAnswerSelect = (qid: string, val: string) => {
    const letter = val.trim().charAt(0).toUpperCase();
    setUserAnswers(prev => ({ ...prev, [qid]: letter }));
  };

  const calculateScore = () => {
    let score = 0;
    examData.forEach(part => {
      part.questions.forEach(q => {
        if (userAnswers[q.id] === q.answer) score++;
      });
    });
    return score;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const score = calculateScore();
    setFinalScore(score);

    const message = `🎯 IELTS INTENSIVE PRACTICE\n👤 Học viên: ${name}\n🎭 Archetype: ${selectedArchetype.name}\n📊 ĐIỂM SỐ: ${score}/${totalQuestions}\n📈 Tỷ lệ: ${((score/totalQuestions)*100).toFixed(1)}%`;

    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
      });
      setState('SUBMITTED');
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    } catch (err) { 
      console.error(err); 
      setState('COMPLETION'); 
    } finally { 
      setIsSubmitting(false); 
    }
  };

  const copyToClipboard = () => {
    const score = calculateScore();
    const text = `🎯 IELTS INTENSIVE PRACTICE\n👤 Học viên: ${name}\n🎭 Archetype: ${selectedArchetype.name}\n📊 ĐIỂM SỐ: ${score}/${totalQuestions}\n📈 Tỷ lệ: ${((score/totalQuestions)*100).toFixed(1)}%`;
    navigator.clipboard.writeText(text);
    alert("Đã sao chép kết quả vào bộ nhớ tạm!");
  };

  const getOptionLabel = (opt: string) => {
    if (opt.includes('.') || opt.includes('-')) {
      const parts = opt.split(/[\.-]/);
      if (parts.length > 1 && parts[0].trim().length === 1) {
        return parts.slice(1).join('.').trim();
      }
    }
    return opt;
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-emerald-500/30 overflow-x-hidden w-full">
      <AnimatePresence mode="wait">
        
        {state === 'WELCOME' && (
          <motion.div key="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center min-h-screen p-6 max-w-4xl mx-auto w-full">
            <div className="bg-[#111111] border border-white/5 p-10 rounded-[2.5rem] shadow-2xl text-center backdrop-blur-md w-full">
              <Zap className="w-16 h-16 text-emerald-500 mx-auto mb-6 animate-pulse" />
              <h1 className="text-4xl font-black tracking-tighter mb-2 uppercase italic text-white leading-none">Honor Class <span className="text-emerald-500">1A</span></h1>
              <p className="text-zinc-500 font-bold uppercase tracking-[0.2em] text-xs mb-10">Unit 7 & Advanced Drill • Intensive Training</p>

              <div className="max-w-md mx-auto space-y-8 text-left">
                <div>
                  <label className="text-[10px] font-black uppercase text-zinc-500 ml-1">Warrior ID</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Nhập tên của em..." className="w-full bg-black border border-zinc-800 rounded-2xl px-6 py-4 mt-2 focus:border-emerald-500 outline-none transition-all font-bold text-emerald-400" />
                </div>
                
                <div className="grid grid-cols-4 gap-3">
                  {ARCHETYPES.map(a => (
                    <button key={a.id} onClick={() => setSelectedArchetype(a)} className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-center ${selectedArchetype?.id === a.id ? 'border-emerald-500 bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.2)]' : 'border-zinc-800'}`}>
                      <div className={selectedArchetype?.id === a.id ? 'text-emerald-500' : 'text-zinc-500'}>{a.icon}</div>
                    </button>
                  ))}
                </div>

                <button onClick={handleStart} className="w-full bg-emerald-600 hover:bg-emerald-500 py-5 rounded-2xl font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-emerald-900/20">Initial Engagement</button>
              </div>
            </div>
          </motion.div>
        )}

        {state === 'QUIZ' && (
          <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto px-6 py-12 w-full">
            <div className="sticky top-4 z-50 bg-[#111111]/90 backdrop-blur-xl p-5 rounded-3xl border border-white/5 flex justify-between items-center mb-10 shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-black font-black">{selectedArchetype.icon}</div>
                <div>
                  <h2 className="text-lg font-black uppercase leading-none">{name}</h2>
                  <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">In-Mission: 42 Drills</p>
                </div>
              </div>
              <div className="bg-black px-5 py-2 rounded-xl border border-zinc-800 flex items-center gap-2">
                <Zap size={14} className="text-emerald-500"/>
                <span className="font-mono text-emerald-500 font-black tracking-tighter">{Object.keys(userAnswers).length}/{totalQuestions}</span>
              </div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} className="space-y-24 pb-40 w-full">
              {examData.map((part, pIdx) => (
                <section key={pIdx} className="space-y-10">
                  <div className="border-l-4 border-emerald-600 pl-6">
                    <h3 className="text-3xl font-black uppercase italic text-white leading-tight">{part.partTitle}</h3>
                    <p className="text-zinc-500 text-sm mt-1 uppercase font-bold tracking-widest">{part.instruction}</p>
                  </div>
                  
                  {part.passage && (
                    <div className="bg-[#111111] p-8 rounded-[2rem] border border-white/5 text-zinc-400 font-serif text-lg leading-relaxed shadow-inner italic">
                      {part.passage}
                    </div>
                  )}

                  <div className="grid gap-8">
                    {part.questions.map((q) => (
                      <div key={q.id} className="bg-[#111111] p-8 rounded-3xl border border-white/5 group hover:border-emerald-500/30 transition-all shadow-xl">
                        <p className="text-lg font-bold text-zinc-200 leading-relaxed mb-8 whitespace-pre-wrap">{q.prompt}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-2 md:ml-6">
                          {q.options.map(opt => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleAnswerSelect(q.id, opt)}
                              className={`text-left p-4 rounded-xl text-xs transition-all border flex items-center gap-4 ${userAnswers[q.id] === opt.trim().charAt(0).toUpperCase() ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg' : 'bg-black/40 border-white/5 text-zinc-500 hover:border-emerald-500/50'}`}
                            >
                              <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-black ${userAnswers[q.id] === opt.trim().charAt(0).toUpperCase() ? 'bg-white text-emerald-700' : 'bg-zinc-800 text-zinc-500'}`}>{opt.trim().charAt(0)}</span>
                              <span className="font-medium tracking-wide">{getOptionLabel(opt)}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}

              <div className="fixed bottom-0 left-0 right-0 p-8 bg-zinc-950/90 backdrop-blur-2xl border-t border-zinc-900 flex justify-center z-50">
                <button type="submit" disabled={isSubmitting} className="w-full max-w-md bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-800 text-white font-black text-xl py-6 rounded-2xl shadow-2xl shadow-emerald-900/40 transition-all active:scale-95 uppercase tracking-widest flex items-center justify-center gap-3">
                  {isSubmitting ? <Loader2 className="animate-spin w-6 h-6" /> : <><Send size={20}/> Transmit Intelligence</>}
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {(state === 'COMPLETION' || state === 'SUBMITTED') && (
          <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center min-h-screen p-6 text-center w-full">
             <Trophy size={80} className="text-yellow-500 mb-6 drop-shadow-[0_0_20px_rgba(234,179,8,0.3)]" />
             <h2 className="text-4xl font-black mb-2 uppercase tracking-tighter">Mission Accomplished</h2>
             <p className="text-zinc-500 mb-10 max-w-md mx-auto text-lg italic tracking-tight">
               {state === 'SUBMITTED' ? 'Chiến báo đã được mã hóa và gửi về HQ.' : 'Kết nối thất bại, nhưng kết quả của em vẫn được ghi nhận tại đây.'}
             </p>
             
             <div className="bg-[#111111] border-4 border-emerald-500/30 rounded-[2.5rem] p-10 mb-12 w-full max-w-xl shadow-2xl">
                <div className="text-9xl font-black text-emerald-500 mb-2">{finalScore}<span className="text-zinc-600 text-4xl">/{totalQuestions}</span></div>
                <div className="text-xs text-zinc-500 uppercase font-black tracking-[0.3em] border-t border-white/5 pt-6">Accuracy Intel Rating</div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl text-left overflow-y-auto max-h-[30vh] custom-scrollbar pr-4 mb-8">
                {examData.flatMap(p => p.questions).map(q => {
                  const isCorrect = userAnswers[q.id] === q.answer;
                  return (
                    <div key={q.id} className="bg-black/40 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
                      <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Q{q.id.slice(1)}</span>
                      <span className={`font-black ${isCorrect ? 'text-emerald-500' : 'text-red-500'}`}>{userAnswers[q.id] || 'NULL'} {isCorrect ? '✅' : `❌ (Ans: ${q.answer})`}</span>
                    </div>
                  )
                })}
             </div>

             <div className="flex flex-col md:flex-row gap-6 items-center">
               <button onClick={copyToClipboard} className="text-emerald-500 hover:text-emerald-400 font-bold uppercase tracking-widest underline underline-offset-8 transition-all hover:scale-110">Copy Results</button>
               <button onClick={handleReset} className="text-zinc-500 hover:text-white font-bold uppercase tracking-widest underline underline-offset-8 transition-all hover:scale-110">Return to Headquarters</button>
             </div>
          </motion.div>
        )}


      </AnimatePresence>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #222; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #333; }
      `}</style>
    </div>
  );
}
