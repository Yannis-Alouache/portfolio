import resumeFr from '../Assets/Pdf/CV.pdf'
import resumeEn from '../Assets/Pdf/CV_EN.pdf'
import { useLanguage } from './LanguageContext.js'

// Un CV par langue de l'interface : le visiteur récupère la version qu'il lit.
const RESUMES = { fr: resumeFr, en: resumeEn }

export function useResume() {
  const { lang } = useLanguage()
  return RESUMES[lang] ?? RESUMES.fr
}
