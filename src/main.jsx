import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import CssBaseline from "@mui/material/CssBaseline";

import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";
import { MealsProvider } from "./context/MealsContext";
import { AuthProvider } from "./context/AuthContext";
import { SnackbarProvider } from "./context/SnackbarContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <CssBaseline />
      <ErrorBoundary>
        <AuthProvider>
          <MealsProvider>
            <SnackbarProvider>
              <App />
            </SnackbarProvider>
          </MealsProvider>
        </AuthProvider>
      </ErrorBoundary>
    </BrowserRouter>
  </React.StrictMode>
);
