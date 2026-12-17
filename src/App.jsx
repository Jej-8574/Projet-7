import Navbar from "./component/Navbar";
import "./App.css";
import Banner from "./component/Banner";
import ApartmentGrid from "./component/ApartmentGrid";
import Content from "./component/Content.jsx";
import Footer from "./component/Footer.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Content>
        <Banner />
        <ApartmentGrid />
      </Content>
      <Footer />
    </>
  );
}

export default App;
