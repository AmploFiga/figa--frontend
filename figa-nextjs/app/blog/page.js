'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import styles from './page.module.css'
import {
  Newspaper, Database, LayoutGrid, Smartphone, Globe, Bot,
  Scale, BookOpen, User, Calendar, Info, ArrowRight,
  MailOpen, Send, Lock, SquarePen, Linkedin, PenLine,
  Calculator, HandCoins, FileText
} from 'lucide-react'

const POSTS = [
  {
    category: 'ia-direitos',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=220&fit=crop',
    alt: 'IA e Música',
    label: '🤖 IA & Direitos',
    title: 'O Futuro dos Direitos Autorais na Era da IA',
    author: { icon: <User size={14} />, name: 'Pedro Figueira' },
    date: '05 Mai 2026',
    disclaimer: null,
    excerpt: 'Com o avanço das ferramentas de IA generativa, o debate sobre autoria e distribuição de royalties nunca foi tão urgente. Análise completa sobre as implicações legais e econômicas...',
    linkLabel: 'Ler artigo completo'
  },
  {
    category: 'noticias',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=220&fit=crop',
    alt: 'Spotify',
    label: '📰 Notícias',
    title: 'Spotify Anuncia Novas Ferramentas para Artistas',
    author: { icon: <Bot size={14} />, name: 'Figa IA' },
    date: '04 Mai 2026',
    disclaimer: <><strong>Fonte:</strong> Informações públicas oficiais do Spotify, analisadas e consolidadas por IA</>,
    excerpt: 'Plataforma lança dashboard avançado com análises de dados em tempo real e recomendações baseadas em IA para otimização de distribuição...',
    linkLabel: 'Ler mais'
  },
  {
    category: 'juridico',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=220&fit=crop',
    alt: 'Jurídico',
    label: '⚖️ Jurídico',
    title: 'Guia: Como Regularizar Seu Estabelecimento',
    author: { icon: <Bot size={14} />, name: 'Figa IA' },
    date: '02 Mai 2026',
    disclaimer: <><strong>Fonte:</strong> Lei 9.610/98 e regulamentos oficiais públicos do ECAD (2026)</>,
    excerpt: 'Passo a passo completo para estabelecimentos comerciais regularizarem o pagamento de direitos autorais conforme a legislação brasileira...',
    linkLabel: 'Ler mais'
  },
  {
    category: 'legislacao',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=400&h=220&fit=crop',
    alt: 'Lei',
    label: '📚 Legislação',
    title: 'Lei 9.610/98: Guia Completo Atualizado',
    author: { icon: <Bot size={14} />, name: 'Figa IA' },
    date: '30 Abr 2026',
    disclaimer: <><strong>Fonte:</strong> Texto oficial da Lei 9.610/98 (Planalto.gov.br)</>,
    excerpt: 'Texto completo da Lei de Direitos Autorais com comentários atualizados e exemplos práticos de aplicação no mercado musical brasileiro...',
    linkLabel: 'Ler mais'
  },
  {
    category: 'ia-direitos',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=220&fit=crop',
    alt: 'IA',
    label: '🤖 IA & Direitos',
    title: 'Quem é o Autor de uma Música Criada por IA?',
    author: { icon: <Bot size={14} />, name: 'Figa IA' },
    date: '28 Abr 2026',
    disclaimer: <><strong>Fonte:</strong> Jurisprudência pública + legislação comparada internacional</>,
    excerpt: 'Análise jurídica sobre autoria em obras geradas por inteligência artificial e as implicações para o mercado musical e distribuição de royalties...',
    linkLabel: 'Ler mais'
  },
  {
    category: 'juridico',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=220&fit=crop',
    alt: 'Royalties',
    label: '⚖️ Jurídico',
    title: 'Como Recuperar Royalties Não Pagos',
    author: { icon: <Bot size={14} />, name: 'Figa IA' },
    date: '25 Abr 2026',
    disclaimer: <><strong>Fonte:</strong> Lei 9.610/98 + procedimentos oficiais das associações</>,
    excerpt: 'Orientações práticas e jurídicas para compositores e artistas que suspeitam não ter recebido todos os seus direitos autorais devidos...',
    linkLabel: 'Ler mais'
  }
]

const VIEW_MODES = [
  { id: 'grid', icon: <LayoutGrid size={16} />, label: 'Grid' },
  { id: 'jornal', icon: <Newspaper size={16} />, label: 'Jornal' },
  { id: 'app', icon: <Smartphone size={16} />, label: 'App' }
]

const CATEGORIES = [
  { id: 'todos', icon: <LayoutGrid size={14} />, label: 'Todos' },
  { id: 'noticias', icon: <Globe size={14} />, label: 'Notícias' },
  { id: 'ia-direitos', icon: <Bot size={14} />, label: 'IA' },
  { id: 'juridico', icon: <Scale size={14} />, label: 'Jurídico' },
  { id: 'legislacao', icon: <BookOpen size={14} />, label: 'Legislação' }
]

const COLUNISTAS = [
  {
    avatar: 'https://ui-avatars.com/api/?name=Pedro+Figueira&background=A3E635&color=0A1E35&size=60&bold=true',
    name: 'Pedro Figueira',
    desc: <>Fundador da Figa<br />Dados e IA</>,
    social: [
      { href: 'https://linkedin.com/in/pedrofigueira', title: 'LinkedIn', icon: <Linkedin size={18} /> },
      { href: 'https://geosemfronteiras.org', title: 'Geo Sem Fronteiras', icon: <Globe size={18} /> }
    ]
  },
  {
    avatar: 'https://ui-avatars.com/api/?name=Figa+IA&background=14B8A6&color=0A1E35&size=60&bold=true',
    name: 'Figa IA',
    desc: <>Inteligência Artificial<br />Análise de dados públicos</>,
    social: [
      { href: '#', title: 'IA', icon: <Bot size={18} /> }
    ]
  }
]

export default function Blog() {
  const [view, setView] = useState('grid')
  const [filter, setFilter] = useState('todos')
  const [search, setSearch] = useState('')
  const [newsletterEmail, setNewsletterEmail] = useState('')

  const filteredPosts = POSTS.filter((post) => {
    const matchCategory = filter === 'todos' || post.category.includes(filter)
    const term = search.toLowerCase()
    const matchSearch =
      term === '' ||
      post.title.toLowerCase().includes(term) ||
      post.excerpt.toLowerCase().includes(term)
    return matchCategory && matchSearch
  })

  const subscribeNewsletter = () => {
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      alert('Por favor, insira um email válido.')
      return
    }
    alert(`✅ Obrigado! Você será inscrito em breve com o email: ${newsletterEmail}\n\nEm breve você receberá nossos artigos e análises sobre direitos autorais.`)
    setNewsletterEmail('')
  }

  return (
    <main className={styles.main}>
      <Navbar />

      <div className={styles.container}>
        {/* Hero */}
        <motion.div
          className={styles.hero}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1><Newspaper size={32} /> Blog Figa</h1>
          <p>Centro de conhecimento sobre direitos autorais, IA, legislação e o futuro da música</p>
          <p className={styles.heroSub}>
            <Database size={16} /> Informações baseadas em <strong>dados oficiais públicos</strong> + análise especializada
          </p>
        </motion.div>

        {/* View Mode & Categories */}
        <div className={styles.controlsContainer}>
          <div className={styles.viewModes}>
            {VIEW_MODES.map((mode) => (
              <button
                key={mode.id}
                className={`${styles.viewBtn} ${view === mode.id ? styles.viewBtnActive : ''}`}
                onClick={() => setView(mode.id)}
              >
                {mode.icon} <span>{mode.label}</span>
              </button>
            ))}
          </div>

          <div className={styles.categoryFilter}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`${styles.categoryBtn} ${filter === cat.id ? styles.categoryBtnActive : ''}`}
                onClick={() => setFilter(cat.id)}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Layout */}
        <div className={styles.blogLayout}>
          {/* Posts Container */}
          <div
            className={`${styles.postsContainer} ${
              view === 'grid' ? styles.gridView : view === 'jornal' ? styles.jornalView : styles.appView
            }`}
          >
            {filteredPosts.map((post, i) => (
              <motion.article
                key={i}
                className={styles.postCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <img src={post.image} alt={post.alt} className={styles.postImage} />
                <div className={styles.postContent}>
                  <span className={styles.postCategory}>{post.label}</span>
                  <h3 className={styles.postTitle}>{post.title}</h3>
                  <div className={styles.postMeta}>
                    <span>{post.author.icon} {post.author.name}</span>
                    <span><Calendar size={14} /> {post.date}</span>
                  </div>
                  {post.disclaimer && (
                    <div className={styles.postDisclaimer}>
                      <Info size={14} /> {post.disclaimer}
                    </div>
                  )}
                  <p className={styles.postExcerpt}>{post.excerpt}</p>
                  <a href="#" className={styles.postLink}>
                    {post.linkLabel} <ArrowRight size={16} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Sidebar */}
          <aside className={styles.sidebar}>
            {/* Busca */}
            <div className={styles.sidebarSection}>
              <input
                type="text"
                className={styles.searchBox}
                placeholder="Buscar artigos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Newsletter */}
            <div className={styles.sidebarSection}>
              <div className={styles.newsletterForm}>
                <h3><MailOpen size={18} /> Newsletter Editorial</h3>
                <p>Receba artigos, análises e atualizações sobre direitos autorais.</p>
                <input
                  type="email"
                  className={styles.newsletterInput}
                  placeholder="Seu melhor email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') subscribeNewsletter() }}
                />
                <button className={styles.newsletterBtn} onClick={subscribeNewsletter}>
                  <Send size={16} /> Quero Receber
                </button>
                <p className={styles.newsletterNote}>
                  <Lock size={14} /> Seus dados estão protegidos conforme LGPD
                </p>
              </div>
            </div>

            {/* Colunistas */}
            <div className={styles.sidebarSection}>
              <h3><SquarePen size={18} /> Colunistas</h3>
              <div className={styles.colunistasGrid}>
                {COLUNISTAS.map((c, i) => (
                  <div key={i} className={styles.colunistaCard}>
                    <img src={c.avatar} alt={c.name} className={styles.colunistaAvatar} />
                    <div className={styles.colunistaInfo}>
                      <h4>{c.name}</h4>
                      <p>{c.desc}</p>
                      <div className={styles.colunistaSocial}>
                        {c.social.map((s, j) => (
                          <a key={j} href={s.href} target="_blank" rel="noreferrer" title={s.title}>
                            {s.icon}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Seja Colunista ou Convidado */}
              <div className={styles.sejaColunista}>
                <h4><PenLine size={16} /> Convidados & Colunistas</h4>
                <p>Escreva um artigo ou editorial conosco!</p>
                <Link href="/contato?assunto=colunista" className={styles.sejaColunistaBtn}>
                  <Send size={14} /> Enviar Artigo
                </Link>
                <p className={styles.sejaColunistaNote}>Compartilhe sua experiência em direitos autorais, música e tecnologia.</p>
              </div>
            </div>
          </aside>
        </div>

        {/* Simuladores CTA (Bottom) */}
        <motion.div
          className={styles.simuladoresCta}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2><Calculator size={32} /> Nossos Simuladores</h2>
          <p>Ferramentas práticas para calcular royalties e direitos autorais</p>

          <div className={styles.simuladoresGrid}>
            <div className={styles.simCard}>
              <HandCoins className={styles.simIcon} size={48} />
              <h3>Quanto Vou Receber</h3>
              <p>Calcule seus royalties estimados de streaming, shows, rádio, TV e sincronização. Baseado em dados reais do mercado musical brasileiro.</p>
              <Link href="/simulador#receber">
                Acessar Simulador <ArrowRight size={16} />
              </Link>
            </div>

            <div className={styles.simCard}>
              <FileText className={styles.simIcon} size={48} />
              <h3>Quanto Vou Pagar</h3>
              <p>Calcule quanto seu estabelecimento ou evento deve pagar em direitos autorais. Simulador por segmento com base nos regulamentos oficiais de 2026.</p>
              <Link href="/simulador#pagar">
                Acessar Simulador <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </main>
  )
}
