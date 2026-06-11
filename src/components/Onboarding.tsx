import { useState } from 'react'
import { useGame } from '../store/gameStore'
import { provinces } from '../data/provinces'
import { Logo } from './Logo'
import { IconArrow } from './icons'

export function Onboarding() {
  const { setProfile } = useGame()
  const [name, setName] = useState('')
  const [province, setProvince] = useState<string>('Luanda')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setProfile(name.trim() || 'Cidadão', province)
  }

  return (
    <div className="onboard">
      <div className="onboard-card card glass">
        <div className="onboard-logo" style={{ animation: 'floaty 4s ease-in-out infinite' }}>
          <Logo size={56} />
        </div>
        <span className="eyebrow">ANGOTIC 2026 · KANDA Cyber</span>
        <h1 className="onboard-title">
          Bem-vindo à <span className="gradient-text">rede que te protege</span> no
          mundo digital
        </h1>
        <p>
          Aprende a defender-te de burlas, phishing e fraudes — em micro-lições de 3
          minutos. Ganha pontos, sobe de nível e representa a tua província.
        </p>

        <form onSubmit={submit} className="stack" style={{ marginTop: 18 }}>
          <label className="field">
            <span>Como te chamamos?</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="O teu nome ou alcunha"
              maxLength={24}
              autoFocus
            />
          </label>
          <label className="field">
            <span>De que província és?</span>
            <select value={province} onChange={(e) => setProvince(e.target.value)}>
              {provinces.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn btn-primary btn-block">
            Começar a aprender <IconArrow size={18} />
          </button>
        </form>
        <small className="faint" style={{ textAlign: 'center', marginTop: 4 }}>
          Os teus dados ficam só neste dispositivo. Sem registo, sem custo.
        </small>
      </div>
    </div>
  )
}
