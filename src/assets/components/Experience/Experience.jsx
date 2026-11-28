import React from "react";
import "./Experience.css";

const experience = [
  {
    number: "01",
    title: "AutoCAD Designer",
    type: "PROFESSIONAL EXPERIENCE",
    description:
      "Creating professional architectural drawings, 2D layouts and 3D design representations.",
    responsibilities: [
      "Collaborating with internal teams on project designs.",
      "Preparing structured layouts and sketches for design presentations.",
      "Working with production and planning teams.",
      "Creating 2D ground plans and maintaining as-built drawings.",
      "Drafting site plans, ground plans and detailed layouts.",
      "Developing 3D models from architectural concepts.",
    ],
  },
  {
    number: "02",
    title: "3D Architectural Modeling",
    type: "DESIGN & VISUALIZATION",
    description:
      "Transforming architectural concepts into detailed three-dimensional representations.",
    responsibilities: [
      "3D modeling of architectural elements.",
      "Interior and exterior visualization.",
      "Architectural design presentations.",
      "Creating realistic design representations.",
    ],
  },
];

const Experience = () => {
  return (
    <section className="experience-section" id="experience">

      <div className="experience-container">

        <div className="experience-heading">

          <span>MY PROFESSIONAL JOURNEY</span>

          <h2>
            Experience &
            <br />
            <i>Expertise.</i>
          </h2>

          <p>
            My professional journey in architectural
            drafting, 3D modeling and design visualization.
          </p>

        </div>

        <div className="experience-timeline">

          {experience.map((item) => (

            <div className="experience-card" key={item.number}>

              <div className="experience-number">
                {item.number}
              </div>

              <div className="experience-content">

                <span>{item.type}</span>

                <h3>{item.title}</h3>

                <p className="experience-description">
                  {item.description}
                </p>

                <h4>KEY RESPONSIBILITIES</h4>

                <ul>
                  {item.responsibilities.map((task, index) => (
                    <li key={index}>{task}</li>
                  ))}
                </ul>

              </div>

              <div className="experience-icon">
                ↗
              </div>

            </div>

          ))}

        </div>

        <div className="experience-footer">
          <span>DESIGN</span>
          <div></div>
          <span>DETAIL</span>
          <div></div>
          <span>PRECISION</span>
        </div>

      </div>

    </section>
  );
};

export default Experience;