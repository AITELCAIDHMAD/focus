import { createRoot } from "react-dom/client";
import SettingPage from "./SettingPage";
import "./index.css";

const root = document.getElementById("root");
if (root) createRoot(root).render(<SettingPage />);
