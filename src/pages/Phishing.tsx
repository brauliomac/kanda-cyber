import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { phishingScenarios } from '../data/phishing'
import { useGame } from '../store/gameStore'
import { IconArrow, IconCheck, IconShieldAlert, IconX } from '../components/icons'

export function Phishing() {
  const { recordPhishing } = useGame()
  const [idx, setIdx] = useState(0)
  const [choice, setChoice] = useState<null | 'trust' | 'report'>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const scenario = phishingScenarios[idx]
  const decided = choice !== null
  // Resposta certa: reportar se é phishing, confiar se é legítimo.
  const wasCorrect =
    decided && ((choice === 'report' && scenario.isPhishing) || (choice === 'trust' && !scenario.isPhishing))

  const decide = (c: 'trust' | 'report') => {
    if (decided) return
    setChoice(c)
    const correct = (c === 'report' && scenario.isPhishing) || (c === 'trust' && !scenario.isPhishing)
    if (correct) setScore((s) => s + 1)
    recordPhishing(correct)
  }

  const next = () => {
    setChoice(null)
    if (idx < phishingScenarios.length - 1) setIdx((i) => i + 1)
    else setFinished(true)
  }

  const restart = () => {
    setIdx(0)
    setChoice(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    const total = phishingScenarios.length
    const pct = Math.round((score / total) * 100)
    return (
      <div className="container lesson-wrap" style={{ paddingTop: 24 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card glass card-pad-lg lesson-card done-card"
        >
          <div className="done-badge">{pct >= 80 ? '🛡️' : pct >= 50 ? '👍' : '📚'}</div>
          <h2 className="lesson-h">Treino concluído</h2>
          <p>
            Detectaste correctamente <b>{score}</b> de <b>{total}</b> mensagens ({pct}%).
          </p>
          <p className="muted">
            {pct >= 80
              ? 'Excelente olho! Já és difícil de enganar.'
              : 'Continua a treinar — cada burla evitada é dinheiro e dados protegidos.'}
          </p>
          <button className="btn btn-primary btn-block" onClick={restart}>
            Treinar de novo
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="container lesson-wrap" style={{ paddingTop: 18 }}>
      <header className="page-head">
        <span className="eyebrow">Simulador controlado</span>
        <h1>É burla ou é seguro?</h1>
        <p>
          Recebeste {phishingScenarios.length} mensagens. Decide se confias ou reportas — como na
          vida real, mas sem risco.
        </p>
      </header>

      <div className="lesson-bar">
        <span className="chip">
          {idx + 1}/{phishingScenarios.length}
        </span>
        <div className="bar" style={{ flex: 1 }}>
          <span style={{ width: `${(idx / phishingScenarios.length) * 100}%` }} />
        </div>
        <span className="chip chip-green pill-num">Acertos: {score}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={scenario.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.25 }}
          className="stack"
        >
          {/* Mensagem simulada estilo telefone */}
          <div className="msg-window">
            <div className="msg-head">
              <span className="msg-channel">{scenario.channel}</span>
              <div className="msg-sender">
                <strong>{scenario.sender}</strong>
                <small className="faint">{scenario.time}</small>
              </div>
            </div>
            <div className="msg-bubble">{scenario.message}</div>
          </div>

          {!decided ? (
            <div className="row" style={{ gap: 12 }}>
              <button className="btn btn-ghost btn-block" onClick={() => decide('trust')}>
                <IconCheck size={18} /> Confiar
              </button>
              <button className="btn btn-primary btn-block" onClick={() => decide('report')}>
                <IconShieldAlert size={18} /> Reportar
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`feedback ${wasCorrect ? 'ok' : 'no'}`}
            >
              <strong>
                {wasCorrect ? <IconCheck size={16} /> : <IconX size={16} />}{' '}
                {wasCorrect ? 'Certo!' : 'Cuidado!'}{' '}
                {scenario.isPhishing ? 'Era uma burla.' : 'Era uma mensagem legítima.'}
              </strong>
              <p>{scenario.explanation}</p>
              {scenario.redFlags.length > 0 && (
                <ul className="flags">
                  {scenario.redFlags.map((f) => (
                    <li key={f}>🚩 {f}</li>
                  ))}
                </ul>
              )}
              <button className="btn btn-gold btn-block" onClick={next}>
                {idx < phishingScenarios.length - 1 ? 'Próxima mensagem' : 'Ver resultado'}{' '}
                <IconArrow size={18} />
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
