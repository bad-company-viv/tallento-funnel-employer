import { useEffect, useMemo, useState } from 'react'
import './App.css'

const employerChips = ['Faster Hiring ROI', 'Verified Candidates', 'AI Screening', 'Recruiter Dashboard']
const trustedBy = ['Allen', 'Aakash', 'PhysicsWallah', 'VMC', 'Resonance', 'Byju\'s']

const filters = [
  { label: 'Industry', value: 'EdTech + IT', icon: 'building' },
  { label: 'Hiring Timeline', value: '< 14 days', icon: 'clock' },
  { label: 'Experience Mix', value: '2-8 years', icon: 'chart' },
  { label: 'Hiring Mode', value: 'Onsite + Hybrid', icon: 'pin' }
]

const trustStats = [
  { value: '58%', label: 'Faster Time-to-Hire', icon: 'bolt' },
  { value: '3.2x', label: 'Qualified Shortlists', icon: 'target' },
  { value: '100%', label: 'Verified Candidate Profiles', icon: 'checkBadge' },
  { value: '42%', label: 'Lower Screening Effort', icon: 'spark' }
]

const heroPipelineRows = [
  { name: 'Aarav Sharma', role: 'Senior Frontend', match: 98 },
  { name: 'Priya Nair', role: 'Fullstack Lead', match: 94 },
  { name: 'Rohan Verma', role: 'UI Engineer', match: 89 }
]

const pipelineCandidates = [
  {
    role: 'Backend Engineer (Node.js)',
    company: 'Rohit Verma • 7 yrs exp',
    badge: 'A+',
    tone: 'tone-indigo',
    location: 'Noida, UP',
    salary: 'Expected ₹20 LPA',
    posted: 'Screened 48m ago',
    match: 96,
    urgent: true
  },
  {
    role: 'IIT JEE Chemistry Faculty',
    company: 'Megha Singh • 6 yrs exp',
    badge: 'A',
    tone: 'tone-coral',
    location: 'Kota, Rajasthan',
    salary: 'Expected ₹12 LPA',
    posted: 'Screened 1h ago',
    match: 94,
    urgent: true
  },
  {
    role: 'Academic Counselor',
    company: 'Anjali Verma • 5 yrs exp',
    badge: 'B+',
    tone: 'tone-green',
    location: 'Delhi NCR',
    salary: 'Expected ₹8 LPA',
    posted: 'Screened 2h ago',
    match: 91,
    urgent: false
  },
  {
    role: 'Product Manager',
    company: 'Arjun Mehta • 8 yrs exp',
    badge: 'A',
    tone: 'tone-cyan',
    location: 'Bangalore, KA',
    salary: 'Expected ₹30 LPA',
    posted: 'Screened 2h ago',
    match: 89,
    urgent: false
  },
  {
    role: 'React Native Developer',
    company: 'Shruti Nair • 4 yrs exp',
    badge: 'B',
    tone: 'tone-orange',
    location: 'Remote',
    salary: 'Expected ₹16 LPA',
    posted: 'Screened 3h ago',
    match: 88,
    urgent: false
  },
  {
    role: 'Operations Manager',
    company: 'Nitesh Gupta • 9 yrs exp',
    badge: 'A',
    tone: 'tone-purple',
    location: 'Mumbai, MH',
    salary: 'Expected ₹18 LPA',
    posted: 'Screened 3h ago',
    match: 90,
    urgent: false
  }
]

const problemSolutionCards = [
  {
    title: 'AI Sourcing Engine',
    description: 'Sources from active and passive talent pools, then ranks candidates using role-fit signals.',
    icon: 'target'
  },
  {
    title: 'Skill Verification Layer',
    description: 'Validates core experience and skill quality before candidates enter your recruiter review queue.',
    icon: 'checkBadge'
  },
  {
    title: 'Interview Automation',
    description: 'Automates scheduling and follow-ups so your team can move from shortlist to decision faster.',
    icon: 'clock'
  }
]

const measuredResultsStats = [
  { value: '19%', label: 'Reduction in Time-to-Hire' },
  { value: '₹80K', label: 'Saved per Hire' },
  { value: '31%', label: 'Placement Success Rate' },
  { value: '8h', label: 'Avg. Time to Shortlist' }
]

const measuredResultsChart = [
  { stage: 'Sourcing', traditional: 40, tallento: 5 },
  { stage: 'Screening', traditional: 30, tallento: 2 },
  { stage: 'Interviewing', traditional: 20, tallento: 15 },
  { stage: 'Offer', traditional: 10, tallento: 5 }
]
const measuredResultsTicks = [40, 30, 20, 10, 0]
const managedHiringHighlights = [
  {
    title: 'Dedicated Recruiter Support',
    description: 'Expert recruiters manage screening, interviews, and follow-ups for your team.'
  },
  {
    title: 'AI + Human Collaboration',
    description: 'AI ranking plus recruiter validation ensures stronger shortlists and faster decisions.'
  },
  {
    title: 'Offer-to-Joining Guarantee',
    description: 'Structured follow-ups keep candidates warm from offer release to confirmed joining.'
  }
]
const managedHiringFlow = [
  { label: 'Job Posted', icon: 'checkCircle', emphasis: true },
  { label: 'AI Shortlists', icon: 'spark', emphasis: true },
  { label: 'Recruiter Interviews', icon: 'phone' },
  { label: 'Client Demo', icon: 'monitor' },
  { label: 'Offer Released', icon: 'file' },
  { label: 'Candidate Joins', icon: 'users', emphasis: true }
]
const whyFunnelCards = [
  {
    title: 'Broader Talent Reach',
    description:
      'Access active and passive job seekers, not just inbound applicants from a single channel.',
    icon: 'users'
  },
  {
    title: 'Higher Match Quality',
    description:
      'AI ranking prioritizes role-fit profiles so your recruiters spend time on stronger candidates first.',
    icon: 'spark'
  },
  {
    title: 'Faster Hiring Ops',
    description:
      'One recruiter workflow for posting, screening, shortlisting, and interview movement without tool switching.',
    icon: 'monitor'
  }
]
const roiAssumptions = {
  automationGain: 0.42,
  hiringSpeedGain: 0.19,
  baselineDaysToFill: 30,
  recruiterHourCost: 900
}

function Icon({ name, className = '' }) {
  const cls = `app-icon ${className}`.trim()

  switch (name) {
    case 'building':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M3 21h18M6 21V5h12v16M9 9h.01M12 9h.01M15 9h.01M9 13h.01M12 13h.01M15 13h.01M11 21v-4h2v4" /></svg>
    case 'chart':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M4 20V10M10 20V4M16 20v-7M22 20v-12M3 20h20" /></svg>
    case 'briefcase':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M9 6V4h6v2M3 9h18v10H3zM3 12h18" /></svg>
    case 'pin':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M12 22s7-5.4 7-12a7 7 0 1 0-14 0c0 6.6 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></svg>
    case 'graduation':
      return <svg viewBox="0 0 24 24" className={cls}><path d="m2 9 10-5 10 5-10 5L2 9Zm4 2.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5" /></svg>
    case 'code':
      return <svg viewBox="0 0 24 24" className={cls}><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" /></svg>
    case 'book':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M4 5h8a3 3 0 0 1 3 3v11H7a3 3 0 0 0-3 3V5Zm16 0h-8a3 3 0 0 0-3 3v11h8a3 3 0 0 1 3 3V5Z" /></svg>
    case 'users':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
    case 'checkBadge':
      return <svg viewBox="0 0 24 24" className={cls}><path d="m9 12 2 2 4-4M12 3l2.4 1.6 2.9-.3.8 2.8 2.5 1.5-1.5 2.5.3 2.9-2.8.8-1.6 2.4-2.4-1.6-2.9.3-.8-2.8-2.5-1.5 1.5-2.5-.3-2.9 2.8-.8L12 3Z" /></svg>
    case 'checkCircle':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-4.2-10.2 2.2 2.2 5-5" /></svg>
    case 'xCircle':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-3-7 6-6M9 9l6 6" /></svg>
    case 'spark':
      return <svg viewBox="0 0 24 24" className={cls}><path d="m12 3 2.2 4.8L19 10l-4.8 2.2L12 17l-2.2-4.8L5 10l4.8-2.2L12 3Zm7 11 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2ZM5 14l.8 1.7L7.5 17l-1.7.8L5 19.5l-.8-1.7L2.5 17l1.7-.8L5 14Z" /></svg>
    case 'target':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-5a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" /></svg>
    case 'coins':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M6 6c0-1.7 2.7-3 6-3s6 1.3 6 3-2.7 3-6 3-6-1.3-6-3Zm0 6c0 1.7 2.7 3 6 3s6-1.3 6-3M6 18c0 1.7 2.7 3 6 3s6-1.3 6-3M6 6v12m12-12v12" /></svg>
    case 'file':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M14 2H6v20h12V8l-4-6Zm0 0v6h4M8 13h8M8 17h8" /></svg>
    case 'bolt':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" /></svg>
    case 'megaphone':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M3 11v2a3 3 0 0 0 3 3h2l6 3V5L8 8H6a3 3 0 0 0-3 3Zm11-3 7-2v12l-7-2" /></svg>
    case 'school':
      return <svg viewBox="0 0 24 24" className={cls}><path d="m2 10 10-6 10 6-10 6-10-6Zm3 1.8V18h14v-6.2M10 18v-4h4v4" /></svg>
    case 'university':
      return <svg viewBox="0 0 24 24" className={cls}><path d="m2 9 10-5 10 5M4 10v8M8 10v8M12 10v8M16 10v8M20 10v8M2 21h20" /></svg>
    case 'calculator':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M7 3h10v18H7zM9 7h6M9 11h2M13 11h2M9 15h2M13 15h2M9 19h6" /></svg>
    case 'flask':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M10 2h4M10 2v4l-5 9a4 4 0 0 0 3.5 6h7a4 4 0 0 0 3.5-6l-5-9V2M8 14h8" /></svg>
    case 'stethoscope':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M6 3v5a4 4 0 0 0 8 0V3M4 3h4M12 3h4M14 14v2a4 4 0 1 0 8 0v-2a2 2 0 1 0-4 0v2a2 2 0 1 1-4 0v-2Z" /></svg>
    case 'heart':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M12 21s-7-4.3-9.2-9A5.3 5.3 0 0 1 12 6a5.3 5.3 0 0 1 9.2 6c-2.2 4.7-9.2 9-9.2 9Z" /></svg>
    case 'clock':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M12 7v5l3 3M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
    case 'phone':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.4 2.1L8.2 9.8a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2Z" /></svg>
    case 'monitor':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M3 4h18v12H3zM8 20h8M12 16v4" /></svg>
    case 'bookmark':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M6 3h12v18l-6-4-6 4V3Z" /></svg>
    case 'star':
      return <svg viewBox="0 0 24 24" className={cls}><path d="m12 3 2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.3 9.4l6-.9L12 3Z" /></svg>
    case 'rocket':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M5 14c0-5 4-9 9-9h3v3c0 5-4 9-9 9H5Zm6-6 4 4M7 15l-2 4 4-2M10 18l-1 3 3-1" /></svg>
    case 'refresh':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M3 12a9 9 0 0 1 15.4-6.4L21 8M21 4v4h-4M21 12a9 9 0 0 1-15.4 6.4L3 16M3 20v-4h4" /></svg>
    case 'arrowRight':
      return <svg viewBox="0 0 24 24" className={cls}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    default:
      return null
  }
}

function App() {
  const [roiInputs, setRoiInputs] = useState({
    monthlyHires: 8,
    avgSalary: 1200000,
    recruiterHoursPerRole: 18
  })
  const [demoForm, setDemoForm] = useState({
    fullName: '',
    workEmail: '',
    hiringVolume: '6-20'
  })
  const [demoFormSubmitted, setDemoFormSubmitted] = useState(false)
  const [showStickyCta, setShowStickyCta] = useState(false)

  const inrFormatter = useMemo(
    () => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }),
    []
  )

  const roiEstimate = useMemo(() => {
    const monthlyHires = Number(roiInputs.monthlyHires) || 0
    const avgSalary = Number(roiInputs.avgSalary) || 0
    const recruiterHoursPerRole = Number(roiInputs.recruiterHoursPerRole) || 0
    const screeningHoursSaved = monthlyHires * recruiterHoursPerRole * roiAssumptions.automationGain
    const screeningCostSaved = screeningHoursSaved * roiAssumptions.recruiterHourCost
    const daysSavedPerRole = roiAssumptions.baselineDaysToFill * roiAssumptions.hiringSpeedGain
    const vacancyValueRecovered = monthlyHires * (avgSalary / 365) * daysSavedPerRole
    const monthlyImpact = screeningCostSaved + vacancyValueRecovered

    return {
      screeningHoursSaved,
      screeningCostSaved,
      daysSavedPerRole,
      vacancyValueRecovered,
      monthlyImpact
    }
  }, [roiInputs])

  const handlePrimaryAction = () => {
    window.location.href = 'https://tallento.ai/'
  }

  const handleDemoRequest = () => {
    window.location.href = 'https://tallento.ai/'
  }

  const handlePostJob = () => {
    window.location.href = 'https://employer.tallento.ai/'
  }

  const handleRoiInputChange = (event) => {
    const { name, value } = event.target
    setRoiInputs((prev) => ({
      ...prev,
      [name]: value === '' ? '' : Number(value)
    }))
  }

  const handleDemoFormChange = (event) => {
    const { name, value } = event.target
    setDemoForm((prev) => ({ ...prev, [name]: value }))
    setDemoFormSubmitted(false)
  }

  const handleDemoFormSubmit = (event) => {
    event.preventDefault()
    setDemoFormSubmitted(true)
  }

  useEffect(() => {
    const elements = document.querySelectorAll('.animate-on-scroll')
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const footerCtaSection = document.getElementById('career')
    const footerSection = document.querySelector('.site-footer')

    const handleScroll = () => {
      const hasScrolledEnough = window.scrollY > 520
      const footerCtaTop = footerCtaSection?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY
      const footerTop = footerSection?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY
      const isFooterVisible = Math.min(footerCtaTop, footerTop) <= window.innerHeight - 40

      setShowStickyCta(hasScrolledEnough && !isFooterVisible)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <div className="funnel">
      <header className="top-nav">
        <div className="container nav-inner">
          <a href="#" className="brand" aria-label="Tallento home">
            <img src="/logo.webp" alt="Tallento.ai logo" />
          </a>
        </div>
      </header>

      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-pill">{'\u26A1'} AI Screening</span>
            <p className="hero-kicker">Want to Hire?</p>
            <h1>
              Hire verified talent faster,
              <span> not through manual screening chaos.</span>
            </h1>
            <div className="chip-row">
              {employerChips.map((chip) => (
                <button key={chip} className="chip" type="button">
                  {chip}
                </button>
              ))}
            </div>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-primary"
                onClick={handlePostJob}
              >
                <Icon name="briefcase" className="inline-icon" /> Post a Job
              </button>
            </div>
          </div>

          <div className="relevance-card">
            <div className="pipeline-browser-head">
              <div className="browser-dots">
                <span />
                <span />
                <span />
              </div>
              <div className="browser-bar">tallento.ai/dashboard/candidates</div>
            </div>
            <div className="pipeline-body">
              <div className="relevance-head">
                <div>
                  <p>Active Pipeline</p>
                  <small>Senior React Developer</small>
                </div>
                <button type="button" className="auto-match-btn">
                  <Icon name="bolt" className="inline-icon" /> Auto-Match
                </button>
              </div>
              <div className="pipeline-list">
                {heroPipelineRows.map((row) => (
                  <article key={row.name} className="pipeline-row">
                    <div className="pipeline-row-left">
                      <div className="pipeline-avatar">{row.name[0]}</div>
                      <div>
                        <strong>{row.name}</strong>
                        <span>{row.role}</span>
                      </div>
                    </div>
                    <div className="pipeline-row-right">
                      <strong>{row.match}%</strong>
                      <span>Match</span>
                    </div>
                  </article>
                ))}
              </div>
              <div className="pipeline-metrics">
                <article>
                  <strong>12</strong>
                  <span>Interviews</span>
                </article>
                <article>
                  <strong>45m</strong>
                  <span>Time Saved</span>
                </article>
                <article>
                  <strong>3</strong>
                  <span>Offers</span>
                </article>
              </div>
            </div>
          </div>
        </div>
        <a href="#why-tallento" className="scroll-next hero-scroll-next" aria-label="Scroll to next section">
          Scroll to explore ↓
        </a>
      </section>

      <section className="logo-strip animate-on-scroll">
        <div className="container">
          <p className="logo-strip-label">Trusted by hiring teams at</p>
          <div className="logo-strip-row">
            {trustedBy.map((name) => (
              <span key={name} className="logo-strip-brand">
                <Icon name="graduation" className="inline-icon" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="why-funnel-section animate-on-scroll" id="why-tallento">
        <div className="container">
          <div className="why-funnel-shell">
            <div className="why-funnel-head">
              <p className="why-funnel-kicker">Why Teams Choose Tallento</p>
              <h2>Why hire with Tallento?</h2>
              <p>Outcomes your team sees, plus the workflow that makes them repeatable.</p>
            </div>
            <div className="why-funnel-grid">
              {whyFunnelCards.map((card, index) => (
                <article key={card.title} className="why-funnel-card">
                  <span className="why-funnel-step">{String(index + 1).padStart(2, '0')}</span>
                  <span className="why-funnel-icon" aria-hidden="true">
                    <Icon name={card.icon} />
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>

            <div className="why-funnel-divider">
              <span>How Tallento Delivers This</span>
            </div>

            <div className="why-funnel-detail-grid">
              {problemSolutionCards.map((card, index) => (
                <article key={card.title} className="why-funnel-detail-card">
                  <span className="why-funnel-detail-step">{index + 1}</span>
                  <span className="why-funnel-detail-icon" aria-hidden="true">
                    <Icon name={card.icon} />
                  </span>
                  <div>
                    <p>{card.title}</p>
                    <small>{card.description}</small>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="filters-section animate-on-scroll">
        <div className="container">
          <div className="section-head">
            <h2>Set hiring context in 15 seconds</h2>
            <p>Define your hiring needs once and let AI continuously surface high-fit candidates.</p>
          </div>
          <div className="filter-grid">
            {filters.map((filter) => (
              <article key={filter.label} className="filter-card">
                <div className="filter-icon"><Icon name={filter.icon} /></div>
                <span className="filter-label">{filter.label}</span>
                <strong className="filter-value">{filter.value}</strong>
              </article>
            ))}
          </div>
          <div className="filters-results-divider" aria-hidden="true">
            <span>See Results</span>
          </div>
          <div className="trust-grid trust-grid-under-filters">
            {trustStats.map((item) => (
              <article key={item.label}>
                <div className="trust-icon"><Icon name={item.icon} /></div>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="recruiters-section animate-on-scroll">
        <div className="container">
          <div className="recruiter-head">
            <div className="section-head left">
              <h2>Take hiring action from shortlist to offer.</h2>
              <p>Review top candidates, trigger interviews, and close positions without tool switching.</p>
            </div>
            <button type="button" className="view-jobs-btn" onClick={handleDemoRequest}>
              View Pipeline <Icon name="arrowRight" className="inline-icon" />
            </button>
          </div>

          <div className="recruiter-grid">
            {pipelineCandidates.map((candidate) => (
              <article key={candidate.role} className="recruiter-card">
                <div className="recruiter-top">
                  <div className={`company-badge ${candidate.tone}`}>{candidate.badge}</div>
                  <div className="recruiter-title-wrap">
                    <h3>
                      {candidate.role} <span className="verified-mark"><Icon name="checkBadge" /></span>
                      {candidate.urgent && <span className="urgent-badge">Priority</span>}
                    </h3>
                    <p>{candidate.company}</p>
                  </div>
                  <button type="button" className="bookmark-btn" aria-label={`Save ${candidate.role}`}>
                    <Icon name="bookmark" />
                  </button>
                </div>

                <div className="recruiter-meta">
                  <span><Icon name="pin" className="inline-icon" /> {candidate.location}</span>
                  <span><Icon name="coins" className="inline-icon" /> {candidate.salary}</span>
                  <span><Icon name="clock" className="inline-icon" /> {candidate.posted}</span>
                </div>

                <button type="button" className="apply-quick-btn" onClick={handleDemoRequest}>
                  Shortlist Candidate
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="measured-results-section animate-on-scroll">
        <div className="container">
          <div className="measured-results-wrap">
            <div className="measured-results-head">
              <h2>Real results, measured in hours not weeks.</h2>
              <p>See exactly how much time your team saves by automating the sourcing and screening process.</p>
            </div>

            <div className="measured-stats-grid">
              {measuredResultsStats.map((stat) => (
                <article key={stat.label} className="measured-stat-item">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>

            <div className="measured-chart-card">
              <h3>Time Spent Hiring (Hours)</h3>
              <div className="chart-legend">
                <span><i className="legend-dot traditional" /> Traditional</span>
                <span><i className="legend-dot tallento" /> With Tallento</span>
              </div>
              <div className="chart-shell">
                <div className="chart-y-axis">
                  {measuredResultsTicks.map((tick) => (
                    <span key={tick}>{tick}h</span>
                  ))}
                </div>
                <div className="chart-canvas">
                  <div className="chart-grid">
                    {measuredResultsTicks.map((tick) => (
                      <span key={`line-${tick}`} />
                    ))}
                  </div>
                  <div className="chart-plot">
                    {measuredResultsChart.map((bar) => (
                      <div key={bar.stage} className="chart-group">
                        <div className="bar-pair">
                          <div className="bar-traditional" style={{ height: `${(bar.traditional / 40) * 100}%` }} />
                          <div className="bar-tallento" style={{ height: `${(bar.tallento / 40) * 100}%` }} />
                        </div>
                        <span>{bar.stage}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="managed-flow-section animate-on-scroll" id="end-to-end-hiring">
        <div className="container">
          <div className="managed-flow-shell">
            <div className="managed-flow-copy">
              <p className="managed-flow-kicker">Managed Hiring</p>
              <h2>
                From job posting to final hiring,
                <span> handled by Tallento.ai</span>
              </h2>
              <div className="managed-flow-highlights">
                {managedHiringHighlights.map((item) => (
                  <article key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
              <button type="button" className="managed-flow-cta" onClick={handlePostJob}>
                Start End-to-End Hiring <Icon name="arrowRight" className="inline-icon" />
              </button>
            </div>

            <div className="managed-flow-timeline" role="list" aria-label="Tallento hiring workflow">
              {managedHiringFlow.map((step) => (
                <article key={step.label} className={`managed-flow-step ${step.emphasis ? 'is-emphasis' : ''}`} role="listitem">
                  <span className="managed-flow-node" aria-hidden="true">
                    <Icon name={step.icon} />
                  </span>
                  <p>{step.label}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="roi-section animate-on-scroll" id="roi-calculator">
        <div className="container roi-grid">
          <div className="roi-copy">
            <p className="roi-kicker">ROI CALCULATOR</p>
            <h2>Estimate your monthly hiring savings in 20 seconds.</h2>
            <p>
              Use your current hiring numbers to project recruiter hours saved, vacancy cost recovery, and total monthly impact.
            </p>
            <div className="roi-input-grid">
              <label>
                Monthly hires
                <input
                  type="number"
                  name="monthlyHires"
                  min="1"
                  max="150"
                  value={roiInputs.monthlyHires}
                  onChange={handleRoiInputChange}
                />
              </label>
              <label>
                Average annual CTC (INR)
                <input
                  type="number"
                  name="avgSalary"
                  min="300000"
                  step="50000"
                  value={roiInputs.avgSalary}
                  onChange={handleRoiInputChange}
                />
              </label>
              <label>
                Recruiter hours per role
                <input
                  type="number"
                  name="recruiterHoursPerRole"
                  min="1"
                  max="80"
                  value={roiInputs.recruiterHoursPerRole}
                  onChange={handleRoiInputChange}
                />
              </label>
            </div>
          </div>

          <div className="roi-results-card">
            <article>
              <span>Recruiter hours saved / month</span>
              <strong>{Math.round(roiEstimate.screeningHoursSaved)}h</strong>
            </article>
            <article>
              <span>Screening cost saved / month</span>
              <strong>{inrFormatter.format(Math.round(roiEstimate.screeningCostSaved))}</strong>
            </article>
            <article>
              <span>Faster fill time / role</span>
              <strong>{roiEstimate.daysSavedPerRole.toFixed(1)} days</strong>
            </article>
            <article>
              <span>Vacancy value recovered / month</span>
              <strong>{inrFormatter.format(Math.round(roiEstimate.vacancyValueRecovered))}</strong>
            </article>
            <article className="roi-highlight">
              <span>Total estimated monthly impact</span>
              <strong>{inrFormatter.format(Math.round(roiEstimate.monthlyImpact))}</strong>
            </article>
          </div>
        </div>
      </section>

      <section className="testimonials-section animate-on-scroll">
        <div className="container">
          <div className="testimonials-grid">
            <article className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  <img src="https://images.pexels.com/photos/3400573/pexels-photo-3400573.jpeg?auto=compress&cs=tinysrgb&w=320&h=320&dpr=2" alt="Nikhil Kapoor" onError={(e) => { e.currentTarget.src = '/avatar-fallback.svg' }} />
                </div>
                <div className="testimonial-info">
                  <h4>Nikhil Kapoor</h4>
                  <p>Talent Head, EdTech Group</p>
                </div>
                <div className="testimonial-rating">
                  {Array.from({ length: 5 }).map((_, i) => <Icon key={`e1-${i}`} name="star" className="rating-star" />)}
                </div>
              </div>
              <p className="testimonial-quote">
                "Before Tallento, screening 200+ resumes took us days. Now we get AI-ranked, verified candidates and shortlist in under an hour."
              </p>
            </article>

            <article className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  <img src="https://images.pexels.com/photos/33703816/pexels-photo-33703816.jpeg?auto=compress&cs=tinysrgb&w=320&h=320&dpr=2" alt="Sonal Mehra" onError={(e) => { e.currentTarget.src = '/avatar-fallback.svg' }} />
                </div>
                <div className="testimonial-info">
                  <h4>Sonal Mehra</h4>
                  <p>Recruitment Lead, Coaching Network</p>
                </div>
                <div className="testimonial-rating">
                  {Array.from({ length: 5 }).map((_, i) => <Icon key={`e2-${i}`} name="star" className="rating-star" />)}
                </div>
              </div>
              <p className="testimonial-quote">
                "Candidate quality improved immediately. Our interview conversion jumped because AI matching removed low-fit applications from day one."
              </p>
            </article>

            <article className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  <img src="https://images.pexels.com/photos/2726111/pexels-photo-2726111.jpeg?auto=compress&cs=tinysrgb&w=320&h=320&dpr=2" alt="Arvind Iyer" onError={(e) => { e.currentTarget.src = '/avatar-fallback.svg' }} />
                </div>
                <div className="testimonial-info">
                  <h4>Arvind Iyer</h4>
                  <p>VP HR, Multi-city School Group</p>
                </div>
                <div className="testimonial-rating">
                  {Array.from({ length: 5 }).map((_, i) => <Icon key={`e3-${i}`} name="star" className="rating-star" />)}
                </div>
              </div>
              <p className="testimonial-quote">
                "We moved from reactive hiring to a predictable talent pipeline. Repeat hiring is now faster with dashboards and analytics in one place."
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="demo-quick-section animate-on-scroll" id="quick-demo">
        <div className="container demo-quick-grid demo-quick-single">
          <form className="demo-quick-form" onSubmit={handleDemoFormSubmit}>
            <div className="demo-form-head">
              <p className="demo-kicker">1-CLICK SHORT DEMO</p>
              <h2>Share three details and get a hiring walkthrough.</h2>
              <p>
                We will show your team how to move from raw applications to interview-ready candidates using your current role mix.
              </p>
            </div>
            <label>
              Full name
              <input
                type="text"
                name="fullName"
                required
                placeholder="Your name"
                value={demoForm.fullName}
                onChange={handleDemoFormChange}
              />
            </label>
            <label>
              Work email
              <input
                type="email"
                name="workEmail"
                required
                placeholder="you@company.com"
                value={demoForm.workEmail}
                onChange={handleDemoFormChange}
              />
            </label>
            <label>
              Monthly hiring volume
              <select name="hiringVolume" value={demoForm.hiringVolume} onChange={handleDemoFormChange}>
                <option value="1-5">1 to 5 roles</option>
                <option value="6-20">6 to 20 roles</option>
                <option value="20+">20+ roles</option>
              </select>
            </label>
            <button type="submit" className="btn-primary">
              <Icon name="monitor" className="inline-icon" /> Get Hiring Walkthrough
            </button>
            {demoFormSubmitted && (
              <p className="demo-success">
                Thanks! Our team will contact you shortly.
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="footer-cta animate-on-scroll" id="career">
        <div className="container">
          <h2>Build your hiring engine with Tallento.</h2>
          <p>Want to hire? Post a free job and move from shortlist to hire in days.</p>
          <button
            type="button"
            className="btn-primary"
            onClick={handlePrimaryAction}
          >
            <Icon name="rocket" className="inline-icon" /> Start Hiring Faster
          </button>
        </div>
      </section>

      <footer className="site-footer animate-on-scroll">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <img src="/logo.webp" alt="Tallento.ai logo" />
            </div>
            <div className="footer-text">
              <p className="footer-description">
                Tallento.ai helps employers hire teaching, operations, healthcare, and IT talent with AI screening,
                verified profiles, and recruiter-first hiring workflows.
              </p>
              <p className="footer-copyright">
                All rights reserved © {new Date().getFullYear()} FPS JOB PRIVATE LIMITED
              </p>
            </div>
          </div>
        </div>
      </footer>

      <div className={`sticky-cta-bar ${showStickyCta ? 'is-visible' : ''}`}>
        <div className="container sticky-cta-inner">
          <p>Need qualified candidates this week?</p>
          <div className="sticky-cta-actions">
            <button type="button" className="btn-primary" onClick={handlePostJob}>
              <Icon name="briefcase" className="inline-icon" /> Post a Free Job
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
