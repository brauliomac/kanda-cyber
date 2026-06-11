import { Link } from 'react-router-dom'
import { modules } from '../data/lessons'
import { useGame } from '../store/gameStore'
import { IconArrow, IconBolt, IconCheck, IconLock } from '../components/icons'

export function Learn() {
  const { completedLessons } = useGame()

  return (
    <div className="container stack" style={{ paddingTop: 18 }}>
      <header className="page-head">
        <span className="eyebrow">Aprender jogando</span>
        <h1>Trilhos de cibersegurança</h1>
        <p>Micro-lições rápidas, com quiz e simulações. Profundidade que fica.</p>
      </header>

      <div className="stack">
        {modules.map((module) => (
          <article key={module.id} className="card glass module">
            <div className="module-head">
              <div
                className="module-emoji"
                style={{ background: `${module.color}22`, color: module.color }}
              >
                {module.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div className="spread">
                  <h3>{module.title}</h3>
                  {module.available ? (
                    <span className="chip chip-green">Disponível</span>
                  ) : (
                    <span className="chip">
                      <IconLock size={13} /> Em breve
                    </span>
                  )}
                </div>
                <p>{module.tagline}</p>
              </div>
            </div>

            {module.available && (
              <div className="lesson-list">
                {module.lessons.map((lesson) => {
                  const done = completedLessons.includes(lesson.id)
                  return (
                    <Link key={lesson.id} to={`/licao/${lesson.id}`} className="lesson-item">
                      <div className={`lesson-check${done ? ' done' : ''}`}>
                        {done ? <IconCheck size={16} /> : <span className="dot" />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <strong>{lesson.title}</strong>
                        <div className="row" style={{ marginTop: 6 }}>
                          <span className="chip">⏱ {lesson.minutes} min</span>
                          <span className="chip chip-gold">
                            <IconBolt size={12} /> +{lesson.xp} XP
                          </span>
                          {done && <span className="chip chip-green">Concluída</span>}
                        </div>
                      </div>
                      <IconArrow size={18} />
                    </Link>
                  )
                })}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}
