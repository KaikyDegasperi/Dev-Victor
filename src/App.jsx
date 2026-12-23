import { useState } from 'react'
import {
  ArrowUpRight, Check, ChevronDown, Database, ExternalLink, Github, LayoutDashboard,
  Linkedin, Lock, Mail, MapPin, Menu, MessageCircle, ShoppingBag, X, Zap,
} from 'lucide-react'
import './App.css'

const WHATSAPP = '5561995050197'
const EMAIL = 'victorkaiky.degasperi@gmail.com'
const GITHUB = 'https://github.com/KaikyDegasperi'
const LINKEDIN = 'https://www.linkedin.com/in/victor-degasperi-3ab903206/'

const cases = [
  {
    id: 'ck',
    tone: 'ck',
    index: '01',
    client: 'CK Bank Assessoria',
    place: 'Recife · PE',
    sector: 'Correspondente bancário · crédito consignado',
    title: 'CK CRM: a carteira inteira em um só lugar.',
    summary:
      'Sistema interno usado pela equipe da CK para acompanhar clientes, propostas, atendimentos e produção da operação de crédito consignado.',
    role: [
      'CRM web com carteira de clientes centralizada',
      'Gestão de propostas e registro de atendimentos',
      'Visão da produção da equipe',
      'Rotinas automatizadas com workers em Python',
    ],
    stack: ['Python', 'Docker', 'Linux', 'Workers'],
    url: 'https://app.ckbankassessoria.com.br/crm',
    domain: 'app.ckbankassessoria.com.br',
    linkLabel: 'Ver acesso ao sistema',
    note: 'Acesso restrito à equipe',
    Mock: CrmMock,
  },
  {
    id: 'buendia',
    tone: 'buendia',
    index: '02',
    client: 'Buendía Papelaria',
    place: 'Belo Horizonte · MG',
    sector: 'E-commerce · papelaria',
    title: 'Buendía: vendas online e dados comerciais no lugar certo.',
    summary:
      'Loja online da “marca de papelaria fofa mais apaixonante do Brasil”, com varejo, canal de revendedores e atendimento pelo WhatsApp.',
    role: [
      'Evolução da loja e das aplicações do e-commerce',
      'Integrações entre loja, canal de revenda e WhatsApp',
      'Pipelines que disponibilizam os leads para o comercial',
      'Dados organizados para alimentar dashboards',
    ],
    stack: ['WordPress', 'WooCommerce', 'ETL', 'Integrações'],
    url: 'https://buendiapapelaria.com.br/',
    domain: 'buendiapapelaria.com.br',
    linkLabel: 'Visitar a loja',
    Mock: StoreMock,
  },
]

const services = [
  { icon: LayoutDashboard, title: 'Sistemas sob medida', text: 'CRMs, painéis internos e ferramentas que organizam a rotina da sua equipe.', example: 'Como o CK CRM' },
  { icon: ShoppingBag, title: 'E-commerce & integrações', text: 'Loja, WhatsApp, planilhas e sistemas conversando entre si, sem retrabalho.', example: 'Como a Buendía' },
  { icon: Zap, title: 'Automação & dados', text: 'Rotinas que rodam sozinhas e dados prontos para decidir, com logs claros.', example: 'Workers, ETL e dashboards' },
]

const steps = [
  ['Diagnóstico', 'Entendo a operação e onde a tecnologia gera mais impacto.'],
  ['Proposta', 'Escopo, prioridades e prazos claros antes de começar.'],
  ['Desenvolvimento', 'Entregas curtas, com você acompanhando cada evolução.'],
  ['Operação', 'Coloco no ar, documento e sigo dando suporte.'],
]

function BrowserFrame({ domain, children }) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <span /><span /><span />
        <div className="browser-url"><Lock size={10} /> {domain}</div>
      </div>
      <div className="browser-body">{children}</div>
    </div>
  )
}

function CrmMock() {
  return (
    <div className="crm">
      <aside className="crm-side">
        <div className="crm-logo">CK <small>CRM</small></div>
        {['Clientes', 'Propostas', 'Atendimentos', 'Produção'].map((item, i) => (
          <div key={item} className={`crm-nav ${i === 1 ? 'active' : ''}`}><i />{item}</div>
        ))}
      </aside>
      <div className="crm-main">
        <div className="crm-title">Propostas <span>Crédito consignado</span></div>
        <div className="crm-kpis">
          {['Em análise', 'Aprovadas', 'Pagas'].map(k => <div key={k}><small>{k}</small><b /></div>)}
        </div>
        <div className="crm-board">
          {[3, 2, 2].map((n, col) => (
            <div key={col} className="crm-col">
              {Array.from({ length: n }).map((_, row) => <div key={row} className="crm-card"><b /><i /></div>)}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StoreMock() {
  return (
    <div className="store">
      <div className="store-promo">Frete grátis acima de R$150</div>
      <div className="store-head">
        <b>Buendía</b>
        <div><span>Cadernos</span><span>Planners</span><span>Adesivos</span><span>Revenda</span></div>
      </div>
      <div className="store-hero"><div><small>Lançamentos</small><b>Papelaria fofa</b><i /></div></div>
      <div className="store-grid">
        {['p1', 'p2', 'p3', 'p4'].map(p => (
          <div key={p} className="store-item"><div className={`store-thumb ${p}`} /><b /><i /></div>
        ))}
      </div>
    </div>
  )
}

function CaseStudy({ c, flip }) {
  const { Mock } = c
  return (
    <article className={`case ${c.tone} ${flip ? 'flip' : ''}`}>
      <div className="case-visual">
        <div className="case-glow" />
        <BrowserFrame domain={c.domain}><Mock /></BrowserFrame>
      </div>
      <div className="case-copy">
        <div className="case-meta">
          <span className="case-index">{c.index}</span>
          <span>{c.sector}</span>
        </div>
        <h3>{c.title}</h3>
        <p className="case-summary">{c.summary}</p>
        <div className="case-client"><b>{c.client}</b><span><MapPin size={13} /> {c.place}</span></div>
        <div className="case-role">
          <small>O que eu fiz</small>
          <ul>{c.role.map(r => <li key={r}><Check size={14} /> {r}</li>)}</ul>
        </div>
        <div className="tags">{c.stack.map(t => <span key={t}>{t}</span>)}</div>
        <div className="case-actions">
          <a className="button case-button" href={c.url} target="_blank" rel="noreferrer">{c.linkLabel} <ArrowUpRight size={16} /></a>
          {c.note && <span className="case-note"><Lock size={12} /> {c.note}</span>}
        </div>
      </div>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [service, setService] = useState(services[0].title)
  const [brief, setBrief] = useState('')
  const message = `Olá, Victor! Preciso de ajuda com ${service}.\n\n${brief || 'Gostaria de entender como podemos trabalhar juntos.'}`
  const whatsapp = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="nav">
        <a className="brand" href="#top"><span>VD</span><b>Victor Degasperi</b></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'open' : ''} onClick={closeMenu}>
          <a href="#projetos">Projetos</a>
          <a href="#servicos">Serviços</a>
          <a href="#sobre">Sobre</a>
          <a className="nav-cta" href="#contato">Vamos conversar <ArrowUpRight size={16} /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <div className="eyebrow"><i /> DESENVOLVEDOR FULL STACK · AUTOMAÇÃO & DADOS</div>
            <h1>Sistemas que <em>já estão rodando</em> em empresas reais.</h1>
            <p className="hero-text">
              Construo CRMs, e-commerces, integrações e automações para empresas que precisam de tecnologia que
              funcione no dia a dia, não só na apresentação.
            </p>
            <div className="actions">
              <a className="button primary" href="#projetos">Ver os projetos <ArrowUpRight size={17} /></a>
              <a className="button ghost" href="#contato">Solicitar orçamento</a>
            </div>
            <div className="availability"><span className="pulse" /> Disponível para novos projetos</div>
          </div>

          <div className="hero-panel">
            <div className="panel-head"><span>Em produção</span><small>2 sistemas</small></div>
            {cases.map(c => (
              <a key={c.id} className={`panel-row ${c.tone}`} href={`#${c.id}`}>
                <div className="panel-mark">{c.client.slice(0, 2)}</div>
                <div className="panel-info">
                  <b>{c.client}</b>
                  <span>{c.domain}</span>
                </div>
                <div className="panel-status"><i /> no ar</div>
              </a>
            ))}
            <div className="panel-foot">
              <div><Database size={14} /> dados</div>
              <div><Zap size={14} /> automação</div>
              <div><LayoutDashboard size={14} /> sistemas web</div>
            </div>
          </div>
        </section>

        <section id="projetos" className="section container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">PROJETOS REAIS</div>
              <h2>Dois negócios diferentes,<br /><em>o mesmo cuidado.</em></h2>
            </div>
            <p>Um CRM financeiro em Recife e um e-commerce de papelaria em Belo Horizonte. Os dois em produção, usados todos os dias.</p>
          </div>
          <div className="cases">
            {cases.map((c, i) => <div id={c.id} key={c.id}><CaseStudy c={c} flip={i % 2 === 1} /></div>)}
          </div>
        </section>

        <section id="servicos" className="section services-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">O QUE EU POSSO FAZER POR VOCÊ</div>
                <h2>O mesmo tipo de solução,<br /><em>para o seu negócio.</em></h2>
              </div>
              <p>Da primeira conversa ao deploy, com tecnologia alinhada ao problema que precisa ser resolvido.</p>
            </div>
            <div className="service-grid">
              {services.map(s => (
                <article className="service-card" key={s.title}>
                  <s.icon className="service-icon" size={24} />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="service-example">{s.example}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">COMO EU TRABALHO</div>
              <h2>Clareza antes de<br /><em>cada linha de código.</em></h2>
            </div>
            <p>Um processo simples e transparente, sem complicar o que pode ser direto.</p>
          </div>
          <div className="steps">
            {steps.map(([title, text], i) => (
              <div className="step" key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </section>

        <section id="sobre" className="about section">
          <div className="container about-grid">
            <div className="about-stats">
              <div><strong>3+</strong><span>anos como dev Full Stack, engenheiro e cientista de dados</span></div>
              <div><strong>2</strong><span>sistemas em produção em empresas de setores diferentes</span></div>
              <div><strong>PE · MG</strong><span>clientes em estados diferentes, trabalho 100% remoto</span></div>
            </div>
            <div>
              <div className="eyebrow">SOBRE MIM</div>
              <h2>Tecnologia com<br /><em>intenção.</em></h2>
              <p>Sou Victor Degasperi, desenvolvedor focado em backend, automação e dados. Gosto de entender como as coisas funcionam e, principalmente, de fazer com que funcionem melhor.</p>
              <p>Meu trabalho passa por operações comerciais e financeiras que precisam de robustez, logs claros e evolução contínua.</p>
              <div className="about-links">
                <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ExternalLink size={13} /></a>
                <a href={GITHUB} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ExternalLink size={13} /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="contato" className="contact section container">
          <div className="contact-copy">
            <div className="eyebrow">VAMOS CONVERSAR</div>
            <h2>Tem um processo<br />para <em>melhorar?</em></h2>
            <p>Conte um pouco sobre o que você precisa. Eu retorno com as perguntas certas e um próximo passo claro.</p>
            <div className="contact-info">
              <a href={`mailto:${EMAIL}`}><Mail size={18} /> {EMAIL}</a>
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
            </div>
          </div>
          <div className="brief-card">
            <label htmlFor="service">Qual serviço você precisa?</label>
            <div className="select-wrap">
              <select id="service" value={service} onChange={e => setService(e.target.value)}>
                {services.map(s => <option key={s.title}>{s.title}</option>)}
              </select>
              <ChevronDown size={16} />
            </div>
            <label htmlFor="brief">Conte brevemente sua necessidade</label>
            <textarea id="brief" value={brief} onChange={e => setBrief(e.target.value)} placeholder="Ex.: preciso de um CRM para acompanhar as propostas da equipe..." />
            <a className="button primary full" href={whatsapp} target="_blank" rel="noreferrer">Abrir briefing no WhatsApp <ArrowUpRight size={17} /></a>
            <small>Você também pode escrever diretamente por e-mail.</small>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <a className="brand" href="#top"><span>VD</span><b>Victor Degasperi</b></a>
          <span>© {new Date().getFullYear()} Victor Degasperi</span>
          <div>
            <a href={`mailto:${EMAIL}`}>E-mail</a>
            <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
