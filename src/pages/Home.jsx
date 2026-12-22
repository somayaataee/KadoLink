import { useState } from "react";
 import { CheckIcon, CopyIcon, PencilIcon, TicketIcon } from "@animateicons/react/lucide";
import { useTranslation } from "react-i18next"
import PhonePreview from "../components/PhonePreview";

export default function Home() {
  const { t, i18n } = useTranslation();
  const copy_link = 'https://surprise.app/abc123';
  //states
  const[data,setData]=useState({
    reciver:'',
    sender:'',
    bubbleWords:'',
    question:'',
    answer:'',
    finalMessage:'',

  });
    const [created,setCreated] = useState(false);
    const [copied,setCopied] =useState(false);


  function handleChange(e){
    const {name,value} =e.target;
    setData({...data,[name]:value});
  }

    function handelSubmit(e){
    e.preventDefault();
    setCreated(true);
  }

  async function handelCopy(){
    await navigator.clipboard.writeText(window.location.href)
    setCopied(true);
    setTimeout(() => {
      setCopied(false)
    }, 2000);
  }
  return (
    <div className="min-h-screen bg-[#24054f] text-white">
      {/* ---navbar */}
      <nav className="grid grid-cols-[auto_1fr] sm:grid-cols-[1fr_auto_1fr] bg-[#c084fc]/10 items-center  px-3 py-4">
        <div className="flex shrink-0 gap-2 text-white">
          <button className="rounded-xl bg-white/20 px-3 py-2 text-sm" onClick={() => i18n.changeLanguage("fa")}> فارسی</button>
          <button className="rounded-xl bg-white/20 px-3 py-2 text-sm" onClick={() => i18n.changeLanguage("en")}>English </button>
        </div>
        <div className="text-center sm:col-start-2 sm:row-start-1">
          <h1 className="text-xl sm:text-3xl font-bold">
            {t("appName")}
          </h1><br />
          <p className="text-xs sm:text-sm text-[#b7a6dd] font-bold">
            {t("subtitle")}
          </p>
        </div>
      </nav>
    {/* ---main section */}
      {!created && (
      <section className="mx-auto grid max-w-5xl grid-cols-1 items-center justify-items-center gap-8 p-4 lg:grid-cols-2 ">
          <div className="w-full max-w-md">
         
          <form onSubmit={handelSubmit} type='submit' className="grid gap-2">
          <label htmlFor="reciver" >{t("reciver")}</label>
          <input placeholder={t("defaultFriend")} id="reciver" name="reciver" value={data.reciver} onChange={handleChange} type="text" className="rounded-xl border p-2" />

          <label htmlFor="sender">{t("sender")}</label>
          <input dir="rtl" placeholder={t("defaultSender")} id="sender" name="sender" value={data.sender} onChange={handleChange} type="text" className="rounded-xl border p-2" />

          <label htmlFor="bubbleWords">{t("bubbleWords")}</label>
          <input placeholder={t("defaultWords")} id="bubbleWords" name="bubbleWords" value={data.bubbleWords} onChange={handleChange} type="text" className="rounded-xl border p-2" />

          <label htmlFor="question">{t("question")}</label>
          <input placeholder={t('defaultQuestion')} id="question" name="question" value={data.question} onChange={handleChange} type="text" className="rounded-xl border p-2" />

          <label htmlFor="answer">{t("answer")}</label>
          <input placeholder={t('defaultAnswer')} id="answer" name="answer" value={data.answer} onChange={handleChange}  type="text" className="rounded-xl border p-2" />

          <label htmlFor="finalMessage">{t("finalMessage")}</label>
          <textarea placeholder={t('defaultMessage')} rows="3" name="finalMessage" value={data.finalMessage} onChange={handleChange} id="finalMessage" type="text" className="rounded-xl border p-2" />

          <label htmlFor="photos">{t("photos")}</label>
          <input id="photos" type="file" accept="image/*" multiple className="rounded-xl border p-2" />

          <button type="submit" className="rounded-2xl bg-[#c084fc] px-6 py-3 font-bold text-[#1b0b33] shadow-[0_0_24px_#c084fc88]">{t('create')}</button>
      </form>
          {/*----------- Mobile Preview --------*/}
          </div>
            <div className="flex w-full justify-center">
              <PhonePreview data={data}/>
            </div>
          </section>
        )}
        {created && (
          <div className="mx-auto flex max-w-md flex-col items-center gap-4 p-6 text-center">
              <div className="text-7xl">🎉</div>
              <h2 className="text-2xl font-bold">{t("doneTitle")}</h2>
              <p className="text-[#b3a5d1]">{t("doneHint")}</p>
            <div
              dir="ltr"
              className="w-full items-baseline break-all rounded-xl border border-white/10 bg-[#1e1238] px-3 py-3 text-sm text-[#f6f1ff]">
                  {copy_link}
            </div>

            <button onClick={handelCopy}
              type="button"
              className=" flex gap-2 rounded-2xl bg-[#c084fc] px-6 py-3 font-bold text-[#1b0b33] shadow-[0_0_24px_#c084fc88]" >
             
            {copied ? (
                <>
                    {t("copyName")}<CheckIcon/>
                </>
            ) : (
                <>
                    <CopyIcon />
                    {t("copyLink")}
                </>
            )}
            </button>
            {/* if wanna see befor send the surprise you make 👇 */}
            {/* <button
              type="button"
              className="rounded-2xl border border-white/20 px-6 py-3 font-bold" >
              {t("viewSurprise")}
            </button> */}

            <button
              type="button"
              onClick={() => setCreated(false)}
              className="text-[#c084fc] flex gap-2 rounded-2xl border border-white/20 px-6 py-3 font-bold">
              <PencilIcon/>{t("Edit")}
            </button>
          </div>
        )}
    </div>
    )
  }
  {/* <pre>{JSON.stringify(data, null, 2)}</pre> */}
  {/* در هر input چیزی بنویس. باید همان لحظه در <pre> عوض شود. */}