import Navbar from "./Components/Navbar";
import Contact from "./Components/Contact/Contact";
import ContactForm from "./Components/Hero/ContactForm";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Contact />
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <ContactForm />
          </div>
          <div className="col-lg-6">
            <img src="/Images/Service 24_7-pana 1.png" className="w-100" />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
