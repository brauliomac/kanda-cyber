export type ScamReport = {
  id: string
  title: string
  channel: 'SMS' | 'WhatsApp' | 'Chamada' | 'Facebook' | 'E-mail'
  province: string
  reports: number
  excerpt: string
  date: string
  verified: boolean
}

// Base colaborativa de burlas em circulação em Angola (demo).
export const seedScams: ScamReport[] = [
  {
    id: 's1',
    title: 'Falsa promoção "Unitel 20GB grátis"',
    channel: 'WhatsApp',
    province: 'Luanda',
    reports: 1284,
    excerpt:
      'Parabéns! Foi seleccionado para 20GB grátis. Clique no link e confirme o seu número e PIN...',
    date: '2026-06-09',
    verified: true,
  },
  {
    id: 's2',
    title: 'SMS de "bloqueio de conta BAI"',
    channel: 'SMS',
    province: 'Benguela',
    reports: 947,
    excerpt:
      'A sua conta foi temporariamente suspensa. Reactive em bit.ly/bai-confirmar...',
    date: '2026-06-08',
    verified: true,
  },
  {
    id: 's3',
    title: 'Falso comprovativo Multicaixa Express',
    channel: 'WhatsApp',
    province: 'Huambo',
    reports: 612,
    excerpt:
      'Já transferi, olha o comprovativo. Podes mandar o produto que o dinheiro entra em 24h...',
    date: '2026-06-07',
    verified: true,
  },
  {
    id: 's4',
    title: 'Chamada "do tribunal" a exigir multa',
    channel: 'Chamada',
    province: 'Huíla',
    reports: 318,
    excerpt:
      'Tem um processo pendente. Pague a multa por transferência ou será detido hoje...',
    date: '2026-06-06',
    verified: false,
  },
  {
    id: 's5',
    title: 'Falsa página de emprego com "taxa de inscrição"',
    channel: 'Facebook',
    province: 'Cabinda',
    reports: 205,
    excerpt:
      'Vaga garantida na Sonangol. Pague 5.000 Kz de taxa de processamento para reservar...',
    date: '2026-06-05',
    verified: true,
  },
]
