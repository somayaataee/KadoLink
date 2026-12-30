import { useTranslation } from "react-i18next"
import Home from "./pages/Home";


function App() {
  const { i18n } = useTranslation()

  const isFa = i18n.language.startsWith("fa")

  return (
    <div
      dir={isFa ? "rtl" : "ltr"}
      lang={isFa ? "fa" : "en"}
      className="min-h-screen">
        
      <Home />
    </div>
  )
}

export default App;