import { useEffect, useRef, useState } from 'react'
import { Route, Routes } from 'react-router'
import { useTitle } from './ui.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Guide from './pages/Guide.jsx'
import Detail from './pages/Detail.jsx'
import TeamPage from './pages/TeamPage.jsx'
import Compare from './pages/Compare.jsx'
import Quiz from './pages/Quiz.jsx'

function NotFound() {
  useTitle('Page not found')
  return <h1>Page not found</h1>
}

export default function App() {
  const main = useRef(null)
  const [theme, setTheme] = useState(
    () => localStorage.getItem('pokedex.theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  )
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function switchTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    localStorage.setItem('pokedex.theme', next)
    setTheme(next)
  }

  return (
    <>
      <button className="skip" onClick={() => main.current.focus()}>Skip to content</button>
      <Header theme={theme} onSwitchTheme={switchTheme} />
      <main ref={main} tabIndex="-1">
        <Routes>
          <Route path="/" element={<Guide />} />
          <Route path="/pokemon/:id" element={<Detail />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
