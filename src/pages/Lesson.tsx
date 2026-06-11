import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { findLesson } from '../data/lessons'
import { useGame } from '../store/gameStore'
import { IconArrow, IconBolt, IconCheck, IconX } from '../components/icons'

type Phase = 'slides' | 'quiz' | 'done'

export function Lesson() {
  const { lessonId = '' } = useParams()
  const navigate = useNavigate()
  const found = useMemo(() => findLesson(lessonId), [lessonId])
  const { completeLesson, current } = useGame()

  const [phase, setPhase] = useState<Phase>('slides')
  const [slideIdx, setSlideIdx] = useState(0)
  const [qIdx, setQIdx] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [saved, setSaved] = useState(false)

  if (!found) {
    return (
      <div className="container section stack" style={{ paddingTop: 40 }}>
        <h2>Lição não encontrada</h2>
        <Link to="/aprender" className="btn btn-ghost" style={{ width: 'fit-content' }}>
          Voltar
        </Link>
      </div>
    )
  }

  const { module, lesson } = found
  const totalSteps = lesson.slides.length + lesson.quiz.length
  const stepDone =
    phase === 'slides' ? slideIdx : phase === 'quiz' ? lesson.slides.length + qIdx : totalSteps
  const pct = Math.round((stepDone / totalSteps) * 100)

  const question = lesson.quiz[qIdx]
  const pickedOption = question?.options.find((o) => o.id === picked) ?? null

  const nextSlide = () => {
    if (slideIdx < lesson.slides.length - 1) setSlideIdx((i) => i + 1)
    else setPhase('quiz')
  }

  const answer = (optId: string) => {
    if (picked) return
    setPicked(optId)
    const opt = question.options.find((o) => o.id === optId)
    if (opt?.correct) setCorrectCount((c) => c + 1)
  }

  const nextQuestion = () => {
    setPicked(null)
    if (qIdx < lesson.quiz.length - 1) setQIdx((i) => i + 1)
    else {
      if (!saved) {
        completeLesson(lesson.id, lesson.xp)
        setSaved(true)
      }
      setPhase('done')
    }
  }

  return (
    <div className="container lesson-wrap">
      {/* Barra de topo da lição */}
      <div className="lesson-bar">
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Sair">
          <IconX size={20} />
        </button>
        <div className="bar" style={{ flex: 1 }}>
          <span style={{ width: `${pct}%` }} />
        </div>
        <span className="chip chip-gold">
          <IconBolt size={13} /> +{lesson.xp}
        </span>
      </div>

      <span className="chip" style={{ alignSelf: 'flex-start' }}>
        {module.emoji} {module.title}
      </span>

      <AnimatePresence mode="wait">
        {phase === 'slides' && (
          <motion.div
            key={`slide-${slideIdx}`}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
            className="card glass card-pad-lg lesson-card"
          >
            <span className="eyebrow">
              Lição · {slideIdx + 1}/{lesson.slides.length}
            </span>
            <h2 className="lesson-h">{lesson.slides[slideIdx].title}</h2>
            <p className="lesson-body">{lesson.slides[slideIdx].body}</p>
            {lesson.slides[slideIdx].tip && (
              <div className="tip">💡 {lesson.slides[slideIdx].tip}</div>
            )}
            <button className="btn btn-primary btn-block" onClick={nextSlide}>
              {slideIdx < lesson.slides.length - 1 ? 'Continuar' : 'Fazer o quiz'}{' '}
              <IconArrow size={18} />
            </button>
          </motion.div>
        )}

        {phase === 'quiz' && question && (
          <motion.div
            key={`q-${qIdx}`}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
            className="card glass card-pad-lg lesson-card"
          >
            <span className="eyebrow">
              Quiz · {qIdx + 1}/{lesson.quiz.length}
            </span>
            <h2 className="lesson-h">{question.prompt}</h2>
            <div className="options">
              {question.options.map((opt) => {
                const isPicked = picked === opt.id
                const reveal = picked !== null
                const cls = reveal
                  ? opt.correct
                    ? 'opt correct'
                    : isPicked
                      ? 'opt wrong'
                      : 'opt dim'
                  : 'opt'
                return (
                  <button key={opt.id} className={cls} onClick={() => answer(opt.id)} disabled={reveal}>
                    <span>{opt.text}</span>
                    {reveal && opt.correct && <IconCheck size={18} />}
                    {reveal && isPicked && !opt.correct && <IconX size={18} />}
                  </button>
                )
              })}
            </div>

            {pickedOption && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`feedback ${pickedOption.correct ? 'ok' : 'no'}`}
              >
                <strong>{pickedOption.correct ? 'Boa! 🎉' : 'Atenção ⚠️'}</strong>
                <p>{pickedOption.feedback}</p>
                <button className="btn btn-gold btn-block" onClick={nextQuestion}>
                  {qIdx < lesson.quiz.length - 1 ? 'Próxima pergunta' : 'Ver resultado'}
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {phase === 'done' && (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card glass card-pad-lg lesson-card done-card"
          >
            <div className="done-badge" style={{ animation: 'pulseGlow 2s infinite' }}>
              🏅
            </div>
            <h2 className="lesson-h">Lição concluída!</h2>
            <p>
              Acertaste <b>{correctCount}</b> de <b>{lesson.quiz.length}</b> perguntas e ganhaste{' '}
              <b>+{lesson.xp} XP</b>.
            </p>
            <div className="chip chip-gold" style={{ alignSelf: 'center' }}>
              Nível actual: {current.emoji} {current.name}
            </div>
            <div className="stack" style={{ marginTop: 8 }}>
              <Link to="/phishing" className="btn btn-primary btn-block">
                Treinar contra phishing real <IconArrow size={18} />
              </Link>
              <Link to="/aprender" className="btn btn-ghost btn-block">
                Voltar aos trilhos
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
