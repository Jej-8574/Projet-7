import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import "./About.css";
import { useState } from "react";
import bannerAbout from "../assets/banner-about.webp";
import Collapse from "../component/Collapse.jsx";

const dropdowns = [
  {
    title: "Fiabilité",
    content:
      "Les annonces postées sur Kasa garantissent une fiabilité totale. Les photos sont conformes aux logements, et toutes les informations sont régulièrement vérifiées par nos équipes.",
  },
  {
    title: "Respect",
    content:
      "La bienveillance fait partie des valeurs fondatrices de Kasa. Tout comportement discriminatoire ou de perturbation du voisinage entraînera une exclusion de notre plateforme.",
  },
  {
    title: "Service",
    content:
      "Nos équipes se tiennent à votre disposition pour vous fournir une expérience parfaite. N'hésitez pas à nous contacter si vous avez la moindre question.",
  },
  {
    title: "Sécurité",
    content:
      "La sécurité est la priorité de Kasa. Aussi bien pour nos hôtes que pour les voyageurs, chaque logement correspond aux critères de sécurité établis par nos services.",
  },
];

function About() {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <Navbar />

      <img src={bannerAbout} alt="Montagnes" className="about-banner" />

      <div className="about-container">
        <div className="about-dropdowns">
          {dropdowns.map((item, idx) => (
            <Collapse
              key={item.title}
              title={item.title}
              className="about-dropdown"
              buttonClassName="about-dropdown-btn"
              arrowClassName="about-arrow"
              contentClassName="about-dropdown-content"
              arrow="⌄"
              isOpen={openIndex === idx}
              onToggle={() => handleToggle(idx)}
            >
              {item.content}
            </Collapse>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About;
