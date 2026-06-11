import { Link } from 'react-router-dom'
import { useGame, ranks } from '../store/gameStore'
import { totalAvailableLessons } from '../data/lessons'
import { IconBolt, IconBook, IconShieldAlert, IconTrophy, IconUsers } from '../components/icons'

export function Profile() {
  const {
    name,
    province,
    xp,
    current,
    next,
    progress,
    completedLessons,
    phishingCorrect,
    phishingTotal,
    reportedScams,
    reset,
  } = useGame()

  const ambassadorXp = ranks[2].min
  const ambassadorPct = Math.min(100, Math.round((xp / ambassadorXp) * 100))

  return (
    <div className="container stack" style={{ paddingTop: 18 }}>
      <section className="card glass card-pad-lg profile-head">
        <div className="profile-avatar">{name.slice(0, 1).toUpperCase() || '?'}</div>
        <h2 style={{ marginTop: 12 }}>{name}</h2>
        <div className="row" style={{ justifyContent: 'center' }}>
          <span className="chip chip-red">📍 {province}</span>
          <span className="chip chip-gold">
            {current.emoji} {current.name}
          </span>
        </div>

        <div className="level-row" style={{ marginTop: 16 }}>
          <div className="spread">
            <span className="faint">Progresso de nível</span>
            {next ? (
              <span className="faint pill-num">
                {xp}/{next.min} XP
              </span>
            ) : (
              <span className="chip chip-gold">Máximo</span>
            )}
          </div>
          <div className="bar">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
      </section>

      <section className="grid grid-2">
        <StatCard icon={<IconBolt size={18} />} value={xp} label="Pontos totais" />
        <StatCard
          icon={<IconBook size={18} />}
          value={`${completedLessons.length}/${totalAvailableLessons}`}
          label="Lições concluídas"
        />
        <StatCard
          icon={<IconShieldAlert size={18} />}
          value={phishingTotal ? `${phishingCorrect}/${phishingTotal}` : '0'}
          label="Phishing detectado"
        />
        <StatCard icon={<IconUsers size={18} />} value={reportedScams} label="Burlas reportadas" />
      </section>

      {/* Programa Embaixadores */}
      <section className="card glass amb-card">
        <div className="spread">
          <span className="chip chip-gold">
            <IconTrophy size={14} /> Programa Embaixadores Cyber
          </span>
          <span className="pill-num faint">{ambassadorPct}%</span>
        </div>
        <h3 style={{ margin: '10px 0' }}>Torna-te formador na tua comunidade</h3>
        <p>
          Ao atingir {ambassadorXp} XP recebes a certificação KANDA para dares formações em escolas
          e bairros — escala humana, não só tecnológica.
        </p>
        <div className="bar" style={{ marginTop: 12 }}>
          <span style={{ width: `${ambassadorPct}%` }} />
        </div>
      </section>

      <section className="grid grid-2">
        <Link to="/ranking" className="btn btn-ghost btn-block">
          <IconTrophy size={18} /> Ver ranking nacional
        </Link>
        <Link to="/canais" className="btn btn-ghost btn-block">
          Canais & inclusão
        </Link>
      </section>

      <button
        className="btn btn-ghost"
        style={{ alignSelf: 'center', opacity: 0.7 }}
        onClick={() => {
          if (confirm('Recomeçar do zero? Perdes o teu progresso neste dispositivo.')) reset()
        }}
      >
        Recomeçar progresso
      </button>
    </div>
  )
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: React.ReactNode; label: string }) {
  return (
    <div className="card glass stat-card">
      <div className="stat-icon">{icon}</div>
      <strong className="pill-num">{value}</strong>
      <small className="faint">{label}</small>
    </div>
  )
}
