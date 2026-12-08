
import Image from "next/image";
import Link from "next/link";
import Tanpura from "@/components/tanpura";
import SignalWaveform from "@/components/signal_waveform";

type YearGroup = {
  year: string;
  entries: string[];
};

type ArchiveCategory = {
  number: string;
  title: string;
  years: YearGroup[];
};

type Video = {
  id: string;
  title: string;
  caption: string;
};

const archive: ArchiveCategory[] = [
  {
    number: "01",
    title: "Competitions & Awards",
    years: [
      {
        year: "2026",
        entries: [
          "First Prize – Sri Purandaradasa Trust, Vocal Music Competition.",
          "Second Prize – Mylapore Fine Arts Club, Papanasam Sivan Compositions.",
          "Second Prize – Mylapore Fine Arts Club, Thiruppugazh.",
          "Certificate of Merit – Mylapore Fine Arts Club, Oothukadu Venkata Subbaiyer Compositions.",
          "Certificate of Merit – Mylapore Fine Arts Club, Purandaradasa Compositions.",
        ],
      },
      {
        year: "2025",
        entries: [
          "Second Prize – Harikesanjali Trust, Muthiah Bhagavathar Kritis (Senior).",
        ],
      },
      {
        year: "2024",
        entries: [
          "Consolation Prize – Harikesanjali Trust, Muthiah Bhagavathar Kritis (Senior).",
          "Second Prize – The Indian Fine Arts Society, Harikesanallur Muthiah Bhagavathar Kritis.",
          "Second Prize – The Indian Fine Arts Society, Annamacharya Kritis.",
          "Presented with the Sangita Kalanidhi Pazhamaneri Swaminatha Iyer Award instituted by Mahathi Academy of Music and Dance.",
        ],
      },
      {
        year: "2021",
        entries: [
          "First Prize – Nalayasigarangal, Carnatic Music.",
          "First Prize – Nalayasigarangal, Film Music.",
        ],
      },
      {
        year: "2019",
        entries: [
          "First Runner-up – VOC Vidyalaya, Iniya Kural Thedal.",
          "First Prize – Narada Gana Sabha, Dr. Rukmini Ramani Compositions.",
          "Second Prize – The Music Academy, Elocution in Musicology.",
        ],
      },
      {
        year: "2018",
        entries: [
          "First Prize – Naalaiya Sigarangal, Vocal.",
          "First Prize – Vallal Pandithurai Memorial Carnatic Music Competition, Group Vocal.",
          "Consolation Prize – Sri Purandaradasar Trust, Junior Vocal Competition.",
          "First Prize – Sri Purandaradasar Trust, Carnatic Music Quiz.",
        ],
      },
      {
        year: "2017",
        entries: [
          "Second Prize – ArtsHub Singapore, Semiclassical Vocal.",
          "First Prize – Naalaiya Sigarangal, Vocal.",
          "Second Prize – Sri Thyaga Brahma Gana Sabha, D. Pattammal Compositions.",
        ],
      },
      {
        year: "2016",
        entries: [
          "First Prize – Naalaiya Sigarangal, Junior Vocal.",
          "Second Prize – Ambattur Visaka Irai Isai Peravai, Vocal Competition.",
          "First Prize – Sri Thyaga Brahma Gana Sabha, D. Pattammal Compositions (Junior).",
          "First Prize – Mahathi Academy of Music & Dance, Junior Vocal.",
          "Second Prize – Annanagar Ladies Association, Vocal Competition.",
        ],
      },
      {
        year: "2015",
        entries: [
          "Second Prize – Mahathi Academy of Music & Dance, Junior Vocal Competition.",
        ],
      },
      {
        year: "2014",
        entries: [
          "First Prize – Mahathi Academy of Music & Dance, Sub-Junior Vocal Competition.",
        ],
      },
    ],
  },
  {
    number: "02",
    title: "Concerts & Performances",
    years: [
      {
        year: "2026",
        entries: [
          "Dhanurmasa Bhajanai, Kanchi Kamakoti Peetam.",
          "Maha Shivaratri concert, Kumaran Kundram Temple, featuring Shiva Ashtottara Keerthanas of Harikesanallur Muthiah Bhagavathar.",
          "Concert on Purandara Dasa Devaranamas, Ambattur Visakha Irai Isai Peravai.",
          "Vocal duet concert with Advait Murti, Sri Ayyappa Seva Samajam.",
          "Navaratri concert, Skandasramam, Selaiyur.",
          "Concert at Kumaran Kundram Temple.",
        ],
      },
      {
        year: "2025",
        entries: [
          "Male vocal duet concert with Advait Murti at Kamakshi Amman Temple, Villivakkam.",
        ],
      },
      {
        year: "2024",
        entries: [
          "Chandramouleeswara Pooja, Kanchi Mutt.",
          "Guruvayur Sangeetholsavam, Guruvayur.",
        ],
      },
      {
        year: "2023",
        entries: [
          "Thyagaraja Utsavam, Thiruvaiyaru.",
          "Chembai Sangeetholsavam, Guruvayur.",
          "Confluence of Composers – Lecture-Demonstration Series, Sri Ranga Academy of Fine Arts, featuring Shiva Ashtottara Shatanama Kritis of Harikesanallur Muthiah Bhagavathar.",
          "Performances at Ganapathy Sachchidananda Ashram and Ekambareswarar Temple, Aminjikarai.",
        ],
      },
      {
        year: "2022",
        entries: [
          "Solo concerts at Thirumani Amman Temple and Kamakshi Amman Temple, Villivakkam.",
          "Chembai Sangeetholsavam, Guruvayur.",
          "Third Ulaga Thiruppugazh Adiyargal Sangamam, North Carolina, USA.",
          "Markazhi Isai Kondattam, Parthasarathy Swamy Temple, Triplicane.",
          "Namasankeerthanam at Kanchi Mutt and Bhaktha Anjaneya Temple, Kottivakkam.",
          "Television performance for Sankara TV.",
        ],
      },
      {
        year: "2021",
        entries: [
          "Online concerts for International Music Premier League, Music of Madras, Music of Bombay and Music of Bangalore.",
          "Chembur Murugan Kovil Thaipoosam Mahotsavam.",
          "Namasankeerthanam at Thapovanam, Thirukkoyilur.",
          "Navaratri performances at Sri Kalikambal Temple, Chennai.",
          "Featured presentations for Karpagam Sangeetha Vidyalayam's Varnamala series.",
        ],
      },
      {
        year: "2020",
        entries: [
          "Online concert for Sri Mahaganapathi Sapthaham, Sankarapuram.",
          "Navaratri Sangeetha Samarpanam, Karpagam Sangeetha Vidyalayam.",
        ],
      },
      {
        year: "2019",
        entries: [
          "Thyagaraja Aradhana, Thiruvaiyaru.",
          "Chembai Sangeetholsavam.",
          "Nalayasigarangal Markazhi Music Festival – one-hour solo concert.",
          "Performances at Bharat Kalachar, Krishna Gana Sabha and several temples across Chennai.",
          "Group presentations of Divya Prabandham and Azhwar Pasurams.",
        ],
      },
    ],
  },
  {
    number: "03",
    title: "Broadcasts & Television",
    years: [
      {
        year: "2021–22",
        entries: [
          "Selected among the Top 10 contestants of Vijay TV's Super Singer Junior Season 8.",
        ],
      },
      {
        year: "2020",
        entries: [
          "Selected among the Top 20 contestants of Vijay TV's Super Singer Junior Season 7.",
        ],
      },
      {
        year: "Other appearances",
        entries: [
          "Featured in All India Radio, Chennai B broadcasts.",
          "Featured in Colors TV's Bhajan Samrat programme alongside Mahathi Academy.",
          "Participated in television and digital music productions for Sankara TV and various online music platforms.",
          "Recorded devotional and classical compositions for Karpagam Sangeetha Vidyalayam and Mahathi Academy.",
        ],
      },
    ],
  },
  {
    number: "04",
    title: "Other Recognition & Contributions",
    years: [
      {
        year: "2026",
        entries: [
          "Served as a judge for the Interhouse Carnatic music competition at SBOA School and Junior College.",
        ],
      },
      {
        year: "2024",
        entries: [
          "Served as a judge for an interdepartmental Carnatic music competition at Ethiraj College for Women.",
        ],
      },
      {
        year: "2022–23",
        entries: [
          "Served as Deputy Minister for Information and Broadcasting in the school parliament.",
        ],
      },
      {
        year: "2022",
        entries: [
          "Participated in the CCRT scholarship interview.",
        ],
      },
      {
        year: "Other contributions",
        entries: [
          "Presented a lecture-demonstration on Shiva Ashtottara Shatanama Kritis of Harikesanallur Muthiah Bhagavathar.",
        ],
      },
    ],
  },
];

const videos: Video[] = [
  {
    id: "7dsg6sxqO6s",
    title: "Carnatic vocal performance",
    caption: "PERFORMANCE 01",
  },
  {
    id: "zO-egbO8WXs",
    title: "Carnatic vocal performance",
    caption: "PERFORMANCE 02",
  },
];

function Navbar() {
  const navigation = [
    { label: "About", href: "/#about" },
    { label: "Research", href: "/#research" },
    { label: "Music", href: "/music", active: true },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="navbar">
      <nav className="site-container nav-inner" aria-label="Main navigation">
        <Link href="/" className="brand" aria-label="Harikrishnan Mahesh home">
          Harikrishnan Mahesh<span>.</span>
        </Link>

        <div className="nav-links">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={item.active ? "active" : undefined}
              aria-current={item.active ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

function VideoSection() {
  return (
    <section
      className="site-container music-page-videos"
      aria-labelledby="performances-heading"
    >
      <div className="section-label">01 / SELECTED PERFORMANCES</div>

      <div className="music-video-heading">
        <div>
          <h2 className="section-heading" id="performances-heading">
            A voice, across stages.
          </h2>

          <p className="section-description">
            A selection of Carnatic performances, television appearances and
            musical collaborations.
          </p>
        </div>

        <a
          className="music-channel-link"
          href="https://www.youtube.com/@hamsanadam_hkr"
          target="_blank"
          rel="noopener noreferrer"
        >
          VISIT YOUTUBE CHANNEL <span>↗</span>
        </a>
      </div>

      <div className="music-video-grid">
        {videos.map((video) => (
          <div className="music-video-item" key={video.id}>
            <div className="music-video-frame">
              <iframe
                src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>

            <span className="music-video-caption">{video.caption}</span>
          </div>
        ))}
      </div>

      <div className="music-instagram-section">
        <a
          href="https://www.instagram.com/harikrishnan_2k6/reel/DHNNmYZvfK5/"
          target="_blank"
          rel="noopener noreferrer"
          className="instagram-preview-card"
          aria-label="Watch Harikrishnan performing at Saaral Thiruvizha on Instagram"
        >
          <div className="instagram-preview-image">
            <Image
              src="/music/stage.jpg"
              alt="Harikrishnan performing at Saaral Thiruvizha"
              fill
              sizes="(max-width: 768px) 100vw, 460px"
            />
          </div>

          <div className="instagram-preview-content">
            <div className="instagram-preview-platform">
              <span className="instagram-mark" aria-hidden="true">
                ◎
              </span>
              <span>INSTAGRAM</span>
            </div>

            <h3 className="instagram-preview-title">
              Harikrishnan Rekha (@harikrishnan_2k6)
            </h3>

            <p>
              At @saaral_tamizh_mandram Saaral Thiruvizha on Tuesday!
              Vaaippukku nandri ❤️
            </p>

            <span className="instagram-preview-link">
              VIEW ON INSTAGRAM ↗
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}

function ArchiveSection() {
  return (
    <section
      className="site-container music-page-archive"
      aria-labelledby="archive-heading"
    >
      <div className="section-label">02 / THE ARCHIVE</div>

      <h2 className="section-heading" id="archive-heading">
        Musical Journey &amp; Achievements.
      </h2>

      <p className="section-description">
        A chronological record of competitions, performances, broadcasts and
        contributions spanning over a decade of musical engagement.
      </p>

      <div className="music-archive-list">
        {archive.map((category, index) => (
          <details
            className="music-archive-category"
            key={category.number}
            open={index === 0}
          >
            <summary className="music-archive-summary">
              <span className="music-archive-number">{category.number}</span>

              <span className="music-archive-title">{category.title}</span>

              <span className="music-archive-toggle" aria-hidden="true">
                +
              </span>
            </summary>

            <div className="music-archive-content">
              {category.years.map((group) => (
                <div className="music-year-group" key={group.year}>
                  <h3 className="music-year">{group.year}</h3>

                  <ul className="music-entry-list">
                    {group.entries.map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        ))}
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


export default function MusicPage() {
  return (
    <>
      <Navbar />

      <main className="music-page">
        <section className="site-container music-page-hero">
          <div className="section-label">MUSIC / CARNATIC VOCAL</div>

          <div className="music-hero-layout">
            <div className="music-hero-copy">
              <h1 className="music-page-title">
                A life shaped
                <br />
                by <span>music.</span>
              </h1>

              <p className="music-page-intro">
                A musical journey spanning over a decade of Carnatic music,
                from early vocal competitions and television appearances to
                solo concerts, collaborative performances and musical
                explorations.
              </p>
            </div>

            <div className="music-hero-illustration">
              <Tanpura />
            </div>
          </div>
        </section>

        <VideoSection />
        <ArchiveSection />
      </main>

      <SignalWaveform />
      <Footer />
    </>
  );
}
