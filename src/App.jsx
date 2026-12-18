import "./styles/global.css";
import Home from "./pages/Home.jsx";
import { LanguageProvider } from "./context/Language.jsx";

export default function App() {
  return <LanguageProvider><Home /></LanguageProvider>;
}
