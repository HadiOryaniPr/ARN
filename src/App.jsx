import "./index.css";
import Navbar from "./Components/Navbar.jsx";
import MainContent from "./Components/MainContent.jsx";
import MainAboutUs from "./Components/MainAboutUs.jsx";
import OurServises from "./Components/OurServises.jsx";
import Agancy from "./Components/Agancy.jsx";
import ContentSection from "./Components/ContentSection.jsx";
import CareerSection from "./Components/careerSection.jsx";



function App() {
  return (
    <div>
        <Navbar />
        <MainContent />
        <MainAboutUs />
        <OurServises/>
        <Agancy />
        <ContentSection />
        <CareerSection />
    </div>
  );
}

export default App;
