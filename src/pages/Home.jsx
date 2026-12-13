import { useTranslation } from "react-i18next"

export default function Home() {
  const { t, i18n } = useTranslation()

  return (
    <div className="min-h-screen bg-[#24054f]">
      {/* ---navbar */}
      <nav
        dir={i18n.language === "fa" ? "rtl" : "ltr"}
        className="grid grid-cols-[auto_1fr] sm:grid-cols-[1fr_auto_1fr] bg-[#c084fc]/10 items-center  px-3 py-4"
      >
        <div className="flex shrink-0 gap-2 text-white">
          <button
            className="rounded-xl bg-white/20 px-3 py-2 text-sm"
            onClick={() => i18n.changeLanguage("fa")}
          >
            فارسی
          </button>

          <button
            className="rounded-xl bg-white/20 px-3 py-2 text-sm"
            onClick={() => i18n.changeLanguage("en")}
          >
            English
          </button>
        </div>
        <div className="text-center sm:col-start-2 sm:row-start-1">
          <h1 className="text-xl sm:text-3xl font-bold">
            {t("appName")}
          </h1><br />
          <p className="text-xs sm:text-sm">
            {t("subtitle")}
          </p>
        </div>
      </nav>
    {/* ---main section */}
   <section className="mx-auto grid max-w-5xl grid-cols-1 items-center justify-items-center gap-8 p-4 lg:grid-cols-2 ">
      <div className="w-full max-w-md">
        <form className="grid gap-3">
          <label htmlFor="receiver">{t("receiver")}</label>
          <input id="receiver" type="text" className="rounded-xl border p-2" />

          <label htmlFor="sender">{t("sender")}</label>
          <input id="sender" type="text" className="rounded-xl border p-2" />

          <label htmlFor="bubbleWords">{t("bubbleWords")}</label>
          <input id="bubbleWords" type="text" className="rounded-xl border p-2" />

          <label htmlFor="question">{t("question")}</label>
          <input id="question" type="text" className="rounded-xl border p-2" />

          <label htmlFor="answer">{t("answer")}</label>
          <input id="answer" type="text" className="rounded-xl border p-2" />

          <label htmlFor="finalMessage">{t("finalMessage")}</label>
          <textarea rows="3" id="finalMessage" type="text" className="rounded-xl border p-2" />

          <label htmlFor="photos">{t("photos")}</label>
          <input id="photos" type="file" accept="image/*" multiple className="rounded-xl border p-2" />

          <button type="submit" className="rounded-2xl bg-[#c084fc] px-6 py-3 font-bold text-[#1b0b33] shadow-[0_0_24px_#c084fc88]">{t('create')}</button>
      </form>
      </div>
      {/* Mobile Preview */}
         <div className="flex w-full justify-center">
          <div className="h-[620px] w-[min(340px,100%)] shrink-0 overflow-hidden rounded-[40px] border-8 border-[#c084fc] bg-gradient-to-b from-[#341571] ">
            <div className="flex h-full w-full items-center justify-center overflow-y-auto p-5 text-center">
              <h2 className="text-2xl font-bold">Mobile Preview</h2>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  )
}