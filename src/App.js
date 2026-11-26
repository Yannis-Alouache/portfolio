import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import './Assets/Style/style.css'
import { LanguageProvider } from './i18n/LanguageContext.js'
import Home from './Pages/Home.js'
import ProjectDetail from './Pages/ProjectDetail.js'
import Footer from './Components/Footer.js'
import projects from './data/projectDetail.json'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  const projectPokeManiaque = projects[3]
  const projectDrivetty = projects[4]
  const projectDetailAngryLlama = projects[0]
  const projectETaxi = projects[5]
  const projectFalconMarketing = projects[6]
  const projectMyCarz = projects[7]
  const projectMyCastleVania = projects[1]
  const projectObarbeuc = projects[2]
  const projectDelizo = projects[8]

  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/e-taxi" element={<ProjectDetail {...projectETaxi} />} />
          <Route path="/project/angry-llama" element={<ProjectDetail {...projectDetailAngryLlama} />} />
          <Route path="/project/my-castlevania" element={<ProjectDetail {...projectMyCastleVania} />} />
          <Route path="/project/obarbeuc" element={<ProjectDetail {...projectObarbeuc} />} />
          <Route path="/project/poke-maniaque" element={<ProjectDetail {...projectPokeManiaque} />} />
          <Route path="/project/drivetty" element={<ProjectDetail {...projectDrivetty} />} />
          <Route path="/project/falcon-marketing" element={<ProjectDetail {...projectFalconMarketing} />} />
          <Route path="/project/mycarz" element={<ProjectDetail {...projectMyCarz} />} />
          <Route path="/project/delizo" element={<ProjectDetail {...projectDelizo} />} />
        </Routes>
        <Footer />
      </Router>
    </LanguageProvider>
  )
}

export default App
