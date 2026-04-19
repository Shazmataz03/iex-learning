import React, { useState, useEffect } from 'react';
import './App.css';
import { WEEK_META, DAY_TITLES, LESSONS, QUIZ_W1, QUIZ_W2, QUIZ_W3, QUIZ_W4, QUIZ_W5, QUIZ_W6, BADGE_DEFS } from './data';
function useLocalStorage(key, defaultVal) {
  const [val, setVal] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : defaultVal;
    } catch { return defaultVal; }
  });
  const save = (v) => {
    setVal(v);
    try { localStorage.setItem(key, JSON.stringify(v)); } catch {}
  };
  return [val, save];
}

function Header({ streak, view, onBack }) {
  return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 0 16px",borderBottom:"1px solid #e5e3dc",marginBottom:"20px"}}>
      <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
        {view !== "dashboard" && (
          <button className="btn btn-sm" onClick={onBack}>← Back</button>
        )}
        <div>
          <span style={{fontSize:"15px",fontWeight:"600",color:"#1a1a1a"}}>IEx Learning</span>
          <span style={{fontSize:"12px",color:"#888",marginLeft:"8px"}}>by Aldex</span>
        </div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:"6px",background:"#FAEEDA",border:"1px solid #EF9F27",borderRadius:"20px",padding:"5px 12px"}}>
        <span style={{fontSize:"13px"}}>🔥</span>
        <span style={{fontSize:"13px",fontWeight:"600",color:"#854F0B"}}>{streak.current} day streak</span>
      </div>
    </div>
  );
}

function WeekCard({ week, daysCompleted, onClick }) {
  const pct = Math.round((daysCompleted / 5) * 100);
  return (
    <div onClick={onClick} className="card"
      style={{padding:"16px",cursor:"pointer",transition:"border-color 0.15s"}}
      onMouseEnter={e => e.currentTarget.style.borderColor = week.accent}
      onMouseLeave={e => e.currentTarget.style.borderColor = "#e5e3dc"}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"10px"}}>
        <span className="tag" style={{background:week.bg,color:week.text}}>WEEK {week.id}</span>
        <span style={{fontSize:"12px",color:"#888"}}>{daysCompleted}/5 days</span>
      </div>
      <p style={{fontSize:"14px",fontWeight:"500",marginBottom:"10px",lineHeight:"1.4"}}>{week.title}</p>
      <div className="progress-bar">
        <div className="progress-fill" style={{width:`${pct}%`,background:week.accent}}></div>
      </div>
    </div>
  );
}

function BadgeChip({ badge, earned }) {
  return (
    <div className="card" style={{padding:"10px 12px",display:"flex",alignItems:"center",gap:"10px",opacity:earned?1:0.4}}>
      <div style={{width:"32px",height:"32px",borderRadius:"50%",background:earned?badge.bg:"#eeecea",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"14px",color:earned?badge.color:"#aaa",flexShrink:0}}>
        {badge.icon}
      </div>
      <div>
        <p style={{fontSize:"13px",fontWeight:"500",color:earned?"#1a1a1a":"#888"}}>{badge.label}</p>
        <p style={{fontSize:"11px",color:"#888"}}>{badge.desc}</p>
      </div>
    </div>
  );
}

function Dashboard({ progress, streak, badges, onSelectWeek }) {
  const completedTotal = Object.keys(progress).filter(k => !k.startsWith("quiz") && progress[k]?.lesson).length;
  return (
    <div>
      <div className="metric-grid">
        {[
          { label:"Days completed", val:completedTotal },
          { label:"Current streak", val:`${streak.current}d` },
          { label:"Badges earned", val:badges.length },
        ].map(m => (
          <div key={m.label} className="metric-card">
            <p style={{fontSize:"11px",color:"#888",marginBottom:"4px",textTransform:"uppercase",letterSpacing:"0.04em"}}>{m.label}</p>
            <p style={{fontSize:"22px",fontWeight:"500"}}>{m.val}</p>
          </div>
        ))}
      </div>

      <p className="section-label">6-Week Curriculum</p>
      <div className="week-grid">
        {WEEK_META.map(w => {
          const days = [1,2,3,4,5].filter(d => progress[`${w.id}-${d}`]?.lesson).length;
          return <WeekCard key={w.id} week={w} daysCompleted={days} onClick={() => onSelectWeek(w.id)} />;
        })}
      </div>

      <p className="section-label">Badges</p>
      <div className="badge-grid">
        {BADGE_DEFS.map(b => <BadgeChip key={b.id} badge={b} earned={badges.includes(b.id)} />)}
      </div>
    </div>
  );
}

function WeekMap({ weekId, progress, onSelectDay, onStartQuiz }) {
  const week = WEEK_META[weekId - 1];
  const hasLesson = (d) => progress[`${weekId}-${d}`]?.lesson;
  const allDone = [1,2,3,4,5].every(d => hasLesson(d));
  const quizDone = progress[`quiz-${weekId}`];

  return (
    <div>
      <div style={{marginBottom:"20px"}}>
        <span className="tag" style={{background:week.bg,color:week.text,marginBottom:"8px",display:"inline-block"}}>WEEK {weekId}</span>
        <h2 style={{fontSize:"18px",fontWeight:"500",marginTop:"8px"}}>{week.title}</h2>
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:"8px",marginBottom:"12px"}}>
        {[1,2,3,4,5].map(d => {
          const done = hasLesson(d);
          const key = `${weekId}-${d}`;
          return (
            <div key={d} onClick={() => onSelectDay(weekId, d)} className="card"
              style={{padding:"14px 16px",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",borderLeft:`3px solid ${done ? week.accent : "#e5e3dc"}`}}
              onMouseEnter={e => e.currentTarget.style.borderLeftColor = week.accent}
              onMouseLeave={e => { if (!done) e.currentTarget.style.borderLeftColor = "#e5e3dc"; }}>
              <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
                <div style={{width:"28px",height:"28px",borderRadius:"50%",background:done?week.bg:"#eeecea",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"12px",fontWeight:"600",color:done?week.text:"#888",flexShrink:0}}>
                  {done ? "✓" : d}
                </div>
                <div>
                  <p style={{fontSize:"14px",fontWeight:"500"}}>{DAY_TITLES[key]}</p>
                  <p style={{fontSize:"12px",color:"#888"}}>Day {d}</p>
                </div>
              </div>
              <span style={{color:week.accent}}>→</span>
            </div>
          );
        })}
      </div>

      <div className="card" onClick={allDone ? onStartQuiz : null}
        style={{padding:"14px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",cursor:allDone?"pointer":"not-allowed",opacity:allDone?1:0.5,borderLeft:`3px solid ${quizDone?"#BA7517":"#e5e3dc"}`}}>
        <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
          <div style={{width:"28px",height:"28px",borderRadius:"50%",background:quizDone?"#FAEEDA":"#eeecea",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"12px",fontWeight:"600",color:quizDone?"#BA7517":"#888",flexShrink:0}}>
            {quizDone ? "✓" : "Q"}
          </div>
          <div>
            <p style={{fontSize:"14px",fontWeight:"500"}}>Week {weekId} Quiz</p>
            <p style={{fontSize:"12px",color:"#888"}}>{allDone ? "Ready to take" : "Complete all 5 days first"}</p>
          </div>
        </div>
        {allDone && <span style={{color:"#BA7517"}}>→</span>}
      </div>
    </div>
  );
}

function LessonView({ weekId, dayId, onComplete }) {
  const key = `${weekId}-${dayId}`;
  const lesson = LESSONS[key];
  const week = WEEK_META[weekId - 1];
  const [checkedPrompts, setCheckedPrompts] = useState({});


if (!lesson) return (
    <div className="card" style={{padding:"32px",textAlign:"center"}}>
      <p style={{fontSize:"15px",fontWeight:"500",marginBottom:"16px"}}>{DAY_TITLES[key]}</p>
      <button className="btn btn-primary" onClick={onComplete}>Mark Complete</button>
    </div>
  );

  return (
    <div>
      <div style={{marginBottom:"20px"}}>
        <span className="tag" style={{background:week.bg,color:week.text,marginBottom:"8px",display:"inline-block"}}>
          WEEK {weekId} · DAY {dayId}
        </span>
        <h2 style={{fontSize:"18px",fontWeight:"500",marginTop:"8px"}}>{DAY_TITLES[key]}</h2>
      </div>

      <div className="card" style={{padding:"16px",marginBottom:"12px"}}>
        <p className="section-label">Resources</p>
        {lesson.resources.map((r, i) => (
          <div key={i} style={{display:"flex",alignItems:"flex-start",gap:"10px",marginBottom:i < lesson.resources.length-1?"12px":"0",paddingBottom:i < lesson.resources.length-1?"12px":"0",borderBottom:i < lesson.resources.length-1?"1px solid #e5e3dc":"none"}}>
            <span className="tag" style={{background:r.type==="primary"?week.bg:"#eeecea",color:r.type==="primary"?week.text:"#666",flexShrink:0,marginTop:"2px"}}>
              {r.type === "primary" ? "Primary" : "Supp."}
            </span>
            <div>
              <a href={r.url} target="_blank" rel="noopener noreferrer" style={{fontSize:"13px",fontWeight:"500",color:week.accent,lineHeight:"1.5",display:"block"}}>{r.title}</a>
              <span style={{fontSize:"11px",color:"#888"}}>{r.author}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{padding:"16px",marginBottom:"12px"}}>
        <p className="section-label">Note Prompts</p>
        <p style={{fontSize:"12px",color:"#888",marginBottom:"12px"}}>Check off each prompt as you work through it.</p>
        {lesson.prompts.map((p, i) => (
          <div key={i} onClick={() => setCheckedPrompts(c => ({...c,[i]:!c[i]}))}
            style={{display:"flex",gap:"10px",alignItems:"flex-start",padding:"9px 0",cursor:"pointer",borderBottom:i < lesson.prompts.length-1?"1px solid #f0eeea":"none"}}>
            <div style={{width:"18px",height:"18px",borderRadius:"4px",border:`1.5px solid ${checkedPrompts[i]?week.accent:"#ccc"}`,background:checkedPrompts[i]?week.bg:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"1px",transition:"all 0.15s"}}>
              {checkedPrompts[i] && <span style={{fontSize:"10px",color:week.accent,fontWeight:"600"}}>✓</span>}
            </div>
            <p style={{fontSize:"13px",color:checkedPrompts[i]?"#aaa":"#1a1a1a",textDecoration:checkedPrompts[i]?"line-through":"none",lineHeight:"1.5",transition:"all 0.15s"}}>{p}</p>
          </div>
        ))}
      </div>

      <div className="card" style={{padding:"16px",marginBottom:"20px",borderLeft:`3px solid ${week.accent}`}}>
        <p style={{fontSize:"11px",fontWeight:"600",color:week.text,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:"8px"}}>Sales Angle</p>
        <p style={{fontSize:"13px",color:"#1a1a1a",lineHeight:"1.7",fontStyle:"italic"}}>{lesson.salesAngle}</p>
      </div>

      <button className="btn btn-primary" onClick={onComplete} style={{width:"100%",padding:"13px",fontSize:"14px"}}>
        Mark Day Complete →
      </button>
    </div>
  );
}

function QuizView({ weekId, onComplete }) {
const quizMap = { 1:QUIZ_W1, 2:QUIZ_W2, 3:QUIZ_W3, 4:QUIZ_W4, 5:QUIZ_W5, 6:QUIZ_W6 };
const quiz = quizMap[weekId] || null;  const week = WEEK_META[weekId - 1];
  const [section, setSection] = useState("recall");
  const [qIdx, setQIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [done, setDone] = useState(false);

  if (!quiz) return (
    <div className="card" style={{padding:"32px",textAlign:"center"}}>
      <p style={{fontSize:"15px",color:"#888"}}>Quiz for Week {weekId} coming soon.</p>
    </div>
  );

  const questions = section === "recall" ? quiz.recall : quiz.application;
  const current = questions[qIdx];
  const totalQ = quiz.recall.length + quiz.application.length;
  const answered = (section === "recall" ? 0 : quiz.recall.length) + qIdx;

  if (done) return (
    <div style={{textAlign:"center",padding:"40px 0"}}>
      <div style={{fontSize:"40px",marginBottom:"16px"}}>✦</div>
      <h2 style={{fontSize:"20px",fontWeight:"500",marginBottom:"8px"}}>Week 1 Quiz Complete</h2>
      <p style={{fontSize:"13px",color:"#888",marginBottom:"24px"}}>{score.correct} of {score.total} marked correct</p>
      <button className="btn btn-primary" onClick={onComplete}>Back to Week Map</button>
    </div>
  );

  const handleNext = (correct) => {
    setScore(s => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
    setRevealed(false);
    if (qIdx < questions.length - 1) {
      setQIdx(q => q + 1);
    } else if (section === "recall") {
      setSection("application");
      setQIdx(0);
    } else {
      setDone(true);
    }
  };

  return (
    <div>
      <div style={{marginBottom:"20px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"10px"}}>
          <span className="tag" style={{background:week.bg,color:week.text}}>
            {section === "recall" ? "RECALL" : "APPLICATION"} · {qIdx + 1}/{questions.length}
          </span>
          <span style={{fontSize:"12px",color:"#888"}}>{answered}/{totalQ} answered</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{width:`${Math.round((answered/totalQ)*100)}%`,background:week.accent}}></div>
        </div>
      </div>

      <div className="card" style={{padding:"20px",marginBottom:"12px",minHeight:"100px"}}>
        <p className="section-label">Question</p>
        <p style={{fontSize:"14px",lineHeight:"1.7"}}>{current.q}</p>
      </div>

      {!revealed ? (
        <button className="btn" onClick={() => setRevealed(true)} style={{width:"100%",padding:"12px",fontSize:"14px",marginBottom:"12px"}}>
          Reveal Answer
        </button>
      ) : (
        <>
          <div className="card" style={{padding:"20px",marginBottom:"12px",borderLeft:`3px solid ${week.accent}`}}>
            <p style={{fontSize:"11px",fontWeight:"600",color:week.text,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:"8px"}}>Answer</p>
            <p style={{fontSize:"13px",lineHeight:"1.7"}}>{current.a}</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px"}}>
            <button className="btn" onClick={() => handleNext(false)} style={{padding:"11px",fontSize:"13px",borderColor:"#E24B4A",color:"#A32D2D"}}>
              ✗ Not quite
            </button>
            <button className="btn btn-primary" onClick={() => handleNext(true)} style={{padding:"11px",fontSize:"13px"}}>
              ✓ Got it
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function checkBadges(newProgress, newStreak, existingBadges) {
  let earned = [...existingBadges];
  const add = (id) => { if (!earned.includes(id)) earned.push(id); };
  const lessonKeys = Object.keys(newProgress).filter(k => !k.startsWith("quiz") && newProgress[k]?.lesson);
  if (lessonKeys.length >= 1) add("first_lesson");
  if ([1,2,3,4,5].every(d => newProgress[`1-${d}`]?.lesson)) add("week1_complete");
  if (newProgress["quiz-1"]) add("quiz_w1");
  if (newStreak.current >= 3) add("streak_3");
  if (newStreak.current >= 5) add("streak_5");
  return earned;
}

export default function App() {
  const [progress, setProgress] = useLocalStorage("iex:progress", {});
  const [streak, setStreak] = useLocalStorage("iex:streak", { current: 0, lastDate: null });
  const [badges, setBadges] = useLocalStorage("iex:badges", []);
  const [view, setView] = useState("dashboard");
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [selectedDay, setSelectedDay] = useState(1);

  const updateStreak = () => {
    const today = new Date().toDateString();
    if (streak.lastDate === today) return streak;
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const newCurrent = streak.lastDate === yesterday ? streak.current + 1 : 1;
    const newStreak = { current: newCurrent, lastDate: today };
    setStreak(newStreak);
    return newStreak;
  };

  const markLessonComplete = (wk, dy) => {
    const key = `${wk}-${dy}`;
    const newProgress = { ...progress, [key]: { ...progress[key], lesson: true } };
    setProgress(newProgress);
    const newStreak = updateStreak();
    setBadges(checkBadges(newProgress, newStreak, badges));
    setView("weekmap");
  };

  const markQuizComplete = (wk) => {
    const newProgress = { ...progress, [`quiz-${wk}`]: true };
    setProgress(newProgress);
    const newStreak = updateStreak();
    setBadges(checkBadges(newProgress, newStreak, badges));
    setView("weekmap");
  };

  const handleBack = () => {
    if (view === "lesson" || view === "quiz") setView("weekmap");
    else setView("dashboard");
  };

  return (
    <div className="app">
      <Header streak={streak} view={view} onBack={handleBack} />
      {view === "dashboard" && <Dashboard progress={progress} streak={streak} badges={badges} onSelectWeek={w => { setSelectedWeek(w); setView("weekmap"); }} />}
      {view === "weekmap" && <WeekMap weekId={selectedWeek} progress={progress} onSelectDay={(w, d) => { setSelectedWeek(w); setSelectedDay(d); setView("lesson"); }} onStartQuiz={() => setView("quiz")} />}
      {view === "lesson" && <LessonView weekId={selectedWeek} dayId={selectedDay} onComplete={() => markLessonComplete(selectedWeek, selectedDay)} />}
      {view === "quiz" && <QuizView weekId={selectedWeek} onComplete={() => markQuizComplete(selectedWeek)} />}
    </div>
  );
}
