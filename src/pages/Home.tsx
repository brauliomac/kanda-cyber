import { Link } from 'react-router-dom'
import { useGame } from '../store/gameStore'
import { modules, totalAvailableLessons } from '../data/lessons'
import { seedScams } from '../data/scams'
import { provinceRanking } from '../data/leaderboard'
import {
  IconArrow,
  IconBolt,
  IconBook,
  IconChat,
  IconPhone,
  IconShieldAlert,
  IconTrophy,
} from '../components/icons'

export function Home() {
  const { name, province, xp, current, next, progress, completedLessons, phishingTotal, phishingCorrect } =
    useGame()

  const featured = modules.find((m) => m.available)!
  const featuredLesson = featured.lessons.find((l) => !completedLessons.includes(l.id)) ?? featured.lessons[0]
  const alert = seedScams[0]
  const myProvince = provinceRanking.find((p) => p.province === province)

  return (
    <div className="container stack" style={{ paddingTop: 18 }}>
      {/* Hero / progresso */}
      <section className="hero card glass card-pad-lg">
        <div className="hero-top">
          <div>
            <span className="eyebrow">Olá, {name} 👋</span>
            <h1 className="hero-title">
              Pronto para te tornares um <span className="gradient-text">Guardião Cyber</span>?
            </h1>
          </div>
          <div className="hero-rank" title={current.name}>
            <span className="hero-rank-emoji">{current.emoji}</span>
          </div>
        </div>

        <div className="level-row">
          <div className="spread">
            <strong>{current.name}</strong>
            {next ? (
              <span className="faint pill-num">
                {xp} / {next.min} XP
              </span>
            ) : (
              <span className="chip chip-gold">Nível máximo</span>
            )}
          </div>
          <div className="bar">
            <span style={{ width: `${progress}%` }} />
          </div>
          {next && (
            <small className="faint">
              Faltam <b>{next.min - xp} XP</b> para {next.name} {next.emoji}
            </small>
          )}
        </div>

        <div className="stat-row">
          <Stat icon={<IconBolt size={18} />} value={xp} label="Pontos" />
          <Stat
            icon={<IconBook size={18} />}
            value={`${completedLessons.length}/${totalAvailableLessons}`}
            label="Lições"
          />
          <Stat
            icon={<IconShieldAlert size={18} />}
            value={phishingTotal ? `${Math.round((phishingCorrect / phishingTotal) * 100)}%` : '—'}
            label="Phishing"
          />
        </div>
      </section>

      {/* Continuar a aprender */}
      <section className="stack">
        <div className="spread">
          <h2 className="section-title">Continuar a aprender</h2>
          <Link to="/aprender" className="link-more">
            Ver tudo <IconArrow size={15} />
          </Link>
        </div>
        <Link to={`/licao/${featuredLesson.id}`} className="feature card glass">
          <div className="feature-emoji" style={{ background: `${featured.color}22`, color: featured.color }}>
            {featured.emoji}
          </div>
          <div className="feature-body">
            <span className="chip chip-red">{featured.title}</span>
            <h3>{featuredLesson.title}</h3>
            <p>{featuredLesson.summary}</p>
            <div className="row" style={{ marginTop: 4 }}>
              <span className="chip">⏱ {featuredLesson.minutes} min</span>
              <span className="chip chip-gold">
                <IconBolt size={13} /> +{featuredLesson.xp} XP
              </span>
            </div>
          </div>
          <div className="feature-go">
            <IconArrow />
          </div>
        </Link>
      </section>

      {/* Multi-canal */}
      <section className="stack">
        <h2 className="section-title">Em qualquer dispositivo</h2>
        <p className="muted" style={{ marginTop: -6 }}>
          Smartphone, telefone básico ou sala de aula — a KANDA chega a todos.
        </p>
        <div className="grid grid-3">
          <ChannelCard
            to="/canais"
            icon={<IconBook size={20} />}
            title="App offline (PWA)"
            desc="Funciona sem internet depois do primeiro acesso. Poupa dados."
            tag="Activo"
            tagClass="chip-green"
          />
          <ChannelCard
            to="/canais"
            icon={<IconChat size={20} />}
            title="Bot de WhatsApp"
            desc="As mesmas lições onde já estás. Custo de adopção zero."
            tag="Demo"
            tagClass="chip-gold"
          />
          <ChannelCard
            to="/canais"
            icon={<IconPhone size={20} />}
            title="USSD / SMS"
            desc="Dicas de segurança para telefones básicos, sem internet."
            tag="Mock-up"
            tagClass="chip"
          />
        </div>
      </section>

      {/* Alerta + Ranking */}
      <section className="grid grid-2">
        <Link to="/comunidade" className="card glass alert-card">
          <span className="chip chip-red">
            <IconShieldAlert size={14} /> Alerta de burla · esta semana
          </span>
          <h3 style={{ marginTop: 10 }}>{alert.title}</h3>
          <p className="scam-excerpt">"{alert.excerpt}"</p>
          <small className="faint">
            {alert.reports.toLocaleString('pt')} reportes · {alert.channel} · {alert.province}
          </small>
        </Link>

        <Link to="/ranking" className="card glass">
          <div className="spread">
            <span className="chip chip-gold">
              <IconTrophy size={14} /> Ranking nacional
            </span>
            <span className="link-more">
              Ver <IconArrow size={14} />
            </span>
          </div>
          <h3 style={{ margin: '10px 0' }}>
            {province}
            {myProvince ? '' : ''}
          </h3>
          {myProvince ? (
            <p className="muted">
              A tua província soma <b>{myProvince.xp.toLocaleString('pt')} XP</b> com{' '}
              {myProvince.players.toLocaleString('pt')} guardiões. Contribui para subir!
            </p>
          ) : (
            <p className="muted">Sê dos primeiros a pôr {province} no ranking nacional!</p>
          )}
        </Link>
      </section>
    </div>
  )
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: React.ReactNode; label: string }) {
  return (
    <div className="stat">
      <div className="stat-icon">{icon}</div>
      <strong className="pill-num">{value}</strong>
      <small className="faint">{label}</small>
    </div>
  )
}

function ChannelCard({
  to,
  icon,
  title,
  desc,
  tag,
  tagClass,
}: {
  to: string
  icon: React.ReactNode
  title: string
  desc: string
  tag: string
  tagClass: string
}) {
  return (
    <Link to={to} className="card glass channel">
      <div className="spread">
        <div className="channel-icon">{icon}</div>
        <span className={`chip ${tagClass}`}>{tag}</span>
      </div>
      <h3 style={{ marginTop: 12 }}>{title}</h3>
      <p>{desc}</p>
    </Link>
  )
}
