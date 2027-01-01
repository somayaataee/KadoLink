import { useState } from "react";
 import { CheckIcon, CopyIcon, EyeIcon, PencilIcon, TicketIcon } from "@animateicons/react/lucide";
import { useTranslation } from "react-i18next"
import PhonePreview from "../components/PhonePreview";
import PreviewPage from "../components/PreviewPage";
import MyIcons from "../components/MyIcons";

const burstEmojis = ["🎉", "✨", "💜", "🎈", "🎊", "⭐"]
export default function Home() {
  const { t, i18n } = useTranslation();
  const copy_link = 'https://example/abc123';
  //states
  const[data,setData]=useState({
    reciver:'',
    sender:'',
    bubbleWords:'',
    question:'',
    answer:'',
    finalMessage:'',
  });
    const [pages,setPages] = useState('form');
    const [copied,setCopied] =useState(false);
    const [burstKey, setBurstKey] = useState(0);
    const [photo,setPhoto] =useState(null);

  // ------- Explosion button from the middle
   const [pieces] = useState(() =>
  Array.from({ length: 30 }, () => {
    const angle = Math.random() * Math.PI * 2
    const distance = 80 + Math.random() * 120
    return {
      x: Math.round(Math.cos(angle) * distance),
      y: Math.round(Math.sin(angle) * distance),
      r: Math.round(Math.random() * 720 - 360),
      delay: Math.random() * 0.2,
      size: 16 + Math.round(Math.random() * 16),
      emoji: burstEmojis[Math.floor(Math.random() * burstEmojis.length)],
    }
  })
)

if (pages === "preview") {
  return (
    <PreviewPage
      data={data}
      photo={photo}
      onBack={() => setPages("done")}
    />
  );
}

  function handleChange(e){
    const {name,value} =e.target;
    setData({...data,[name]:value});
  }

    function handelSubmit(e){
    e.preventDefault();
    setPages('done');
  }

  function handelPhoto(e){
    const file = e.target.files[0];
    if(file){
      setPhoto(URL.createObjectURL(file));
    }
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
      {pages=== 'form' && (
      <section className="mx-auto grid max-w-5xl grid-cols-1 items-center justify-items-center gap-8 p-4 lg:grid-cols-2 ">
          <div className="w-full max-w-md">
         
          <form onSubmit={handelSubmit} type='submit' className="grid gap-2">
          <label htmlFor="reciver" >{t("reciver")}</label>
          <input placeholder={t("defaultFriend")} id="reciver" name="reciver" value={data.reciver} onChange={handleChange} type="text" className="rounded-xl border p-2" />

          <label htmlFor="sender">{t("sender")}</label>
          <input  placeholder={t("defaultSender")} id="sender" name="sender" value={data.sender} onChange={handleChange} type="text" className="rounded-xl border p-2" />

          <label htmlFor="bubbleWords">{t("bubbleWords")}</label>
          <input placeholder={t("defaultWords")} id="bubbleWords" name="bubbleWords" value={data.bubbleWords} onChange={handleChange} type="text" className="rounded-xl border p-2" />

          <label htmlFor="question">{t("question")}</label>
          <input placeholder={t('defaultQuestion')} id="question" name="question" value={data.question} onChange={handleChange} type="text" className="rounded-xl border p-2" />

          <label htmlFor="answer">{t("answer")}</label>
          <input placeholder={t('defaultAnswer')} id="answer" name="answer" value={data.answer} onChange={handleChange}  type="text" className="rounded-xl border p-2" />

          <label htmlFor="finalMessage">{t("finalMessage")}</label>
          <textarea placeholder={t('defaultMessage')} rows="3" name="finalMessage" value={data.finalMessage} onChange={handleChange} id="finalMessage" type="text" className="rounded-xl border p-2" />

          <label htmlFor="photos">{t("photos")}</label>
          <input onChange={handelPhoto} id="photos" type="file" accept="image/*" multiple className="rounded-xl border p-2" />

          <button type="submit" className="rounded-2xl bg-[#c084fc] px-6 py-3 font-bold text-[#1b0b33] shadow-[0_0_24px_#c084fc88]">{t('create')}</button>
      </form>
          {/*----------- Mobile Preview --------*/}
          </div>
            <div className="flex w-full justify-center">
              <PhonePreview data={data} photo ={photo}/>
            </div>
          </section>
        )}
        {pages === 'done' && (
          <div className="mx-auto flex max-w-md flex-col items-center gap-4 p-6 text-center">
              {/* ----Explosion button from the middle =----  */}
              <button
              type="button"
              onClick={() => setBurstKey(burstKey + 1)}
              className="relative text-7xl">
              <MyIcons name='party' size={120}/>
              <span key={burstKey} aria-hidden="true">
                {pieces.map((p, i) => (
                  <span
                    key={i}
                    className="burst-piece"
                    style={{
                      "--x": `${p.x}px`,
                      "--y": `${p.y}px`,
                      "--r": `${p.r}deg`,
                      animationDelay: `${p.delay}s`,
                      fontSize: `${p.size}px`,
                    }}>
                    {p.emoji}
                  </span>
                ))}
              </span>
            </button>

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
              onClick={() => setPages('form')}
              className="hover:border hover:bg-transparent hover:text-[#c084fc] hover:shadow-none hover:border-white/20 px-6 py-3 font-bold  bg-[#c084fc] px-6 py-3 font-bold text-[#1b0b33] shadow-[0_0_24px_#c084fc88]  flex gap-2 rounded-2xl border border-white/20 px-10 py-3 font-bold">
              <PencilIcon/>{t("Edit")}
            </button>

            <button
              type="button"
              onClick={() => setPages("preview")}
              className="flex gap-2 rounded-2xl hover:border hover:bg-transparent hover:text-[#c084fc] hover:shadow-none hover:border-white/20 px-3 py-3 font-bold  bg-[#c084fc]  text-[#1b0b33] shadow-[0_0_24px_#c084fc88]">
              <EyeIcon/>{t("viewSurprise")}
            </button>
          </div>
        )}
        {/* ------------- Footer */}
      <footer className="relative z-10 border-t border-white/10 px-5 py-7 text-center">
        <p>Created by<a href="" className=" text-[#c084fc] relative z-10 px-2 text-center font-serif">Somaya Ataie</a></p>
      </footer>
    </div>
    
    )
  }
  {/* <pre>{JSON.stringify(data, null, 2)}</pre> */}
  {/* در هر input چیزی بنویس. باید همان لحظه در <pre> عوض شود. */}