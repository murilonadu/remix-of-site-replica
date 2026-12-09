import { lazy, Suspense } from "react";
import Pergolados from "./pages/Pergolados";

const NotFound = lazy(() => import("./pages/NotFound"));

// Página única: sem roteador (deixa o JavaScript inicial bem menor).
const path = typeof window !== "undefined" ? window.location.pathname.replace(/\/+$/, "") : "";
const isHome = path === "" || path === "/index.html";

const App = () =>
  isHome ? <Pergolados /> : <Suspense fallback={null}><NotFound /></Suspense>;

export default App;
