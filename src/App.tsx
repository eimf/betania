import { Routes, Route } from "react-router-dom";
import { betaniaGlobalStyles } from "./theme/betaniaTheme";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import MinistryDetailPage from "./pages/MinistryDetailPage";

betaniaGlobalStyles();

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ministerios/:slug" element={<MinistryDetailPage />} />
      </Routes>
      <Footer />
        <a href="mailto:support@jot.rocks?subject=%5BBetania%5D%20App%20support" style={{ display: "block", textAlign: "center", fontSize: 14, padding: 12, textDecoration: "underline" }}>Soporte técnico</a>
    </>
  );
}

export default App;
