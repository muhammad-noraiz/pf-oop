import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Brain,
  Check,
  ChevronRight,
  Code2,
  Compass,
  CopyCheck,
  Footprints,
  GraduationCap,
  Lightbulb,
  Moon,
  Play,
  Rocket,
  Search,
  Sparkles,
  Sun,
  Target,
  Trophy
} from 'lucide-react';
import { achievements } from './data/achievements';
import { lessons, miniProjects, practiceSnippets } from './data/lessons';
import type { Lesson, PageId } from './types';

const storageKey = 'codequest-progress';

const navItems: Array<{ id: PageId; label: string; icon: typeof Compass }> = [
  { id: 'dashboard', label: 'Dashboard', icon: Compass },
  { id: 'fundamentals', label: 'Fundamentals', icon: BookOpen },
  { id: 'oop', label: 'OOP Concepts', icon: CopyCheck },
  { id: 'examples', label: 'Code Examples', icon: Code2 },
  { id: 'playground', label: 'Playground', icon: Play },
  { id: 'quiz', label: 'Quiz Mode', icon: GraduationCap },
  { id: 'progress', label: 'Progress', icon: Trophy }
];

function App() {
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [activeLessonId, setActiveLessonId] = useState(lessons[0].id);
  const [completed, setCompleted] = useState<Set<string>>(() => {
    const saved = window.localStorage.getItem(storageKey);
    return new Set(saved ? (JSON.parse(saved) as string[]) : []);
  });
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify([...completed]));
  }, [completed]);

  const activeLesson = lessons.find((lesson) => lesson.id === activeLessonId) ?? lessons[0];
  const completedCount = completed.size;
  const progressPercent = Math.round((completedCount / lessons.length) * 100);
  const nextLesson = lessons.find((lesson) => !completed.has(lesson.id)) ?? lessons[0];
  const earnedAchievements = achievements.filter(
    (achievement) => completedCount >= achievement.requirement
  );

  const markLessonComplete = (lessonId: string) => {
    setCompleted((current) => {
      if (current.has(lessonId)) {
        return current;
      }

      return new Set(current).add(lessonId);
    });
  };

  const openLesson = (lesson: Lesson) => {
    setActiveLessonId(lesson.id);
    setActivePage(lesson.track === 'oop' ? 'oop' : 'fundamentals');
  };

  return (
    <div className="noise-bg min-h-screen text-slate-900 transition-colors duration-300 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1800px] gap-4 p-3 md:p-5">
        <Sidebar
          activePage={activePage}
          completedCount={completedCount}
          progressPercent={progressPercent}
          onNavigate={setActivePage}
        />
        <main className="min-w-0 flex-1">
          <TopBar
            activePage={activePage}
            darkMode={darkMode}
            onNavigate={setActivePage}
            onToggleDark={() => setDarkMode((value) => !value)}
            progressPercent={progressPercent}
          />
          <div className="mt-4">
            {activePage === 'dashboard' && (
              <Dashboard
                completed={completed}
                completedCount={completedCount}
                earnedAchievements={earnedAchievements.length}
                nextLesson={nextLesson}
                progressPercent={progressPercent}
                onOpenLesson={openLesson}
                onNavigate={setActivePage}
              />
            )}
            {(activePage === 'fundamentals' || activePage === 'oop') && (
              <LearningPage
                track={activePage === 'oop' ? 'oop' : 'fundamentals'}
                activeLesson={activeLesson.track === (activePage === 'oop' ? 'oop' : 'fundamentals') ? activeLesson : lessons.find((lesson) => lesson.track === (activePage === 'oop' ? 'oop' : 'fundamentals')) ?? lessons[0]}
                completed={completed}
                onSelectLesson={setActiveLessonId}
                onComplete={markLessonComplete}
              />
            )}
            {activePage === 'examples' && <ExamplesPage />}
            {activePage === 'playground' && <PlaygroundPage />}
            {activePage === 'quiz' && (
              <QuizMode
                completed={completed}
                onComplete={markLessonComplete}
                onOpenLesson={openLesson}
              />
            )}
            {activePage === 'progress' && (
              <ProgressPage
                completed={completed}
                completedCount={completedCount}
                progressPercent={progressPercent}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

type SidebarProps = {
  activePage: PageId;
  completedCount: number;
  progressPercent: number;
  onNavigate: (page: PageId) => void;
};

function Sidebar({ activePage, completedCount, progressPercent, onNavigate }: SidebarProps) {
  return (
    <aside className="glass-panel sticky top-3 hidden h-[calc(100vh-1.5rem)] w-72 shrink-0 rounded-lg p-4 lg:block">
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-lg bg-ink text-white shadow-glow dark:bg-mint dark:text-slate-950">
          <Rocket className="h-6 w-6" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-300">
            CodeQuest
          </p>
          <h1 className="text-xl font-black tracking-tight">Academy</h1>
        </div>
      </div>

      <div className="mt-6 rounded-lg bg-slate-100 p-4 dark:bg-white/5">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span>Quest progress</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-white dark:bg-slate-950">
          <div
            className="h-full rounded-full bg-gradient-to-r from-mint via-skysoft to-sun transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          {completedCount} of {lessons.length} lessons complete
        </p>
      </div>

      <nav className="mt-5 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-bold transition ${
                active
                  ? 'bg-ink text-white shadow-lg shadow-slate-900/15 dark:bg-mint dark:text-slate-950'
                  : 'text-slate-600 hover:bg-white hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-dashed border-teal-300 bg-teal-50 p-4 dark:border-teal-400/30 dark:bg-teal-400/10">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 h-5 w-5 text-teal-600 dark:text-teal-300" />
          <div>
            <p className="text-sm font-bold">Tiny steps win</p>
            <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">
              Lessons are short so a beginner can learn one idea at a time.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

type TopBarProps = {
  activePage: PageId;
  darkMode: boolean;
  progressPercent: number;
  onNavigate: (page: PageId) => void;
  onToggleDark: () => void;
};

function TopBar({ activePage, darkMode, progressPercent, onNavigate, onToggleDark }: TopBarProps) {
  return (
    <header className="glass-panel rounded-lg px-4 py-3 md:px-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 items-center gap-3 lg:hidden">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-ink text-white dark:bg-mint dark:text-slate-950">
            <Rocket className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-black">CodeQuest Academy</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Learn code in small quests</p>
          </div>
        </div>
        <div className="hidden items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-500 dark:bg-white/5 dark:text-slate-300 md:flex">
          <Search className="h-4 w-4" />
          <span>Pick a lesson, answer a quiz, earn a badge</span>
        </div>
        <div className="flex items-center justify-between gap-3 md:justify-end">
          <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-bold shadow-sm dark:bg-slate-950">
            <Award className="h-4 w-4 text-amber-500" />
            <span>{progressPercent}% learned</span>
          </div>
          <button
            onClick={onToggleDark}
            className="soft-button h-10 w-10 px-0"
            aria-label="Toggle light and dark mode"
            title="Toggle light and dark mode"
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <MobileNav activePage={activePage} onNavigate={onNavigate} />
    </header>
  );
}

function MobileNav({
  activePage,
  onNavigate
}: {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}) {
  return (
    <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = activePage === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold shadow-sm transition ${
              active
                ? 'bg-ink text-white dark:bg-mint dark:text-slate-950'
                : 'bg-white text-slate-600 dark:bg-slate-950 dark:text-slate-200'
            }`}
          >
            <Icon className="h-4 w-4" />
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

type DashboardProps = {
  completed: Set<string>;
  completedCount: number;
  earnedAchievements: number;
  nextLesson: Lesson;
  progressPercent: number;
  onOpenLesson: (lesson: Lesson) => void;
  onNavigate: (page: PageId) => void;
};

function Dashboard({
  completed,
  completedCount,
  earnedAchievements,
  nextLesson,
  progressPercent,
  onOpenLesson,
  onNavigate
}: DashboardProps) {
  const fundamentalsDone = lessons.filter(
    (lesson) => lesson.track === 'fundamentals' && completed.has(lesson.id)
  ).length;
  const oopDone = lessons.filter((lesson) => lesson.track === 'oop' && completed.has(lesson.id)).length;

  return (
    <section id="dashboard" className="space-y-4">
      <div className="grid gap-4 2xl:grid-cols-[1.45fr_0.9fr]">
        <div className="glass-panel overflow-hidden rounded-lg p-5 md:p-7">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-300">
                Beginner path
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
                Learn programming by completing tiny quests.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300">
                Simple explanations, real-world analogies, quick quizzes, and visual OOP diagrams for class, object, inheritance, and more.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button className="primary-button" onClick={() => onOpenLesson(nextLesson)}>
                  Continue lesson
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button className="soft-button" onClick={() => onNavigate('playground')}>
                  Open playground
                  <Play className="h-4 w-4" />
                </button>
              </div>
            </div>
            <HeroLearningToy progressPercent={progressPercent} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 2xl:grid-cols-1">
          <StatCard label="Lessons done" value={`${completedCount}/${lessons.length}`} tone="bg-sky-100 text-sky-700 dark:bg-sky-400/10 dark:text-sky-200" />
          <StatCard label="Badges earned" value={`${earnedAchievements}/${achievements.length}`} tone="bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-200" />
          <StatCard label="OOP quests" value={`${oopDone}/6`} tone="bg-purple-100 text-purple-700 dark:bg-purple-400/10 dark:text-purple-200" />
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <TrackCard
          title="Fundamentals"
          subtitle="Programming, variables, data types, operators, conditions, loops, functions, and arrays."
          done={fundamentalsDone}
          total={lessons.filter((lesson) => lesson.track === 'fundamentals').length}
          onClick={() => onNavigate('fundamentals')}
        />
        <TrackCard
          title="OOP Concepts"
          subtitle="Objects, classes, encapsulation, inheritance, polymorphism, and abstraction with diagrams."
          done={oopDone}
          total={lessons.filter((lesson) => lesson.track === 'oop').length}
          onClick={() => onNavigate('oop')}
        />
      </div>

      <LessonGrid
        title="Recommended next quests"
        lessons={lessons.slice(0, 6)}
        completed={completed}
        onOpenLesson={onOpenLesson}
      />
      <MiniProjectSection />
    </section>
  );
}

function HeroLearningToy({ progressPercent }: { progressPercent: number }) {
  return (
    <div className="relative h-64 w-full max-w-sm shrink-0 rounded-lg bg-gradient-to-br from-white to-cyan-50 p-4 shadow-card dark:from-slate-900 dark:to-slate-800">
      <div className="absolute left-5 top-5 rounded-lg bg-slate-950 px-4 py-3 text-sm text-slate-100 shadow-xl">
        <p className="text-teal-300">let idea = "small";</p>
        <p className="text-amber-200">idea = idea + " steps";</p>
      </div>
      <div className="absolute right-5 top-16 animate-float rounded-lg bg-white p-4 shadow-lg dark:bg-slate-950">
        <div className="grid grid-cols-3 gap-2">
          {['if', 'for', 'fn', '{}', '[]', 'new'].map((label) => (
            <span key={label} className="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-xs font-black text-slate-700 dark:bg-white/10 dark:text-slate-100">
              {label}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute bottom-5 left-5 right-5 rounded-lg bg-ink p-4 text-white dark:bg-mint dark:text-slate-950">
        <div className="flex items-center justify-between text-sm font-bold">
          <span>Learning meter</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="mt-3 h-3 rounded-full bg-white/20">
          <div className="h-full rounded-full bg-white transition-all duration-500 dark:bg-slate-950" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>
    </div>
  );
}

type StatCardProps = {
  label: string;
  value: string;
  tone: string;
};

function StatCard({ label, value, tone }: StatCardProps) {
  return (
    <div className="glass-panel rounded-lg p-5">
      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
      <p className={`mt-3 inline-flex rounded-lg px-3 py-2 text-2xl font-black ${tone}`}>{value}</p>
    </div>
  );
}

type TrackCardProps = {
  title: string;
  subtitle: string;
  done: number;
  total: number;
  onClick: () => void;
};

function TrackCard({ title, subtitle, done, total, onClick }: TrackCardProps) {
  const percent = Math.round((done / total) * 100);
  return (
    <button
      onClick={onClick}
      className="lesson-card group text-left"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-black">{title}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">{subtitle}</p>
        </div>
        <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-1" />
      </div>
      <div className="mt-5 flex items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-mint to-sun" style={{ width: `${percent}%` }} />
        </div>
        <span className="text-sm font-bold">{done}/{total}</span>
      </div>
    </button>
  );
}

type LessonGridProps = {
  title: string;
  lessons: Lesson[];
  completed: Set<string>;
  onOpenLesson: (lesson: Lesson) => void;
};

function LessonGrid({ title, lessons: visibleLessons, completed, onOpenLesson }: LessonGridProps) {
  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-black">{title}</h3>
        <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-200">
          {visibleLessons.length} quests
        </span>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {visibleLessons.map((lesson) => {
          const Icon = lesson.icon;
          const done = completed.has(lesson.id);
          return (
            <button
              key={lesson.id}
              onClick={() => onOpenLesson(lesson)}
              className="lesson-card group text-left"
            >
              <div className="flex items-start justify-between gap-3">
                <div className={`grid h-11 w-11 place-items-center rounded-lg bg-gradient-to-br ${lesson.color} text-white shadow-lg`}>
                  <Icon className="h-5 w-5" />
                </div>
                {done && (
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-teal-100 text-teal-700 dark:bg-teal-400/15 dark:text-teal-200">
                    <Check className="h-4 w-4" />
                  </span>
                )}
              </div>
              <h4 className="mt-4 text-base font-black">{lesson.title}</h4>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{lesson.eli10}</p>
              <div className="mt-4 flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
                <span>Level {lesson.level}</span>
                <span>{lesson.time}</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

type LearningPageProps = {
  track: 'fundamentals' | 'oop';
  activeLesson: Lesson;
  completed: Set<string>;
  onSelectLesson: (lessonId: string) => void;
  onComplete: (lessonId: string) => void;
};

function LearningPage({ track, activeLesson, completed, onSelectLesson, onComplete }: LearningPageProps) {
  const trackLessons = lessons.filter((lesson) => lesson.track === track);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const selectedOption = activeLesson.quiz.options.find((option) => option.text === selectedAnswer);

  useEffect(() => {
    setSelectedAnswer(null);
  }, [activeLesson.id]);

  return (
    <section
      id={track === 'oop' ? 'oop' : 'fundamentals'}
      className="grid gap-4 2xl:grid-cols-[320px_minmax(0,1fr)]"
    >
      <div className="glass-panel rounded-lg p-4 2xl:sticky 2xl:top-24 2xl:h-[calc(100vh-7rem)] 2xl:overflow-auto">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-600 dark:text-teal-300">
              Lesson map
            </p>
            <h2 className="mt-1 text-xl font-black">
              {track === 'oop' ? 'OOP Concepts' : 'Fundamentals'}
            </h2>
          </div>
          <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold dark:bg-white/10">
            {trackLessons.filter((lesson) => completed.has(lesson.id)).length}/{trackLessons.length}
          </span>
        </div>
        <div className="mt-4 space-y-2">
          {trackLessons.map((lesson) => {
            const Icon = lesson.icon;
            const active = activeLesson.id === lesson.id;
            const done = completed.has(lesson.id);
            return (
              <button
                key={lesson.id}
                onClick={() => onSelectLesson(lesson.id)}
                className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition ${
                  active
                    ? 'border-teal-300 bg-teal-50 text-slate-950 shadow-sm dark:border-teal-400/40 dark:bg-teal-400/10 dark:text-white'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-slate-950/60 dark:hover:border-white/20'
                }`}
              >
                <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${lesson.color} text-white`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-black">{lesson.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{lesson.time} • Level {lesson.level}</p>
                </div>
                {done && <Check className="h-4 w-4 text-teal-600 dark:text-teal-300" />}
              </button>
            );
          })}
        </div>
      </div>

      <article className="space-y-4">
        <LessonHero lesson={activeLesson} completed={completed.has(activeLesson.id)} onComplete={() => onComplete(activeLesson.id)} />
        <div className="grid gap-4 2xl:grid-cols-[minmax(0,1fr)_minmax(360px,420px)]">
          <div className="space-y-4">
            <ConceptCard title="Explain Like I’m 10" icon={<Sparkles className="h-5 w-5" />}>
              <p className="text-lg leading-8 text-slate-700 dark:text-slate-200">{activeLesson.eli10}</p>
            </ConceptCard>
            <ConceptCard title="Real-world analogy" icon={<Compass className="h-5 w-5" />}>
              <p className="leading-7 text-slate-600 dark:text-slate-300">{activeLesson.analogy}</p>
            </ConceptCard>
            <LessonDetailsPanel lesson={activeLesson} />
            <CodeExamples examples={activeLesson.codeExamples} />
          </div>
          <div className="space-y-4">
            {activeLesson.visual && <VisualDiagram lesson={activeLesson} />}
            <QuizCard
              lesson={activeLesson}
              selectedAnswer={selectedAnswer}
              selectedOption={selectedOption}
              onSelect={setSelectedAnswer}
              onComplete={() => onComplete(activeLesson.id)}
            />
            <ChallengeCard lesson={activeLesson} onComplete={() => onComplete(activeLesson.id)} />
          </div>
        </div>
      </article>
    </section>
  );
}

function LessonHero({
  lesson,
  completed,
  onComplete
}: {
  lesson: Lesson;
  completed: boolean;
  onComplete: () => void;
}) {
  const Icon = lesson.icon;
  return (
    <div className="glass-panel overflow-hidden rounded-lg p-5 md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex gap-4">
          <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${lesson.color} text-white shadow-lg`}>
            <Icon className="h-8 w-8" />
          </div>
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-200">
                Level {lesson.level}
              </span>
              <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-200">
                {lesson.time}
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-black tracking-tight">{lesson.title}</h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">{lesson.summary}</p>
          </div>
        </div>
        <button
          onClick={onComplete}
          className={completed ? 'soft-button shrink-0 border-teal-300 text-teal-700 dark:border-teal-400/40 dark:text-teal-200' : 'primary-button shrink-0'}
        >
          {completed ? <Check className="h-4 w-4" /> : <Award className="h-4 w-4" />}
          {completed ? 'Completed' : 'Complete lesson'}
        </button>
      </div>
    </div>
  );
}

function ConceptCard({
  title,
  icon,
  children
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="mb-3 flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-200">
          {icon}
        </span>
        <h3 className="text-lg font-black">{title}</h3>
      </div>
      {children}
    </section>
  );
}

function LessonDetailsPanel({ lesson }: { lesson: Lesson }) {
  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-600 dark:text-teal-300">
            Deep dive
          </p>
          <h3 className="mt-1 text-xl font-black">Learn the idea more clearly</h3>
        </div>
        <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-200">
          More detail
        </span>
      </div>

      <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950/60">
        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-400/10 dark:text-sky-200">
            <Brain className="h-5 w-5" />
          </span>
          <div>
            <h4 className="font-black">Why it matters</h4>
            <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">
              {lesson.details.whyItMatters}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(270px,1fr))] gap-4">
        <DetailBlock title="How it works" icon={<Footprints className="h-5 w-5" />}>
          <ol className="space-y-3">
            {lesson.details.howItWorks.map((step, index) => (
              <li key={step} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-100 text-xs font-black text-teal-700 dark:bg-teal-400/10 dark:text-teal-200">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </DetailBlock>

        <DetailBlock title="Key ideas to remember" icon={<Lightbulb className="h-5 w-5" />}>
          <div className="flex flex-wrap gap-2">
            {lesson.details.keyIdeas.map((idea) => (
              <span
                key={idea}
                className="rounded-lg bg-teal-50 px-3 py-2 text-sm font-bold text-teal-800 dark:bg-teal-400/10 dark:text-teal-100"
              >
                {idea}
              </span>
            ))}
          </div>
        </DetailBlock>

        <DetailBlock title="Common mistakes" icon={<AlertTriangle className="h-5 w-5" />}>
          <ul className="space-y-3">
            {lesson.details.commonMistakes.map((mistake) => (
              <li key={mistake} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-400" />
                <span>{mistake}</span>
              </li>
            ))}
          </ul>
        </DetailBlock>

        <DetailBlock title={lesson.details.guidedPractice.title} icon={<Target className="h-5 w-5" />}>
          <ol className="space-y-3">
            {lesson.details.guidedPractice.steps.map((step, index) => (
              <li key={step} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-black text-slate-600 dark:bg-white/10 dark:text-slate-200">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </DetailBlock>
      </div>

      <div className="mt-4 rounded-lg bg-ink p-4 text-white dark:bg-mint dark:text-slate-950">
        <p className="text-xs font-bold uppercase tracking-[0.16em] opacity-75">Checkpoint</p>
        <p className="mt-2 font-bold leading-7">{lesson.details.checkpoint}</p>
      </div>
    </section>
  );
}

function DetailBlock({
  title,
  icon,
  children
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950/60">
      <div className="mb-3 flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200">
          {icon}
        </span>
        <h4 className="font-black">{title}</h4>
      </div>
      {children}
    </div>
  );
}

function CodeExamples({ examples }: { examples: Lesson['codeExamples'] }) {
  const [activeLanguage, setActiveLanguage] = useState(examples[0].language);
  const activeExample = examples.find((example) => example.language === activeLanguage) ?? examples[0];

  useEffect(() => {
    setActiveLanguage(examples[0].language);
  }, [examples]);

  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-black">Tiny code example</h3>
        <div className="flex rounded-lg bg-slate-100 p-1 dark:bg-white/10">
          {examples.map((example) => (
            <button
              key={example.language}
              onClick={() => setActiveLanguage(example.language)}
              className={`rounded-lg px-3 py-1.5 text-sm font-bold transition ${
                activeLanguage === example.language
                  ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-950 dark:text-white'
                  : 'text-slate-500 dark:text-slate-300'
              }`}
            >
              {example.language}
            </button>
          ))}
        </div>
      </div>
      <CodeWindow code={activeExample.code} output={activeExample.output} />
    </section>
  );
}

function CodeWindow({ code, output }: { code: string; output: string }) {
  return (
    <div className="code-window mt-4">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-coral" />
        <span className="h-3 w-3 rounded-full bg-sun" />
        <span className="h-3 w-3 rounded-full bg-mint" />
      </div>
      <pre className="max-h-72 overflow-auto p-4 text-sm leading-6"><code>{code}</code></pre>
      <div className="border-t border-white/10 bg-white/5 px-4 py-3">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-200">Output</p>
        <pre className="mt-2 whitespace-pre-wrap text-sm text-slate-200">{output}</pre>
      </div>
    </div>
  );
}

function QuizCard({
  lesson,
  selectedAnswer,
  selectedOption,
  onSelect,
  onComplete
}: {
  lesson: Lesson;
  selectedAnswer: string | null;
  selectedOption: { text: string; isCorrect: boolean } | undefined;
  onSelect: (answer: string) => void;
  onComplete: () => void;
}) {
  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-200">
          <GraduationCap className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-black">Quick quiz</h3>
      </div>
      <p className="mt-4 font-bold leading-7">{lesson.quiz.question}</p>
      <div className="mt-4 space-y-2">
        {lesson.quiz.options.map((option) => {
          const selected = selectedAnswer === option.text;
          const reveal = selectedAnswer !== null;
          return (
            <button
              key={option.text}
              onClick={() => {
                onSelect(option.text);
                if (option.isCorrect) {
                  onComplete();
                }
              }}
              className={`w-full rounded-lg border p-3 text-left text-sm font-semibold transition ${
                selected && option.isCorrect
                  ? 'border-teal-400 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-100'
                  : selected && !option.isCorrect
                    ? 'border-rose-300 bg-rose-50 text-rose-800 dark:bg-rose-400/10 dark:text-rose-100'
                    : reveal && option.isCorrect
                      ? 'border-teal-300 bg-teal-50/60 dark:bg-teal-400/10'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-slate-950/60 dark:hover:border-white/20'
              }`}
            >
              {option.text}
            </button>
          );
        })}
      </div>
      {selectedAnswer && (
        <p className={`mt-4 rounded-lg p-3 text-sm font-bold ${
          selectedOption?.isCorrect
            ? 'bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-100'
            : 'bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-100'
        }`}>
          {selectedOption?.isCorrect ? 'Correct. Lesson complete.' : `Try again. Hint: ${lesson.quiz.hint}`}
        </p>
      )}
    </section>
  );
}

function ChallengeCard({ lesson, onComplete }: { lesson: Lesson; onComplete: () => void }) {
  const [answer, setAnswer] = useState(lesson.challenge.starter);
  const [ran, setRan] = useState(false);

  useEffect(() => {
    setAnswer(lesson.challenge.starter);
    setRan(false);
  }, [lesson]);

  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-600 dark:text-teal-300">Practice</p>
          <h3 className="mt-1 text-lg font-black">{lesson.challenge.title}</h3>
        </div>
        <button
          onClick={() => {
            setRan(true);
            onComplete();
          }}
          className="soft-button"
        >
          <Play className="h-4 w-4" />
          Run
        </button>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{lesson.challenge.prompt}</p>
      <textarea
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
        className="mt-4 min-h-36 w-full resize-y rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-sm leading-6 text-slate-100 outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 dark:border-white/10"
      />
      {ran && (
        <div className="mt-3 rounded-lg bg-slate-100 p-3 dark:bg-white/10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Simulated output</p>
          <pre className="mt-2 whitespace-pre-wrap text-sm font-semibold">{lesson.challenge.simulatedOutput}</pre>
        </div>
      )}
    </section>
  );
}

function VisualDiagram({ lesson }: { lesson: Lesson }) {
  const diagram = useMemo(() => getDiagram(lesson.visual), [lesson.visual]);

  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-black">Visual idea</h3>
        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-200">
          tap parts
        </span>
      </div>
      <div className="grid gap-3">
        {diagram.map((item, index) => (
          <div
            key={item.title}
            className="group rounded-lg border border-slate-200 bg-white p-3 transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md dark:border-white/10 dark:bg-slate-950/60"
          >
            <div className="flex items-center gap-3">
              <div className={`grid h-10 w-10 place-items-center rounded-lg ${item.tone} text-sm font-black`}>
                {index + 1}
              </div>
              <div>
                <p className="font-black">{item.title}</p>
                <p className="mt-1 text-sm leading-5 text-slate-600 dark:text-slate-300">{item.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function getDiagram(type: Lesson['visual']) {
  const fallback = [
    { title: 'Input', text: 'The program receives information.', tone: 'bg-sky-100 text-sky-700 dark:bg-sky-400/10 dark:text-sky-100' },
    { title: 'Steps', text: 'The program follows clear instructions.', tone: 'bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-100' },
    { title: 'Output', text: 'The program shows a result.', tone: 'bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-100' }
  ];

  const diagrams: Record<string, typeof fallback> = {
    variables: [
      { title: 'Name label', text: 'A variable has a name like score.', tone: 'bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-100' },
      { title: 'Value inside', text: 'The value can be 10, "hello", or true.', tone: 'bg-sky-100 text-sky-700 dark:bg-sky-400/10 dark:text-sky-100' },
      { title: 'Use later', text: 'Code reads the name to find the value.', tone: 'bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-100' }
    ],
    classes: [
      { title: 'Class blueprint', text: 'A class describes what future objects have.', tone: 'bg-purple-100 text-purple-700 dark:bg-purple-400/10 dark:text-purple-100' },
      { title: 'Object one', text: 'A Pet named Milo is made from the blueprint.', tone: 'bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-100' },
      { title: 'Object two', text: 'Another Pet named Luna can share the same design.', tone: 'bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-100' }
    ],
    objects: [
      { title: 'Properties', text: 'Facts about one thing, like name and battery.', tone: 'bg-sky-100 text-sky-700 dark:bg-sky-400/10 dark:text-sky-100' },
      { title: 'Methods', text: 'Actions the object can do, like charge().', tone: 'bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-100' },
      { title: 'One thing', text: 'The data and actions belong together.', tone: 'bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-100' }
    ],
    encapsulation: [
      { title: 'Private inside', text: 'Important details stay protected inside the object.', tone: 'bg-rose-100 text-rose-700 dark:bg-rose-400/10 dark:text-rose-100' },
      { title: 'Public buttons', text: 'The outside uses safe methods like addCoin().', tone: 'bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-100' },
      { title: 'Less mistakes', text: 'Code changes happen through clear paths.', tone: 'bg-sky-100 text-sky-700 dark:bg-sky-400/10 dark:text-sky-100' }
    ],
    inheritance: [
      { title: 'Parent class', text: 'Animal has shared actions like move().', tone: 'bg-orange-100 text-orange-700 dark:bg-orange-400/10 dark:text-orange-100' },
      { title: 'Child class', text: 'Bird gets move() and adds fly().', tone: 'bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-100' },
      { title: 'Reuse', text: 'Shared code is written once.', tone: 'bg-sky-100 text-sky-700 dark:bg-sky-400/10 dark:text-sky-100' }
    ],
    polymorphism: [
      { title: 'Same action', text: 'Every pet has speak().', tone: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-400/10 dark:text-fuchsia-100' },
      { title: 'Different answer', text: 'Dog says woof, cat says meow.', tone: 'bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-100' },
      { title: 'Simple command', text: 'Code can call speak() without knowing each pet type.', tone: 'bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-100' }
    ],
    abstraction: [
      { title: 'Simple control', text: 'Users see play(), power(), or jump().', tone: 'bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-slate-100' },
      { title: 'Hidden work', text: 'Messy details stay tucked away.', tone: 'bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-100' },
      { title: 'Easy to use', text: 'The outside stays calm and clear.', tone: 'bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-100' }
    ],
    loops: [
      { title: 'Start', text: 'Choose where the repeat begins.', tone: 'bg-lime-100 text-lime-700 dark:bg-lime-400/10 dark:text-lime-100' },
      { title: 'Check', text: 'Ask if the loop should keep going.', tone: 'bg-sky-100 text-sky-700 dark:bg-sky-400/10 dark:text-sky-100' },
      { title: 'Repeat', text: 'Run the steps, then check again.', tone: 'bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-100' }
    ]
  };

  return type && diagrams[type] ? diagrams[type] : fallback;
}

function ExamplesPage() {
  return (
    <section id="examples" className="space-y-4">
      <div className="glass-panel rounded-lg p-5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-600 dark:text-teal-300">Code Examples</p>
        <h2 className="mt-2 text-3xl font-black tracking-tight">JavaScript and C++ side by side</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
          The ideas are language-independent. The spelling changes, but variables, conditions, loops, functions, objects, and classes are shared programming tools.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {lessons.slice(0, 12).map((lesson) => {
          const Icon = lesson.icon;

          return (
            <section key={lesson.id} className="glass-panel rounded-lg p-5">
              <div className="flex items-center gap-3">
                <div className={`grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br ${lesson.color} text-white`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-black">{lesson.title}</h3>
              </div>
              <div className="mt-4 grid gap-3">
                {lesson.codeExamples.map((example) => (
                  <div key={example.language} className="rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-950/70">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">{example.language}</p>
                    <pre className="max-h-44 overflow-auto rounded-lg bg-slate-950 p-3 text-xs leading-5 text-slate-100"><code>{example.code}</code></pre>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}

function PlaygroundPage() {
  const [activeId, setActiveId] = useState(practiceSnippets[0].id);
  const activeSnippet = practiceSnippets.find((snippet) => snippet.id === activeId) ?? practiceSnippets[0];
  const [code, setCode] = useState(activeSnippet.starter);
  const [ran, setRan] = useState(false);

  useEffect(() => {
    setCode(activeSnippet.starter);
    setRan(false);
  }, [activeSnippet]);

  return (
    <section id="playground" className="grid gap-4 xl:grid-cols-[320px_1fr]">
      <aside className="glass-panel rounded-lg p-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-600 dark:text-teal-300">Practice Playground</p>
        <h2 className="mt-2 text-2xl font-black">Editable snippets</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Edit the code and press run. Output is simulated for now, so beginners can focus on reading and changing examples.
        </p>
        <div className="mt-4 space-y-2">
          {practiceSnippets.map((snippet) => (
            <button
              key={snippet.id}
              onClick={() => setActiveId(snippet.id)}
              className={`w-full rounded-lg border p-3 text-left transition ${
                activeId === snippet.id
                  ? 'border-teal-300 bg-teal-50 dark:border-teal-400/40 dark:bg-teal-400/10'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-slate-950/60'
              }`}
            >
              <p className="text-sm font-black">{snippet.title}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{snippet.language} • {snippet.concept}</p>
            </button>
          ))}
        </div>
      </aside>
      <div className="glass-panel rounded-lg p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">{activeSnippet.language}</p>
            <h3 className="mt-1 text-2xl font-black">{activeSnippet.title}</h3>
          </div>
          <button onClick={() => setRan(true)} className="primary-button">
            <Play className="h-4 w-4" />
            Run snippet
          </button>
        </div>
        <div className="mt-5 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <textarea
            value={code}
            onChange={(event) => setCode(event.target.value)}
            className="min-h-[440px] w-full resize-y rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-sm leading-6 text-slate-100 outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 dark:border-white/10"
          />
          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950/70">
            <p className="text-sm font-black">Simulated output</p>
            <div className="mt-3 min-h-36 rounded-lg bg-slate-950 p-4 text-slate-100">
              <pre className="whitespace-pre-wrap text-sm leading-6">{ran ? activeSnippet.output : 'Press Run to see the expected result.'}</pre>
            </div>
            <div className="mt-4 rounded-lg bg-amber-50 p-4 text-sm leading-6 text-amber-900 dark:bg-amber-400/10 dark:text-amber-100">
              Try changing names, numbers, or messages. The simulated output shows the lesson goal, not real execution yet.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuizMode({
  completed,
  onComplete,
  onOpenLesson
}: {
  completed: Set<string>;
  onComplete: (lessonId: string) => void;
  onOpenLesson: (lesson: Lesson) => void;
}) {
  return (
    <section id="quiz" className="space-y-4">
      <div className="glass-panel rounded-lg p-5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-600 dark:text-teal-300">Quiz Mode</p>
        <h2 className="mt-2 text-3xl font-black tracking-tight">Fast checks for every lesson</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
          Each card asks one beginner-friendly question. Correct answers complete the lesson and help unlock achievements.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {lessons.map((lesson) => (
          <QuizTile
            key={lesson.id}
            lesson={lesson}
            completed={completed.has(lesson.id)}
            onComplete={() => onComplete(lesson.id)}
            onOpenLesson={() => onOpenLesson(lesson)}
          />
        ))}
      </div>
    </section>
  );
}

function QuizTile({
  lesson,
  completed,
  onComplete,
  onOpenLesson
}: {
  lesson: Lesson;
  completed: boolean;
  onComplete: () => void;
  onOpenLesson: () => void;
}) {
  const [answer, setAnswer] = useState<string | null>(null);

  return (
    <article className="lesson-card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">{lesson.track}</p>
          <h3 className="mt-1 text-lg font-black">{lesson.title}</h3>
        </div>
        {completed && <Check className="h-5 w-5 text-teal-600 dark:text-teal-300" />}
      </div>
      <p className="mt-4 text-sm font-bold leading-6">{lesson.quiz.question}</p>
      <div className="mt-3 space-y-2">
        {lesson.quiz.options.map((option) => (
          <button
            key={option.text}
            onClick={() => {
              setAnswer(option.text);
              if (option.isCorrect) {
                onComplete();
              }
            }}
            className={`w-full rounded-lg border p-2.5 text-left text-sm font-semibold transition ${
              answer === option.text && option.isCorrect
                ? 'border-teal-300 bg-teal-50 dark:bg-teal-400/10'
                : answer === option.text
                  ? 'border-rose-300 bg-rose-50 dark:bg-rose-400/10'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-slate-950/60'
            }`}
          >
            {option.text}
          </button>
        ))}
      </div>
      <button onClick={onOpenLesson} className="mt-4 text-sm font-bold text-teal-700 dark:text-teal-300">
        Review lesson
      </button>
    </article>
  );
}

function ProgressPage({
  completed,
  completedCount,
  progressPercent
}: {
  completed: Set<string>;
  completedCount: number;
  progressPercent: number;
}) {
  return (
    <section id="progress" className="space-y-4">
      <div className="glass-panel rounded-lg p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-600 dark:text-teal-300">Progress</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight">Achievements and lesson map</h2>
            <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
              Progress is saved in this browser with local storage. No backend needed.
            </p>
          </div>
          <div
            className="grid h-28 w-28 place-items-center rounded-full"
            style={{ background: `conic-gradient(#2DD4BF ${progressPercent * 3.6}deg, rgba(148, 163, 184, 0.22) 0deg)` }}
          >
            <div className="grid h-24 w-24 place-items-center rounded-full bg-white text-center shadow-inner dark:bg-slate-950">
              <span className="text-2xl font-black">{progressPercent}%</span>
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 xl:grid-cols-[0.85fr_1.15fr]">
        <section className="glass-panel rounded-lg p-5">
          <h3 className="text-xl font-black">Badges</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {achievements.map((achievement) => {
              const earned = completedCount >= achievement.requirement;
              return (
                <div
                  key={achievement.id}
                  className={`rounded-lg border p-4 transition ${
                    earned
                      ? 'border-amber-300 bg-amber-50 dark:bg-amber-400/10'
                      : 'border-slate-200 bg-white opacity-70 dark:border-white/10 dark:bg-slate-950/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-lg bg-slate-950 text-lg font-black text-white dark:bg-white dark:text-slate-950">
                      {achievement.emoji}
                    </span>
                    <div>
                      <p className="font-black">{achievement.title}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">{achievement.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <section className="glass-panel rounded-lg p-5">
          <h3 className="text-xl font-black">Lesson checklist</h3>
          <div className="mt-4 grid gap-2">
            {lessons.map((lesson) => (
              <div key={lesson.id} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-950/60">
                <span className={`grid h-8 w-8 place-items-center rounded-full ${completed.has(lesson.id) ? 'bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-200' : 'bg-slate-100 text-slate-400 dark:bg-white/10'}`}>
                  {completed.has(lesson.id) ? <Check className="h-4 w-4" /> : lesson.level}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">{lesson.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{lesson.track} • {lesson.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

function MiniProjectSection() {
  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-600 dark:text-teal-300">Mini projects</p>
          <h3 className="mt-1 text-xl font-black">Practice challenges</h3>
        </div>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {miniProjects.map((project) => {
          const Icon = project.icon;
          return (
            <article key={project.title} className="rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950/60">
              <div className="flex items-center justify-between gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-slate-950 text-white dark:bg-mint dark:text-slate-950">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-200">
                  {project.difficulty}
                </span>
              </div>
              <h4 className="mt-4 font-black">{project.title}</h4>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{project.prompt}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.skills.map((skill) => (
                  <span key={skill} className="rounded-md bg-teal-50 px-2 py-1 text-xs font-bold text-teal-700 dark:bg-teal-400/10 dark:text-teal-200">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default App;
