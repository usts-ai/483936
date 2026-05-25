import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0A0A1A" }}>
      <Header />
      <HomePage />
      <Footer />
    </div>
  );
}

export default App;
