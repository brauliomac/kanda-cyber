export type PhishingScenario = {
  id: string
  sender: string
  channel: 'SMS' | 'WhatsApp' | 'E-mail'
  time: string
  message: string
  isPhishing: boolean
  redFlags: string[]
  explanation: string
}

// Simulador de phishing controlado: o utilizador decide "Confiar" ou "Reportar".
export const phishingScenarios: PhishingScenario[] = [
  {
    id: 'p1',
    sender: '+244 9XX (desconhecido)',
    channel: 'SMS',
    time: '08:14',
    message:
      'BANCO: Detectámos acesso suspeito. Confirme já o seu PIN em http://bai-seguranca.online para evitar bloqueio.',
    isPhishing: true,
    redFlags: [
      'Pede o PIN — bancos nunca fazem isso',
      'Cria urgência ("já", "evitar bloqueio")',
      'Domínio estranho (.online, não o oficial)',
    ],
    explanation:
      'Burla clássica de phishing bancário. Nunca introduzas o PIN num link recebido por SMS.',
  },
  {
    id: 'p2',
    sender: 'Multicaixa',
    channel: 'SMS',
    time: '12:30',
    message:
      'Transferencia de 15.000 Kz recebida na sua conta terminada em 4821. Saldo disponivel: 47.300 Kz.',
    isPhishing: false,
    redFlags: [],
    explanation:
      'Notificação normal de transacção: informa, não pede dados nem links. É legítima.',
  },
  {
    id: 'p3',
    sender: 'Tia Maria (WhatsApp)',
    channel: 'WhatsApp',
    time: '19:02',
    message:
      'Filho, perdi o telefone e estou com número novo. Manda-me 20.000 Kz por Express que amanhã devolvo, é urgente!',
    isPhishing: true,
    redFlags: [
      'Número "novo" inesperado',
      'Pedido urgente de dinheiro',
      'Apela à emoção/familiaridade',
    ],
    explanation:
      'Golpe de falsa identidade. Liga para o número antigo conhecido e confirma por voz antes de enviar qualquer valor.',
  },
  {
    id: 'p4',
    sender: 'noreply@unitel-promo.net',
    channel: 'E-mail',
    time: '07:45',
    message:
      'Ganhou um iPhone 15! Clique para reclamar e pague apenas 3.500 Kz de portes em bit.ly/premio-unitel.',
    isPhishing: true,
    redFlags: [
      'Prémio que não inscreveste',
      'Pagamento adiantado',
      'Link encurtado + domínio falso',
    ],
    explanation:
      'Se tens de pagar para receber um "prémio", é burla. Ignora e reporta.',
  },
  {
    id: 'p5',
    sender: 'ISPTEC',
    channel: 'E-mail',
    time: '10:10',
    message:
      'Caro estudante, as inscrições para a época de exames abrem dia 20. Consulte o portal académico habitual.',
    isPhishing: false,
    redFlags: [],
    explanation:
      'Comunicação institucional normal: não pede credenciais nem mete pressa, remete para o portal habitual.',
  },
]
