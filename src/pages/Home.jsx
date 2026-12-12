
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t, i18n } = useTranslation();

  return (
    <div>
        <nav className="px-20 py-5  items-center justify-baseline bg-red-400">
           <div className=" bg-amber-100">
                <button className="btn" onClick={() => i18n.changeLanguage("fa")}> فارسی</button>
                <button className="btn" onClick={() => i18n.changeLanguage("en")}>English </button>
           </div>
         <h1 className="text-center">{t("appName")}</h1>
        </nav>

      
    </div>
  );
}
