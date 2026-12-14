import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import { SubjectsProvider } from "./store/SubjectsContext.jsx";
import { AuthProvider } from "./store/AuthContext.jsx";
import { ProgressProvider } from "./store/ProgressContext.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HashRouter>
      <AuthProvider>
        <SubjectsProvider>
          <ProgressProvider>
            <App />
          </ProgressProvider>
        </SubjectsProvider>
      </AuthProvider>
    </HashRouter>
  </React.StrictMode>
);
