import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import Carousel from "../component/Carousel.jsx";
import Collapse from "../component/Collapse.jsx";
import Content from "../component/Content";
import Footer from "../component/Footer";
import Navbar from "../component/Navbar";
import "./ApartmentDetails.css";

export default function ApartmentDetails() {
  const { id } = useParams();
  const [apartment, setApartment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/Projet-7/logements.json")
      .then((response) => response.json())
      .then((data) => {
        const foundApartment = data.find((apt) => apt.id === id);
        setApartment(foundApartment);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur:", error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div>Chargement...</div>;
  }

  if (!apartment) {
    return <Navigate to="/404" replace />;
  }

  return (
    <>
      <Navbar />
      <Content>
        <div className="apartment-details">
          <Carousel
            key={apartment.id}
            pictures={apartment.pictures}
            title={apartment.title}
          />

          <div className="apartment-header">
            <div className="apartment-main-info">
              <h1 className="apartment-details-title">{apartment.title}</h1>
              <p className="apartment-location">{apartment.location}</p>

              <div className="apartment-tags">
                {apartment.tags.map((tag, index) => (
                  <span className="tag" key={index}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="apartment-host-rating">
              <div className="apartment-host">
                <span className="host-name">{apartment.host.name}</span>
                <img
                  src={apartment.host.picture}
                  alt={apartment.host.name}
                  className="host-picture"
                />
              </div>

              <div className="apartment-rating">
                {[...Array(5)].map((_, index) => (
                  <span
                    key={index}
                    className={
                      index < parseInt(apartment.rating, 10)
                        ? "star filled"
                        : "star"
                    }
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="apartment-details-content">
            <Collapse title="Description">
              <p>{apartment.description}</p>
            </Collapse>

            <Collapse title="Équipements">
              <ul>
                {apartment.equipments.map((equipment, index) => (
                  <li key={index}>{equipment}</li>
                ))}
              </ul>
            </Collapse>
          </div>
        </div>
      </Content>
      <Footer />
    </>
  );
}
