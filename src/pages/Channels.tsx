import { useState } from 'react'
import { IconChat, IconPhone } from '../components/icons'

type BotStep = {
  bot: string[]
  options: { label: string; next: string }[]
}

const botFlow: Record<string, BotStep> = {
  start: {
    bot: [
      'Olá! Sou o *KANDA Bot* 🤖🛡️',
      'A tua dose diária de cibersegurança. O que queres fazer?',
    ],
    options: [
      { label: '📚 Dica do dia', next: 'dica' },
      { label: '🎣 Testar-me (phishing)', next: 'quiz' },
      { label: '🚨 Reportar burla', next: 'reportar' },
    ],
  },
  dica: {
    bot: [
      '💡 *Dica do dia:* O teu banco NUNCA pede o PIN por SMS, chamada ou WhatsApp.',
      'Se alguém pedir, é burla. Bloqueia e reporta.',
    ],
    options: [
      { label: '👍 Outra dica', next: 'dica2' },
      { label: '↩️ Menu', next: 'start' },
    ],
  },
  dica2: {
    bot: [
      '💡 Recebeste um link encurtado (bit.ly...) a pedir dados?',
      'Não cliques. Escreve tu o endereço oficial no navegador.',
    ],
    options: [{ label: '↩️ Menu', next: 'start' }],
  },
  quiz: {
    bot: [
      '🎣 *Teste rápido!*',
      '"BAI: a sua conta vai ser bloqueada. Confirme o PIN: bit.ly/bai" — confias?',
    ],
    options: [
      { label: '❌ Não, é burla', next: 'quizCerto' },
      { label: '✅ Sim, confio', next: 'quizErrado' },
    ],
  },
  quizCerto: {
    bot: ['✅ Certíssimo! Pedido de PIN + link + pressa = burla.', 'Ganhaste +15 XP na app 🎉'],
    options: [{ label: '↩️ Menu', next: 'start' }],
  },
  quizErrado: {
    bot: ['⚠️ Cuidado! Isto é phishing.', 'O banco nunca pede o PIN por link. Nunca cliques.'],
    options: [{ label: '↩️ Menu', next: 'start' }],
  },
  reportar: {
    bot: [
      '🚨 Reencaminha-me a mensagem suspeita e a província.',
      'Vou adicioná-la à base nacional de burlas e avisar a comunidade. Obrigado por proteger Angola! 🇦🇴',
    ],
    options: [{ label: '↩️ Menu', next: 'start' }],
  },
}

type ChatMsg = { from: 'bot' | 'me'; text: string }

export function Channels() {
  const [stepId, setStepId] = useState('start')
  const [history, setHistory] = useState<ChatMsg[]>(
    botFlow.start.bot.map((text) => ({ from: 'bot', text })),
  )

  const choose = (label: string, next: string) => {
    const step = botFlow[next]
    setHistory((h) => [
      ...h,
      { from: 'me', text: label },
      ...step.bot.map((text) => ({ from: 'bot' as const, text })),
    ])
    setStepId(next)
  }

  const step = botFlow[stepId]

  return (
    <div className="container stack" style={{ paddingTop: 18 }}>
      <header className="page-head">
        <span className="eyebrow">Multi-canal & inclusão</span>
        <h1>A KANDA chega a todos</h1>
        <p>
          Smartphone, telefone básico ou sala de aula. Nenhum angolano fica de fora — mesmo sem
          internet ou sem smartphone.
        </p>
      </header>

      {/* WhatsApp bot demo */}
      <section className="stack">
        <div className="row">
          <div className="channel-icon" style={{ color: '#25D366' }}>
            <IconChat size={20} />
          </div>
          <h2 className="section-title">Bot de WhatsApp (demo)</h2>
        </div>
        <div className="wa-window">
          <div className="wa-head">
            <div className="wa-avatar">🛡️</div>
            <div>
              <strong>KANDA Bot</strong>
              <small>online · responde em segundos</small>
            </div>
          </div>
          <div className="wa-body">
            {history.map((m, i) => (
              <div key={i} className={`wa-msg ${m.from}`}>
                {m.text}
              </div>
            ))}
          </div>
          <div className="wa-quick">
            {step.options.map((o) => (
              <button key={o.next + o.label} className="wa-chip" onClick={() => choose(o.label, o.next)}>
                {o.label}
              </button>
            ))}
          </div>
        </div>
        <small className="faint">
          Demonstração local do fluxo conversacional. Em produção liga à API oficial do WhatsApp
          Business.
        </small>
      </section>

      {/* USSD mockup */}
      <section className="stack">
        <div className="row">
          <div className="channel-icon">
            <IconPhone size={20} />
          </div>
          <h2 className="section-title">USSD / SMS para telefones básicos</h2>
        </div>
        <div className="grid grid-2">
          <div className="ussd-phone">
            <div className="ussd-screen">
              <div className="ussd-title">*123*4#</div>
              <div className="ussd-text">
                KANDA Cyber
                <br />
                Dica da semana:
                <br />
                Nunca partilhe o seu
                <br />
                PIN. O banco nunca
                <br />
                pede.
                <br />
                <br />
                1. Proxima dica
                <br />
                2. Reportar burla
                <br />
                3. Sair
              </div>
              <div className="ussd-input">Resposta: _</div>
            </div>
          </div>
          <div className="card glass">
            <h3>Porque é que isto importa?</h3>
            <p>
              Grande parte da população usa telemóveis básicos e tem custo de dados elevado. O canal
              USSD/SMS leva cultura de cibersegurança a quem nenhuma app alcança.
            </p>
            <ul className="flags" style={{ marginTop: 12 }}>
              <li>📶 Funciona sem internet</li>
              <li>💸 Sem consumo de dados</li>
              <li>🌍 Cobertura nacional via operadoras</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Línguas nacionais */}
      <section className="card glass">
        <span className="chip chip-gold">Soberania & inclusão linguística</span>
        <h3 style={{ margin: '10px 0' }}>Conteúdo em Português + línguas nacionais</h3>
        <p>Amostras de conteúdo localizado para chegar a mais comunidades:</p>
        <div className="lang-grid">
          <div className="lang-card">
            <strong>Português</strong>
            <span>"Nunca partilhe o seu PIN."</span>
          </div>
          <div className="lang-card">
            <strong>Umbundu</strong>
            <span>"Ku tumi omunu ondaka yove yokupita."</span>
          </div>
          <div className="lang-card">
            <strong>Kimbundu</strong>
            <span>"Ki wa bhana o PIN ye ku muthu."</span>
          </div>
          <div className="lang-card">
            <strong>Kikongo</strong>
            <span>"Kuvana ko PIN aku kwa muntu."</span>
          </div>
        </div>
        <small className="faint">
          Amostras ilustrativas para a demo; tradução final feita com falantes nativos.
        </small>
      </section>
    </div>
  )
}
