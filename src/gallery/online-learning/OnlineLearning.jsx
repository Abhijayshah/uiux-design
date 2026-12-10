import { useMemo, useState } from 'react';
import { GraduationCap, PlayCircle, CheckCircle2, Award, Clock, Bookmark } from 'lucide-react';
import './online-learning.css';

// [HELPERS_START]
const COURSES_CATALOG = [
  {
    id: 'design-tokens',
    title: 'Design Systems & CSS Tokens',
    topic: 'UI Systems',
    mentor: 'Rhea Kapoor',
    duration: '6 Weeks',
    price: 2499,
    lessons: [
      { id: 'l1', title: '1. Semantic Color Scales & Contrast', mins: '18 min', summary: 'Map brand colors to AA-compliant foreground and background tokens.' },
      { id: 'l2', title: '2. Spacing Rhythm & Grid Anatomy', mins: '22 min', summary: 'Structure modular 4px/8px spatial tokens across breakpoints.' },
      { id: 'l3', title: '3. Exporting Tailwind v4 @theme', mins: '15 min', summary: 'Publish CSS custom properties cleanly to utility-first projects.' }
    ]
  },
  {
    id: 'react-patterns',
    title: 'Production React 19 Patterns',
    topic: 'React',
    mentor: 'Arjun Mehta',
    duration: '8 Weeks',
    price: 3499,
    lessons: [
      { id: 'r1', title: '1. Derived State vs Effects', mins: '20 min', summary: 'Eliminate cascading renders with useMemo and pure helpers.' },
      { id: 'r2', title: '2. Lazy Boundaries & Suspense', mins: '25 min', summary: 'Split heavy product modules cleanly with error fallbacks.' }
    ]
  },
  {
    id: 'a11y-eng',
    title: 'Accessible Frontend Architecture',
    topic: 'Accessibility',
    mentor: 'Divya Nair',
    duration: '4 Weeks',
    price: 1999,
    lessons: [
      { id: 'a1', title: '1. Keyboard Focus & ARIA Tabs', mins: '16 min', summary: 'Build predictable keyboard navigation across complex widgets.' },
      { id: 'a2', title: '2. Live Regions & Form Errors', mins: '19 min', summary: 'Announce async validation states cleanly to assistive tech.' }
    ]
  }
];

function computeProgressPct(course, completedIds) {
  const done = course.lessons.filter((l) => completedIds.includes(l.id)).length;
  return Math.round((done / course.lessons.length) * 100);
}

function formatInr(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}
// [HELPERS_END]

// [SCREEN_START: courses]
function CoursesScreen({ completedLessonIds, onOpenCourse }) {
  const [topic, setTopic] = useState('All');

  const visible = useMemo(
    () =>
      topic === 'All'
        ? COURSES_CATALOG
        : COURSES_CATALOG.filter((c) => c.topic === topic),
    [topic]
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="learning-card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
        <div>
          <h1 style={{ fontSize: '19px', fontWeight: 800, margin: 0 }}>Cohort Engineering &amp; Design Tracks</h1>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
            Structured interactive modules with live progress tracking and completion certificates.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {['All', 'UI Systems', 'React', 'Accessibility'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              style={{
                padding: '6px 11px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                border: '1px solid var(--border-color)',
                backgroundColor: topic === t ? 'var(--primary)' : 'var(--surface-subtle)',
                color: topic === t ? '#FFFFFF' : 'var(--text-primary)'
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="learning-grid-3">
        {visible.map((course) => {
          const pct = computeProgressPct(course, completedLessonIds);
          return (
            <article key={course.id} className="learning-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '10.5px', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', backgroundColor: 'var(--primary-soft)', color: 'var(--primary-text)' }}>
                    {course.topic}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--accent-text)' }}>
                    {formatInr(course.price)}
                  </span>
                </div>
                <h2 style={{ fontSize: '15.5px', fontWeight: 700, margin: 0 }}>{course.title}</h2>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>Mentor: {course.mentor}</span>
                  <span>·</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}><Clock size={12} /> {course.duration}</span>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    <span>Progress</span>
                    <strong>{pct}%</strong>
                  </div>
                  <div style={{ height: '6px', borderRadius: '999px', backgroundColor: 'var(--surface-subtle)', overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', backgroundColor: 'var(--accent)' }} />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenCourse(course.id)}
                style={{
                  width: '100%',
                  backgroundColor: 'var(--primary)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '9px',
                  padding: '9px 12px',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <PlayCircle size={15} /> {pct > 0 ? 'Continue Learning' : 'Start Track'}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
// [SCREEN_END: courses]

// [SCREEN_START: player]
function LessonPlayerScreen({ course, completedLessonIds, onToggleComplete }) {
  const [activeLessonId, setActiveLessonId] = useState(course.lessons[0].id);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);

  const activeLesson =
    course.lessons.find((l) => l.id === activeLessonId) || course.lessons[0];
  const isCompleted = completedLessonIds.includes(activeLesson.id);
  const isBookmarked = bookmarkedIds.includes(activeLesson.id);
  const progressPct = computeProgressPct(course, completedLessonIds);

  return (
    <div className="learning-player-layout">
      <aside className="learning-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--primary-text)' }}>
          Syllabus ({progressPct}%)
        </div>
        {course.lessons.map((lesson) => {
          const active = lesson.id === activeLesson.id;
          const done = completedLessonIds.includes(lesson.id);
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => setActiveLessonId(lesson.id)}
              style={{
                padding: '9px 10px',
                borderRadius: '9px',
                textAlign: 'left',
                cursor: 'pointer',
                border: '1px solid var(--border-color)',
                backgroundColor: active ? 'var(--primary-soft)' : 'var(--surface-subtle)',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                fontSize: '12px',
                fontWeight: active ? 700 : 500
              }}
            >
              <span>{lesson.title}</span>
              {done && <CheckCircle2 size={14} style={{ color: 'var(--accent-text)', flexShrink: 0 }} />}
            </button>
          );
        })}
      </aside>

      <section className="learning-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div
          style={{
            minHeight: '150px',
            borderRadius: '10px',
            backgroundColor: 'var(--primary-soft)',
            border: '1px solid var(--border-color)',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '8px'
          }}
        >
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--primary-text)' }}>
            {course.title} · {activeLesson.mins}
          </span>
          <h1 style={{ fontSize: '19px', fontWeight: 800, margin: 0 }}>{activeLesson.title}</h1>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>{activeLesson.summary}</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={() => onToggleComplete(activeLesson.id)}
            style={{
              backgroundColor: isCompleted ? 'var(--accent)' : 'var(--primary)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '9px',
              padding: '9px 14px',
              fontSize: '12.5px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <CheckCircle2 size={15} /> {isCompleted ? 'Completed' : 'Mark Lesson Complete'}
          </button>

          <button
            type="button"
            onClick={() =>
              setBookmarkedIds((prev) =>
                prev.includes(activeLesson.id) ? prev.filter((id) => id !== activeLesson.id) : [...prev, activeLesson.id]
              )
            }
            style={{
              backgroundColor: 'var(--surface-subtle)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              borderRadius: '9px',
              padding: '8px 12px',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            <Bookmark size={14} /> {isBookmarked ? 'Bookmarked' : 'Bookmark Lesson'}
          </button>
        </div>
      </section>
    </div>
  );
}
// [SCREEN_END: player]

// [SCREEN_START: progress]
function CertificatesScreen({ completedLessonIds }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="learning-card">
        <h1 style={{ fontSize: '18px', fontWeight: 800, margin: 0 }}>Learner Progress &amp; Certificates</h1>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '3px 0 0' }}>
          Complete 100% of lessons in any track to unlock a verifiable completion certificate.
        </p>
      </div>

      <div className="learning-grid-3">
        {COURSES_CATALOG.map((course) => {
          const pct = computeProgressPct(course, completedLessonIds);
          const unlocked = pct === 100;
          return (
            <div key={course.id} className="learning-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <Award size={20} style={{ color: unlocked ? 'var(--accent-text)' : 'var(--text-secondary)' }} />
                  <span style={{ fontSize: '11px', fontWeight: 700, color: unlocked ? 'var(--accent-text)' : 'var(--text-secondary)' }}>
                    {unlocked ? 'Certificate Unlocked' : `${pct}% Complete`}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '14.5px' }}>{course.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Mentor: {course.mentor}
                </div>
              </div>
              <div style={{ fontSize: '11.5px', fontFamily: 'monospace', backgroundColor: 'var(--surface-subtle)', padding: '8px', borderRadius: '8px', color: 'var(--text-secondary)' }}>
                {unlocked ? `ID: VIDYA-${course.id.toUpperCase()}-2026` : 'Finish remaining lessons to issue ID'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
// [SCREEN_END: progress]

export default function OnlineLearning({
  activeScreen = 'courses',
  onScreenChange,
  previewTheme = 'light',
  device = 'desktop'
}) {
  const [selectedCourseId, setSelectedCourseId] = useState('design-tokens');
  const [completedLessonIds, setCompletedLessonIds] = useState(['l1', 'l2']);

  const activeCourse =
    COURSES_CATALOG.find((c) => c.id === selectedCourseId) || COURSES_CATALOG[0];

  const handleToggleComplete = (lessonId) => {
    setCompletedLessonIds((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  return (
    <div className="learning-preview" data-theme={previewTheme} data-device={device}>
      <header className="learning-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '9px', backgroundColor: 'var(--primary)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <GraduationCap size={18} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '14px' }}>VidyaStack Academy</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Interactive Cohort LMS</div>
          </div>
        </div>

        <nav aria-label="Learning navigation" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            { id: 'courses', label: 'Courses' },
            { id: 'player', label: 'Lesson View' },
            { id: 'progress', label: 'Certificates' }
          ].map((tab) => {
            const active = activeScreen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onScreenChange?.(tab.id)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)',
                  backgroundColor: active ? 'var(--primary)' : 'transparent',
                  color: active ? '#FFFFFF' : 'var(--text-secondary)'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      <div style={{ padding: device === 'mobile' ? '12px' : '18px' }}>
        {activeScreen === 'courses' && (
          <CoursesScreen
            completedLessonIds={completedLessonIds}
            onOpenCourse={(id) => {
              setSelectedCourseId(id);
              onScreenChange?.('player');
            }}
          />
        )}
        {activeScreen === 'player' && (
          <LessonPlayerScreen
            key={activeCourse.id}
            course={activeCourse}
            completedLessonIds={completedLessonIds}
            onToggleComplete={handleToggleComplete}
          />
        )}
        {activeScreen === 'progress' && (
          <CertificatesScreen completedLessonIds={completedLessonIds} />
        )}
      </div>
    </div>
  );
}
