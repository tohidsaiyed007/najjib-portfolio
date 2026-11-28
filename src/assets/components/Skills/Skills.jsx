import React from "react";
import "./Skills.css";

const skills = [
  {
    number: "01",
    name: "AutoCAD",
    category: "2D DRAFTING",
    level: "Architectural Drafting",
  },
  {
    number: "02",
    name: "3DS MAX",
    category: "3D MODELING",
    level: "3D Architectural Modeling",
  },
  {
    number: "03",
    name: "V-Ray",
    category: "RENDERING",
    level: "Photorealistic Rendering",
  },
  {
    number: "04",
    name: "Lumion",
    category: "VISUALIZATION",
    level: "Architectural Visualization",
  },
  {
    number: "05",
    name: "SketchUp",
    category: "3D DESIGN",
    level: "3D Concept Modeling",
  },
  {
    number: "06",
    name: "Photoshop",
    category: "PRESENTATION",
    level: "Architectural Presentation",
  },
];

const Skills = () => {
  return (
    <section className="skills-section" id="skills">

      <div className="skills-container">

        <div className="skills-heading">
          <span>MY EXPERTISE</span>

          <h2>
            Tools Behind
            <br />
            <i>My Creativity.</i>
          </h2>

          <p>
            Combining creativity with professional
            architectural software to transform ideas
            into realistic designs.
          </p>
        </div>

        <div className="skills-grid">

          {skills.map((skill) => (
            <div className="skill-card" key={skill.number}>

              <div className="skill-card-top">
                <span>{skill.number}</span>
                <span className="skill-dot"></span>
              </div>

              <div className="skill-card-content">

                <span className="skill-category">
                  {skill.category}
                </span>

                <h3>{skill.name}</h3>

                <p>{skill.level}</p>

              </div>

              <div className="skill-card-bottom">
                <span>ARCHITECTURAL DESIGN</span>
                <span>↗</span>
              </div>

            </div>
          ))}

        </div>

        <div className="skills-bottom">
          <span>CREATIVITY</span>
          <div></div>
          <span>PRECISION</span>
          <div></div>
          <span>INNOVATION</span>
        </div>

      </div>

    </section>
  );
};

export default Skills;