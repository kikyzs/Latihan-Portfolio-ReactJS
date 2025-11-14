import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Navbar from "./component/Navbar.jsx";

import 'remixicon/fonts/remixicon.css'
import Footer from "./component/Footer.jsx";
import PreLoader from "./component/PreLoader.jsx";

import 'animate.css';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PreLoader/>
    <div className="container mx-auto px-5">
      <Navbar />
      <App />
      <Footer/>
    </div>
  </StrictMode>
);
