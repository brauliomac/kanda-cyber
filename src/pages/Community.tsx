import { useState } from 'react'
import { seedScams, type ScamReport } from '../data/scams'
import { provinces } from '../data/provinces'
import { useGame } from '../store/gameStore'
import { IconCheck, IconShieldAlert, IconUsers } from '../components/icons'

const channels: ScamReport['channel'][] = ['SMS', 'WhatsApp', 'Chamada', 'Facebook', 'E-mail']

export function Community() {
  const { province, reportScam, reportedScams } = useGame()
  const [scams, setScams] = useState<ScamReport[]>(seedScams)
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [channel, setChannel] = useState<ScamReport['channel']>('WhatsApp')
  const [prov, setProv] = useState<string>(province)
  const [justSent, setJustSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    const newScam: ScamReport = {
      id: `local-${Date.now()}`,
      title: title.trim(),
      channel,
      province: prov,
      reports: 1,
      excerpt: excerpt.trim() || 'Sem descrição.',
      date: new Date().toISOString().slice(0, 10),
      verified: false,
    }
    setScams((s) => [newScam, ...s])
    reportScam()
    setTitle('')
    setExcerpt('')
    setOpen(false)
    setJustSent(true)
    setTimeout(() => setJustSent(false), 3500)
  }

  return (
    <div className="container stack" style={{ paddingTop: 18 }}>
      <header className="page-head">
        <span className="eyebrow">Comunidade KANDA</span>
        <h1>Rede de burlas em Angola</h1>
        <p>
          Base colaborativa de fraudes em circulação. Reporta o que recebeste e protege milhares de
          pessoas.
        </p>
      </header>

      <div className="spread community-actions card glass">
        <div className="row">
          <div className="channel-icon">
            <IconUsers size={20} />
          </div>
          <div>
            <strong>{reportedScams} burlas reportadas por ti</strong>
            <div className="faint">+20 XP por cada reporte verificado</div>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => setOpen((o) => !o)}>
          <IconShieldAlert size={18} /> Reportar burla
        </button>
      </div>

      {justSent && (
        <div className="feedback ok">
          <strong>
            <IconCheck size={16} /> Obrigado! O teu reporte entrou na base nacional. +20 XP
          </strong>
        </div>
      )}

      {open && (
        <form onSubmit={submit} className="card glass stack">
          <h3>Nova burla</h3>
          <label className="field">
            <span>Título / tipo de burla</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='Ex.: "SMS falso de prémio Unitel"'
              maxLength={80}
            />
          </label>
          <label className="field">
            <span>Mensagem recebida (cola aqui)</span>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Cola o texto da mensagem suspeita..."
              rows={3}
              maxLength={240}
            />
          </label>
          <div className="row" style={{ gap: 12 }}>
            <label className="field" style={{ flex: 1 }}>
              <span>Canal</span>
              <select value={channel} onChange={(e) => setChannel(e.target.value as ScamReport['channel'])}>
                {channels.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="field" style={{ flex: 1 }}>
              <span>Província</span>
              <select value={prov} onChange={(e) => setProv(e.target.value)}>
                {provinces.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button type="submit" className="btn btn-gold btn-block">
            Submeter reporte
          </button>
        </form>
      )}

      <div className="stack">
        {scams.map((scam) => (
          <article key={scam.id} className="card glass scam">
            <div className="spread">
              <span className={`chip ${scam.channel === 'WhatsApp' ? 'chip-green' : 'chip-red'}`}>
                {scam.channel}
              </span>
              {scam.verified ? (
                <span className="chip chip-gold">
                  <IconCheck size={13} /> Verificada
                </span>
              ) : (
                <span className="chip">Em análise</span>
              )}
            </div>
            <h3 style={{ marginTop: 10 }}>{scam.title}</h3>
            <p className="scam-excerpt">"{scam.excerpt}"</p>
            <div className="spread" style={{ marginTop: 4 }}>
              <small className="faint">
                {scam.province} · {scam.date}
              </small>
              <small className="chip pill-num">
                <IconShieldAlert size={12} /> {scam.reports.toLocaleString('pt')} reportes
              </small>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
