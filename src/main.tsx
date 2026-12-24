import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { initScrollEvents } from "./lib/scrollEvents";

// The scroll-observation engine has to listen from the very first paint,
// just like the inline script at the end of the reference page.
initScrollEvents();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
