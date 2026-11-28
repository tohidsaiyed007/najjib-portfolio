// import React from "react";
// import "./About.css";
// import { ArrowUpRight, Award, BriefcaseBusiness, GraduationCap } from "lucide-react";

// const About = () => {
//   return (
//     <section className="about-section" id="about">

//       <div className="about-container">

//         {/* Section Heading */}
//         <div className="about-heading">
//           <span className="about-label">ABOUT ME</span>

//           <h2>
//             Creating Spaces,
//             <br />
//             <span>Building Dreams.</span>
//           </h2>
//         </div>

//         {/* Main Content */}
//         <div className="about-content">

//           {/* Left Side */}
//           <div className="about-left">

//             <div className="about-image-wrapper">
//               <img
//                 src="/images/project-05.webp"
//                 alt="Najib Ahmed Architecture Project"
//               />

//               <div className="about-image-overlay">
//                 <span>DESIGN WITH PURPOSE</span>
//               </div>
//             </div>

//             <div className="about-experience-badge">
//               <span>01+</span>
//               <p>YEAR OF<br />PROFESSIONAL EXPERIENCE</p>
//             </div>

//           </div>

//           {/* Right Side */}
//           <div className="about-right">

//             <span className="about-subtitle">
//               ARCHITECTURE DESIGNER & 3D VISUALIZER
//             </span>

//             <h3>
//               Hello, I'm <span>Najib Ahmed.</span>
//             </h3>

//             <p className="about-description">
//               I am an Architecture Designer passionate about
//               creating modern, elegant and functional spaces.

//               With professional experience in architectural
//               drafting, 2D/3D modeling, interior design and
//               exterior visualization, I focus on transforming
//               creative ideas into meaningful architectural designs.
//             </p>

//             <p className="about-description">
//               My expertise includes AutoCAD, 3DS MAX, V-Ray,
//               Lumion, SketchUp and Photoshop. I enjoy exploring
//               innovative design concepts and creating detailed
//               architectural visualizations.
//             </p>

//             {/* Information Cards */}
//             <div className="about-info-grid">

//               <div className="about-info-card">
//                 <GraduationCap />
//                 <div>
//                   <h4>Education</h4>
//                   <p>Master Diploma in Architecture</p>
//                 </div>
//               </div>

//               <div className="about-info-card">
//                 <BriefcaseBusiness />
//                 <div>
//                   <h4>Experience</h4>
//                   <p>July 2023 – September 2024</p>
//                 </div>
//               </div>

//               <div className="about-info-card">
//                 <Award />
//                 <div>
//                   <h4>Specialization</h4>
//                   <p>2D & 3D Architectural Design</p>
//                 </div>
//               </div>

//             </div>

//             <a href="#projects" className="about-button">
//               Explore My Projects
//               <ArrowUpRight size={19} />
//             </a>

//           </div>

//         </div>

//         {/* Bottom Statistics */}
//         <div className="about-stats">

//           <div className="about-stat">
//             <h3>6+</h3>
//             <p>DESIGN SOFTWARES</p>
//           </div>

//           <div className="about-stat">
//             <h3>2D/3D</h3>
//             <p>DESIGN EXPERTISE</p>
//           </div>

//           <div className="about-stat">
//             <h3>2023</h3>
//             <p>PROFESSIONAL JOURNEY</p>
//           </div>

//           <div className="about-stat">
//             <h3>100%</h3>
//             <p>DESIGN PASSION</p>
//           </div>

//         </div>

//       </div>

//     </section>
//   );
// };

// export default About;




















import React, { useState } from "react";
import "./About.css";

const About = () => {

  const [activeImage, setActiveImage] = useState(null);

  return (
    <section className="about-section" id="about">

      <div className="about-container">

        {/* LEFT CONTENT */}

        <div className="about-content">

          <span className="about-label">
            ABOUT THE DESIGNER
          </span>

          <h2>
            Behind Every
            <br />
            <i>Great Design.</i>
          </h2>

          <h3>Najib Ahmed</h3>

          <p>
            I am an Architectural Designer passionate about
            creating functional, elegant and innovative spaces.
            My expertise includes architectural drafting,
            AutoCAD, 2D planning, 3D modeling, interior design
            and architectural visualization.
          </p>

          <p>
            I believe every architectural project tells a story.
            My goal is to transform ideas into meaningful
            designs through creativity, precision and attention
            to detail.
          </p>

          <div className="about-information">

            <div>
              <span>PROFESSION</span>
              <h4>Architectural Designer</h4>
            </div>

            <div>
              <span>LOCATION</span>
              <h4>Rajasthan; India</h4>
            </div>

            <div>
              <span>EXPERIENCE</span>
              <h4> 4 YEAR+ (OMAN) </h4>
            </div>


              <div>
              <span>PROJACT</span>
              <h4>500+</h4>
            </div>

          </div>

          <a href="#contact" className="about-button">
            LET'S CONNECT ↗
          </a>

        </div>

        {/* RIGHT CERTIFICATE */}

        <div className="about-certificate">

          <div className="certificate-heading">

            <span>MY DOCUMENTATION</span>

            <h3>Educational Credentials</h3>

            <p>
              Certificate Gallery – Front & Back
            </p>

          </div>

          <div className="certificate-images">

            {/* FRONT */}

            <div
              className="certificate-card"
              onClick={() => setActiveImage("/front.jpeg")}
            >

              <div className="certificate-image">
                <img
                  src="/front.jpeg"
                  alt="Certificate Front Side"
                />

                <div className="certificate-overlay">
                  <span>VIEW DOCUMENT ↗</span>
                </div>
              </div>

              <div className="certificate-caption">
                <span>01 / FRONT SIDE</span>
                <h4>Front Certificate</h4>
              </div>

            </div>

            {/* BACK */}

            <div
              className="certificate-card"
              onClick={() => setActiveImage("/back.jpeg")}
            >

              <div className="certificate-image">
                <img
                  src="/back.jpeg"
                  alt="Certificate Back Side"
                />

                <div className="certificate-overlay">
                  <span>VIEW DOCUMENT ↗</span>
                </div>
              </div>

              <div className="certificate-caption">
                <span>02 / BACK SIDE</span>
                <h4>Back Certificate</h4>
              </div>

            </div>

          </div>

          <div className="certificate-note">
            <span>✦</span>
            Professional Documents & Credentials
          </div>

        </div>

      </div>

      {/* FULLSCREEN IMAGE PREVIEW */}

      {activeImage && (

        <div
          className="certificate-modal"
          onClick={() => setActiveImage(null)}
        >

          <button
            className="certificate-close"
            onClick={() => setActiveImage(null)}
          >
            ×
          </button>

          <img
            src={activeImage}
            alt="Certificate Full Preview"
            onClick={(e) => e.stopPropagation()}
          />

        </div>

      )}

    </section>
  );
};

export default About;