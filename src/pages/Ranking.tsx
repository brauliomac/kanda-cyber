import { useGame } from '../store/gameStore'
import { provinceRanking, seedLeaderboard } from '../data/leaderboard'
import { IconBolt, IconTrophy } from '../components/icons'

export function Ranking() {
  const { name, province, xp, current } = useGame()

  // Insere o jogador na tabela individual e ordena por XP.
  const me = { name: `${name} (tu)`, province, xp, level: current.name, isMe: true }
  const players = [...seedLeaderboard.map((p) => ({ ...p, isMe: false })), me].sort(
    (a, b) => b.xp - a.xp,
  )

  const maxProvinceXp = Math.max(...provinceRanking.map((p) => p.xp))

  return (
    <div className="container stack" style={{ paddingTop: 18 }}>
      <header className="page-head">
        <span className="eyebrow">Competição saudável</span>
        <h1>Ranking nacional</h1>
        <p>Cada lição soma para a tua província. Coloca o teu canto de Angola no topo.</p>
      </header>

      <section className="card glass">
        <div className="row" style={{ marginBottom: 12 }}>
          <IconTrophy size={18} className="gold-ico" />
          <h3>Províncias</h3>
        </div>
        <div className="stack" style={{ gap: 12 }}>
          {provinceRanking.map((p, i) => (
            <div key={p.province} className={`prov-row${p.province === province ? ' mine' : ''}`}>
              <span className="rank-pos">{i + 1}</span>
              <div style={{ flex: 1 }}>
                <div className="spread">
                  <strong>
                    {p.province}
                    {p.province === province && <span className="chip chip-red" style={{ marginLeft: 8 }}>tua</span>}
                  </strong>
                  <span className="faint pill-num">{p.xp.toLocaleString('pt')} XP</span>
                </div>
                <div className="bar" style={{ marginTop: 6 }}>
                  <span style={{ width: `${(p.xp / maxProvinceXp) * 100}%` }} />
                </div>
                <small className="faint">{p.players.toLocaleString('pt')} guardiões</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card glass">
        <div className="row" style={{ marginBottom: 12 }}>
          <IconBolt size={18} className="gold-ico" />
          <h3>Top guardiões</h3>
        </div>
        <div className="stack" style={{ gap: 8 }}>
          {players.map((p, i) => (
            <div key={p.name + i} className={`player-row${p.isMe ? ' mine' : ''}`}>
              <span className={`rank-pos${i < 3 ? ' medal' : ''}`}>
                {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
              </span>
              <div style={{ flex: 1 }}>
                <strong>{p.name}</strong>
                <div className="faint">
                  {p.province} · {p.level}
                </div>
              </div>
              <span className="chip chip-gold pill-num">{p.xp.toLocaleString('pt')} XP</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
