import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import { Home } from "./pages/Home";
import { Contact } from "./pages/Contact";
import { ProjectPage } from "./pages/ProjectPage";
import { quinta } from "./copy/quinta";
import { ericeira } from "./copy/ericeira";
import { madeira } from "./copy/madeira";
import "./styles.css";

// Each HTML page names itself in <div id="root" data-page="…">.
const el = document.getElementById("root")!;
const page = el.dataset.page;
const view =
  page === "quinta-da-baleia" ? <ProjectPage data={quinta} /> :
  page === "ericeira" ? <ProjectPage data={ericeira} /> :
  page === "madeira" ? <ProjectPage data={madeira} /> :
  page === "contato" ? <Contact /> :
  <Home />;

createRoot(el).render(<StrictMode>{view}</StrictMode>);
