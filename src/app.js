import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createApp() {
  // Inject HTML
  document.getElementById('app').innerHTML = getHTML();
  
  // Init all modules
  initNavbar();
  init3DHeroScene();
  initParticleBackground();
  initScrollAnimations();
  initCounters();
  initTestimonialSlider();
  initMobileMenu();
  initSmoothScroll();
  init3DCardsHover();
  initFloatingCTA();
  initPopup();
  
  // Hash routing check on load
  handleHashRouting();
  window.addEventListener('hashchange', handleHashRouting);
}

// ─── HTML Template ───────────────────────────────────────────────────────────
function getHTML() {
  return `
    <!-- Navbar -->
    <nav id="navbar" class="navbar" role="navigation" aria-label="Main Navigation">
      <div class="nav-container">
        <a href="#home" class="nav-logo" id="nav-logo-link" aria-label="Sai Raja Motor Driving School Home">
          <img src="/logo.png" alt="Sai Raja Motor Driving School Logo" class="logo-img" />
          <div class="logo-text">
            <span class="logo-name">Sai Raja</span>
            <span class="logo-sub">Motor Driving School</span>
          </div>
        </a>
        <ul class="nav-links" id="nav-links" role="list">
          <li><a href="#home" id="nav-home">Home</a></li>
          <li><a href="#courses" id="nav-courses">Courses</a></li>
          <li><a href="#about" id="nav-about">About</a></li>
          <li><a href="#why-us" id="nav-why">Why Us</a></li>
          <li><a href="#testimonials" id="nav-testimonials">Reviews</a></li>
          <li><a href="#blog" id="nav-blog">Blog</a></li>
          <li><a href="#contact" id="nav-contact">Contact</a></li>
        </ul>
        <a href="tel:09000322570" class="nav-cta" id="nav-cta-button" aria-label="Call Sai Raja Driving School" style="display: inline-flex; align-items: center; gap: 6px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> 09000 32 2570
        </a>
        <button class="hamburger" id="hamburger-btn" aria-label="Toggle mobile menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>

    <!-- Hero Section -->
    <section id="home" class="hero-video-section" aria-label="Hero Section">
      <div class="hero-video-container">
        <video autoplay muted loop playsinline class="hero-video" preload="auto">
          <source src="/hero_bg.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div class="hero-video-overlay"></div>
        <div class="hero-video-watermark" aria-hidden="true">
          <img src="/logo.png" alt="Sai Raja Motor Driving School Logo" class="watermark-img" />
          <span class="watermark-text">Sai Raja</span>
        </div>
      </div>
      
      <div class="hero-video-content">
        <div class="hero-badge" id="hero-badge" style="display: inline-flex; align-items: center; gap: 6px;">
          <span class="badge-dot"></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 1.1em; height: 1.1em; color: var(--gold);"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34M12 2a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8a6 6 0 0 1 6-6z"/></svg> Hyderabad's #1 Rated Driving School · Bandlaguda Jagir
        </div>
        <h1 class="hero-title" id="hero-title">
          <span class="title-line stroke">LEARN. DRIVE.</span>
          <span class="title-line gradient-text">CONQUER.</span>
        </h1>
        <p class="hero-description" id="hero-desc">
          Sai Raja Motor Driving School — where beginners become confident drivers. Expert instructors, flexible timings, and pick & drop service across Hyderabad.
        </p>
        <div class="hero-buttons" id="hero-buttons">
          <a href="#book" class="btn-primary" id="hero-enroll-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> Call Now — Free Demo
            <div class="btn-shine"></div>
          </a>
          <a href="https://wa.me/919000322570?text=Hi%20Sai%20Raja%20Driving%20School!%20Let's%20talk%20about%20the%20driving%20classes." target="_blank" class="btn-secondary" id="hero-whatsapp-btn" style="color: #25D366; border-color: #25D366; display: inline-flex; align-items: center; gap: 6px;">
            <svg viewBox="0 0 24 24" fill="currentColor" class="icon-svg"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.729-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.381 9.805-9.782.001-2.592-1.01-5.031-2.846-6.87C16.39 2.116 13.949.974 11.378.974c-5.412 0-9.816 4.397-9.82 9.799-.001 1.73.456 3.418 1.32 4.925l-.995 3.636 3.73-.978zm11.587-6.825c-.299-.149-1.778-.877-2.052-.976-.275-.1-.475-.149-.675.15-.199.3-.773.976-.948 1.175-.175.199-.35.224-.65.075-1.127-.566-1.929-1.009-2.684-2.309-.199-.344-.199-.594-.05-.744.135-.135.299-.349.45-.524.15-.175.199-.299.299-.499.1-.2.05-.375-.025-.524-.075-.15-.675-1.625-.925-2.225-.244-.589-.493-.51-.675-.519-.175-.009-.375-.01-.575-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.117 3.232 5.13 4.537.717.31 1.277.494 1.714.633.721.23 1.377.198 1.896.121.579-.085 1.778-.726 2.027-1.427.249-.7.249-1.3.175-1.427-.075-.125-.275-.199-.575-.349z"/></svg> WhatsApp Us
          </a>
        </div>
        <div class="hero-stats" id="hero-stats">
          <div class="stat-item">
            <span class="stat-number" data-target="1500">0</span><span>+</span>
            <span class="stat-label">Happy Students</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-number" data-target="15">0</span><span>+</span>
            <span class="stat-label">Years in Service</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-number" data-target="500">0</span><span>+</span>
            <span class="stat-label">Google Reviews</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-number" data-target="5">0</span><span style="font-size: 24px; font-weight: 800; background: var(--gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; display: inline-flex; align-items: center; gap: 2px;">
              <svg viewBox="0 0 24 24" class="star-icon-svg" style="width: 20px; height: 20px; fill: var(--gold); vertical-align: middle;"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            </span>
            <span class="stat-label">Rating</span>
          </div>
        </div>
      </div>

      <div class="scroll-indicator" id="scroll-indicator" aria-hidden="true">
        <div class="scroll-mouse">
          <div class="scroll-wheel"></div>
        </div>
        <span>Scroll to Explore</span>
      </div>
    </section>

    <!-- Road Divider -->
    <div class="road-divider" aria-hidden="true">
      <div class="road-line"></div>
      <div class="road-dashes">
        <div class="dash"></div><div class="dash"></div><div class="dash"></div>
        <div class="dash"></div><div class="dash"></div><div class="dash"></div>
      </div>
      <div class="road-line"></div>
    </div>

    <!-- Courses Section -->
    <section id="courses" class="courses-section" aria-label="Driving Courses">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">What We Offer</span>
          <h2 class="section-title">Our Training <span class="gradient-text">Courses</span></h2>
          <p class="section-desc">Expert-led courses for all skill levels. Interactive 3D hover cards.</p>
        </div>

        <div class="courses-grid" id="courses-grid">
          <article class="course-card card-3d" id="course-four-wheeler" itemscope itemtype="https://schema.org/Course">
            <div class="card-inner">
              <div class="card-front">
                <div class="course-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2M7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM2 14h20M5.5 10h12.3"/></svg></div>
                <div class="course-badge popular">Most Popular</div>
                <h3 itemprop="name">Four Wheeler Training</h3>
                <p itemprop="description">Complete car driving lessons from basics to road confidence. Manual & Automatic transmission classes.</p>
                <div class="course-features">
                  <span>✓ Clutch, Gear & Accel control</span>
                  <span>✓ Parking & Reverse skills</span>
                  <span>✓ Dual-Control Safety Cars</span>
                  <span>✓ License test guidance</span>
                </div>
                <a href="tel:09000322570" class="course-btn" id="enroll-four-wheeler">Book Course <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="margin-left: 6px; width: 0.9em; height: 0.9em;"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></a>
              </div>
            </div>
          </article>

          <article class="course-card card-3d" id="course-two-wheeler" itemscope itemtype="https://schema.org/Course">
            <div class="card-inner">
              <div class="card-front">
                <div class="course-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="M10 18h4M12 18V8M19 18l-4-8H9l-4 8M12 8l-2-3h5M16 10l-1.5-3M8 10H5l-1-2"/></svg></div>
                <h3 itemprop="name">Two Wheeler Training</h3>
                <p itemprop="description">Master bike & scooter riding safely. Balanced lessons and city road navigation practice.</p>
                <div class="course-features">
                  <span>✓ Balance & clutch basics</span>
                  <span>✓ Traffic lane discipline</span>
                  <span>✓ Lady trainers available</span>
                  <span>✓ License test preparation</span>
                </div>
                <a href="tel:09000322570" class="course-btn" id="enroll-two-wheeler">Book Course <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="margin-left: 6px; width: 0.9em; height: 0.9em;"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></a>
              </div>
            </div>
          </article>

          <article class="course-card card-3d" id="course-refresher" itemscope itemtype="https://schema.org/Course">
            <div class="card-inner">
              <div class="card-front">
                <div class="course-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l.73-.73"/></svg></div>
                <h3 itemprop="name">Refresher Course</h3>
                <p itemprop="description">Already have a license but feeling rusty? Get your road confidence back fast with custom lessons.</p>
                <div class="course-features">
                  <span>✓ Road anxiety recovery</span>
                  <span>✓ Busy intersection training</span>
                  <span>✓ Defensive driving tips</span>
                  <span>✓ Practice on your own car</span>
                </div>
                <a href="tel:09000322570" class="course-btn" id="enroll-refresher">Book Course <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="margin-left: 6px; width: 0.9em; height: 0.9em;"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></a>
              </div>
            </div>
          </article>

          <article class="course-card card-3d" id="course-highway" itemscope itemtype="https://schema.org/Course">
            <div class="card-inner">
              <div class="card-front">
                <div class="course-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M4 22L10 2M20 22L14 2M12 2v20M12 7h0M12 12h0M12 17h0"/></svg></div>
                <h3 itemprop="name">Advanced Highway Training</h3>
                <p itemprop="description">Take your driving skills to the next level with high-speed road lane control and highway safety rules.</p>
                <div class="course-features">
                  <span>✓ Lane shifting at speed</span>
                  <span>✓ Overtaking guidelines</span>
                  <span>✓ Toll plaza navigation</span>
                  <span>✓ ORR / Highway driving</span>
                </div>
                <a href="tel:09000322570" class="course-btn" id="enroll-highway">Book Course <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="margin-left: 6px; width: 0.9em; height: 0.9em;"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></a>
              </div>
            </div>
          </article>

          <article class="course-card card-3d card-rto" id="course-rto" itemscope itemtype="https://schema.org/GovernmentService">
            <div class="card-inner">
              <div class="card-front">
                <div class="course-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg></div>
                <div class="course-badge rto-badge">Free Support</div>
                <h3 itemprop="name">License & RTO Support</h3>
                <p itemprop="description">Full slot booking guidance, learner's license application, documentation, and driving test preparation.</p>
                <div class="course-features">
                  <span>✓ LL Slot Booking</span>
                  <span>✓ DL Test Track training</span>
                  <span>✓ Document validation</span>
                  <span>✓ First-attempt pass guarantee</span>
                </div>
                <a href="tel:09000322570" class="course-btn" id="enroll-rto">Get Support <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="margin-left: 6px; width: 0.9em; height: 0.9em;"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="about-section" aria-label="About Sai Raja Driving School">
      <div class="container">
        <div class="about-grid">
          <div class="about-visual" id="about-visual">
            <div class="about-image-wrap">
              <img src="/driving_hero.png" alt="Sai Raja Motor Driving School Training" class="about-img" loading="lazy" />
              <div class="about-img-overlay"></div>
            </div>
            <div class="about-card-float" id="about-float-card">
              <div class="float-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 28px; height: 28px; color: var(--gold);"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg></div>
              <div class="float-text">
                <strong>15+ Years</strong>
                <span>of Experience</span>
              </div>
            </div>
            <div class="about-card-float float-2" id="about-float-card-2">
              <div class="float-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 28px; height: 28px; color: var(--red);"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
              <div class="float-text">
                <strong>Bandiaguda</strong>
                <span>Telangana 500091</span>
              </div>
            </div>
          </div>

          <div class="about-content" id="about-content">
            <span class="section-tag">Our Story</span>
            <h2 class="section-title">Shaping Safe Drivers <span class="gradient-text">In Hyderabad</span></h2>
            <p>Sai Raja Motor Driving School has been a trusted driving instruction school in Bandlaguda Jagir for over 15 years. We believe driving is a vital life skill that deserves dedicated, patient, and practical instruction from Day 1.</p>
            <p>Our training sessions combine road rules theory with extensive traffic practice on actual Hyderabad roads. Whether you want to master manual shifts, automatic convenience, or two-wheelers, our instructors guide you step-by-step.</p>
            
            <div class="about-highlights">
              <div class="highlight-item" id="highlight-1">
                <div class="highlight-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></div>
                <div>
                  <strong>Certified & Patient Trainers</strong>
                  <p>Experienced instructors who explain controls calmly and clearly</p>
                </div>
              </div>
              <div class="highlight-item" id="highlight-2">
                <div class="highlight-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><rect x="6" y="2" width="12" height="20" rx="4"/><circle cx="12" cy="7" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="17" r="2"/></svg></div>
                <div>
                  <strong>Real Traffic Practice</strong>
                  <p>Day-1 road practice builds genuine confidence quickly</p>
                </div>
              </div>
              <div class="highlight-item" id="highlight-3">
                <div class="highlight-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M16 3H1v13h15V3zM5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM16 9h4l3 3v4h-7V9z"/></svg></div>
                <div>
                  <strong>Pick & Drop Service</strong>
                  <p>Convenient home pickup and drop service for all courses</p>
                </div>
              </div>
            </div>

            <a href="#book" class="btn-primary" id="about-cta-btn">
              <span>Start Your Journey Today</span> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="margin-left: 6px;"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              <div class="btn-shine"></div>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section id="why-us" class="why-section" aria-label="Why Choose Sai Raja Driving School">
      <div class="why-bg-3d" id="why-bg" aria-hidden="true"></div>
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Why Choose Us</span>
          <h2 class="section-title">The Sai Raja <span class="gradient-text">Difference</span></h2>
          <p class="section-desc">We don't just teach driving. We build confident, safe, law-abiding drivers.</p>
        </div>

        <div class="why-grid" id="why-grid">
          <div class="why-card" id="why-1">
            <div class="why-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg why-icon"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h3>Certified Instructors</h3>
            <p>Patient, highly-trained instructors who teach road safety values and defensive driving methods.</p>
          </div>
          <div class="why-card" id="why-2">
            <div class="why-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg why-icon"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2M7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM2 14h20M5.5 10h12.3"/></svg>
            </div>
            <h3>Pick & Drop Service</h3>
            <p>Available for both ladies and gents across Bandlaguda Jagir, Suncity, and surrounding areas.</p>
          </div>
          <div class="why-card" id="why-3">
            <div class="why-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg why-icon"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            </div>
            <h3>License in 25–30 Days</h3>
            <p>Structured training curriculum to get you road-ready and license-ready within a month.</p>
          </div>
          <div class="why-card" id="why-4">
            <div class="why-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg why-icon"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <h3>Open 7 Days, All Day</h3>
            <p>Flexible timings to fit your schedule — early morning to late evening batches available.</p>
          </div>
          <div class="why-card" id="why-5">
            <div class="why-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg why-icon"><path d="M4 22V4c0-.5.2-1 .6-1.4C5 2.2 5.5 2 6 2h12c.5 0 1 .2 1.4.6.4.4.6.9.6 1.4v18M12 22V12h4v10M8 6h2M8 10h2M14 6h2"/></svg>
            </div>
            <h3>RTO Driving Test Support</h3>
            <p>We guide you through documentation slot booking and prepare you to pass the driving test on your first attempt.</p>
          </div>
          <div class="why-card" id="why-6">
            <div class="why-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg why-icon"><path d="M4 22L10 2M20 22L14 2M12 2v20M12 7h0M12 12h0M12 17h0"/></svg>
            </div>
            <h3>Real Road Training</h3>
            <p>Real Hyderabad traffic training from Day 1 helps you conquer road fear and develop perfect reflexes.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Served Areas Section -->
    <section id="areas-served" class="stats-banner" aria-label="Areas We Serve" style="background: var(--dark-3); padding: 50px 0;">
      <div class="container" style="text-align: center;">
        <span class="section-tag" style="margin-bottom: 24px;">Local Coverage</span>
        <h2 class="section-title" style="font-size: 2.2rem; margin-bottom: 20px; display: inline-flex; align-items: center; justify-content: center; gap: 8px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="color: var(--red-light);"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> Areas We Serve
        </h2>
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; max-width: 900px; margin: 0 auto;">
          <span style="background: rgba(255,59,48,0.08); border: 1px solid rgba(255,59,48,0.2); color: var(--red-light); padding: 8px 18px; border-radius: 100px; font-weight: 600; font-size: 0.9rem;">Bandlaguda Jagir</span>
          <span style="background: rgba(255,59,48,0.08); border: 1px solid rgba(255,59,48,0.2); color: var(--red-light); padding: 8px 18px; border-radius: 100px; font-weight: 600; font-size: 0.9rem;">Suncity</span>
          <span style="background: rgba(255,59,48,0.08); border: 1px solid rgba(255,59,48,0.2); color: var(--red-light); padding: 8px 18px; border-radius: 100px; font-weight: 600; font-size: 0.9rem;">Laxmi Nagar Colony</span>
          <span style="background: rgba(255,59,48,0.08); border: 1px solid rgba(255,59,48,0.2); color: var(--red-light); padding: 8px 18px; border-radius: 100px; font-weight: 600; font-size: 0.9rem;">Madhavi Colony</span>
          <span style="background: rgba(255,59,48,0.08); border: 1px solid rgba(255,59,48,0.2); color: var(--red-light); padding: 8px 18px; border-radius: 100px; font-weight: 600; font-size: 0.9rem;">Kismatpur</span>
          <span style="background: rgba(255,59,48,0.08); border: 1px solid rgba(255,59,48,0.2); color: var(--red-light); padding: 8px 18px; border-radius: 100px; font-weight: 600; font-size: 0.9rem;">Piramcheruvu</span>
          <span style="background: rgba(255,59,48,0.08); border: 1px solid rgba(255,59,48,0.2); color: var(--red-light); padding: 8px 18px; border-radius: 100px; font-weight: 600; font-size: 0.9rem;">Hydershakote</span>
          <span style="background: rgba(255,59,48,0.08); border: 1px solid rgba(255,59,48,0.2); color: var(--red-light); padding: 8px 18px; border-radius: 100px; font-weight: 600; font-size: 0.9rem;">Rajendra Nagar</span>
          <span style="background: rgba(255,59,48,0.08); border: 1px solid rgba(255,59,48,0.2); color: var(--red-light); padding: 8px 18px; border-radius: 100px; font-weight: 600; font-size: 0.9rem;">Gandipet</span>
          <span style="background: rgba(255,59,48,0.08); border: 1px solid rgba(255,59,48,0.2); color: var(--red-light); padding: 8px 18px; border-radius: 100px; font-weight: 600; font-size: 0.9rem;">Appa Junction</span>
          <span style="background: rgba(255,59,48,0.08); border: 1px solid rgba(255,59,48,0.2); color: var(--red-light); padding: 8px 18px; border-radius: 100px; font-weight: 600; font-size: 0.9rem;">Langar House</span>
        </div>
      </div>
    </section>

    <!-- Stats Banner Loop -->
    <section class="stats-banner" aria-label="Achievement Statistics">
      <div class="stats-track" id="stats-track">
        <div class="stats-inner">
          <div class="stat-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg> 1500+ Happy Students</div>
          <div class="stat-pill"><svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg> 5★ Google Rated</div>
          <div class="stat-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34M12 2a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8a6 6 0 0 1 6-6z"/></svg> 15+ Years Experience</div>
          <div class="stat-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg> RTO Licensed Support</div>
          <div class="stat-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2M7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM2 14h20M5.5 10h12.3"/></svg> Dual Control Safety</div>
          <div class="stat-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> Bandlaguda Jagir, Hyderabad</div>
          <!-- Duplicate for seamless loop -->
          <div class="stat-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg> 1500+ Happy Students</div>
          <div class="stat-pill"><svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg> 5★ Google Rated</div>
          <div class="stat-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34M12 2a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8a6 6 0 0 1 6-6z"/></svg> 15+ Years Experience</div>
          <div class="stat-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg> RTO Licensed Support</div>
          <div class="stat-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2M7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM2 14h20M5.5 10h12.3"/></svg> Dual Control Safety</div>
          <div class="stat-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> Bandlaguda Jagir, Hyderabad</div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section id="testimonials" class="testimonials-section" aria-label="Student Testimonials">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Student Stories</span>
          <h2 class="section-title">What Our <span class="gradient-text">Students Say</span></h2>
          <p class="section-desc">Real experiences from real people who learned to drive with us.</p>
        </div>

        <div class="testimonials-wrapper" id="testimonials-wrapper">
          <div class="testimonials-track" id="testimonials-track">
            <div class="testimonial-card" id="testimonial-1">
              <div class="testimonial-stars">
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
              <p class="testimonial-text">"Got my license on my first attempt without any hindrance. The driving teachers are very patient and teach all the basics practically. Very smooth experience overall."</p>
              <div class="testimonial-author">
                <div class="author-avatar">AB</div>
                <div class="author-info">
                  <strong>Ankit Bhadola</strong>
                  <span>Google Review</span>
                </div>
              </div>
            </div>
            <div class="testimonial-card" id="testimonial-2">
              <div class="testimonial-stars">
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
              <p class="testimonial-text">"Learned driving within 25 days without any prior driving experience. Driving was made so easy by the well trained tutors. Thank you Sai Raja driving school!"</p>
              <div class="testimonial-author">
                <div class="author-avatar">VG</div>
                <div class="author-info">
                  <strong>Vamshi Gummadi</strong>
                  <span>Google Review</span>
                </div>
              </div>
            </div>
            <div class="testimonial-card" id="testimonial-3">
              <div class="testimonial-stars">
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
              <p class="testimonial-text">"This is the best driving school in Bandlaguda. The instructors are very humble and experienced. Now I'm a perfect driver — all credits go to them. Thank you so much!"</p>
              <div class="testimonial-author">
                <div class="author-avatar">SK</div>
                <div class="author-info">
                  <strong>Sai Kumar Reddy</strong>
                  <span>Local Guide</span>
                </div>
              </div>
            </div>
            <div class="testimonial-card" id="testimonial-4">
              <div class="testimonial-stars">
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
              <p class="testimonial-text">"Had a great driving experience. The instructors did an excellent job teaching me. Very professional and patient through the entire learning process."</p>
              <div class="testimonial-author">
                <div class="author-avatar">MP</div>
                <div class="author-info">
                  <strong>Mihir Pagar</strong>
                  <span>Google Review</span>
                </div>
              </div>
            </div>
            <div class="testimonial-card" id="testimonial-5">
              <div class="testimonial-stars">
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24" class="star-icon-svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
              <p class="testimonial-text">"Very patient teaching. Helps you learn quickly. Definitely recommend learners to pick this school. Very punctual and the instructors are very understanding."</p>
              <div class="testimonial-author">
                <div class="author-avatar">CT</div>
                <div class="author-info">
                  <strong>Chamala Tanmaiyee Reddy</strong>
                  <span>Google Review</span>
                </div>
              </div>
            </div>
          </div>
          <button class="slider-btn prev-btn" id="prev-testimonial" aria-label="Previous testimonial">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 18px; height: 18px;"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button class="slider-btn next-btn" id="next-testimonial" aria-label="Next testimonial">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 18px; height: 18px;"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
          <div class="slider-dots" id="slider-dots" role="tablist">
            <button class="dot active" id="dot-0" role="tab" aria-label="Testimonial 1"></button>
            <button class="dot" id="dot-1" role="tab" aria-label="Testimonial 2"></button>
            <button class="dot" id="dot-2" role="tab" aria-label="Testimonial 3"></button>
            <button class="dot" id="dot-3" role="tab" aria-label="Testimonial 4"></button>
            <button class="dot" id="dot-4" role="tab" aria-label="Testimonial 5"></button>
          </div>
          
          <div style="text-align: center; margin-top: 36px;">
            <a href="https://g.page/r/CfKBOWp84UqQEBM/review" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="display: inline-flex; align-items: center; gap: 8px; border-color: var(--gold); color: var(--gold); padding: 12px 24px; text-decoration: none; border-radius: 50px; font-weight: 600; font-size: 14px; background: rgba(255, 214, 10, 0.05); transition: var(--transition);" id="write-google-review">
              <svg viewBox="0 0 24 24" class="star-icon-svg" style="width: 1.1em; height: 1.1em; fill: currentColor; margin-right: 2px;"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              Write a Google Review
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Blog Section -->
    <section id="blog" class="blog-section" aria-label="Driving School Blogs & Guides">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Learn to Drive</span>
          <h2 class="section-title">Expert Guides & <span class="gradient-text">Blogs</span></h2>
          <p class="section-desc">In-depth tips, traffic rules, and advice to help you pass your RTO test and drive confidently in Hyderabad.</p>
        </div>

        <div class="blog-grid" id="blog-grid">
          <article class="blog-card" onclick="openBlogModal('rto-guide')">
            <div>
              <span class="blog-category">RTO Test Guide</span>
              <h3>How to Pass Your RTO Driving Test in Hyderabad on the First Attempt</h3>
              <p>Failing your RTO driving test can be frustrating. Learn the exact layout of the Kondapur and Bandlaguda test tracks, the parameters RTO officers check, and how to practice the double-8 and H-tracks to pass with flying colors.</p>
            </div>
            <span class="blog-read-more">Read Guide <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 0.9em; height: 0.9em;"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>
          </article>

          <article class="blog-card" onclick="openBlogModal('defensive-driving')">
            <div>
              <span class="blog-category">Defensive Driving</span>
              <h3>Defensive Driving on Hyderabad Roads: Essential Safety Tips for New Drivers</h3>
              <p>Hyderabad's traffic can feel overwhelming for beginners. Master these essential defensive driving skills—including spacing, mirror checks, navigating roundabouts in Suncity, and controlling lane changes—to stay completely safe.</p>
            </div>
            <span class="blog-read-more">Read Guide <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 0.9em; height: 0.9em;"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>
          </article>

          <article class="blog-card" onclick="openBlogModal('transmission-guide')">
            <div>
              <span class="blog-category">Transmission Guide</span>
              <h3>Manual vs. Automatic Cars: Which is Best for Learning in Hyderabad Traffic?</h3>
              <p>Clutch control or automatic convenience? We weigh up the pros and cons of learning in manual vs. automatic cars, analyzing Hyderabad commute patterns, fuel efficiency, RTO licensing rules, and long-term costs.</p>
            </div>
            <span class="blog-read-more">Read Guide <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 0.9em; height: 0.9em;"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>
          </article>
        </div>
      </div>
    </section>

    <!-- Booking Form Section -->
    <section id="book" class="contact-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Get In Touch</span>
          <h2 class="section-title">Book Your <span class="gradient-text">Free Demo</span></h2>
          <p class="section-desc">Call us, WhatsApp us, or fill the form — we'll get back to you within minutes.</p>
        </div>

        <div class="contact-grid">
          <div class="contact-info" id="contact-info">
            <a href="tel:09000322570" class="contact-card" id="contact-phone" style="text-decoration: none; color: inherit;">
              <div class="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div>
              <div class="contact-details">
                <h3>Call Us</h3>
                <span style="color: var(--red-light); font-size: 1.1rem; font-weight: 700;">09000 32 2570</span>
                <span>Click to call direct — Free Demo class</span>
              </div>
            </a>

            <a href="https://wa.me/919000322570?text=Hi%20Sai%20Raja%20Driving%20School!%20Let's%20talk%20about%20the%20driving%20classes." target="_blank" class="contact-card" id="contact-whatsapp" style="text-decoration: none; color: inherit;">
              <div class="contact-icon" style="background: rgba(37,211,102,0.15); border-color: rgba(37,211,102,0.3); display: flex; align-items: center; justify-content: center;"><svg viewBox="0 0 24 24" fill="currentColor" class="icon-svg" style="color: #25D366; width: 28px; height: 28px;"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.729-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.381 9.805-9.782.001-2.592-1.01-5.031-2.846-6.87C16.39 2.116 13.949.974 11.378.974c-5.412 0-9.816 4.397-9.82 9.799-.001 1.73.456 3.418 1.32 4.925l-.995 3.636 3.73-.978zm11.587-6.825c-.299-.149-1.778-.877-2.052-.976-.275-.1-.475-.149-.675.15-.199.3-.773.976-.948 1.175-.175.199-.35.224-.65.075-1.127-.566-1.929-1.009-2.684-2.309-.199-.344-.199-.594-.05-.744.135-.135.299-.349.45-.524.15-.175.199-.299.299-.499.1-.2.05-.375-.025-.524-.075-.15-.675-1.625-.925-2.225-.244-.589-.493-.51-.675-.519-.175-.009-.375-.01-.575-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.117 3.232 5.13 4.537.717.31 1.277.494 1.714.633.721.23 1.377.198 1.896.121.579-.085 1.778-.726 2.027-1.427.249-.7.249-1.3.175-1.427-.075-.125-.275-.199-.575-.349z"/></svg></div>
              <div class="contact-details">
                <h3>WhatsApp</h3>
                <span style="color: #25D366; font-size: 1.1rem; font-weight: 700;">Chat on WhatsApp</span>
                <span>Quick message replies guaranteed</span>
              </div>
            </a>

            <a href="mailto:sairajadrivingschool.hyd@gmail.com" class="contact-card" id="contact-email" style="text-decoration: none; color: inherit;">
              <div class="contact-icon" style="background: rgba(255,59,48,0.12); border-color: rgba(255,59,48,0.25); display: flex; align-items: center; justify-content: center;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 26px; height: 26px; color: var(--red-light);"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </div>
              <div class="contact-details">
                <h3>Email Us</h3>
                <span style="color: var(--red-light); font-size: 0.95rem; font-weight: 700;">sairajadrivingschool.hyd<br/>@gmail.com</span>
                <span>We reply within a few hours</span>
              </div>
            </a>

            <div class="contact-card" id="contact-address">
              <div class="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
              <div class="contact-details">
                <h3>Location Address</h3>
                <address>999V+96V, 1, Hydershakote Village Rd,<br/>Laxmi Nagar Colony, Madhavi Nagar,<br/>Hydershakote, Bandlaguda Jagir, TS 500091</address>
              </div>
            </div>

            <div class="contact-card" id="contact-hours">
              <div class="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
              <div class="contact-details">
                <h3>Training Hours</h3>
                <span>Monday - Sunday · All Day</span>
                <span>6:00 AM – 8:00 PM (Flexible)</span>
              </div>
            </div>
          </div>

          <div class="map-container" id="map-container">
            <div class="map-placeholder" style="background: var(--dark-3); border-color: var(--glass-border); padding: 36px 20px; text-align: left; display: block; min-height: auto;">
              <div id="formContent">
                <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 6px; color: var(--red-light); display: inline-flex; align-items: center; gap: 8px;">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="color: var(--red-light); width: 24px; height: 24px;"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
                  BOOK A FREE DEMO
                </h3>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 20px;">Limited slots available this week. Confirm your spot now!</p>
                
                <div style="margin-bottom: 12px;">
                  <label style="display:block; font-size:0.75rem; text-transform:uppercase; color:var(--text-muted); font-weight:700; margin-bottom:4px;">Your Full Name</label>
                  <input type="text" id="fname" placeholder="e.g. Rahul Kumar" style="width:100%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); color:white; padding:10px 14px; border-radius:6px; font-size:0.95rem; outline:none;" required>
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;">
                  <div>
                    <label style="display:block; font-size:0.75rem; text-transform:uppercase; color:var(--text-muted); font-weight:700; margin-bottom:4px;">Phone Number</label>
                    <input type="tel" id="fphone" placeholder="+91 XXXXX XXXXX" style="width:100%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); color:white; padding:10px 14px; border-radius:6px; font-size:0.95rem; outline:none;" required>
                  </div>
                  <div>
                    <label style="display:block; font-size:0.75rem; text-transform:uppercase; color:var(--text-muted); font-weight:700; margin-bottom:4px;">Course Type</label>
                    <select id="fcourse" style="width:100%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); color:white; padding:10px 14px; border-radius:6px; font-size:0.95rem; outline:none; height:41px;">
                      <option value="" style="background:#12121a;">Select Course</option>
                      <option style="background:#12121a;">Four Wheeler Training</option>
                      <option style="background:#12121a;">Two Wheeler Training</option>
                      <option style="background:#12121a;">Refresher Course</option>
                      <option style="background:#12121a;">Highway Training</option>
                    </select>
                  </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px;">
                  <div>
                    <label style="display:block; font-size:0.75rem; text-transform:uppercase; color:var(--text-muted); font-weight:700; margin-bottom:4px;">Preferred Time</label>
                    <select id="ftime" style="width:100%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); color:white; padding:10px 14px; border-radius:6px; font-size:0.95rem; outline:none; height:41px;">
                      <option value="" style="background:#12121a;">Any Time</option>
                      <option style="background:#12121a;">Morning (6am–10am)</option>
                      <option style="background:#12121a;">Afternoon (10am–3pm)</option>
                      <option style="background:#12121a;">Evening (3pm–7pm)</option>
                    </select>
                  </div>
                  <div>
                    <label style="display:block; font-size:0.75rem; text-transform:uppercase; color:var(--text-muted); font-weight:700; margin-bottom:4px;">Your Area</label>
                    <input type="text" id="farea" placeholder="e.g. Bandlaguda, Suncity" style="width:100%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); color:white; padding:10px 14px; border-radius:6px; font-size:0.95rem; outline:none;">
                  </div>
                </div>

                <button class="btn-primary" style="width:100%; padding:14px; border:none; text-align:center; justify-content:center; display:inline-flex; align-items:center; gap:8px;" onclick="submitForm()">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 1.1em; height: 1.1em;"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2M7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM2 14h20M5.5 10h12.3"/></svg> BOOK FREE DEMO CLASS
                </button>
                
                <div style="text-align:center; margin-top:12px; font-size:0.8rem; color:var(--text-muted); display:flex; align-items:center; justify-content:center; gap:6px;">
                  <span class="badge-dot" style="background:#ff4444; width:6px; height:6px;"></span>
                  Only a few demo slots left this week!
                </div>
              </div>

              <div class="success-msg" id="successMsg" style="display:none; text-align:center; padding:20px 0;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 48px; height: 48px; color: #25D366; margin: 0 auto 12px; display: block;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                <h3 style="font-size:1.6rem; font-weight:700; color:var(--red-light); margin-bottom:8px;">YOU'RE BOOKED!</h3>
                <p style="color:var(--text-muted); font-size:0.95rem; margin-bottom:20px; line-height:1.6;">We'll call you at your number within minutes to confirm your free demo class slot.</p>
                <a href="tel:09000322570" class="btn-primary" style="text-decoration:none; padding:12px 24px; display:inline-flex; align-items:center; gap:8px;">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 1.1em; height: 1.1em;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> Call Now to Confirm
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Location & Maps Section -->
    <section id="contact" class="contact-section" style="background: var(--dark); border-top: 1px solid var(--glass-border); padding: 80px 0;">
      <div class="container">
        <div class="section-header" style="margin-bottom: 40px;">
          <span class="section-tag">Find Us</span>
          <h2 class="section-title">Our <span class="gradient-text">Location</span></h2>
        </div>
        <div class="contact-grid">
          <a href="https://www.google.com/maps/place/Sai+Raja+Motor+Driving+School/@17.367835,78.3928636,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb970074d9de29:0x904ae17c6a3981f2!8m2!3d17.367835!4d78.3928636!16s%2Fg%2F11ldrhxchf?entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" style="text-decoration: none; display: block; position: relative;" id="map-link-overlay" aria-label="Get Google Maps directions to Sai Raja Driving School">
            <div style="border-radius: 16px; overflow: hidden; border: 1px solid var(--glass-border); height: 350px; position: relative;">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.0673410525287!2d78.3906749!3d17.367835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb970074d9de29%3A0x904ae17c6a3981f2!2sSai+Raja+Motor+Driving+School!5e0!3m2!1sen!2sin!4v1700000000000" 
                width="100%" 
                height="100%" 
                style="border:0; filter: invert(90%) hue-rotate(180deg) contrast(1.2); pointer-events: none;" 
                allowfullscreen="" 
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade">
              </iframe>
              <div style="position: absolute; inset: 0; background: rgba(10, 10, 15, 0.25); display: flex; align-items: center; justify-content: center; transition: background 0.3s;" class="map-overlay-hover">
                <span class="btn-primary" style="font-size: 14px; padding: 10px 20px;">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="margin-right: 6px;"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg> Get Directions
                </span>
              </div>
            </div>
          </a>
          <div style="display: flex; flex-direction: column; justify-content: center; gap: 20px;">
            <div style="background: var(--dark-3); border: 1px solid var(--glass-border); border-radius: var(--radius); padding: 24px;">
              <h3 style="font-size: 1.2rem; font-weight: 700; margin-bottom: 8px; color: white; display: inline-flex; align-items: center; gap: 8px;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="color: var(--red-light); width: 20px; height: 20px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Main Address
              </h3>
              <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; font-style: normal;">
                999V+96V, 1, Hydershakote Village Rd,<br/>
                Laxmi Nagar Colony, Madhavi Nagar,<br/>
                Hydershakote, Bandlaguda Jagir, Telangana 500091
              </p>
            </div>
            <div style="background: var(--dark-3); border: 1px solid var(--glass-border); border-radius: var(--radius); padding: 24px;">
              <h3 style="font-size: 1.2rem; font-weight: 700; margin-bottom: 8px; color: white; display: inline-flex; align-items: center; gap: 8px;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="color: var(--red-light); width: 20px; height: 20px;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Phone & Support
              </h3>
              <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6;">
                <strong>Phone:</strong> <a href="tel:09000322570" style="color: var(--red-light); text-decoration: none;">+91 90003 22570</a><br/>
                <strong>Hours:</strong> Open 7 Days · All Day Batch Options
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer" role="contentinfo">
      <div class="footer-glow" aria-hidden="true"></div>
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="nav-logo">
              <img src="/logo.png" alt="Sai Raja Motor Driving School Logo" class="logo-img" loading="lazy" />
              <div class="logo-text">
                <span class="logo-name">Sai Raja</span>
                <span class="logo-sub">Motor Driving School</span>
              </div>
            </div>
            <p>Hyderabad's trusted motor driving school since over 15 years. We're committed to building confident, safe, and law-abiding drivers across Bandlaguda Jagir and beyond.</p>
            <div class="footer-contact-quick" style="margin-top: 16px;">
              <a href="tel:09000322570" id="footer-phone" style="display: inline-flex; align-items: center; gap: 6px;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 1.1em; height: 1.1em;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> 09000 32 2570
              </a>
            </div>
          </div>

          <div class="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home" id="footer-link-home">Home</a></li>
              <li><a href="#courses" id="footer-link-courses">Courses</a></li>
              <li><a href="#about" id="footer-link-about">About Us</a></li>
              <li><a href="#why-us" id="footer-link-why">Why Choose Us</a></li>
              <li><a href="#testimonials" id="footer-link-reviews">Reviews</a></li>
              <li><a href="#blog" id="footer-link-blog">Blog Posts</a></li>
              <li><a href="#book" id="footer-link-book">Book Demo</a></li>
            </ul>
          </div>

          <div class="footer-courses">
            <h4>Our Courses</h4>
            <ul>
              <li><a href="#courses" id="footer-course-1">Four Wheeler Training</a></li>
              <li><a href="#courses" id="footer-course-2">Two Wheeler Training</a></li>
              <li><a href="#courses" id="footer-course-3">Refresher Course</a></li>
              <li><a href="#courses" id="footer-course-4">Highway Training</a></li>
              <li><a href="#courses" id="footer-course-5">License & RTO Support</a></li>
            </ul>
          </div>

          <div class="footer-address">
            <h4>Contact Info</h4>
            <address>
              999V+96V, 1, Hydershakote Village Rd,<br/>
              Laxmi Nagar Colony, Madhavi Nagar,<br/>
              Hydershakote, Bandlaguda Jagir, Telangana 500091<br/>
              <br/>
              <strong style="display: inline-flex; align-items: center; gap: 6px;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 1.1em; height: 1.1em;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> 09000 32 2570
              </strong><br/><br/>
              <a href="mailto:sairajadrivingschool.hyd@gmail.com" style="color: var(--red-light); text-decoration: none; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 5px;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 0.95em; height: 0.95em;"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                sairajadrivingschool.hyd@gmail.com
              </a>
            </address>
            <a href="https://www.google.com/maps/place/Sai+Raja+Motor+Driving+School/@17.367835,78.3928636,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb970074d9de29:0x904ae17c6a3981f2!8m2!3d17.367835!4d78.3928636!16s%2Fg%2F11ldrhxchf?entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" id="footer-map-link" class="footer-map-link" style="display: inline-flex; align-items: center; gap: 4px;">
              Get Directions 
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 0.9em; height: 0.9em;"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© 2026 Sai Raja Motor Driving School. All rights reserved. | Hydershakote, Bandlaguda Jagir, Telangana 500091</p>
          <p style="margin-top: 10px; font-size: 13px; color: var(--text-muted);">
            Designed and managed by <a href="https://agency.waveseed.app" target="_blank" rel="noopener noreferrer" style="color: var(--red-light); text-decoration: none; font-weight: 600;">WaveSeed Growth</a>. 
            For custom websites, visit <a href="https://agency.waveseed.app" target="_blank" rel="noopener noreferrer" style="color: var(--red-light); text-decoration: none; font-weight: 600;">agency.waveseed.app</a> or chat via 
            <a href="https://wa.me/919391676809?text=Hi%20WaveSeed%20Growth%2C%20I'm%20interested%20in%20a%20custom%20website!" target="_blank" rel="noopener noreferrer" style="color: #25D366; text-decoration: none; font-weight: 600;">WhatsApp (+91 93916 76809)</a>.
          </p>
          <p style="font-size: 11px; color: var(--text-subtle); margin-top: 4px;">WaveSeed Growth powered by waveseed company</p>
          <p class="footer-seo-text" style="margin-top: 8px;">Best driving school in Hyderabad | Car & Bike driving classes Bandlaguda | RTO approved driving school Telangana</p>
        </div>
      </div>
    </footer>

    <!-- Floating CTA -->
    <div class="floating-cta" id="floating-cta" aria-label="Quick contact buttons">
      <a href="tel:09000322570" class="floating-btn call-btn" id="float-call-btn" aria-label="Call now">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 20px; height: 20px; color: white;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <div class="float-label">Call Now</div>
      </a>
      
      <!-- WhatsApp Floating Action Button -->
      <a href="https://wa.me/919000322570?text=Hi%20Sai%20Raja%20Driving%20School!%20Let's%20talk%20about%20the%20driving%20classes." target="_blank" rel="noopener noreferrer" class="floating-btn whatsapp-btn" id="float-whatsapp-btn" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" class="whatsapp-icon-svg" aria-hidden="true">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.729-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.381 9.805-9.782.001-2.592-1.01-5.031-2.846-6.87C16.39 2.116 13.949.974 11.378.974c-5.412 0-9.816 4.397-9.82 9.799-.001 1.73.456 3.418 1.32 4.925l-.995 3.636 3.73-.978zm11.587-6.825c-.299-.149-1.778-.877-2.052-.976-.275-.1-.475-.149-.675.15-.199.3-.773.976-.948 1.175-.175.199-.35.224-.65.075-1.127-.566-1.929-1.009-2.684-2.309-.199-.344-.199-.594-.05-.744.135-.135.299-.349.45-.524.15-.175.199-.299.299-.499.1-.2.05-.375-.025-.524-.075-.15-.675-1.625-.925-2.225-.244-.589-.493-.51-.675-.519-.175-.009-.375-.01-.575-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.117 3.232 5.13 4.537.717.31 1.277.494 1.714.633.721.23 1.377.198 1.896.121.579-.085 1.778-.726 2.027-1.427.249-.7.249-1.3.175-1.427-.075-.125-.275-.199-.575-.349z"/>
        </svg>
        <div class="float-label">WhatsApp</div>
      </a>
    </div>

    <!-- Popup -->
    <div class="popup-overlay" id="popup">
      <div class="popup-box">
        <button class="popup-close" onclick="closePopup()" aria-label="Close popup" style="display: flex; align-items: center; justify-content: center; width: 32px; height: 32px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 20px; height: 20px;"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
        <div class="popup-emoji" style="color: var(--red-light); margin-bottom: 16px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 54px; height: 54px;"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2M7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM2 14h20M5.5 10h12.3"/></svg>
        </div>
        <div class="popup-title">FREE DEMO TODAY!</div>
        <p class="popup-text">Book a free demo class at Sai Raja Driving School and experience the difference. Limited slots available this week!</p>
        <a href="tel:09000322570" class="btn-primary" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;margin-bottom:12px;text-decoration:none;" onclick="closePopup()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 1.1em; height: 1.1em;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> Call Now — Free Demo
        </a>
      </div>
    </div>

    <!-- Blog Modal -->
    <div class="blog-modal-overlay" id="blog-modal" role="dialog" aria-hidden="true" aria-labelledby="blog-modal-title">
      <div class="blog-modal-box">
        <div class="blog-modal-content" id="blog-modal-body">
          <!-- Dynamically Injected Article Content -->
        </div>
      </div>
    </div>
  `;
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    if (currentScroll > lastScroll && currentScroll > 200) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }
    lastScroll = currentScroll;
    
    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom >= 100) {
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        const link = document.querySelector(`.nav-links a[href="#${section.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  });
}

// ─── Mobile Menu ─────────────────────────────────────────────────────────────
function initMobileMenu() {
  const btn = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('nav-links');
  
  btn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    btn.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen);
  });
  
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ─── Smooth Scroll ────────────────────────────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ─── 3D Hero Canvas (Three.js) ────────────────────────────────────────────────
function init3DHeroScene() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 5);

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0xff3b30, 3, 20);
  pointLight1.position.set(-3, 3, 3);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0xffa500, 2, 20);
  pointLight2.position.set(3, -2, 2);
  scene.add(pointLight2);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
  directionalLight.position.set(0, 5, 5);
  scene.add(directionalLight);

  // ── Floating 3D Road Geometry ──
  const roadGroup = new THREE.Group();
  
  // Create a 3D road surface
  const roadGeo = new THREE.PlaneGeometry(20, 60, 10, 30);
  const roadMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a2e,
    roughness: 0.8,
    metalness: 0.1,
  });
  const road = new THREE.Mesh(roadGeo, roadMat);
  road.rotation.x = -Math.PI / 2.5;
  road.position.y = -2;
  road.position.z = -5;
  roadGroup.add(road);

  // Dashed road lines
  for (let i = 0; i < 8; i++) {
    const dashGeo = new THREE.PlaneGeometry(0.15, 2);
    const dashMat = new THREE.MeshStandardMaterial({ color: 0xffdd00, emissive: 0xffdd00, emissiveIntensity: 0.5 });
    const dash = new THREE.Mesh(dashGeo, dashMat);
    dash.rotation.x = -Math.PI / 2.5;
    dash.position.set(0, -1.9 + i * 0.02, -5 + i * 3);
    roadGroup.add(dash);
  }
  scene.add(roadGroup);

  // ── Floating Geometric Shapes ──
  const shapes = [];
  const geometries = [
    new THREE.OctahedronGeometry(0.4),
    new THREE.TetrahedronGeometry(0.35),
    new THREE.IcosahedronGeometry(0.3),
    new THREE.BoxGeometry(0.4, 0.4, 0.4),
    new THREE.TorusGeometry(0.25, 0.08, 8, 20),
  ];

  for (let i = 0; i < 15; i++) {
    const geo = geometries[i % geometries.length];
    const mat = new THREE.MeshStandardMaterial({
      color: i % 2 === 0 ? 0xff3b30 : 0xffa500,
      metalness: 0.6,
      roughness: 0.2,
      transparent: true,
      opacity: 0.7,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 12,
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 6 - 2
    );
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    mesh.userData = {
      rotSpeedX: (Math.random() - 0.5) * 0.02,
      rotSpeedY: (Math.random() - 0.5) * 0.02,
      floatSpeed: Math.random() * 0.002 + 0.001,
      floatOffset: Math.random() * Math.PI * 2,
      baseY: mesh.position.y,
    };
    shapes.push(mesh);
    scene.add(mesh);
  }

  // ── Particle Ring ──
  const particleCount = 200;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2;
    const radius = 8 + Math.random() * 4;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = Math.sin(angle) * radius - 6;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xff3b30,
    size: 0.06,
    transparent: true,
    opacity: 0.6,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // ── Mouse parallax ──
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // Resize handler
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Animation loop
  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.01;

    // Parallax camera
    camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 0.3 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    // Animate shapes
    shapes.forEach(shape => {
      shape.rotation.x += shape.userData.rotSpeedX;
      shape.rotation.y += shape.userData.rotSpeedY;
      shape.position.y = shape.userData.baseY + Math.sin(t * shape.userData.floatSpeed * 100 + shape.userData.floatOffset) * 0.3;
    });

    // Rotate particles
    particles.rotation.y += 0.002;

    // Animate lights
    pointLight1.position.x = Math.sin(t * 0.7) * 3;
    pointLight2.position.x = Math.cos(t * 0.5) * 3;

    // Road movement
    roadGroup.position.z += 0.02;
    if (roadGroup.position.z > 3) roadGroup.position.z = 0;

    renderer.render(scene, camera);
  }
  animate();
}

// ─── Particle Background ───────────────────────────────────────────────────────
function initParticleBackground() {
  const container = document.getElementById('particles-container');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      width: ${Math.random() * 4 + 2}px;
      height: ${Math.random() * 4 + 2}px;
      animation-delay: ${Math.random() * 5}s;
      animation-duration: ${Math.random() * 10 + 8}s;
    `;
    container.appendChild(particle);
  }
}

// ─── Scroll Animations ────────────────────────────────────────────────────────
function initScrollAnimations() {
  // Hero entrance
  gsap.fromTo('#hero-badge', 
    { opacity: 0, y: 30 }, 
    { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: 'power3.out' }
  );
  gsap.fromTo('#hero-title', 
    { opacity: 0, y: 50 }, 
    { opacity: 1, y: 0, duration: 1, delay: 0.5, ease: 'power3.out' }
  );
  gsap.fromTo('#hero-desc', 
    { opacity: 0, y: 30 }, 
    { opacity: 1, y: 0, duration: 0.8, delay: 0.7, ease: 'power3.out' }
  );
  gsap.fromTo('#hero-buttons', 
    { opacity: 0, y: 30 }, 
    { opacity: 1, y: 0, duration: 0.8, delay: 0.9, ease: 'power3.out' }
  );
  gsap.fromTo('#hero-stats', 
    { opacity: 0, y: 30 }, 
    { opacity: 1, y: 0, duration: 0.8, delay: 1.1, ease: 'power3.out' }
  );

  // Courses
  gsap.fromTo('#courses-grid .course-card',
    { opacity: 0, y: 60, scale: 0.9 },
    {
      opacity: 1, y: 0, scale: 1, duration: 0.7,
      stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: '#courses-grid', start: 'top 80%' }
    }
  );

  // About
  gsap.fromTo('#about-visual',
    { opacity: 0, x: -60 },
    {
      opacity: 1, x: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '#about', start: 'top 75%' }
    }
  );
  gsap.fromTo('#about-content',
    { opacity: 0, x: 60 },
    {
      opacity: 1, x: 0, duration: 1, delay: 0.2, ease: 'power3.out',
      scrollTrigger: { trigger: '#about', start: 'top 75%' }
    }
  );
  gsap.fromTo('.highlight-item',
    { opacity: 0, x: 30 },
    {
      opacity: 1, x: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: '.about-highlights', start: 'top 80%' }
    }
  );

  // Blogs
  gsap.fromTo('#blog .blog-card',
    { opacity: 0, y: 40, scale: 0.95 },
    {
      opacity: 1, y: 0, scale: 1, duration: 0.6,
      stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: '#blog', start: 'top 80%' }
    }
  );

  // Why us
  gsap.fromTo('#why-grid .why-card',
    { opacity: 0, y: 40, scale: 0.95 },
    {
      opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '#why-grid', start: 'top 80%' }
    }
  );

  // Contact cards
  gsap.fromTo('#contact-info .contact-card',
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '#contact-info', start: 'top 80%' }
    }
  );
  gsap.fromTo('#map-container',
    { opacity: 0, scale: 0.9 },
    {
      opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: '#map-container', start: 'top 80%' }
    }
  );

  // Section headers
  gsap.utils.toArray('.section-header').forEach(header => {
    gsap.fromTo(header,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: header, start: 'top 85%' }
      }
    );
  });
}

// ─── Counters ─────────────────────────────────────────────────────────────────
function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const nums = entry.target.querySelectorAll('.stat-number');
        nums.forEach(num => {
          const targetVal = num.dataset.target;
          if (!targetVal) return; // Skip if no data-target is specified
          
          const target = parseFloat(targetVal);
          if (isNaN(target)) return;

          const isFloat = targetVal.includes('.');
          let current = 0;
          const duration = 1500; // 1.5s animation duration
          const steps = 60;
          const stepVal = target / steps;
          const intervalTime = duration / steps;

          const timer = setInterval(() => {
            current = Math.min(current + stepVal, target);
            num.textContent = isFloat ? current.toFixed(1) : Math.floor(current);
            if (current >= target) {
              num.textContent = targetVal; // Set exact final string
              clearInterval(timer);
            }
          }, intervalTime);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsEl = document.getElementById('hero-stats');
  if (statsEl) observer.observe(statsEl);
}

// ─── Testimonial Slider ───────────────────────────────────────────────────────
function initTestimonialSlider() {
  const track = document.getElementById('testimonials-track');
  const dots = document.querySelectorAll('.dot');
  let current = 0;
  const total = 5;
  let autoplay;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * (100 / total)}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  document.getElementById('prev-testimonial').addEventListener('click', () => {
    clearInterval(autoplay);
    goTo(current - 1);
    startAutoplay();
  });
  document.getElementById('next-testimonial').addEventListener('click', () => {
    clearInterval(autoplay);
    goTo(current + 1);
    startAutoplay();
  });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { clearInterval(autoplay); goTo(i); startAutoplay(); }));

  function startAutoplay() {
    autoplay = setInterval(() => goTo(current + 1), 5000);
  }
  startAutoplay();
  
  // Set track width
  track.style.width = `${total * 100}%`;
  track.querySelectorAll('.testimonial-card').forEach(card => {
    card.style.width = `${100 / total}%`;
  });
}

// ─── 3D Cards Hover ───────────────────────────────────────────────────────────
function init3DCardsHover() {
  document.querySelectorAll('.card-3d').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });

  document.querySelectorAll('.why-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

// ─── Floating CTA ─────────────────────────────────────────────────────────────
function initFloatingCTA() {
  const cta = document.getElementById('floating-cta');

  // Show/hide floating CTA on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      cta.classList.add('visible');
    } else {
      cta.classList.remove('visible');
    }
  });
}

// ─── Booking Form Submit ──────────────────────────────────────────────────────
// ─── Booking Form Submit ──────────────────────────────────────────────────────
async function submitForm() {
  const name = document.getElementById('fname').value.trim();
  const phone = document.getElementById('fphone').value.trim();
  if (!name || !phone) {
    alert('Please enter your name and phone number.');
    return;
  }
  const course = document.getElementById('fcourse').value || 'Not specified';
  const time = document.getElementById('ftime').value || 'Any time';
  const area = document.getElementById('farea').value || 'Not mentioned';

  // Show loading state on button
  const submitBtn = document.querySelector('#formContent button');
  let originalBtnContent = '';
  if (submitBtn) {
    originalBtnContent = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="width: 1.1em; height: 1.1em; margin-right: 8px; display: inline-block; vertical-align: middle; animation: spin 1s linear infinite;"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-opacity="0.25" fill="none"></circle><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
      Booking Slot...
    `;
  }

  try {
    // Access key is loaded from .env file (VITE_WEB3FORMS_KEY) — never hardcoded
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;

    // We send form data using Fetch in the background
    await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        access_key: accessKey,
        name: name,
        phone: phone,
        course: course,
        preferred_time: time,
        area: area,
        subject: "New Free Demo Booking - Sai Raja Motor Driving School",
        from_name: "Sai Raja Driving School Website",
        replyto: "sairajadrivingschool.hyd@gmail.com",
        botcheck: false
      })
    });
  } catch (error) {
    console.error("Booking form submission error:", error);
  }

  // Swap form content with success screen instantly to keep experience frictionless
  const formContent = document.getElementById('formContent');
  const successMsg = document.getElementById('successMsg');
  if (formContent) formContent.style.display = 'none';
  if (successMsg) successMsg.style.display = 'block';
}
window.submitForm = submitForm;

// ─── Exit Intent Popup ────────────────────────────────────────────────────────
let popupShown = false;
export function initPopup() {
  setTimeout(() => {
    if (!popupShown) {
      const popup = document.getElementById('popup');
      if (popup) popup.classList.add('show');
      popupShown = true;
    }
  }, 15000);

  document.addEventListener('mouseleave', e => {
    if (e.clientY < 10 && !popupShown) {
      const popup = document.getElementById('popup');
      if (popup) popup.classList.add('show');
      popupShown = true;
    }
  });

  const popupOverlay = document.getElementById('popup');
  if (popupOverlay) {
    popupOverlay.addEventListener('click', e => {
      if (e.target === popupOverlay) closePopup();
    });
  }
}

export function closePopup() {
  const popup = document.getElementById('popup');
  if (popup) popup.classList.remove('show');
}
window.closePopup = closePopup;

// ─── Blog Articles Data & Handlers ──────────────────────────────────────────
const BLOG_ARTICLES = {
  'rto-guide': {
    title: 'How to Pass Your RTO Driving Test in Hyderabad on the First Attempt',
    category: 'RTO Test Guide',
    date: 'June 23, 2026',
    author: 'Sai Raja Training Team',
    readTime: '6 min read',
    content: `
      <p>Passing your permanent Driving License (DL) test is the final hurdle in your journey to becoming a certified driver. In Hyderabad, the Regional Transport Offices (RTOs)—such as the ones in Bandlaguda, Kondapur, and Tolichowki—have implemented computerized, automated driving test tracks to remove manual bias. While this ensures strict testing, it also means there is zero margin for error. If you touch a sensor pole or stall your engine, the computer immediately marks you as failed.</p>
      
      <p>Here is an in-depth, step-by-step guide on how to prepare for, practice, and pass your four-wheeler and two-wheeler RTO driving tests in Hyderabad on your very first try.</p>

      <h3>1. Document Validation and Slot Booking</h3>
      <p>Before you even start the car, make sure your paperwork is complete. In Telangana, you must book your DL slot online through the Telangana Transport portal. Ensure you carry the following physical documents:</p>
      <ul>
        <li>Original Learner\'s License (LL) which must be active (at least 30 days old and within 6 months of issuance).</li>
        <li>Original Slot Booking confirmation slip.</li>
        <li>Application form (Form 4) printout.</li>
        <li>Address proof and age proof documents.</li>
        <li>Vehicle registration (RC), valid insurance certificate, and Pollution Under Control (PUC) certificate of the vehicle you are testing in.</li>
      </ul>

      <h3>2. Master the Two-Wheeler "8" Track</h3>
      <p>For two-wheeler licensing (MCWG or MCWOG), you will be tested on an <strong>automated "8" shape track</strong>. The goal is to ride in an figure-8 pattern without touching your feet to the ground and without crossing the track boundaries or knocking over poles.</p>
      <ul>
        <li><strong>Maintain a steady speed:</strong> Do not ride too slowly, or you will lose balance. Keep a light throttle and use the rear brake for stabilization.</li>
        <li><strong>Look where you want to go:</strong> Don\'t look down at the front wheel. Look ahead through the curve to guide your turn naturally.</li>
        <li><strong>Practice tight turns:</strong> Standard bikes have different turning radii. Practice turning within narrow circles in open spaces before test day.</li>
      </ul>

      <h3>3. Master the Four-Wheeler "H" and "S" Tracks</h3>
      <p>For light motor vehicles (LMV/Cars), Hyderabad RTOs test you on two primary shapes: the <strong>"H" track for reverse parking</strong> and the <strong>"S" curve for forward driving</strong>. In some RTOs, a gradient/slope test is also conducted.</p>
      
      <h4>The "H" Track (Reverse Parking Test):</h4>
      <p>You must drive forward into the left slot, reverse back into the center lane, reverse into the right slot, and then drive forward out of the track. Here is how to conquer it:</p>
      <ul>
        <li><strong>Use your mirrors continuously:</strong> The officer wants to see you checking all mirrors. Adjust your side mirrors slightly downward before starting so you can see the track boundary lines and sensor poles clearly.</li>
        <li><strong>Turn the wheel only when needed:</strong> Over-steering will cause your car\'s rear side to clip the poles. Turn the steering wheel at your reference points (typically when the rear wheel aligns with the corner pole).</li>
        <li><strong>No stopping or stalling:</strong> Once you start reversing, do it in one continuous, smooth motion. Stopping mid-turn or stalling the engine will trigger sensor flags.</li>
      </ul>

      <h4>The "S" Track & Slope Test:</h4>
      <p>The "S" track tests your steering control and lane discipline. Keep your car centered between the curves. The slope test tests your clutch control: you must stop on an incline, and then drive forward without rolling backward more than a few inches. Master the handbrake-clutch bite point technique to pass this easily.</p>

      <h3>4. Common RTO Test Mistakes to Avoid</h3>
      <p>RTO test records show that most failures are caused by small, avoidable mistakes:</p>
      <ul>
        <li><strong>Forgetting the seat belt:</strong> RTO officers will fail you immediately before you start if you or the co-passenger do not wear seat belts.</li>
        <li><strong>Not using indicators:</strong> Even on a closed track, use your indicators when changing slots in the "H" track or when making major turns.</li>
        <li><strong>Clutch riding:</strong> Keep your foot off the clutch pedal once the car is fully engaged in gear. Riding the clutch shows poor control.</li>
      </ul>

      <h3>How Sai Raja Motor Driving School Prepares You</h3>
      <p>At Sai Raja Motor Driving School, we don\'t just teach you how to drive in traffic; we have an in-house curriculum modeled exactly after the Bandlaguda Jagir RTO test tracks. We conduct mock RTO tests on simulated H-tracks and 8-tracks, teaching you exact turning reference points and clutch biting control for inclines. Our trainers validate your documentation and accompany you on the test day to boost your confidence. Book a free demo class today and pass your RTO test with ease!</p>
    `
  },
  'defensive-driving': {
    title: 'Defensive Driving on Hyderabad Roads: Essential Safety Tips for New Drivers',
    category: 'Defensive Driving',
    date: 'June 20, 2026',
    author: 'Sai Raja Training Team',
    readTime: '5 min read',
    content: `
      <p>Hyderabad\'s traffic is unique. From busy multi-lane roads like the Outer Ring Road (ORR) to narrow lanes in Suncity and bustling intersections in Langar Houz, new drivers often face significant driving anxiety. The key to staying safe is not just knowing how to operate your controls, but adopting a <strong>defensive driving mindset</strong>.</p>
      
      <p>Defensive driving means anticipating potential hazards, road violations by others, and adverse road conditions before they happen. Here are essential defensive driving guidelines tailored for Hyderabad beginners.</p>

      <h3>1. The 3-Second Rule (Safe Following Distance)</h3>
      <p>In city traffic, tailgating is a primary cause of rear-end collisions. Because auto-rickshaws, two-wheelers, and pedestrians can stop abruptly, you must maintain a safe buffer zone.</p>
      <ul>
        <li><strong>How it works:</strong> Pick a fixed object (like a sign post or lamppost) ahead. Once the vehicle in front passes it, count "one-thousand-one, one-thousand-two, one-thousand-three". If you pass that same object before reaching three, you are tailgating.</li>
        <li><strong>Traffic Adjustment:</strong> In bumper-to-bumper Hyderabad traffic, a 3-second gap might be filled by two-wheelers. In tight traffic, keep at least a half-car-length visible ground buffer (you should be able to see the rear tires of the vehicle ahead touching the road).</li>
      </ul>

      <h3>2. Mirror-Signal-Manoeuver (MSM) Protocol</h3>
      <p>Never change lanes or turn without executing the MSM protocol. This is crucial on busy stretches like the Suncity Main Road:</p>
      <ul>
        <li><strong>Mirror:</strong> Check your rear-view mirror and the side mirror of the direction you want to move. Check your blind spots by glancing over your shoulder.</li>
        <li><strong>Signal:</strong> Turn on your indicator at least 30 to 50 meters before making the maneuver to alert riders behind you.</li>
        <li><strong>Manoeuver:</strong> Smoothly change lanes or turn once you\'ve confirmed it is safe. Never make sudden, aggressive swerves.</li>
      </ul>

      <h3>3. Anticipate Two-Wheeler and Pedestrian Behavior</h3>
      <p>In Hyderabad, two-wheelers frequently lane-split or squeeze between cars, and pedestrians cross busy streets dynamically. Always anticipate these movements:</p>
      <ul>
        <li>Keep your eyes moving (scan the road 100 meters ahead, not just the car directly in front).</li>
        <li>Look for clues, like a pedestrian turning their head toward traffic, indicating they might step off the curb.</li>
        <li>Avoid driving in the blind spots of trucks and large buses; if you cannot see their side mirrors, they cannot see you.</li>
      </ul>

      <h3>4. Roundabout Navigation (Suncity Circle / ORR junctions)</h3>
      <p>Roundabouts (rotaries) can be confusing. The golden rule is: <strong>traffic inside the roundabout always has the right of way</strong>. Stop before entering the roundabout, yield to cars coming from your right, enter smoothly when there is a gap, and use your left indicator to signal your exit.</p>

      <h3>Build Defensive Reflexes with Sai Raja</h3>
      <p>Our training program at Sai Raja Motor Driving School focuses heavily on defensive driving drills. From Day 1, we teach you situational scanning, emergency braking control in dual-control safety cars, and busy roundabout navigation. We build your confidence step-by-step, making defensive habits second nature. Reach out on WhatsApp or Call us today to learn defensive driving from Hyderabad\'s patient instructors.</p>
    `
  },
  'transmission-guide': {
    title: 'Manual vs. Automatic Cars: Choosing the Right Transmission for Hyderabad Driving',
    category: 'Transmission Guide',
    date: 'June 15, 2026',
    author: 'Sai Raja Training Team',
    readTime: '5 min read',
    content: `
      <p>One of the most common questions new driving students ask us is: <i>"Should I learn to drive a manual car or an automatic car?"</i>. With Hyderabad\'s traffic congestion peaking during commute hours (especially between Bandlaguda and Gachibowli/Hitec City), this decision has significant implications for your driving comfort, maintenance budget, and licensing options.</p>
      
      <p>Here is an honest, detailed comparison of manual and automatic transmissions to help you choose the right course at Sai Raja Driving School.</p>

      <h3>1. Learning Curve and Ease of Use</h3>
      <p>Learning to drive involves multitasking: scanning the road, steering, and controlling speed. The transmission type changes how much physical coordination is required:</p>
      <ul>
        <li><strong>Automatic Cars:</strong> With only an accelerator and brake pedal (no clutch pedal) and no manual gear shifter, automatic cars are incredibly easy to learn. You simply put the car in \'Drive\' (D) and focus on steering and road awareness. No engine stalling, no rolling back on hills.</li>
        <li><strong>Manual Cars:</strong> Manual cars require you to coordinate three pedals (clutch, brake, accelerator) with your left foot and right foot, while manually shifting gears with your left hand. Mastering the clutch-bite point takes time, and beginner drivers frequently stall the engine in stop-and-go traffic.</li>
      </ul>

      <h3>2. Hyderabad Traffic Comfort</h3>
      <p>If your daily commute involves traversing traffic hotspots like Suncity, Langar Houz, or Mehpatnam, the physical effort differs greatly:</p>
      <ul>
        <li><strong>Manual:</strong> Constant clutch pressing and shifting gears in bumper-to-bumper traffic can lead to left leg fatigue and stress.</li>
        <li><strong>Automatic:</strong> Driving is stress-free. You simply release the brake to crawl forward, making gridlocks highly manageable.</li>
      </ul>

      <h3>3. RTO Licensing Rules in India</h3>
      <p>This is a critical factor that many beginners overlook:</p>
      <ul>
        <li>If you pass your RTO driving test in a <strong>manual transmission car</strong>, your driving license permits you to drive <strong>both manual and automatic cars</strong>.</li>
        <li>However, if you take and pass your test in an <strong>automatic car</strong>, your driving license will restrict you to driving <strong>automatic cars only</strong>. You cannot legally drive a manual car.</li>
      </ul>

      <h3>4. Cost, Fuel Efficiency, and Maintenance</h3>
      <ul>
        <li><strong>Purchase Cost:</strong> Automatic variants of cars in India typically cost ₹80,000 to ₹1.2 Lakhs more than their manual counterparts.</li>
        <li><strong>Fuel Efficiency:</strong> Historically, manual cars delivered better mileage. However, modern automatics (like AMTs, CVTs, and DCTs) have bridged this gap, delivering nearly identical fuel efficiency.</li>
        <li><strong>Maintenance:</strong> Manual gearboxes are simple and cheap to repair. Automatic gearboxes are highly complex and can be expensive to repair in case of failures.</li>
      </ul>

      <h3>Which Course Should You Book?</h3>
      <p>At Sai Raja Motor Driving School, we offer specialized courses for both types:</p>
      <ul>
        <li><strong>Choose Manual Training if:</strong> You want a license with no restrictions, want to master driving fundamentals, or plan to drive various family cars or commercial LMVs. (Recommended for complete beginners).</li>
        <li><strong>Choose Automatic Training if:</strong> You already own an automatic car, want the absolute easiest learning experience, and value stress-free commuting in Hyderabad traffic above all else.</li>
      </ul>
      <p>Still undecided? Call or WhatsApp us to book a free demo session in both manual and automatic cars. Try both, feel the difference, and let our patient trainers help you decide!</p>
    `
  }
};

export function openBlogModal(slug) {
  const article = BLOG_ARTICLES[slug];
  if (!article) return;
  
  const modal = document.getElementById('blog-modal');
  const body = document.getElementById('blog-modal-body');
  if (!modal || !body) return;
  
  body.innerHTML = `
    <button class="blog-modal-close" onclick="closeBlogModal()" aria-label="Close article">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" style="width: 20px; height: 20px;"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
    <span class="blog-category" style="margin-bottom:12px;">${article.category}</span>
    <h2 class="section-title" id="blog-modal-title" style="font-size:2.2rem; text-align:left; margin-bottom:12px; line-height:1.3; color:white;">${article.title}</h2>
    <div style="display:flex; gap:16px; font-size:0.85rem; color:var(--text-muted); margin-bottom:24px; border-bottom:1px solid var(--glass-border); padding-bottom:12px;">
      <span>By ${article.author}</span>
      <span>·</span>
      <span>${article.date}</span>
      <span>·</span>
      <span>${article.readTime}</span>
    </div>
    <div class="blog-article-content" style="color:var(--text-muted); line-height:1.8; font-size:1rem;">
      ${article.content}
    </div>
    <div style="margin-top:40px; border-top:1px solid var(--glass-border); padding-top:24px; text-align:center;">
      <h4 style="color:white; margin-bottom:16px; font-size:1.25rem; font-weight:700;">Ready to start your journey?</h4>
      <a href="#book" class="btn-primary" onclick="closeBlogModal()" style="text-decoration:none;">
        Book Free Demo Class
      </a>
    </div>
  `;
  
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
  window.location.hash = `blog/${slug}`;
}
window.openBlogModal = openBlogModal;

export function closeBlogModal() {
  const modal = document.getElementById('blog-modal');
  if (modal) modal.classList.remove('show');
  document.body.style.overflow = 'auto';
  window.location.hash = 'blog';
}
window.closeBlogModal = closeBlogModal;

export function handleHashRouting() {
  const hash = window.location.hash;
  if (hash.startsWith('#blog/')) {
    const slug = hash.replace('#blog/', '');
    openBlogModal(slug);
  } else if (hash === '#blog' || hash === '') {
    const modal = document.getElementById('blog-modal');
    if (modal && modal.classList.contains('show')) {
      closeBlogModal();
    }
  }
}
window.handleHashRouting = handleHashRouting;
