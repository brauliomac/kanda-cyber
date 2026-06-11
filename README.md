# 🛡️ KANDA Cyber

**Plataforma Nacional de Cultura de Cibersegurança Multi-Canal** — Hackathon ANGOTIC 2026

> *Kanda = rede / comunidade.* Um ecossistema de aprendizagem de cibersegurança que chega a
> **qualquer angolano em qualquer dispositivo** — smartphone, telefone básico ou sala de aula —
> através de gamificação, simulação de ataques reais e uma rede de embaixadores comunitários.

![Stack](https://img.shields.io/badge/React-19-61dafb) ![Vite](https://img.shields.io/badge/Vite-8-646cff) ![PWA](https://img.shields.io/badge/PWA-offline-5a0fc8)

## ✨ O que está implementado

PWA (instalável e **offline**) com identidade visual angolana (vermelho · preto · ouro):

| Pilar | Funcionalidade |
|---|---|
| **Aprender jogando** | Micro-lições de 3 min com slides + quiz interativo, pontos (XP) e níveis (Iniciado → Guardião → Embaixador Cyber). Módulo completo: **"Burlas por Transferência"**. |
| **Simulador de phishing** | Treino controlado: recebes mensagens (SMS/WhatsApp/E-mail) e decides *Confiar* ou *Reportar*, com feedback e *red flags*. |
| **Multi-canal & inclusão** | App offline (PWA), **bot de WhatsApp** (demo conversacional), **mock-up USSD/SMS** para telefones básicos, e amostras em **línguas nacionais** (Umbundu, Kimbundu, Kikongo). |
| **Comunidade KANDA** | Base colaborativa de burlas em circulação em Angola + botão **"Reportar Burla"**. |
| **Ranking nacional** | Competição saudável por **província** e top de guardiões. |
| **Programa Embaixadores** | Progresso para certificação de formadores comunitários. |

## 🔐 Segurança da própria solução

- Dados do utilizador guardados **localmente** (sem recolha desnecessária) — minimização de dados,
  alinhado com a **Lei n.º 22/11 de Protecção de Dados Pessoais de Angola**.
- Sem credenciais nem PII enviadas para servidores nesta demo.
- Inputs validados/limitados; conteúdo do utilizador renderizado como texto (sem HTML injectável).

## 🚀 Como correr

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de produção (PWA)
npm run preview  # servir o build
npm run lint
```

## 🧱 Stack & arquitectura

`canais → UI (PWA React) → motor de gamificação → estado persistente (localStorage)`

- **React 19 + TypeScript + Vite 8**
- **react-router-dom** para navegação multi-página
- **framer-motion** para transições
- **vite-plugin-pwa** (service worker, manifest, offline)

```
src/
  components/   Layout, navegação, onboarding, ícones, logo
  pages/        Home, Aprender, Lição, Phishing, Comunidade, Ranking, Canais, Perfil
  data/         lições, burlas, cenários de phishing, províncias, ranking (demo)
  store/        motor de gamificação (XP, níveis, progresso)
  styles/       design system
```

## 📝 Uso de IA

Ferramentas de IA foram utilizadas para apoio à pesquisa, estruturação e desenvolvimento do
protótipo, conforme exigido pelo regulamento do evento.
