// // import React, { useState } from "react";
// // import "./Projects.css";
// // import { ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";

// // const projects = [
// //   {
// //     id: 1,
// //     title: "Luxury Modern Villa",
// //     category: "Residential",
// //     image: "/images/project-01.webp",
// //   },
// //   {
// //     id: 2,
// //     title: "Contemporary Architecture",
// //     category: "Residential",
// //     image: "/images/project-02.webp",
// //   },
// //   {
// //     id: 3,
// //     title: "Modern Mosque Design",
// //     category: "Commercial",
// //     image: "/images/project-03.webp",
// //   },
// //   {
// //     id: 4,
// //     title: "Luxury Exterior Design",
// //     category: "Exterior",
// //     image: "/images/project-04.webp",
// //   },
// //   {
// //     id: 5,
// //     title: "Modern Residential House",
// //     category: "Residential",
// //     image: "/images/project-05.webp",
// //   },
// //   {
// //     id: 6,
// //     title: "Contemporary Villa",
// //     category: "Residential",
// //     image: "/images/project-06.webp",
// //   },
// //   {
// //     id: 7,
// //     title: "Architectural Visualization",
// //     category: "Exterior",
// //     image: "/images/project-07.webp",
// //   },
// //   {
// //     id: 8,
// //     title: "Modern Building Design",
// //     category: "Commercial",
// //     image: "/images/project-08.webp",
// //   },
// //   {
// //     id: 9,
// //     title: "Luxury Interior Design",
// //     category: "Interior",
// //     image: "/images/project-09.webp",
// //   },
// //   {
// //     id: 10,
// //     title: "Modern Villa Rendering",
// //     category: "Residential",
// //     image: "/images/project-10.webp",
// //   },
// //   {
// //     id: 11,
// //     title: "Residential Architecture",
// //     category: "Residential",
// //     image: "/images/project-11.webp",
// //   },
// //   {
// //     id: 12,
// //     title: "Modern Exterior",
// //     category: "Exterior",
// //     image: "/images/project-12.webp",
// //   },
// //   {
// //     id: 13,
// //     title: "Luxury Building",
// //     category: "Commercial",
// //     image: "/images/project-13.webp",
// //   },
// //   {
// //     id: 14,
// //     title: "Architectural Concept",
// //     category: "Exterior",
// //     image: "/images/project-14.webp",
// //   },
// //   {
// //     id: 15,
// //     title: "Contemporary Design",
// //     category: "Residential",
// //     image: "/images/project-15.webp",
// //   },
// // ];

// // const categories = [
// //   "All",
// //   "Residential",
// //   "Commercial",
// //   "Interior",
// //   "Exterior",
// // ];

// // const Projects = () => {
// //   const [activeCategory, setActiveCategory] = useState("All");
// //   const [visibleCount, setVisibleCount] = useState(9);
// //   const [selectedProject, setSelectedProject] = useState(null);

// //   const filteredProjects =
// //     activeCategory === "All"
// //       ? projects
// //       : projects.filter(
// //           (project) => project.category === activeCategory
// //         );

// //   const visibleProjects = filteredProjects.slice(0, visibleCount);

// //   const changeCategory = (category) => {
// //     setActiveCategory(category);
// //     setVisibleCount(9);
// //   };

// //   const changeImage = (direction) => {
// //     const currentIndex = filteredProjects.findIndex(
// //       (project) => project.id === selectedProject.id
// //     );

// //     const nextIndex =
// //       (currentIndex + direction + filteredProjects.length) %
// //       filteredProjects.length;

// //     setSelectedProject(filteredProjects[nextIndex]);
// //   };

// //   return (
// //     <section className="projects-section" id="projects">

// //       <div className="projects-container">

// //         <div className="projects-heading">

// //           <span>SELECTED PORTFOLIO</span>

// //           <h2>
// //             Architecture That
// //             <br />
// //             <i>Speaks For Itself.</i>
// //           </h2>

// //           <p>
// //             Explore a collection of architectural concepts,
// //             residential designs, interiors and 3D visualizations.
// //           </p>

// //         </div>

// //         <div className="projects-top">

// //           <div>
// //             <h3>My Projects</h3>
// //             <p>Selected architectural works</p>
// //           </div>

// //           <div className="projects-count">
// //             <strong>500+</strong>
// //             <span>PROJECTS</span>
// //           </div>

// //         </div>

// //         {/* Categories */}

// //         <div className="project-filters">

// //           {categories.map((category) => (
// //             <button
// //               key={category}
// //               className={
// //                 activeCategory === category ? "filter-active" : ""
// //               }
// //               onClick={() => changeCategory(category)}
// //             >
// //               {category}
// //             </button>
// //           ))}

// //         </div>

// //         {/* Gallery */}

// //         <div className="projects-grid">

// //           {visibleProjects.map((project, index) => (

// //             <div
// //               className="project-card"
// //               key={project.id}
// //               onClick={() => setSelectedProject(project)}
// //             >

// //               <div className="project-image">

// //                 <img
// //                   src={project.image}
// //                   alt={project.title}
// //                   loading="lazy"
// //                 />

// //                 <div className="project-overlay">
// //                   <span>VIEW PROJECT</span>
// //                   <ArrowUpRight />
// //                 </div>

// //               </div>

// //               <div className="project-info">

// //                 <div>
// //                   <span>PROJECT {String(project.id).padStart(2, "0")}</span>
// //                   <h3>{project.title}</h3>
// //                   <p>{project.category}</p>
// //                 </div>

// //                 <span className="project-arrow">↗</span>

// //               </div>

// //             </div>

// //           ))}

// //         </div>

// //         {/* Load More */}

// //         {visibleCount < filteredProjects.length && (

// //           <button
// //             className="load-more-btn"
// //             onClick={() => setVisibleCount((prev) => prev + 9)}
// //           >
// //             LOAD MORE PROJECTS
// //             <ArrowUpRight size={18} />
// //           </button>

// //         )}

// //       </div>

// //       {/* Fullscreen Preview */}

// //       {selectedProject && (

// //         <div
// //           className="project-lightbox"
// //           onClick={() => setSelectedProject(null)}
// //         >

// //           <button
// //             className="lightbox-close"
// //             onClick={() => setSelectedProject(null)}
// //           >
// //             <X />
// //           </button>

// //           <button
// //             className="lightbox-prev"
// //             onClick={(e) => {
// //               e.stopPropagation();
// //               changeImage(-1);
// //             }}
// //           >
// //             <ChevronLeft />
// //           </button>

// //           <div
// //             className="lightbox-content"
// //             onClick={(e) => e.stopPropagation()}
// //           >

// //             <img
// //               src={selectedProject.image}
// //               alt={selectedProject.title}
// //             />

// //             <h3>{selectedProject.title}</h3>
// //             <p>{selectedProject.category}</p>

// //           </div>

// //           <button
// //             className="lightbox-next"
// //             onClick={(e) => {
// //               e.stopPropagation();
// //               changeImage(1);
// //             }}
// //           >
// //             <ChevronRight />
// //           </button>

// //         </div>

// //       )}

// //     </section>
// //   );
// // };

// // export default Projects;



















// import React, { useState } from "react";
// import "./Projects.css";

// const Projects = () => {

//   const [selectedImage, setSelectedImage] = useState(null);

//   // All 20 Project Images

//   const projectImages = Array.from({ length: 20 }, (_, index) => {
//     const number = String(index + 1).padStart(3, "0");

//     return {
//       id: index + 1,
//       image: `/${number}.jpeg`,
//       title: `Architectural Project ${String(index + 1).padStart(2, "0")}`,
//     };
//   });

//   return (

//     <section className="projects-section" id="projects">

//       <div className="projects-container">

//         {/* HEADER */}

//         <div className="projects-header">

//           <div className="projects-heading">

//             <span className="projects-label">
//               SELECTED WORKS
//             </span>

//             <h2>
//               My Creative <i>Portfolio.</i>
//             </h2>

//             <p>
//               A collection of architectural designs,
//               creative concepts and professional work.
//             </p>

//           </div>

//           <div className="projects-count">
//             <span>01 — 20</span>
//             <p>PROJECT GALLERY</p>
//           </div>

//         </div>


//         {/* PROJECT GALLERY */}

//         <div className="projects-gallery">

//           {projectImages.map((project) => (

//             <div
//               className="project-item"
//               key={project.id}
//               onClick={() => setSelectedImage(project)}
//             >

//               <div className="project-image-wrapper">

//                 <img
//                   src={project.image}
//                   alt={project.title}
//                   loading="lazy"
//                 />

//                 <div className="project-hover">

//                   <span>VIEW PROJECT ↗</span>

//                 </div>

//               </div>

//               <div className="project-info">

//                 <h3>{project.title}</h3>

//                 <span>
//                   {String(project.id).padStart(2, "0")}
//                 </span>

//               </div>

//             </div>

//           ))}

//         </div>


//         {/* FOOTER */}

//         <div className="projects-footer">

//           <span>END OF COLLECTION</span>

//           <p>
//             MORE CREATIVE WORKS COMING SOON.
//           </p>

//         </div>

//       </div>


//       {/* FULLSCREEN IMAGE */}

//       {selectedImage && (

//         <div
//           className="project-lightbox"
//           onClick={() => setSelectedImage(null)}
//         >

//           <button
//             className="lightbox-close"
//             onClick={() => setSelectedImage(null)}
//           >
//             ×
//           </button>

//           <button
//             className="lightbox-prev"
//             onClick={(e) => {
//               e.stopPropagation();

//               const previous =
//                 selectedImage.id === 1
//                   ? 20
//                   : selectedImage.id - 1;

//               setSelectedImage(projectImages[previous - 1]);
//             }}
//           >
//             ‹
//           </button>

//           <img
//             src={selectedImage.image}
//             alt={selectedImage.title}
//             onClick={(e) => e.stopPropagation()}
//           />

//           <button
//             className="lightbox-next"
//             onClick={(e) => {
//               e.stopPropagation();

//               const next =
//                 selectedImage.id === 20
//                   ? 1
//                   : selectedImage.id + 1;

//               setSelectedImage(projectImages[next - 1]);
//             }}
//           >
//             ›
//           </button>

//           <div className="lightbox-caption">
//             {selectedImage.title}
//           </div>

//         </div>

//       )}

//     </section>

//   );

// };

// export default Projects;





















import React, { useState } from "react";
import "./Projects.css";

// Available images in public folder
const imageNumbers = [
  "001", "002", "003", "004", "005",
  "006", "007", "008", "009",
  "011", "012", "013", "014",
  "016", "017", "018", "019", "020"
];

const Projects = () => {

  const [selectedImage, setSelectedImage] = useState(null);

  const projects = imageNumbers.map((number, index) => ({
    // id: index + 1,
    image: `/${number}.jpeg`,
    // title: `Architectural Project ${String(index + 1).padStart(2, "0")}`
  }));

  return (
    <section className="projects-section" id="projects">

      <div className="projects-container">

        {/* Heading */}

        <div className="projects-header">

          <div>
            <span className="projects-label">
              SELECTED WORKS
            </span>

            <h2>
              Architectural <i>Projects.</i>
            </h2>

            <p>
              Exploring creativity through architecture,
              modern design and innovative spaces.
            </p>
          </div>

          <div className="projects-count">
            {/* <h3>500+</h3> */}
            <span>PROJECT VISUALS</span>
          </div>

        </div>


        {/* Gallery */}

        <div className="projects-gallery">

          {projects.map((project) => (

            <div className="project-card" key={project.id}>

              <div
                className="project-image"
                onClick={() => setSelectedImage(project)}
              >

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />

                <div className="image-overlay">
                  <span>VIEW IMAGE ↗</span>
                </div>

              </div>

              <div className="project-info">

                <h3>{project.title}</h3>

                <span>
                  {String(project.id).padStart(2, "0")}
                </span>

              </div>

            </div>

          ))}

        </div>

      </div>


      {/* Fullscreen Preview */}

      {selectedImage && (

        <div
          className="project-lightbox"
          onClick={() => setSelectedImage(null)}
        >

          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>

          <img
            src={selectedImage.image}
            alt={selectedImage.title}
            onClick={(e) => e.stopPropagation()}
          />

        </div>

      )}

    </section>
  );
};

export default Projects;