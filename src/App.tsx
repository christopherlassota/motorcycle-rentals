import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.scss";
import Footer from "./Components/Footer/Footer";
import Header from "./Components/Header/Header";
import Home from "./Pages/Home/Home";
import TheDondonAdventure from "./Pages/TheDondonAdventure/TheDondonAdventure";

const App = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/the-dondon-adventure" element={<TheDondonAdventure />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
