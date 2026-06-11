import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Onboarding } from './components/Onboarding'
import { useGame } from './store/gameStore'
import { Home } from './pages/Home'
import { Learn } from './pages/Learn'
import { Lesson } from './pages/Lesson'
import { Phishing } from './pages/Phishing'
import { Community } from './pages/Community'
import { Profile } from './pages/Profile'
import { Ranking } from './pages/Ranking'
import { Channels } from './pages/Channels'

export default function App() {
  const { onboarded } = useGame()

  if (!onboarded) return <Onboarding />

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aprender" element={<Learn />} />
        <Route path="/licao/:lessonId" element={<Lesson />} />
        <Route path="/phishing" element={<Phishing />} />
        <Route path="/comunidade" element={<Community />} />
        <Route path="/ranking" element={<Ranking />} />
        <Route path="/canais" element={<Channels />} />
        <Route path="/perfil" element={<Profile />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  )
}
