import emailjs from '@emailjs/browser'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import portrait from './assets/pedro-machado.jpeg'
import FluidBackground from './FluidBackground'
import './PortfolioPage.css'

type Language = 'pt' | 'en'

const currentYear = new Date().getFullYear()

const FooterReactIcon = () => (
  <svg className="portfolio-footer-icon portfolio-footer-react" viewBox="-12 -12 24 24" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.15">
      <ellipse rx="10.5" ry="4" />
      <ellipse rx="10.5" ry="4" transform="rotate(60)" />
      <ellipse rx="10.5" ry="4" transform="rotate(120)" />
    </g>
    <circle r="1.8" fill="currentColor" />
  </svg>
)

const FooterTypeScriptIcon = () => (
  <svg className="portfolio-footer-icon" viewBox="0 0 24 24" aria-hidden="true">
    <rect width="24" height="24" rx="3" fill="#3178C6" />
    <path fill="#fff" d="M7.1 16.9v-8.4H3.8V6.7h8.5v1.8H9v8.4zm9.8.2c-2.1 0-3.5-1.1-3.6-2.8h2c.1.8.6 1.2 1.5 1.2.8 0 1.3-.4 1.3-1 0-.7-.7-.9-1.7-1.2-1.4-.4-2.7-1-2.7-2.5 0-1.5 1.3-2.5 3.2-2.5 2 0 3.2 1 3.3 2.6h-1.9c-.1-.7-.5-1.1-1.4-1.1-.7 0-1.2.3-1.2.9 0 .6.6.8 1.7 1.1 1.5.4 2.8 1 2.8 2.6 0 1.7-1.3 2.7-3.3 2.7z" />
  </svg>
)

const FooterViteIcon = () => (
  <svg className="portfolio-footer-icon" viewBox="0 0 32 32" aria-hidden="true">
    <defs>
      <linearGradient id="vite-gradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#bd34fe" />
        <stop offset="1" stopColor="#ffb000" />
      </linearGradient>
    </defs>
    <path fill="url(#vite-gradient)" d="M29.9 4.2 17.3 29.1c-.4.8-1.5.8-2 0L2.1 4.3c-.5-1 .5-2 1.5-1.6l11.8 4.5c.4.2.9.2 1.3 0L28.4 2.6c1-.4 2 .6 1.5 1.6z" />
    <path fill="#fff" d="m22.1 11.9-8.7 10.6c-.4.5-1.2.2-1.1-.4l.8-5.5-4.3-.7c-.7-.1-.9-.9-.4-1.4l10.3-9.1c.5-.4 1.2.1 1 .7l-2 5.1 4.1.5c.7.1.9.9.3 1.2z" />
  </svg>
)

const FooterCssIcon = () => (
  <svg className="portfolio-footer-icon" viewBox="0 0 32 32" aria-hidden="true">
    <path fill="#264de4" d="M4 2h24l-2.2 24.8L16 30l-9.8-3.2z" />
    <path fill="#2965f1" d="M16 27.4V4.5h9.8l-1.9 20.2z" />
    <path fill="#fff" d="M9 8h14l-.3 3.2H12.4l.3 3h10l-1 11-5.7 1.6-5.7-1.6-.4-4h3.2l.2 2 2.7.7 2.7-.7.3-3.2H10.4z" />
  </svg>
)

const FooterVercelIcon = () => (
  <svg className="portfolio-footer-icon portfolio-footer-vercel" viewBox="0 0 32 28" aria-hidden="true">
    <path fill="currentColor" d="M16 2 30 27H2z" />
  </svg>
)

const technologies = [
  { pt: 'React', en: 'React' },
  { pt: 'TypeScript', en: 'TypeScript' },
  { pt: 'JavaScript', en: 'JavaScript' },
  { pt: 'Tailwind CSS', en: 'Tailwind CSS' },
  { pt: 'Python', en: 'Python' },
  { pt: 'Java', en: 'Java' },
  { pt: 'ESP32', en: 'ESP32' },
  { pt: 'Arduino', en: 'Arduino' },
  { pt: 'C++', en: 'C++' },
  { pt: 'CLP', en: 'PLC' },
  { pt: 'Ladder', en: 'Ladder' },
  { pt: 'RFID', en: 'RFID' },
]

const copy = {
  pt: {
    nav: [
      ['Sobre', '#sobre'],
      ['Áreas', '#stack'],
      ['Projetos', '#projetos'],
      ['Trajetória', '#trajetoria'],
      ['Contato', '#contato'],
    ],
    eyebrow: 'ENGENHARIA DE SOFTWARE · WEB · ELETRÔNICA',
    titleFirst: 'Pedro',
    titleLast: 'Machado.',
    intro:
      'Construo experiências digitais e sistemas que conectam software ao mundo físico.',
    summary:
      'Estudante de Engenharia de Software no Inatel e Técnico em Eletrônica. Gosto de transformar ideias em produtos úteis — da interface ao circuito.',
    projects: 'Explorar projetos',
    about: 'Sobre mim',
    aboutTitle: 'Software e hardware, no mesmo horizonte.',
    aboutText:
      'Minha formação em eletrônica me ensinou a entender como as coisas funcionam por dentro. Hoje, levo essa curiosidade para o desenvolvimento de software, criando projetos que unem interfaces, programação e sistemas embarcados.',
    aboutSecond:
      'Atualmente curso Engenharia de Software no Inatel e participo do Start_Inatel, compartilhando conhecimentos de programação e eletrônica em oficinas para estudantes.',
    nowLabel: 'AGORA',
    nowText: 'Engenharia de Software · Inatel',
    technologiesLabel: 'LINGUAGENS E FERRAMENTAS',
    stackLabel: 'O QUE EU FAÇO',
    stackTitle: 'Da interface ao circuito.',
    specialties: [
      {
        number: '01',
        title: 'Desenvolvimento web',
        description:
          'Interfaces acessíveis e responsivas, com atenção ao design e à experiência de quem usa.',
        tags: 'React · TypeScript · JavaScript · CSS',
      },
      {
        number: '02',
        title: 'Sistemas embarcados',
        description:
          'Projetos com microcontroladores, sensores e comunicação entre componentes.',
        tags: 'C/C++ · Arduino · ESP32 · RFID',
      },
      {
        number: '03',
        title: 'Eletrônica e automação',
        description:
          'Da montagem de circuitos ao controle e automação de sistemas.',
        tags: 'Eletrônica · CLP · Ladder · PCB',
      },
    ],
    projectsLabel: 'SELEÇÃO DE PROJETOS',
    projectsTitle: 'Ideias que saíram do papel.',
    hardwareLabel: 'HARDWARE & EMBARCADOS',
    hardwareTitle: 'Mão na massa com hardware.',
    hardwareProjects: [
      {
        eyebrow: 'TCC · SAFEGUARD',
        title: 'Controle de Acesso RFID',
        description:
          'Meu projeto de conclusão do curso técnico: uma caixa de controle baseada em ESP32 que gerencia o acesso a máquinas por cartões RFID, com display LCD, relógio em tempo real e controle por relé para bloquear ou desbloquear equipamentos.',
        image: '/rfid-tcc.jpg',
        imageAlt: 'Display do sistema de controle de acesso RFID SafeGuard',
        tags: ['ESP32', 'RFID', 'EEPROM', 'RTC', 'LCD', 'Relé'],
      },
      {
        eyebrow: 'PRÁTICA DE ELETRÔNICA',
        title: 'Montagem e Soldagem de PCB',
        description:
          'Exercício prático de fabricação de placa de circuito impresso e soldagem manual, montando componentes em uma PCB para aprimorar técnicas de montagem eletrônica.',
        image: '/pcb-board.jpg',
        imageAlt: 'Placa de circuito impresso montada e soldada à mão',
        tags: ['PCB', 'Soldagem', 'Eletrônica', 'Componentes'],
      },
    ],
    projectCards: [
      {
        number: '01',
        category: 'DESENVOLVIMENTO WEB · FREELANCE',
        title: 'Restaurante Katana',
        description:
          'Meu primeiro projeto web freelance: uma presença digital feita para apresentar o restaurante e facilitar o contato com seus clientes.',
        image: '/restaurante-katana-preview.png',
        imageAlt: 'Prévia do site do Restaurante Katana',
        tags: ['Web', 'Freelance', '2026'],
        live: 'Visitar projeto',
        liveUrl: 'https://restaurantekatana.vercel.app',
        source: '',
        sourceUrl: '',
      },
      {
        number: '02',
        category: 'DESENVOLVIMENTO WEB · PORTFÓLIO',
        title: 'Pedro Machado — Portfólio antigo',
        description:
          'Versão anterior do meu portfólio pessoal, com minha trajetória, habilidades e projetos.',
        image: '/legacy-portfolio-preview.png',
        imageAlt: 'Prévia do portfólio antigo de Pedro Machado',
        tags: ['React', 'TypeScript', 'JavaScript'],
        live: 'Visitar portfólio antigo',
        liveUrl: 'https://pedromachado1.vercel.app',
        source: '',
        sourceUrl: '',
      },
      {
        number: '03',
        category: 'SISTEMAS EMBARCADOS · TCC',
        title: 'Controle de acesso RFID',
        description:
          'Sistema baseado em ESP32 para controlar o acesso a máquinas por cartões RFID, com display, relógio em tempo real e acionamento por relé.',
        image: null,
        imageAlt: '',
        tags: ['ESP32', 'RFID', 'Eletrônica'],
        live: 'Ver no GitHub',
        liveUrl:
          'https://github.com/Pedro-Machado-dev/esp32-rfid-access-control',
        source: '',
        sourceUrl: '',
      },
      {
        number: '04',
        category: 'PROGRAMAÇÃO · PROJETO ACADÊMICO',
        title: 'Pokédex em C++',
        description:
          'Aplicação acadêmica que organiza Pokémon, cidades e rotas usando estruturas de dados, árvores de busca e grafos.',
        image: null,
        imageAlt: '',
        tags: ['C++', 'Estruturas de dados', 'Grafos'],
        live: 'Ver no GitHub',
        liveUrl: 'https://github.com/Pedro-Machado-dev/pokedex-cpp',
        source: '',
        sourceUrl: '',
      },
    ],
    journeyLabel: 'TRAJETÓRIA',
    journeyTitle: 'Aprendizado que vira prática.',
    timeline: [
      {
        year: '2019–2025',
        title: 'Curso de Inglês',
        description: 'CNA · Pouso Alegre · 6 anos de formação',
      },
      {
        year: '2023',
        title: 'Técnico em Eletrônica',
        description: 'SENAI Pouso Alegre',
      },
      {
        year: '2024',
        title: 'Projeto de conclusão',
        description: 'Controle de acesso com RFID e ESP32',
      },
      {
        year: '2025',
        title: 'Engenharia de Software',
        description: 'Início da graduação no Inatel',
      },
      {
        year: '2025',
        title: 'Bolsista no Start_Inatel',
        description: 'Oficinas de programação e eletrônica',
      },
      {
        year: '2026',
        title: 'Primeiro projeto web freelance',
        description: 'Site do Restaurante Katana',
      },
      {
        year: '2026',
        title: 'Fábrica de Talentos — NG Dev',
        description:
          'Formação com ênfase em telecomunicações e desenvolvimento de software',
      },
    ],
    contactLabel: 'PRÓXIMO PASSO',
    contactTitle: 'Vamos construir algo?',
    contactText:
      'Estou aberto a oportunidades de estágio, projetos e conexões nas áreas de software, desenvolvimento web, eletrônica e sistemas embarcados.',
    location: 'Minas Gerais, Brasil',
    nameLabel: 'Nome',
    emailFieldLabel: 'E-mail',
    messageLabel: 'Mensagem',
    sendMessage: 'Enviar mensagem',
    sendingMessage: 'Enviando...',
    messageSent: 'Mensagem enviada com sucesso. Obrigado pelo contato!',
    messageError:
      'Falha ao enviar. Confira sua conexão e a configuração de e-mail, e tente novamente.',
    linkedinLabel: 'LinkedIn',
    resumeLabel: 'Baixar currículo',
    githubLabel: 'GitHub',
    footerRole: 'Estudante de Engenharia de Software & Técnico em Eletrônica',
    footerBuiltWith: 'Construído com',
    footerStyledWith: 'Estilizado com',
    footerPublishedOn: 'Publicado na',
    portraitLabel: 'SOFTWARE × ELETRÔNICA',
    portraitNote: 'Learning and building.',
    menuLabel: 'Abrir navegação',
    closeMenuLabel: 'Fechar navegação',
    skip: 'Pular para o conteúdo',
  },
  en: {
    nav: [
      ['About', '#sobre'],
      ['Focus', '#stack'],
      ['Projects', '#projetos'],
      ['Journey', '#trajetoria'],
      ['Contact', '#contato'],
    ],
    eyebrow: 'SOFTWARE ENGINEERING · WEB · ELECTRONICS',
    titleFirst: 'Pedro',
    titleLast: 'Machado.',
    intro:
      'I build digital experiences and systems that connect software to the physical world.',
    summary:
      'Software Engineering student at Inatel and Electronics Technician. I enjoy turning ideas into useful products — from the interface to the circuit.',
    projects: 'Explore projects',
    about: 'About me',
    aboutTitle: 'Software and hardware, in the same horizon.',
    aboutText:
      'My electronics background taught me to understand how things work from the inside. I now bring that curiosity to software development, building projects that bring together interfaces, programming, and embedded systems.',
    aboutSecond:
      'I am currently studying Software Engineering at Inatel and taking part in Start_Inatel, sharing programming and electronics knowledge through student workshops.',
    nowLabel: 'CURRENTLY',
    nowText: 'Software Engineering · Inatel',
    technologiesLabel: 'LANGUAGES AND TOOLS',
    stackLabel: 'WHAT I DO',
    stackTitle: 'From interface to circuit.',
    specialties: [
      {
        number: '01',
        title: 'Web development',
        description:
          'Accessible, responsive interfaces with care for design and the people using them.',
        tags: 'React · TypeScript · JavaScript · CSS',
      },
      {
        number: '02',
        title: 'Embedded systems',
        description:
          'Projects with microcontrollers, sensors, and communication between components.',
        tags: 'C/C++ · Arduino · ESP32 · RFID',
      },
      {
        number: '03',
        title: 'Electronics and automation',
        description:
          'From circuit assembly to system control and automation.',
        tags: 'Electronics · PLC · Ladder · PCB',
      },
    ],
    projectsLabel: 'SELECTED PROJECTS',
    projectsTitle: 'Ideas brought to life.',
    hardwareLabel: 'HARDWARE & EMBEDDED SYSTEMS',
    hardwareTitle: 'Hands-on with hardware.',
    hardwareProjects: [
      {
        eyebrow: 'CAPSTONE · SAFEGUARD',
        title: 'RFID Access Control',
        description:
          'My electronics capstone: an ESP32-based control box that manages machine access with RFID cards, an LCD, a real-time clock, and a relay to lock or unlock equipment.',
        image: '/rfid-tcc.jpg',
        imageAlt: 'Display on the SafeGuard RFID access control system',
        tags: ['ESP32', 'RFID', 'EEPROM', 'RTC', 'LCD', 'Relay'],
      },
      {
        eyebrow: 'ELECTRONICS PRACTICE',
        title: 'PCB Assembly and Soldering',
        description:
          'A hands-on printed circuit board fabrication and manual soldering exercise, assembling components on a PCB to improve electronics assembly skills.',
        image: '/pcb-board.jpg',
        imageAlt: 'Printed circuit board assembled and soldered by hand',
        tags: ['PCB', 'Soldering', 'Electronics', 'Components'],
      },
    ],
    projectCards: [
      {
        number: '01',
        category: 'WEB DEVELOPMENT · FREELANCE',
        title: 'Restaurante Katana',
        description:
          'My first freelance web project: a digital presence designed to introduce the restaurant and make it easier for customers to get in touch.',
        image: '/restaurante-katana-preview.png',
        imageAlt: 'Preview of the Restaurante Katana website',
        tags: ['Web', 'Freelance', '2026'],
        live: 'Visit project',
        liveUrl: 'https://restaurantekatana.vercel.app',
        source: '',
        sourceUrl: '',
      },
      {
        number: '02',
        category: 'WEB DEVELOPMENT · PERSONAL PORTFOLIO',
        title: "Pedro Machado's Legacy Portfolio",
        description:
          'The previous version of my personal portfolio, showcasing my journey, skills, and projects.',
        image: '/legacy-portfolio-preview.png',
        imageAlt: "Preview of Pedro Machado's legacy portfolio",
        tags: ['React', 'TypeScript', 'JavaScript'],
        live: 'Visit legacy portfolio',
        liveUrl: 'https://pedromachado1.vercel.app',
        source: '',
        sourceUrl: '',
      },
      {
        number: '03',
        category: 'EMBEDDED SYSTEMS · CAPSTONE',
        title: 'RFID access control',
        description:
          'An ESP32-based system that manages machine access with RFID cards, a display, a real-time clock, and relay control.',
        image: null,
        imageAlt: '',
        tags: ['ESP32', 'RFID', 'Electronics'],
        live: 'View on GitHub',
        liveUrl:
          'https://github.com/Pedro-Machado-dev/esp32-rfid-access-control',
        source: '',
        sourceUrl: '',
      },
      {
        number: '04',
        category: 'PROGRAMMING · ACADEMIC PROJECT',
        title: 'Pokédex in C++',
        description:
          'An academic application for managing Pokémon, cities, and routes using data structures, search trees, and graphs.',
        image: null,
        imageAlt: '',
        tags: ['C++', 'Data structures', 'Graphs'],
        live: 'View on GitHub',
        liveUrl: 'https://github.com/Pedro-Machado-dev/pokedex-cpp',
        source: '',
        sourceUrl: '',
      },
    ],
    journeyLabel: 'JOURNEY',
    journeyTitle: 'Learning put into practice.',
    timeline: [
      {
        year: '2019–2025',
        title: 'English Course',
        description: 'CNA · Pouso Alegre · 6 years of study',
      },
      {
        year: '2023',
        title: 'Electronics Technician',
        description: 'SENAI Pouso Alegre',
      },
      {
        year: '2024',
        title: 'Capstone project',
        description: 'RFID and ESP32 access control',
      },
      {
        year: '2025',
        title: 'Software Engineering',
        description: 'Started my degree at Inatel',
      },
      {
        year: '2025',
        title: 'Start_Inatel scholarship',
        description: 'Programming and electronics workshops',
      },
      {
        year: '2026',
        title: 'First freelance web project',
        description: 'Restaurante Katana website',
      },
      {
        year: '2026',
        title: 'NG Dev Talent Factory',
        description:
          'Training focused on telecommunications and software development',
      },
    ],
    contactLabel: 'WHAT’S NEXT',
    contactTitle: 'Let’s build something.',
    contactText:
      'I am open to internship opportunities, projects, and connections in software, web development, electronics, and embedded systems.',
    location: 'Minas Gerais, Brazil',
    nameLabel: 'Name',
    emailFieldLabel: 'Email',
    messageLabel: 'Message',
    sendMessage: 'Send message',
    sendingMessage: 'Sending...',
    messageSent: 'Message sent successfully. Thank you for reaching out!',
    messageError:
      'Message could not be sent. Check your connection and email setup, then try again.',
    linkedinLabel: 'LinkedIn',
    resumeLabel: 'Download resume',
    githubLabel: 'GitHub',
    footerRole: 'Software Engineering student & Electronics Technician',
    footerBuiltWith: 'Built with',
    footerStyledWith: 'Styled with',
    footerPublishedOn: 'Deployed on',
    portraitLabel: 'SOFTWARE × ELECTRONICS',
    portraitNote: 'Engineering, driven by curiosity about what connects.',
    menuLabel: 'Open navigation',
    closeMenuLabel: 'Close navigation',
    skip: 'Skip to content',
  },
} as const

function PortfolioPage() {
  const [language, setLanguage] = useState<Language>('pt')
  const [menuOpen, setMenuOpen] = useState(false)
  const [formStatus, setFormStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle')
  const contactFormRef = useRef<HTMLFormElement>(null)
  const text = copy[language]

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = contactFormRef.current
    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } =
      import.meta.env

    if (!form) {
      console.error('Contact form is unavailable.')
      setFormStatus('error')
      return
    }

    if (
      !VITE_EMAILJS_SERVICE_ID ||
      !VITE_EMAILJS_TEMPLATE_ID ||
      !VITE_EMAILJS_PUBLIC_KEY
    ) {
      console.error('EmailJS configuration is missing.')
      setFormStatus('error')
      return
    }

    setFormStatus('sending')

    try {
      await emailjs.sendForm(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        form,
        { publicKey: VITE_EMAILJS_PUBLIC_KEY },
      )
      form.reset()
      setFormStatus('success')
    } catch (error) {
      console.error('EmailJS failed to send the contact message.', error)
      setFormStatus('error')
    }
  }

  useEffect(() => {
    document.title =
      language === 'pt'
        ? 'Pedro Machado — Engenharia de Software e Eletrônica'
        : 'Pedro Machado — Software Engineering and Electronics'
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
  }, [language])

  return (
    <div className="portfolio-preview">
      <a className="portfolio-skip" href="#conteudo">
        {text.skip}
      </a>

      <header className="portfolio-header">
        <a className="portfolio-brand" href="#inicio" aria-label="Pedro Machado">
          <span>
            Pedro Machado
            <small>SOFTWARE · ELETRÔNICA</small>
          </span>
        </a>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? text.closeMenuLabel : text.menuLabel}
          className="portfolio-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <span />
          <span />
        </button>

        <nav
          aria-label={language === 'pt' ? 'Navegação principal' : 'Main navigation'}
          className={`portfolio-nav${menuOpen ? ' is-open' : ''}`}
        >
          {text.nav.map(([label, href]) => (
            <a href={href} key={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <button
            aria-label={
              language === 'pt' ? 'Switch to English' : 'Mudar para português'
            }
            className="portfolio-language"
            onClick={() => {
              setLanguage(language === 'pt' ? 'en' : 'pt')
              setMenuOpen(false)
            }}
            title={
              language === 'pt' ? 'Switch to English' : 'Mudar para português'
            }
            type="button"
          >
            <svg aria-hidden="true" className="portfolio-language-icon" viewBox="0 0 24 24">
              <use href="/icons.svg#language-icon" />
            </svg>
            <span>{language === 'pt' ? 'EN' : 'PT'}</span>
          </button>
        </nav>
      </header>

      <main id="conteudo">
        <section className="portfolio-hero" id="inicio">
          <FluidBackground />
          <div className="portfolio-hero-inner">
            <div className="portfolio-hero-copy">
              <p className="portfolio-eyebrow">
                <span className="portfolio-status-dot" />
                {text.eyebrow}
              </p>
              <h1>
                <span>{text.titleFirst}</span>
                <span className="portfolio-outline">{text.titleLast}</span>
              </h1>
              <p className="portfolio-intro">{text.intro}</p>
              <p className="portfolio-summary">{text.summary}</p>
              <div className="portfolio-actions">
                <a className="portfolio-button portfolio-button-primary" href="#projetos">
                  {text.projects}
                  <span aria-hidden="true">↘</span>
                </a>
                <a
                  aria-label={text.linkedinLabel}
                  className="portfolio-social-link"
                  href="https://www.linkedin.com/in/pedro-machado-dev/"
                  rel="noreferrer"
                  target="_blank"
                  title={text.linkedinLabel}
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <use href="/icons.svg#linkedin-icon" />
                  </svg>
                </a>
                <a
                  aria-label={text.resumeLabel}
                  className="portfolio-social-link"
                  href="/pedro-machado-resume.pdf"
                  rel="noreferrer"
                  target="_blank"
                  title={text.resumeLabel}
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <use href="/icons.svg#resume-icon" />
                  </svg>
                </a>
                <a
                  aria-label={text.githubLabel}
                  className="portfolio-social-link"
                  href="https://github.com/Pedro-Machado-dev"
                  rel="noreferrer"
                  target="_blank"
                  title={text.githubLabel}
                >
                  <svg aria-hidden="true" viewBox="0 0 19 19">
                    <use href="/icons.svg#github-icon" />
                  </svg>
                </a>
              </div>
              <div className="portfolio-hero-facts">
                <div>
                  <span>{text.nowLabel} / 01</span>
                  <strong>{text.nowText}</strong>
                </div>
              </div>
            </div>

            <aside className="portfolio-portrait" aria-label={text.portraitLabel}>
              <div className="portfolio-portrait-grid" aria-hidden="true" />
              <span className="portfolio-portrait-index">PROFILE // MG · BR</span>
              <img
                alt="Pedro Machado"
                className="portfolio-portrait-photo"
                src={portrait}
              />
              <div className="portfolio-portrait-caption">
                <span>{text.portraitLabel}</span>
                <p>{text.portraitNote}</p>
              </div>
            </aside>
          </div>
          <div className="portfolio-hero-foot" aria-hidden="true">
            <span>BUILD</span>
            <span>LEARN</span>
            <span>CONNECT</span>
          </div>
        </section>

        <section
          aria-label={text.technologiesLabel}
          className="portfolio-tech-marquee"
        >
          <div className="portfolio-tech-track">
            {[0, 1].map((group) => (
              <div
                aria-hidden={group === 1}
                className="portfolio-tech-group"
                key={group}
              >
                {technologies.map((technology) => (
                  <span className="portfolio-tech-item" key={technology.en}>
                    {technology[language]}
                    <span aria-hidden="true" className="portfolio-tech-separator">
                      ✦
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="portfolio-section portfolio-about" id="sobre">
          <div className="portfolio-section-heading">
            <p className="portfolio-kicker">00 / {text.about}</p>
            <h2>{text.aboutTitle}</h2>
          </div>
          <div className="portfolio-about-copy">
            <p>{text.aboutText}</p>
            <p>{text.aboutSecond}</p>
          </div>
        </section>

        <section className="portfolio-section portfolio-specialties" id="stack">
          <div className="portfolio-section-heading">
            <p className="portfolio-kicker">01 / {text.stackLabel}</p>
            <h2>{text.stackTitle}</h2>
          </div>
          <div className="portfolio-specialty-grid">
            {text.specialties.map((item) => (
              <article className="portfolio-specialty" key={item.number}>
                <span className="portfolio-item-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="portfolio-tags">{item.tags}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-section portfolio-projects" id="projetos">
          <div className="portfolio-section-heading">
            <p className="portfolio-kicker">02 / {text.projectsLabel}</p>
            <h2>{text.projectsTitle}</h2>
          </div>
          <div className="portfolio-project-grid">
            {text.projectCards.map((project) => (
              <article className="portfolio-project" key={project.number}>
                {project.image ? (
                  <img
                    alt={project.imageAlt}
                    className="portfolio-project-image"
                    loading="lazy"
                    src={project.image}
                  />
                ) : (
                  <div className="portfolio-project-art" aria-hidden="true">
                    <span>{project.category}</span>
                    <strong>{project.number}</strong>
                    <i />
                  </div>
                )}
                <div className="portfolio-project-content">
                  <p className="portfolio-kicker">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="portfolio-project-description">
                    {project.description}
                  </p>
                  <div className="portfolio-project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="portfolio-project-links">
                    <a href={project.liveUrl} rel="noreferrer" target="_blank">
                      {project.live} <span aria-hidden="true">↗</span>
                    </a>
                    {project.sourceUrl && (
                      <a
                        href={project.sourceUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {project.source} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="portfolio-hardware-title"
          className="portfolio-section portfolio-hardware"
        >
          <div className="portfolio-section-heading">
            <p className="portfolio-kicker">03 / {text.hardwareLabel}</p>
            <h2 id="portfolio-hardware-title">{text.hardwareTitle}</h2>
          </div>
          <div className="portfolio-hardware-list">
            {text.hardwareProjects.map((project) => (
              <article className="portfolio-hardware-card" key={project.title}>
                <img
                  alt={project.imageAlt}
                  className="portfolio-hardware-image"
                  loading="lazy"
                  src={project.image}
                />
                <div className="portfolio-hardware-content">
                  <p className="portfolio-kicker">{project.eyebrow}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="portfolio-project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-section portfolio-journey" id="trajetoria">
          <div className="portfolio-section-heading">
            <p className="portfolio-kicker">04 / {text.journeyLabel}</p>
            <h2>{text.journeyTitle}</h2>
          </div>
          <ol className="portfolio-timeline">
            {text.timeline.map((item, index) => (
              <li key={`${item.year}-${item.title}`}>
                <span className="portfolio-timeline-year">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="portfolio-timeline-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="portfolio-contact" id="contato">
          <span aria-hidden="true" className="portfolio-contact-watermark">
            PM
          </span>
          <div className="portfolio-contact-copy">
            <p className="portfolio-kicker">05 / {text.contactLabel}</p>
            <h2>{text.contactTitle}</h2>
            <p className="portfolio-contact-description">{text.contactText}</p>
            <p className="portfolio-contact-location">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
              </svg>
              {text.location}
            </p>
          </div>
          <form
            className="portfolio-contact-form"
            onSubmit={handleContactSubmit}
            ref={contactFormRef}
          >
            <label htmlFor="contact-name">{text.nameLabel}</label>
            <input
              autoComplete="name"
              id="contact-name"
              name="from_name"
              required
              type="text"
            />
            <label htmlFor="contact-email">{text.emailFieldLabel}</label>
            <input
              autoComplete="email"
              id="contact-email"
              name="from_email"
              required
              type="email"
            />
            <label htmlFor="contact-message">{text.messageLabel}</label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={6}
            />
            <button disabled={formStatus === 'sending'} type="submit">
              {formStatus === 'sending' ? text.sendingMessage : text.sendMessage}
            </button>
            {formStatus === 'success' && (
              <p aria-live="polite" className="portfolio-contact-status" role="status">
                {text.messageSent}
              </p>
            )}
            {formStatus === 'error' && (
              <p aria-live="assertive" className="portfolio-contact-status is-error" role="alert">
                {text.messageError}
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="portfolio-footer">
        <div className="portfolio-footer-main">
          <div className="portfolio-footer-identity">
            <a href="#inicio">Pedro Machado</a>
            <p>{text.footerRole}</p>
          </div>
          <div className="portfolio-footer-details">
            <p>
              <span>{text.footerBuiltWith}</span>
              <span className="portfolio-footer-tech-list">
                <span className="portfolio-footer-tech">
                  <FooterReactIcon />
                  React
                </span>
                <span className="portfolio-footer-tech">
                  <FooterTypeScriptIcon />
                  TypeScript
                </span>
                <span className="portfolio-footer-tech">
                  <FooterViteIcon />
                  Vite
                </span>
              </span>
            </p>
            <p>
              <span>{text.footerStyledWith}</span>
              <span className="portfolio-footer-tech-list">
                <span className="portfolio-footer-tech">
                  <FooterCssIcon />
                  CSS
                </span>
              </span>
            </p>
            <p>
              <span>{text.footerPublishedOn}</span>
              <span className="portfolio-footer-tech-list">
                <span className="portfolio-footer-tech">
                  <FooterVercelIcon />
                  Vercel
                </span>
              </span>
            </p>
          </div>
        </div>
        <p className="portfolio-footer-bottom">
          © {currentYear} Pedro Henrique Silva Machado.
        </p>
      </footer>
    </div>
  )
}

export default PortfolioPage
