import React from 'react'
import { Stack, Layout, Wrench, Brain, PlugsConnected, PuzzlePiece, Compass, ClipboardText, ChatCircleText, TestTube, Fire } from '@phosphor-icons/react'
import Skill from './Skill'
import { useLanguage } from '../i18n/LanguageContext.js'

const devicon = (name, variant = 'original') =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`

const GROUPS = [
  {
    key: 'backend',
    icon: Stack,
    skills: [
      { name: 'NestJS', icon: devicon('nestjs') },
      { name: 'Node.js', icon: devicon('nodejs') },
      { name: 'Spring Boot', icon: devicon('spring') },
      { name: 'Java', icon: devicon('java') },
      { name: 'TypeScript', icon: devicon('typescript') },
      { name: 'Python', icon: devicon('python') },
      { name: 'Django', icon: devicon('django') },
      { name: 'Express', icon: devicon('express') },
      { name: 'Laravel', icon: devicon('laravel') },
      { name: 'PHP', icon: devicon('php') },
      { name: 'MySQL', icon: devicon('mysql') },
      { name: 'MongoDB', icon: devicon('mongodb') },
    ],
  },
  {
    key: 'frontend',
    icon: Layout,
    skills: [
      { name: 'React', icon: devicon('react') },
      { name: 'Angular', icon: devicon('angular') },
      { name: 'Next.js', icon: devicon('nextjs') },
      { name: 'JavaScript', icon: devicon('javascript') },
      { name: 'HTML 5', icon: devicon('html5') },
      { name: 'CSS 3', icon: devicon('css3') },
      { name: 'Tailwind', icon: devicon('tailwindcss') },
      { name: 'Bootstrap', icon: devicon('bootstrap') },
      { name: 'Material UI', icon: devicon('materialui') },
      { name: 'Framer Motion', icon: 'https://cdn.worldvectorlogo.com/logos/framer-motion.svg' },
    ],
  },
  {
    key: 'tools',
    icon: Wrench,
    skills: [
      { name: 'Git', icon: devicon('git') },
      { name: 'GitHub', icon: devicon('github') },
      { name: 'NPM', icon: devicon('npm', 'original-wordmark') },
      { name: 'Nginx', icon: devicon('nginx') },
      { name: 'Linux', icon: devicon('linux') },
      { name: 'Kubernetes (K9s)', icon: devicon('kubernetes') },
      { name: 'CI/CD', icon: devicon('githubactions') },
      { name: 'Datadog', icon: 'https://cdn.simpleicons.org/datadog' },
      { name: 'Jest', icon: 'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/jest-js-icon.png' },
      { name: 'TDD', Icon: TestTube },
    ],
  },
  {
    key: 'ai',
    icon: Brain,
    ai: true,
    skills: [
      { name: 'Claude Code', icon: 'https://cdn.simpleicons.org/claude' },
      { name: 'GitHub Copilot', icon: 'https://cdn.simpleicons.org/githubcopilot' },
      { name: 'MCP', Icon: PlugsConnected },
      { name: 'Skills & agents', Icon: PuzzlePiece },
      { name: 'BMAD-METHOD', Icon: Compass },
      { name: 'Spec-Driven Development', Icon: ClipboardText },
      { name: 'Prompt engineering', Icon: ChatCircleText },
      { name: 'Grill-me', Icon: Fire },
    ],
  },
]

function Skills() {
  const { t } = useLanguage()

  return (
    <section className='caps' id='skills'>
      <div className='shell'>
        <div className='caps-head'>
          <p className='eyebrow'>
            <span className='eyebrow-line' />
            {t.capabilities.kicker}
          </p>
          <h2 className='block-title'>
            {t.capabilities.title}
          </h2>
          <p className='caps-note'>{t.capabilities.note}</p>
        </div>

        <div className='caps-rows'>
          {GROUPS.map((group, index) => (
            <div className={`caps-row ${group.ai ? 'is-ai' : ''}`} key={group.key}>
              <div className='caps-label'>
                <span className='caps-index'>{String(index + 1).padStart(2, '0')}</span>
                <span className='caps-name'>
                  <group.icon size={16} weight='regular' />
                  {t.skills.groups[group.key]}
                </span>
              </div>
              <div className='caps-pills'>
                {group.skills.map(skill => (
                  <Skill key={skill.name} {...skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
