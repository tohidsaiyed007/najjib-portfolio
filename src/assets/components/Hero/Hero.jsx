// import React from "react";
// import "./Hero.css";
// import { ArrowUpRight, Download, ChevronDown } from "lucide-react";

// const Hero = () => {
//   return (
//     <section className="hero-section" id="home">

//       {/* Background Image */}
//       <div className="hero-bg"></div>
//       <div className="hero-overlay"></div>

//       <div className="hero-container">

//         {/* Left Content */}
//         <div className="hero-content">

//           <div className="hero-tag">
//             <span></span>
//             ARCHITECTURE & INTERIOR DESIGN
//           </div>

//           <h1>
//             Designing
//             <br />
//             <span>Spaces</span> That
//             <br />
//             Inspire.
//           </h1>

//           <h2>
//             I'm <span>Najib Ahmed</span>
//           </h2>

//           <p>
//             Architecture Designer & 3D Visualizer passionate
//             about creating modern, elegant and functional spaces.
//             Turning creative concepts into beautiful architectural
//             experiences.
//           </p>

//           {/* Buttons */}
//           <div className="hero-buttons">

//             <a href="#projects" className="hero-btn primary-btn">
//               Explore My Work
//               <ArrowUpRight size={19} />
//             </a>

//             <a href="#contact" className="hero-btn secondary-btn">
//               Let's Talk
//             </a>

//           </div>

//           {/* Software */}
//           <div className="hero-software">
//             <span>EXPERTISE IN</span>
//             <div>
//               AUTOCAD <b>·</b> 3DS MAX <b>·</b> V-RAY <b>·</b> LUMION
//             </div>
//           </div>

//         </div>

//         {/* Right Side */}
//         <div className="hero-side-text">
//           <span>01 / 07</span>
//           <div></div>
//           <p>CREATIVE ARCHITECTURAL DESIGN</p>
//         </div>

//       </div>

//       {/* Bottom */}
//       <div className="hero-bottom">

//         <span>JHUNJHUNU, RAJASTHAN</span>

//         <a href="#about">
//           SCROLL TO EXPLORE
//           <ChevronDown size={17} />
//         </a>

//         <span>EST. DESIGN & VISION</span>

//       </div>

//     </section>
//   );
// };

// export default Hero;











import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-section" id="home">

      <div className="hero-background-text">
        ARCHITECTURE
      </div>

      <div className="hero-container">

        {/* LEFT CONTENT */}

        <div className="hero-content">

          <div className="hero-top-label">
            <span className="hero-line"></span>
            ARCHITECTURAL DESIGNER & VISUALIZER
          </div>

          <h1>
            NAJIB
            <br />
            <span>AHMED</span>
          </h1>

          <h2>
            Designing Spaces.
            <br />
            <span>Creating Experiences.</span>
          </h2>

          <p className="hero-description">
            Passionate Architectural Designer specializing in
            AutoCAD drafting, 2D planning, 3D modeling,
            interior design and architectural visualization.
            Transforming creative concepts into meaningful
            architectural spaces.
          </p>

          {/* BUTTONS */}

          <div className="hero-buttons">

            <a href="#projects" className="hero-btn-primary">
              EXPLORE MY WORK <span>↗</span>
            </a>

            <a href="#contact" className="hero-btn-secondary">
              CONTACT ME
            </a>

          </div>

          {/* BOTTOM DETAILS */}

          <div className="hero-details">

            <div>
              <span>01</span>
              <p>ARCHITECTURAL<br />DESIGN</p>
            </div>

            <div>
              <span>02</span>
              <p>3D MODELING &<br />VISUALIZATION</p>
            </div>

            <div>
              <span>03</span>
              <p>INTERIOR<br />DESIGN</p>
            </div>

          </div>

        </div>

        {/* RIGHT IMAGE */}

        <div className="hero-image-wrapper">

          <div className="hero-image-outline"></div>

          <div className="hero-image">

            <img
              src="/NAJJIB.jpeg"
              alt="Najib Ahmed - Architectural Designer"
            />

          </div>

          <div className="hero-image-number">
            01 / PROFILE
          </div>

          <div className="hero-floating-card">

            <span>DESIGN PHILOSOPHY</span>

            <h3>
              Creativity
              <br />
              Meets Precision.
            </h3>

            <div className="floating-line"></div>

          </div>

          <div className="hero-vertical-text">
            PORTFOLIO — 2026
          </div>

        </div>

      </div>

      {/* SCROLL INDICATOR */}

      <div className="hero-scroll">

        <span>SCROLL TO EXPLORE</span>

        <div className="scroll-line"></div>

      </div>

    </section>
  );
};

export default Hero;