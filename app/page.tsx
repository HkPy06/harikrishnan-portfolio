
import SignalWaveform from "@/components/signal_waveform";
import HeroWaveform from "@/components/hero_waveform";
import Portrait from "@/components/portrait";
import Image from "next/image";

const research = [
  {
    number: "01",
    title: "Dysarthric Speech Recognition",
    category: "SPEECH TECHNOLOGY · MACHINE LEARNING",
    href: "#research",
  },
  {
    number: "02",
    title: "Speech & Neural Signal Processing",
    category: "EEG · SPEECH NEUROSCIENCE",
    href: "#research",
  },
  {
    number: "03",
    title: "Carnatic Music Cognition",
    category: "AUDITORY NEUROSCIENCE · MUSIC",
    href: "#music",
  },
];

const performances = [
  { src: "/music/award.jpg", alt: "Receiving recognition at a music event", label: "RECOGNITION" },
  { src: "/music/stage.jpg", alt: "Performing Carnatic music on stage", label: "SOLO PERFORMANCE" },
  { src: "/music/ensemble.jpg", alt: "Performing with a Carnatic music ensemble", label: "ENSEMBLE" },
  { src: "/music/super-singer.jpg", alt: "Performing on Super Singer Junior", label: "TELEVISION" },
];

function Navbar() {
  return (
    <header className="navbar">
      <nav className="site-container nav-inner" aria-label="Main navigation">
        <a href="#" className="brand" aria-label="Harikrishnan Mahesh home">
          Harikrishnan Mahesh<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#about" className="active" aria-current="page">About</a>
          <a href="/research">Research</a>
          <a href="/music">Music</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="site-container hero">
      <HeroWaveform />
      <div className="hero-content">
        <div className="hero-eyebrow">ECE UNDERGRADUATE / RESEARCHER / MUSICIAN</div>
        <h1 className="hero-title">
          Understanding<br />
          <span className="blue">signals.</span><br />
          Exploring<br />
          <span className="red">what lies beneath.</span>
        </h1>
        <p className="hero-description">
          I explore the intersection of speech signal processing, machine learning and auditory
          neuroscience, investigating how measurable signals reveal the biological processes
          that generate them.
        </p>
        <div className="hero-actions">
          <a href="#research" className="button-primary">
            EXPLORE MY RESEARCH <span>↗</span>
          </a>
          <a href="#about" className="button-secondary">MORE ABOUT ME</a>
        </div>
      </div>
      <Portrait />
    </section>
  );
}

function IntroStrip() {
  const interests = [
    { number: "01", title: "Speech & Language", detail: "Speech processing, dysarthria and ASR" },
    { number: "02", title: "Neural Engineering", detail: "Biomedical signals and modelling" },
    { number: "03", title: "Auditory Neuroscience", detail: "Music perception and cognition" },
    { number: "04", title: "Machine Learning", detail: "Representation learning and AI" },
  ];

  return (
    <div className="site-container hero-bottom">
      <div className="interest-strip">
        <div className="interest-strip-label">CURRENTLY<br />EXPLORING</div>
        {interests.map((item) => (
          <div className="hero-interest" key={item.number}>
            <span className="hero-interest-number">{item.number}</span>
            <span className="hero-interest-copy">
              <span className="hero-interest-title">{item.title}</span>
              <span className="hero-interest-detail">{item.detail}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="scroll-cue"><span />SCROLL TO EXPLORE<span /></div>
    </div>
  );
}

function ResearchSection() {
  return (
    <section id="research" className="site-container section">
      <div className="section-label">01 / RESEARCH</div>
      <h2 className="section-heading">Questions that drive my work.</h2>
      <p className="section-description">
        My research interests lie at the intersection of engineering and the sciences of speech,
        hearing and neural processing. I am particularly interested in understanding the
        mechanisms underlying the signals we observe.
      </p>
      <div className="research-list">
        {research.map((item) => (
          <a key={item.number} href={item.href} className="research-item">
            <span className="research-number">{item.number}</span>
            <span className="research-item-content">
              <span className="research-title">{item.title}</span>
              <span className="research-category">{item.category}</span>
            </span>
            <span className="research-arrow">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="site-container section">
      <div className="about-grid">
        <div className="about-heading">
          <div className="section-label">02 / ABOUT</div>
          <h2 className="section-heading">Engineering meets curiosity.</h2>
        </div>
        <div className="about-content">
          <p className="about-copy">
            I am an Electronics and Communication Engineering undergraduate at{" "}
            <span className="about-highlight">Sri Sivasubramaniya Nadar College of Engineering</span>,
            Chennai. My academic interests centre on signal processing, machine learning and the
            study of speech and neural systems.
          </p>
          <p className="about-copy">
            Much of my research is motivated by a desire to understand atypical speech: not merely
            how to build systems that recognise it, but what its acoustic and articulatory
            characteristics can tell us about the processes underlying speech production. This has
            led me towards dysarthric speech, EEG analysis, neural engineering and auditory
            neuroscience.
          </p>
          <p className="about-copy">
            Outside engineering, Carnatic music has been a constant presence in my life. With over
            fifteen years of formal training and performance experience, including Super Singer
            Junior Seasons 7 and 8, I have developed an enduring interest in the structures of
            melody, rhythm and musical expression.
          </p>
          <p className="about-copy">
            I am also an aviation enthusiast, with a particular interest in aircraft and the
            engineering behind flight. Languages and cultural history offer another avenue of
            exploration: I enjoy understanding how traditions, ideas and forms of expression
            evolve across societies.
          </p>
          <div className="interest-tags">
            <span className="interest-tag">Signal Processing</span>
            <span className="interest-tag">Neuroscience</span>
            <span className="interest-tag">Carnatic Music</span>
            <span className="interest-tag">Aviation</span>
            <span className="interest-tag">Languages</span>
            <span className="interest-tag">Cultural History</span>
          </div>

          <div className="about-social-links">
            <a
              href="https://www.linkedin.com/in/harikrishnan-m8391283033/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LINKEDIN ↗
            </a>
            <a
              href="https://github.com/HkPy06"
              target="_blank"
              rel="noopener noreferrer"
            >
              GITHUB ↗
            </a>
            <a
              href="https://www.instagram.com/harikrishnan_2k6/"
              target="_blank"
              rel="noopener noreferrer"
            >
              INSTAGRAM ↗
            </a>
            <a
              href="https://www.youtube.com/@hamsanadam_hkr"
              target="_blank"
              rel="noopener noreferrer"
            >
              YOUTUBE ↗
            </a>
            <a href="mailto:harialain2006@gmail.com">
              EMAIL ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function MusicSection() {
  return (
    <section id="music" className="site-container section music-section">
      <div className="section-label">03 / BEYOND ENGINEERING</div>
      <div className="music-grid">
        <div className="music-intro">
          <h2 className="section-heading">A life shaped by music.</h2>
          <p className="section-description">
            More than fifteen years of Carnatic music training, performance and exploration. From
            the discipline of classical practice to the energy of live performance, music remains
            an important part of how I engage with sound, structure and expression.
          </p>
          <div className="interest-tags">
            <span className="interest-tag">Carnatic Music</span>
            <span className="interest-tag">Performance</span>
            <span className="interest-tag">Music Cognition</span>
          </div>
        </div>
        <div className="music-gallery">
          <div
            className="music-photo-deck"
            tabIndex={0}
            aria-label="Music and performance photograph collection. Hover or focus to reveal all four photographs."
          >
            {performances.map((photo, index) => (
              <div className={`music-photo music-photo-${index + 1}`} key={photo.src}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 75vw, 30vw" />
                <div className="music-photo-label">{photo.label}</div>
              </div>
            ))}
          </div>
          <p className="music-gallery-hint">HOVER TO EXPLORE THE COLLECTION ↗</p>
        </div>
      </div>
    </section>
  );
}



function Footer() {
  return (
    <footer id="contact" className="site-container footer">
      <div className="footer-contact">
        <div className="section-label">05 / GET IN TOUCH</div>

        <h2 className="footer-heading">Let's connect.</h2>

        <p className="footer-description">
          For research collaborations, academic opportunities, musical
          engagements or simply a conversation, feel free to reach out.
        </p>

        <a
          href="mailto:harialain2006@gmail.com"
          className="footer-email"
        >
          harialain2006@gmail.com <span>↗</span>
        </a>

        <a
          href="/Harikrishnan%20Mahesh%20-%20CV.pdf"
          download="Harikrishnan_Mahesh_CV.pdf"
          className="footer-cv"
        >
          DOWNLOAD CV <span>↓</span>
        </a>

        <div className="footer-social-links">
          <a
            href="https://www.linkedin.com/in/harikrishnan-m8391283033/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKEDIN ↗
          </a>

          <a
            href="https://github.com/HkPy06"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB ↗
          </a>

          <a
            href="https://www.instagram.com/harikrishnan_2k6/"
            target="_blank"
            rel="noopener noreferrer"
          >
            INSTAGRAM ↗
          </a>

          <a
            href="https://www.youtube.com/@hamsanadam_hkr"
            target="_blank"
            rel="noopener noreferrer"
          >
            YOUTUBE ↗
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 HARIKRISHNAN MAHESH</span>

        <a href="#top" className="footer-back-to-top">
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
}



export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <IntroStrip />
        <ResearchSection />
        <AboutSection />
        <MusicSection />
      </main>
      {/* Keep the original footer waveform component and its placement unchanged. */}
      <SignalWaveform />
      <Footer />
    </>
  );
}
