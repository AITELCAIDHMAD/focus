import { createRoot } from "react-dom/client";
import ThemePage from "./ThemePage";
import "./index.css";

const root = document.getElementById("root");
if (root) createRoot(root).render(<ThemePage />);
