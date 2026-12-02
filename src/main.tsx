import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { installSmoothScroll } from "./lib/smoothScroll";

installSmoothScroll();

createRoot(document.getElementById("root")!).render(<App />);
