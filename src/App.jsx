import { useEffect, useState, useRef } from "react";
import "./App.css"; // gaya tetap bisa taruh di sini
import a from "./assets/a.png";
import brain from "./assets/brain.png";
import siaga from "./assets/Siaga-gempa.png";
import iki from "./assets/iki.png";
import mysql from "./assets/mysql.png";

function App() {
  // 🔹 State untuk typewriter
  const [displayText, setDisplayText] = useState("");
  const [typing, setTyping] = useState(true);
  const iRef = useRef(0);

  const text = "Hello, I am Nugraha, a Web Developer.";
  const speed = 80;
  const delay = 1500;

  useEffect(() => {
    let timer;

    const typeWriter = () => {
      if (typing) {
        if (iRef.current <= text.length) {
          setDisplayText(text.substring(0, iRef.current));
          iRef.current++;
          timer = setTimeout(typeWriter, speed);
        } else {
          setTyping(false);
          timer = setTimeout(typeWriter, delay); // jeda sebelum hapus
        }
      } else {
        if (iRef.current >= 0) {
          setDisplayText(text.substring(0, iRef.current));
          iRef.current--;
          timer = setTimeout(typeWriter, speed / 2); // hapus lebih cepat
        } else {
          setTyping(true);
          timer = setTimeout(typeWriter, delay); // jeda sebelum ulang
        }
      }
    };

    timer = setTimeout(typeWriter, speed);

    return () => clearTimeout(timer);
  }, [typing]);

  // 🔹 Scroll arrow
  const cardsRef = useRef(null);
  const handleScroll = () => {
    if (cardsRef.current) {
      cardsRef.current.scrollBy({ left: 260, behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* Header */}
      <header>
        <h2>Nugraha</h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#profile">Profile</a>
          <a href="#featured">Featured</a>
          <a href="#skill">Skill</a>
        </nav>
      </header>
      <hr className="separator" />

      {/* Intro */}
      <div className="intro" id= "home">
        <div className="intro-photo">
          <img src={iki} alt="profile" />
        </div>
        <div className="intro-text">
          <h1>
            <span>{displayText}</span>
            <span className="cursor">|</span>
          </h1>
        </div>
        <div className="intro-buttons">
          <a href="CV_Rizky Nugraha.pdf (10).pdf" className="cv-btn" download>
            <i className="fas fa-download"></i> Download CV
          </a>
        </div>
      </div>

      {/* Biography */}
      <section className="biography scroll" id= "profile">
        <div className="bio-text">
          <h2>Biography</h2>
          <h3>What I do</h3>
          <p>
            Build and maintain websites,
            <span className="highlight">frontend dev</span> also have a
            mentorship called <span className="highlight2">MOFON</span>. My
            motto is <br />
            <em>Beauty and function in equal measure as priority.</em>
          </p>
        </div>

        <div className="bio-card-container fade-in">
          <div className="bio-cards fade-in" ref={cardsRef}>
            <div className="bio-card">
              <div className="icon-circle">
                <i className="fas fa-code"></i>
              </div>
              <h4>Web Development</h4>
              <p>
                You will receive a customized plan for your fitness journey, and
                lots of support.
              </p>
            </div>
            <div className="bio-card">
              <div className="icon-circle">
                <i className="fas fa-code"></i>
              </div>
              <h4>Web Development</h4>
              <p>
                You will receive a customized plan for your fitness journey, and
                lots of support.
              </p>
            </div>
            <div className="bio-card">
              <div className="icon-circle">
                <i className="fas fa-pen-ruler"></i>
              </div>
              <h4>UX Research</h4>
              <p>
                You will receive a customized plan for your fitness journey, and
                lots of support.
              </p>
            </div>
            <div className="bio-card">
              <div className="icon-circle">
                <i className="fas fa-paint-brush"></i>
              </div>
              <h4>Design Systems</h4>
              <p>
                You will receive a customized plan for your fitness journey, and
                lots of support.
              </p>
            </div>
          </div>
          <div className="arrow-icon" onClick={handleScroll}>
            <i className="fas fa-arrow-right"></i>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="featured scroll" id= "featured">
        <h2>Featured Project</h2>

        <div className="featured-item">
          <div className="featured-image-wrapper">
            <img src={a} alt="Bolder Project" />
          </div>
          <div className="featured-text">
            <h4>UI/UX Design</h4>
            <h3>ASANKA</h3>
            <p>
            Design and prototype a rental website that makes vehicle rental
            easy. Features such as Digital Vehicle Search, Online Booking,
            Real-time Vehicle Tracking, and Online Transaction and Payment
            History ensure a convenient and efficient vehicle rental experience.
            </p>
          </div>
        </div>

        <div className="featured-item">
          <div className="featured-image-wrapper">
            <img src={brain} alt="Kerja Mantul" />
          </div>
          <div className="featured-text">
            <h4>Web Development</h4>
            <h3>TumorVision</h3>
            <p> Serrow restructured and designed core pages, creating interactive
            elements that put users in control and allowed them to discover the
            information needed to make a decision.</p>
          </div>
        </div>

        <div className="featured-item">
          <div className="featured-image-wrapper">
            <img src={siaga} alt="Kerja Mantul" />
          </div>
          <div className="featured-text">
            <h4>Web Development</h4>
            <h3>Siaga Gempa</h3>
            <p>Serrow restructured and designed core pages, creating interactive
            elements that put users in control and allowed them to discover the
            information needed to make a decision.</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="skill fade-in" id="skill">
        <h2>Skill</h2>
        <div className="cardss">
          <div className="snippet">
            <h3>React js</h3>
            <img
              src="https://cdn-icons-png.flaticon.com/512/919/919851.png"
              alt="React Icon"
            />
          </div>
          <div className="snippet">
            <h3>JavaScript</h3>
            <img
              src="https://cdn-icons-png.flaticon.com/512/5968/5968292.png"
              alt="JavaScript Icon"
            />
          </div>
          <div className="snippet">
            <h3>Mysql</h3>
            <img src={mysql} alt="MySQL Icon" />
          </div>
          <div className="snippet">
            <h3>CSS</h3>
            <img
              src="https://cdn-icons-png.flaticon.com/512/732/732190.png"
              alt="CSS Icon"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
