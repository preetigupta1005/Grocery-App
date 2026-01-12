import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { AppContextProvider } from "./context/AppContext.jsx";
import { DarkModeProvider } from "./context/DarkModeContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <DarkModeProvider>
      <AppContextProvider>
        <App />
      </AppContextProvider>
    </DarkModeProvider>
  </BrowserRouter>
);