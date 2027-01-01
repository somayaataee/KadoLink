
import PhonePreview from "./PhonePreview";
import { useTranslation } from "react-i18next";

export default function PreviewPage({ data, photo, onBack }) {
  const { t, i18n } = useTranslation();

  const isRTL = i18n.language.startsWith("fa");

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      className="relative min-h-screen overflow-hidden bg-[#24054f] text-white"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-purple-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-[120px]" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 px-5 py-5 sm:px-10">

        <div>
          <h1 className="text-xl font-bold sm:text-2xl">
            {t("appName")}
          </h1>

          <p className="mt-1 text-xs text-purple-200/60">
            {t("previewSubtitle")}
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="flex shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium transition hover:bg-white/10"
        >
          <span>{isRTL ? "→" : "←"}</span>
          <span>{t("backToEdit")}</span>
        </button>

      </header>


      {/* Preview Heading */}
      {/* <section className="relative z-10 mx-auto max-w-5xl px-4 pb-5 pt-6 text-center sm:pt-8">
          <h2 className="text-2xl font-bold leading-relaxed sm:text-3xl lg:text-4xl">
            {t("previewTitle")}
          </h2>

          <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-purple-200/60 sm:text-sm">
            {t("previewDescription")}
          </p>
        </section> */}


      {/* ----------- Full Surprise Area */}
      <section className="relative z-10 mx-auto w-full max-w-6xl px-3 pb-8 sm:px-8">
        <div className="relative mx-auto flex w-full justify-center">

          <PhonePreview
            data={data}
            photo={photo}
            fullPage={true}/>

        </div>
      </section>

       {/* ------------- Footer */}
      <footer className="relative z-10 border-t border-white/10 px-5 py-7 text-center">
        <p>Created by<a href="" className=" text-[#c084fc] relative z-10 px-2 text-center font-serif">Somaya Ataie</a></p>
      </footer>
    </main>
  );
}
