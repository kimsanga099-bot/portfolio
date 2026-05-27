import { useState, useEffect, useRef } from 'react'
import wave from './assets/images/wave.png'
import wave2 from './assets/images/wave2.png'
import wave3 from './assets/images/wave3.png'
import wave4 from './assets/images/wave4.png'
import wave5 from './assets/images/wave5.png'
import KakaoQR from "./assets/images/kakaoqr.jpg";
import './App.css'
import bannerdesign1 from './assets/images/bannerdesign1.gif'
import bannerdesign2 from './assets/images/bannerdesign2.gif'
import bannerdesign3 from './assets/images/bannerdesign3.gif'
import profile from './assets/images/profile.png'

function App() {
  const projects = [
  {
  image: bannerdesign1,

  title: 'Personal Portfolio Website',

  desc:
    '오늘의집 브랜드 감성을 담은 프로모션 배너 디자인 프로젝트입니다.',

  desc2:
    '강한 타이포그래피와 시각적 흐름을 중심으로 세일 이벤트의 주목도를 높이도록 구성했습니다.',

  tag1: 'PROMOTION',
  tag2: 'TYPOGRAPHY',
  tag3: 'VISUAL',
},

  {
    image: bannerdesign2,

    title: 'Shopping Promotion',

    desc:
      '세일 이벤트 중심의 프로모션 랜딩 페이지입니다.',

    desc2:
      '강한 비주얼과 타이포그래피 중심으로 디자인했습니다.',

    tag1: 'EVENT',
    tag2: 'UI/UX',
    tag3: 'BRANDING',
  },

  {
    image: bannerdesign3,

    title: 'Cafe Branding',

    desc:
      '브랜드 무드를 담은 감성 중심 웹 디자인 프로젝트입니다.',

    desc2:
      '컬러와 여백 중심 레이아웃으로 분위기를 강조했습니다.',

    tag1: 'CAFE',
    tag2: 'VISUAL',
    tag3: 'WEB',
  },
]

  const [openMenu, setOpenMenu] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [scrollOpacity, setScrollOpacity] = useState(1)
  const [scrollY, setScrollY] = useState(0)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  
  // 프로필 순차 애니메이션을 위한 스크롤 비율 상태 (0 ~ 1)
  const [profileScrollRatio, setProfileScrollRatio] = useState(0)

  const sectionsRef = useRef([])

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30
      const y = (e.clientY / window.innerHeight - 0.5) * 30
      setMousePosition({ x, y })
    }
    window.addEventListener('mousemove', handleMouseMove)

    const handleScroll = () => {
      const projectsSection = document.getElementById('webdesign')
      const profileSection = document.getElementById('profile')
      const currentScroll = window.scrollY
      setScrollY(currentScroll)

      // Header Opacity 로직
      if (projectsSection) {
        const triggerPoint = projectsSection.offsetTop - 200
        let opacity = 1
        if (currentScroll > 0) {
          opacity = 1 - currentScroll / triggerPoint
        }
        setScrollOpacity(Math.max(opacity, 0))
      }

      // 프로필 섹션 스크롤 비율 계산 (Sticky 공간 안에서 얼만큼 스크롤 되었는지)
      if (profileSection) {
        const rect = profileSection.getBoundingClientRect()
        const sectionTop = profileSection.offsetTop
        // CSS에서 늘려준 전체 높이 (sticky가 작동하는 총 범위)
        const totalHeight = profileSection.offsetHeight 
        const stickyHeight = window.innerHeight // 화면 크기

        // 프로필 섹션이 화면 상단에 닿은 시점부터 고정이 풀리기 직전까지의 거리
        const scrollableDistance = totalHeight - stickyHeight
        const scrolledInSection = currentScroll - sectionTop

        if (scrolledInSection >= 0 && scrolledInSection <= scrollableDistance) {
          const ratio = Math.min(
            scrolledInSection / (scrollableDistance * 0.45),
            1
          )
          setProfileScrollRatio(ratio)
        } else if (scrolledInSection < 0) {
          setProfileScrollRatio(0)
        } else {
          setProfileScrollRatio(1)
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const handleActiveSection = () => {
      const sections = ['main', 'webdesign', 'motion', 'publishing', 'profile', 'contact']
      const scrollPosition = window.scrollY + window.innerHeight / 3

      sections.forEach((sectionId) => {
        const section = document.getElementById(sectionId)
        if (!section) return

        const sectionTop = section.offsetTop
        const sectionHeight = section.offsetHeight

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId)
        }
      })
    }

    window.addEventListener('scroll', handleActiveSection)
    handleActiveSection()
    return () => window.removeEventListener('scroll', handleActiveSection)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show')
          } else {
            entry.target.classList.remove('show')
          }
        })
      },
      { threshold: 0.15 }
    )

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    const revealElements = document.querySelectorAll('.reveal, .fade-up')
    revealElements.forEach((el) => {
      // 프로필 섹션 내부의 순차 요소들은 IntersectionObserver에서 제외 (스크롤로 직접 제어하므로)
      if (!el.closest('#profile')) {
        observer.observe(el)
      }
    })

    return () => {
      sectionsRef.current.forEach((section) => {
        if (section) observer.unobserve(section)
      })
    }
  }, [])

  // 네비게이션 이동 함수들
  const scrollToWebDesign = () => {
    const section = document.getElementById('webdesign')
    if (section) window.scrollTo({ top: section.offsetTop, behavior: 'smooth' })
    setOpenMenu(false)
  }

  const scrollToMotion = () => {
    const section = document.getElementById('motion')
    if (section) window.scrollTo({ top: section.offsetTop - 30, behavior: 'smooth' })
    setOpenMenu(false)
  }

  const scrollToPublishing = () => {
    const section = document.getElementById('publishing')
    if (section) window.scrollTo({ top: section.offsetTop - 30, behavior: 'smooth' })
    setOpenMenu(false)
  }

  const scrollToProfile = () => {
    const section = document.getElementById('profile')
    if (section) window.scrollTo({ top: section.offsetTop, behavior: 'smooth' })
    setOpenMenu(false)
  }

  const scrollToContact = () => {
    const section = document.getElementById('contact')
    if (section) window.scrollTo({ top: section.offsetTop, behavior: 'smooth' })
    setOpenMenu(false)
  }

  const nextSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1))
      setIsAnimating(false)
    }, 290)
  }

  const prevSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1))
      setIsAnimating(false)
    }, 290)
  }

  // 스크롤 비율(0 ~ 1)에 따라 각 단계별 클래스명 매핑 계산
  // 0.0 ~ 0.2: 빈 화면 / 0.2 ~ 0.5: 사진 등장 / 0.5 ~ 0.8: 이름 등장 / 0.8 ~ 1.0: 정보 등장
  const getStepClass = (step) => {
    if (step === 1 && profileScrollRatio >= 0.0) return 'step-visible'
    if (step === 2 && profileScrollRatio >= 0.38) return 'step-visible'
    if (step === 3 && profileScrollRatio >= 0.92) return 'step-visible'
    return 'step-hidden'
  }

  return (
    <>
      <header className={`header ${scrollOpacity < 0.99 ? 'header-scrolled' : ''}`}>
        <nav className="nav">
          <div className="project-wrap">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                setOpenMenu(!openMenu)
              }}
              className={
                activeSection !== 'main' &&
                (activeSection === 'webdesign' || activeSection === 'motion' || activeSection === 'publishing')
                  ? 'active-link'
                  : ''
              }
            >
              Projects
            </a>
            {openMenu && (
              <div className="project-menu">
                <div className="menu-item" onClick={scrollToWebDesign}>
                  <div>
                    <h3>Web Design</h3>
                    <p>웹 디자인 & UI/UX 작업</p>
                  </div>
                  <span>→</span>
                </div>
                <div className="menu-item" onClick={scrollToMotion}>
                  <div>
                    <h3>Motion</h3>
                    <p>영상 편집 & 모션 그래픽</p>
                  </div>
                  <span>→</span>
                </div>
                <div className="menu-item" onClick={scrollToPublishing}>
                  <div>
                    <h3>Publishing</h3>
                    <p>웹 퍼블리싱 & 홈페이지 제작</p>
                  </div>
                  <span>→</span>
                </div>
              </div>
            )}
          </div>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              scrollToProfile()
            }}
            className={activeSection === 'profile' ? 'active-link' : ''}
          >
            Profile
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              scrollToContact()
            }}
            className={activeSection === 'contact' ? 'active-link' : ''}
          >
            Contact
          </a>
        </nav>
      </header>

      <main className="main" id="main">
        <div className="wave2-left"></div>
        <div className="wave2-right"></div>
        <img
          src={wave}
          alt=""
          className="wave"
          style={{
            transform: `translateY(-50%) translate(${mousePosition.x}px, ${mousePosition.y + scrollY * 0.08}px)`,
          }}
        />
        <div className="content">
          <h2 className="title">SANG A</h2>
          <div className="line"></div>
          <p className="sub">Creative Web Portfolio<br />Music & Visual</p>
          <button className="btn">Explore →</button>
        </div>
      </main>

      {/* 웹디자인 */}
      <section
        className="projects"
        id="webdesign"
        style={{
          backgroundImage: `url(${wave2})`,
          backgroundPosition: 'center 30%',
          backgroundSize: '100%',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="projects-inner fade-up" ref={(el) => (sectionsRef.current[0] = el)}>
          <div className="project-visual">
            <div className="card-stack">
              {projects.map((project, index) => {
                let position = (index - currentIndex + projects.length) % projects.length
                return (
                  <div
                    key={index}
                    className={`stack-card card-${position} ${isAnimating && position === 0 ? 'card-exit' : ''}`}
                  >
                    <img src={project.image} alt="" className="project-image" />
                  </div>
                )
              })}
            </div>
            <button className="slide-btn" onClick={nextSlide}>
              <span className="thin-arrow"></span>
            </button>
          </div>
          <div className="project-info">
            <div className="small-title">
              <span className="title-number">01</span>
              <span className="title-text">Web Design</span>
            </div>
            <p className="mini-desc">
              제품의 특징과 분위기를 효과적으로 전달할 수 있도록 <br />
              레이아웃과 시각적 흐름을 중심으로 디자인했습니다.
            </p>
            <div className="project-content">
              <span className="project-number">01</span>
              <h2 className="project-title">
                {projects[currentIndex].title}
              </h2>
              <div className="project-tags">
                <span>{projects[currentIndex].tag1}</span>
                <span>{projects[currentIndex].tag2}</span>
                <span>{projects[currentIndex].tag3}</span>
              </div>
              <p className="project-desc">
                {projects[currentIndex].desc}

                <br /><br />

                {projects[currentIndex].desc2}
              </p>
              <button className="view-btn">
                <span>View Project</span>
                <span className="view-arrow">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 영상 */}
      <section
        className="projects"
        id="motion"
        style={{
          backgroundImage: `url(${wave3})`,
          backgroundPosition: 'center 30%',
          backgroundSize: '100%',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div
          className="projects-inner reverse fade-up"
          ref={(el) => (sectionsRef.current[2] = el)}
        >
          <div className="project-visual">
            <div className="card-stack reverse-stack">
              {projects.map((project, index) => {
                let position = (index - currentIndex + projects.length) % projects.length
                return (
                  <div
                    key={index}
                    className={`stack-card card-${position} ${isAnimating && position === 0 ? 'card-exit' : ''}`}
                  >
                    <img src={project.image} alt="" className="project-image" />
                  </div>
                )
              })}
            </div>
            <button className="slide-btn" onClick={nextSlide}>
              <span className="thin-arrow"></span>
            </button>
          </div>
          <div className="project-info">
            <div className="small-title">
              <span className="title-number">02</span>
              <span className="title-text">Motion / Video</span>
            </div>
            <p className="mini-desc">
              움직임과 리듬을 시각적으로 풀어내며 <br />
              감각적인 영상 콘텐츠를 제작했습니다.
            </p>
            <div className="project-content">
              <span className="project-number">02</span>
              <h2 className="project-title">Visual Motion<br />Project</h2>
              <div className="project-tags">
                <span>MOTION GRAPHIC</span>
                <span>VIDEO EDITING</span>
                <span>VISUAL</span>
              </div>
              <p className="project-desc">
                사운드와 비주얼의 흐름을 연결하며 감각적인 모션 콘텐츠를 제작했습니다.<br /><br />
                리듬감 있는 편집과 디테일한 연출을 통해 몰입감 있는 영상 경험을 구현했습니다.
              </p>
              <button className="view-btn">
                <span>View Project</span>
                <span className="view-arrow">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 퍼블리싱 */}
      <section
        className="projects"
        id="publishing"
        style={{
          backgroundImage: `url(${wave4})`,
          backgroundPosition: 'center 30%',
          backgroundSize: '100%',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div
          className="projects-inner fade-up"
          ref={(el) => (sectionsRef.current[3] = el)}
        >
          <div className="project-visual">
            <div className="card-stack">
              {projects.map((project, index) => {
                let position = (currentIndex - index + projects.length) % projects.length
                return (
                  <div key={index} className={`stack-card card-${position}`}>
                    <img src={project.image} alt="" className="project-image" />
                  </div>
                )
              })}
            </div>
            <button className="slide-btn" onClick={prevSlide}>
              <span className="thin-arrow"></span>
            </button>
          </div>
          <div className="project-info">
            <div className="small-title">
              <span className="title-number">03</span>
              <span className="title-text">Publishing</span>
            </div>
            <p className="mini-desc">
              제품의 특징과 분위기를 효과적으로 전달할 수 있도록 <br />
              레이아웃과 시각적 흐름을 중심으로 디자인했습니다.
            </p>
            <div className="project-content">
              <span className="project-number">03</span>
              <h2 className="project-title">Personal Portfolio<br />Website</h2>
              <div className="project-tags">
                <span>WEB DESIGN</span>
                <span>UI/UX</span>
                <span>PERSONAL</span>
              </div>
              <p className="project-desc">
                브랜드와 감성을 연결하는 인터랙티브 포트폴리오 프로젝트입니다.<br /><br />
                사용자 경험을 중심으로 직관적인 인터페이스와 감각적인 비주얼 흐름을 구현했습니다.
              </p>
              <button className="view-btn">
                <span>View Project</span>
                <span className="view-arrow">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 프로필 (Sticky 및 가상 스크롤 영역 구축) */}
      <section
        className="profile"
        id="profile"
        style={{
          backgroundImage: `url(${wave5})`,
          backgroundPosition: 'center 10%',
          backgroundSize: '100%',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* 실제 고정되어 애니메이션이 일어나는 컨테이너 */}
        <div className="profile-sticky-container">
          <div className="projects-inner profile-layout">
            
            {/* 1단계: 왼쪽 비주얼 (사진) */}
            <div
              className={`profile-visual scroll-step ${getStepClass(1)}`}
              style={{
                transform: `
                  translateX(${profileScrollRatio * -320 + 300}px)
                  translateY(${profileScrollRatio * -40}px)
                  scale(${1.18 - profileScrollRatio * 0.28})
                `
              }}
            >
              <div className="profile-image-wrap">
                <img src={profile} alt="" className="profile-image" />
              </div>
            </div>

            {/* 오른쪽 정보 */}
            <div className="profile-info">
              {/* 2단계: 이름 및 설명 */}
              <div
                className={`scroll-step ${getStepClass(2)}`}
              >
                <h2 className="profile-name">KIM SANG A</h2>
                <div className="profile-line"></div>
                <p className="profile-text">
                  사용자 경험을 중심으로<br />디자인과 디지털 콘텐츠를 만듭니다.
                </p>
                <div className="profile-tags">
                  <span>WEB DESIGN</span>
                  <span>MOTION</span>
                  <span>PUBLISHING</span>
                </div>
                <div className="profile-detail">
                  <span>1995.12.18</span>
                  <span className="dot">|</span>
                  <span>서울 광문고등학교 졸업</span>
                </div>
              </div>

              {/* 3단계: 경력 사항 정보 */}
              <div className={`experience-wrap scroll-step ${getStepClass(3)}`}>
                <h3 className="experience-title">EXPERIENCE</h3>
                <div className="experience-item active-exp">
                  <div className="timeline-dot"></div>
                  <div className="experience-content">
                    <span className="experience-date">2025.12 - 2026.5</span>
                    <h4>엠비씨(MBC)아카데미</h4>
                    <p>생성형 AI 활용 웹 퍼블리셔 과정 수료</p>
                  </div>
                </div>
                <div className="experience-item active-exp">
                  <div className="timeline-dot"></div>
                  <div className="experience-content">
                    <span className="experience-date">2024.04 - 2025.5</span>
                    <h4>디지털 콘텐츠 디자인</h4>
                    <p>UI/UX · 웹디자인 실무</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 콘텍트 */}
      <section
        className="contact"
        id="contact"
        style={{
          backgroundImage: `url(${wave2})`,
          backgroundPosition: 'center 30%',
          backgroundSize: '100%',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="contact-inner fade-up" ref={(el) => (sectionsRef.current[4] = el)}>
          <h2 className="contact-title">Contact</h2>
          <div className="contact-line"></div>
          <div className="contact-list">
            <div
              className="contact-item email-item"
              onClick={() => navigator.clipboard.writeText("kimsanga099@gmail.com")}
            >
              <div className="contact-icon">✉</div>

              <div className="contact-text-wrap">
                <h3>E-MAIL</h3>
                <p>kimsanga099@gmail.com</p>
              </div>
                <div className="email-hover">
                  CLICK TO COPY
                </div>
              </div>
            <div className="contact-item phone-item">
              <div className="contact-icon">☎</div>

              <div className="contact-text-wrap">
                <h3>PHONE</h3>
                <p>010 3380 2328</p>
              </div>

              <div className="kakao-qr">
                <img src={KakaoQR} alt="카카오톡 QR" />
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">◎</div>
              <div className="contact-text-wrap">
                <h3>INSTAGRAM</h3>
                <p>@sang_a</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <button
        className="top-btn"
        onClick={() => {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      >
        ︿
      </button>
    </>
  )
}

export default App