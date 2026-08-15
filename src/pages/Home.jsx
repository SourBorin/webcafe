import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Home.css";

// Reuse whatever cafe photos already live in your assets folder.
// Swap these for real shots of your space whenever you have them.
import photo1 from "../assets/OIP.jpg";
import photo2 from "../assets/OIP (1).jpg";
import photo3 from "../assets/OIP (2).jpg";
import photo4 from "../assets/OIP (3).jpg";

const menuHighlights = [
  {
    khmer: "កាហ្វេព្រៃខ្មៅ",
    en: "Prey Black",
    desc: "ដីជ្រៅ ក្រអូបស្រូវថូវ ដុតដោយដៃរាល់ព្រឹក",
    price: "$2.00",
  },
  {
    khmer: "កាហ្វេទឹកដោះគោ",
    en: "Kaffe Sraeung",
    desc: "កាហ្វេខ្មៅចម្រុះជាមួយទឹកដោះគោបានស្រស់",
    price: "$2.50",
  },
  {
    khmer: "កាហ្វេទឹកកក",
    en: "Iced Prey",
    desc: "ត្រជាក់ស្រស់ សម្រាប់ថ្ងៃក្តៅនៅភ្នំពេញ",
    price: "$2.25",
  },
  {
    khmer: "បង្អែមខ្នុរដុត",
    en: "Roasted Banana Cake",
    desc: "ធ្វើថ្មីរាល់ថ្ងៃនៅផ្ទះបំពង",
    price: "$1.75",
  },
];

const steps = [
  {
    title: "ភ្នំដូងគិរី",
    body: "គ្រាប់កាហ្វេចម្រើនក្នុងម្លប់ព្រៃភ្នំដូងគិរី កំពស់ជាង៨០០ម៉ែត្រ",
  },
  {
    title: "ចម្រាញ់ដោយដៃ",
    body: "ដុតជាបាច់តូចៗ ២ដងក្នុងមួយសប្តាហ៍ ដើម្បីរក្សាក្លិនឱ្យស្រស់",
  },
  {
    title: "ចាក់ជូនអ្នក",
    body: "ចាក់ពីម៉ោង៦ព្រឹក មុនអ្នកមកដល់តុរបស់អ្នកទៀត",
  },
];

function SteamDivider() {
  return (
    <svg
      className="steam-divider"
      viewBox="0 0 240 40"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 20 Q 30 0, 60 20 T 120 20 T 180 20 T 240 20" />
    </svg>
  );
}

export default function Home() {
  const [visible, setVisible] = useState({});
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible((prev) => ({ ...prev, [entry.target.dataset.reveal]: true }));
          }
        });
      },
      { threshold: 0.15 }
    );

    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const register = (key) => (el) => {
    if (el) sectionRefs.current[key] = el;
  };

  return (
    <div className="home">
      <Navbar />

      {/* HERO */}
      <header className="hero">
        <div className="hero__mountains" aria-hidden="true">
          <svg viewBox="0 0 1200 300" preserveAspectRatio="none">
            <path className="ridge ridge--back" d="M0 300 L0 180 L200 90 L420 200 L620 60 L860 190 L1050 120 L1200 210 L1200 300 Z" />
            <path className="ridge ridge--front" d="M0 300 L0 240 L160 160 L360 250 L560 150 L780 260 L980 170 L1200 250 L1200 300 Z" />
          </svg>
        </div>

        <div className="hero__content">
          <p className="eyebrow">ភ្នំពេញ • ដុតដោយដៃ</p>
          <h1 className="hero__title">ព្រៃកាហ្វេ</h1>
          <p className="hero__tagline">
            កាហ្វេចម្រាញ់ពីភ្នំដូងគិរី ដុតស្រស់រាល់ថ្ងៃ ចាក់ជូនអ្នកនៅចំកណ្តាលទីក្រុង
          </p>
          <div className="hero__actions">
            <a href="/menu" className="btn btn--primary">មើលមុខម្ហូប</a>
            <a href="/contact" className="btn btn--ghost">កក់តុ</a>
          </div>
        </div>

        <div className="hero__cup" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <path className="steam-line s1" d="M45 60 Q 35 45, 45 30 Q 55 15, 45 0" />
            <path className="steam-line s2" d="M65 60 Q 55 45, 65 30 Q 75 15, 65 0" />
            <path
              className="cup"
              d="M25 55 h60 l-6 40 a10 10 0 0 1 -10 8 H41 a10 10 0 0 1 -10 -8 Z"
            />
            <path className="handle" d="M85 65 a14 14 0 0 1 0 22" />
            <rect className="saucer" x="18" y="103" width="74" height="6" rx="3" />
          </svg>
        </div>
      </header>

      <SteamDivider />

      {/* ORIGIN STORY */}
      <section
        className={`origin ${visible.origin ? "is-visible" : ""}`}
        data-reveal="origin"
        ref={register("origin")}
      >
        <div className="origin__grid">
          {steps.map((step, i) => (
            <div className="origin__card" key={step.title} style={{ transitionDelay: `${i * 120}ms` }}>
              <span className="origin__mark">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MENU HIGHLIGHTS */}
      <section
        className={`menu-strip ${visible.menu ? "is-visible" : ""}`}
        data-reveal="menu"
        ref={register("menu")}
      >
        <div className="section-head">
          <h2>មុខម្ហូបពិសេស</h2>
          <a href="/menu" className="link-arrow">មើលទាំងអស់ →</a>
        </div>
        <div className="menu-strip__row">
          {menuHighlights.map((item) => (
            <div className="menu-item" key={item.en}>
              <div className="menu-item__top">
                <h4>{item.khmer}</h4>
                <span className="price">{item.price}</span>
              </div>
              <p className="menu-item__en">{item.en}</p>
              <p className="menu-item__desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section
        className={`gallery ${visible.gallery ? "is-visible" : ""}`}
        data-reveal="gallery"
        ref={register("gallery")}
      >
        <img src={photo1} alt="ខ្នងកាហ្វេ ព្រៃកាហ្វេ" className="gallery__img gallery__img--tall" />
        <img src={photo2} alt="តុកៅអីនៅព្រៃកាហ្វេ" className="gallery__img" />
        <img src={photo3} alt="ការចាក់កាហ្វេ" className="gallery__img" />
        <img src={photo4} alt="បរិយាកាសខាងក្នុងហាង" className="gallery__img gallery__img--wide" />
      </section>

      {/* TESTIMONIAL */}
      <section
        className={`quote ${visible.quote ? "is-visible" : ""}`}
        data-reveal="quote"
        ref={register("quote")}
      >
        <p className="quote__text">
          “ខ្ញុំមកទីនេះស្ទើរតែរាល់ព្រឹក ក្លិនកាហ្វេនៅទីនេះមិនដូចកន្លែងណាឡើយ”
        </p>
        <p className="quote__by">— សុភា, អតិថិជនប្រចាំ</p>
      </section>

      {/* HOURS + CTA */}
      <section
        className={`visit ${visible.visit ? "is-visible" : ""}`}
        data-reveal="visit"
        ref={register("visit")}
      >
        <div className="visit__box">
          <h2>ចង់មកទស្សនា?</h2>
          <ul className="visit__hours">
            <li><span>ច័ន្ទ – សុក្រ</span><span>៦:០០ព្រឹក – ៨:០០យប់</span></li>
            <li><span>សៅរ៍ – អាទិត្យ</span><span>៧:០០ព្រឹក – ១០:០០យប់</span></li>
          </ul>
          <a href="/contact" className="btn btn--primary">មើលទីតាំង</a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
