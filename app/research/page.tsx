
import Link from "next/link";
import SignalWaveform from "@/components/signal_waveform";

const researchAreas = [
  {
    number: "01",
    title: "Speech Science & Technology",
    description:
      "Investigating speech production and its observable acoustic characteristics, with a focus on dysarthria, speaker variability and personalised speech technologies.",
    tags: ["Dysarthric speech", "Speech production", "ASR & TTS"],
  },
  {
    number: "02",
    title: "Signal Processing & Computational Modelling",
    description:
      "Using signal processing and computational methods to identify, interpret and model patterns in complex biological and acoustic signals.",
    tags: ["Acoustic modelling", "Feature extraction", "Machine learning"],
  },
  {
    number: "03",
    title: "Neural Signal Analysis & Music Cognition",
    description:
      "Exploring neurophysiological responses to musical structures through EEG analysis, with an interest in the relationship between auditory perception and neural activity.",
    tags: ["EEG", "Music cognition", "Neural signal analysis"],
  },
];

const projects = [
  {
    number: "01",
    title:
      "Suradha — Task- and Environment-Aware Personalisation for Dysarthric ASR and TTS",
    affiliation:
      "NLTM–BHASHINI · Speech and Language Technologies Lab, SSN College of Engineering",
    description:
      "Working on speaker-specific, domain-adapted speech recognition and synthesis for individuals with dysarthria. The project investigates personalisation to speaker characteristics and domain-dependent speech variability under limited data conditions.",
    supervisor: "Dr. P. Vijayalakshmi",
    period: "Oct 2026 – Mar 2027",
    status: "Ongoing",
  },
  {
    number: "02",
    title: "Speaker-Specific Tamil Dysarthric Speech Recognition using Whisper Medium Tamil",
    affiliation:
      "NLTM–BHASHINI · Speech and Language Technologies Lab, SSN College of Engineering",
    description:
      "Developed a speaker-specific Tamil dysarthric speech recognition system using Whisper Medium Tamil. The work involved pronunciation-aligned reference transcripts, data augmentation and evaluation using character error rate, word error rate and BERTScore. The project also involved manual annotation of intended and actual articulation.",
    supervisor: "Dr. P. Vijayalakshmi",
    period: "Dec 2025 – Mar 2026",
    status: "Completed",
  },
  {
    number: "03",
    title:
      "Interpretable Acoustic Features for Dysarthric Speech Severity Classification",
    affiliation:
      "Speech and Language Technologies Lab, SSN College of Engineering",
    description:
      "Investigated interpretable spectral and formant-based acoustic features for automated classification of dysarthric speech severity, with an emphasis on understanding the acoustic characteristics underlying model predictions.",
    period: "Aug 2025 – Sep 2025",
    status: "Published",
  },
  {
    number: "04",
    title:
      "Neurophysiological Analysis of Vivādi and Non-Vivādi Melakarta Rāgas",
    affiliation:
      "Independent research · SSN College of Engineering",
    description:
      "Investigating EEG responses to Vivādi and non-Vivādi Melakarta rāgas through frequency-interval analysis, event-related potentials and phase synchrony, exploring the neurophysiological correlates of musical structures in Carnatic music.",
    period: "Dec 2025 – Present",
    status: "Ongoing",
  },
];

const publications = [
  {
    number: "01",
    title:
      "Exploring Performance Improvement Strategies for Speaker-Specific Tamil Dysarthric Speech Recognition",
    authors:
      "Vedajanaani R. S., Harikrishnan Mahesh, Dakshanaa Shree Selvakumar, P. Vijayalakshmi",
    venue:
      "First IEEE Conference on Medical Engineering and Science, IIT Guwahati, February 2027",
    status: "Accepted",
  },
  {
    number: "02",
    title:
      "A Frequency-Interval and Neurophysiological Perspective on Vivādi- and Non-Vivādi Melakarta Rāgas in Carnatic Music",
    authors: "Harikrishnan Mahesh, P. Vijayalakshmi",
    venue:
      "24th International Conference on Mechanics in Medicine and Biology (ICMMB), Singapore, October 2026",
    status: "Under review",
  },
  {
    number: "03",
    title:
      "Interpretable Acoustic Features for Automated Severity Classification of Dysarthric Speech",
    authors: "Lavanya T., Harikrishnan Mahesh, P. Vijayalakshmi",
    venue: "4th International Conference on Speech and Language Technologies in Low Resource Languages (SPELLL), IIIT Kottayam, December 2025",
    status: "Under press",
  },
  {
    number: "04",
    title:
      "A Frequency-Interval Perspective on Vivādi and Non-Vivādi Classification in Melakarta Rāgas",
    authors: "Harikrishnan Mahesh, P. Vijayalakshmi",
    venue:
      "National Conference on Indian Knowledge Systems, SSN College of Engineering, 2026",
    status: "Best paper",
  },
];

const interests = [
  "Speech production and its physiological mechanisms",
  "Dysarthria and personalised speech technologies",
  "Interpretable acoustic and spectral modelling",
  "EEG-based analysis of auditory and musical perception",
  "Computational modelling of biological signals",
];

const statusClasses: Record<string, string> = {
  Ongoing: "status-ongoing",
  Accepted: "status-accepted",
  Published: "status-published",
  "Under review": "status-review",
  "Under press": "status-press",
  "Best paper": "status-award",
  Completed: "status-completed",
};

function Status({ status }: { status: string }) {
  return (
    <span className={`research-status ${statusClasses[status] ?? ""}`}>
      {status}
    </span>
  );
}

function Navbar() {
  return (
    <header className="navbar" id="top">
      <div className="nav-inner">
        <Link href="/" className="brand">
          Harikrishnan Mahesh<span>.</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <Link href="/#about">About</Link>

          <Link href="/research" className="active" aria-current="page">
            Research
          </Link>

          <Link href="/music">Music</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

function PageIntro() {
  return (
    <section className="research-page-hero site-container">
      <div className="section-label">
        <span>01 / RESEARCH</span>
      </div>

      <h1 className="research-page-title">
        Signals, speech &amp; the systems behind them<span>.</span>
      </h1>

      <div className="research-page-intro">
        <p>
          My research interests lie at the intersection of signal processing,
          computational modelling and neuroscience. I am interested in
          understanding how measurable patterns in speech and neural signals
          relate to the biological and cognitive processes that generate them.
        </p>

        <p>
          Through research on dysarthric speech recognition, interpretable
          acoustic modelling and EEG analysis of Carnatic music, I have become
          increasingly interested in the relationship between observable
          phenomena and their underlying mechanisms.
        </p>
      </div>
    </section>
  );
}

function ResearchAreas() {
  return (
    <section className="research-page-section site-container">
      <div className="research-section-heading">
        <span className="section-label">01 — AREAS</span>
        <h2 className="research-section-title">Research areas</h2>
      </div>

      <div className="research-area-list">
        {researchAreas.map((area) => (
          <article className="research-area" key={area.number}>
            <span className="research-area-number">{area.number}</span>

            <div className="research-area-content">
              <h3>{area.title}</h3>
              <p>{area.description}</p>

              <div className="research-tags">
                {area.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <span className="research-area-arrow" aria-hidden="true">
              ↗
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

function ResearchProjects() {
  return (
    <section className="research-page-section site-container">
      <div className="research-section-heading">
        <span className="section-label">02 — SELECTED WORK</span>
        <h2 className="research-section-title">Research projects</h2>
      </div>

      <div className="research-project-list">
        {projects.map((project) => (
          <article className="research-project" key={project.number}>
            <div className="research-project-topline">
              <span className="research-project-number">
                PROJECT {project.number}
              </span>

              <Status status={project.status} />
            </div>

            <h3>{project.title}</h3>

            <p className="research-project-affiliation">
              {project.affiliation}
            </p>

            <p className="research-project-description">
              {project.description}
            </p>

            <div className="research-project-meta">
              <span>{project.period}</span>

              {project.supervisor && (
                <span>Supervisor: {project.supervisor}</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Publications() {
  return (
    <section className="research-page-section site-container">
      <div className="research-section-heading">
        <span className="section-label">03 — OUTPUT</span>
        <h2 className="research-section-title">
          Publications &amp; presentations
        </h2>
      </div>

      <div className="publication-list">
        {publications.map((publication) => (
          <article className="publication-item" key={publication.number}>
            <span className="publication-number">
              {publication.number}
            </span>

            <div className="publication-content">
              <div className="publication-topline">
                <Status status={publication.status} />
              </div>

              <h3>{publication.title}</h3>

              <p className="publication-authors">
                {publication.authors}
              </p>

              <p className="publication-venue">{publication.venue}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ResearchInterests() {
  return (
    <section className="research-page-section site-container">
      <div className="research-interests-layout">
        <div>
          <span className="section-label">04 — LOOKING AHEAD</span>

          <h2 className="research-section-title">
            Questions that interest me.
          </h2>
        </div>

        <ul className="research-interest-list">
          {interests.map((interest, index) => (
            <li className="research-interest" key={interest}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {interest}
            </li>
          ))}
        </ul>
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


export default function ResearchPage() {
  return (
    <>
      <Navbar />

      <main>
        <PageIntro />
        <ResearchAreas />
        <ResearchProjects />
        <Publications />
        <ResearchInterests />
      </main>

      <SignalWaveform />
      <Footer />
    </>
  );
}
