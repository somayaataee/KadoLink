import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function PhonePreview({ data }) {
  // console.log("PHONE PREVIEW UPDATED");
  //states
  const [stage, setStage] = useState("envelope");
  const [clickGift, setClickGift] = useState(0);
  const [popped, setPopped] = useState([]);
  const [guess, setGuess] = useState("");
  const [unlock, setUnlock] = useState(false);
  const [tries,setTries]= useState(0);

  const { t } = useTranslation();
  const receiverName = data.reciver || t("Friend");
  const senderName = data.sender || t('defaultSender');

  const bubbleEmojis = ["🤍", "✨", "🎈", "🎉", "♥️", "💞", "🎊", "💐"];
  const words = data.bubbleWords.split(" ");
  const allRevealed = popped.length >= words.length;

  //open gift
  function handelClick() {
    const next = clickGift + 1;
    setClickGift(next);

    if (next === 3) {
      setStage("oppened");
      setTimeout(() => {
        setStage('bubbles')
      }, 900);
    }
  }
  // open lock
  function normalize(text){
    return text 
    .trim()
    .toLowerCase()
    .replace(/[0-9]/g,(c=>'0123456789'.indexOf(c)))
  }

  function checkAnswer(){
    if(normalize(guess) === normalize(data.answer)){
      setUnlock(true);

      setTimeout(() => {
        setStage('final')
      }, 900);

    }else{
      setTries(tries + 1);
    }
  }


  return (
    <>
      <div className="h-155 text-white w-[min(340px,100%)] shrink-0 overflow-hidden rounded-[40px] border-8 border-[#1f1827]  shadow-[0_0_25px_rgba(192,132,252,0.6)] bg-linear-to-b from-[#341571] to-[#140a28]">
        <div className="flex flex-col gap-4 h-full w-full items-center justify-center overflow-y-auto p-5 text-center">
         
          {/* ---------step 1 */}
          {stage === "envelope" && (
            <div>
              <h2 className="text-2xl font-bold p-5">
                {t("greeting", { name: receiverName })}
              </h2>
              <p className="pb-10">{t("envelopeHint")}</p>
              <button
                onClick={() => setStage("transition")}
                className="float text-8xl">💌</button>
                {/* shadow-[0_0_15px_rgba(192,132,252,0.6)] */}
            </div>
          )}

          {/* ------step 1/1 */}
          {stage === "transition" && (
            <p
              className="text-8xl "
              id="animate-pop"
              onAnimationEnd={() => setStage("gift")}> 📨 </p>
          )}

          {/* ------step 2 */}
          {stage === "gift" && (
            <div>
              <h2 className="text-2xl font-bold">{t("giftText")}</h2>
              {clickGift === 0 && <p className="p-5">{t("giftTextClick")}</p>}
              <br />
              {clickGift > 0 && (
                <p className="pb-5"> {clickGift} {t("roundText")} </p>
              )}
               <button onClick={handelClick} className="float text-8xl">
                <span key={clickGift} className="shake inline-block">
                  🎁
                </span>
              </button>
            </div>
          )}

          {/* -------step 2/2 */}
          {stage === 'oppened' && (
            <div className="">
                <p className="text-2xl pb-4 float">{t('open')}!</p>
                <p className="shake inline-block text-7xl">🎉</p>
              </div>
          )}
          {/* ----step 3 */}
          {stage === "bubbles" && (
              <div>
                <h2 className="pb-9 text-2xl">{t("textBubbles")}</h2>
                
                {words.map((letter, i) => (
                  <span
                    key={i}
                    className={
                      i < popped.length
                        ? "mx-1 text-[#fcd34d]"
                        : " mx-1 text-transparent border-b-2 border-dashed border-white/20"
                    }
                  >
                    {letter}
                  </span>
                ))}
                <br />
                  {!allRevealed && (
                    <div className="relative mt-8 h-[330px] w-[270px] overflow-hidden rounded-2xl border border-white/20">
                      {bubbleEmojis.map((emojies, i) =>
                        !popped.includes(i) && (
                          <button
                            onClick={() => setPopped([...popped, i])}
                            key={i}
                            style={{ left: `${3 + (i * 37) % 75}%`, animationDelay: `${-i * 0.8}s` }}
                            className="bubble absolute h-[64px] w-[64px] rounded-full border border-white/25 bg-white/6 p-2 text-2xl"
                          >
                            {emojies}
                          </button>
                        )
                      )}
                    </div>
                  )}
                
                {/* <p>{popped.length}</p> */}
                {allRevealed && (
                  <button className="m-5 px-5 py-2 rounded-2xl text-black font-bold shadow-[0_0_15px_rgba(192,132,252,0.6)]  bg-[#c084fc]" onClick={() => setStage("lock")}>ادامه</button>
                )}
              </div>
          )}

          {/* ----step 4 */}
          {stage === "lock" && (
            <div className="-mt-20">
              <h2 className="text-2xl m-5 font-bold ">قفل آخر</h2>
              <span key={tries} className="float text-8xl shake inline-block">{unlock ? "🔓" : "🔒"}</span>
              <p className="mt-16 mb-5">{data.question}</p>
              <input
                className="rounded-xl px-3 py-2 my-6 text-center text-black"
                type="text"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
              />
              <button
                onClick={() => setUnlock(checkAnswer)}
                className="rounded-xl bg-[#c084fc] px-4 py-2 font-bold text-[#1b0b33]"
              >
                باز کن🔑
              </button>
              { !unlock && tries ===1 && (
                <p className="text-red-600 mt-5">{t('textEror')}</p>
              )}
              {!unlock && tries >=2 && (
                  <p className="m-3">{t('answer')} : {data.answer}</p>                
              )}
            </div>
          )}

          {/* ------step 5 */}
          { stage === 'final' && (
            <div className="-mt-20">
              <h2 className="text-2xl font-bold m-7">{t('greeting',{name:receiverName})} 🎉</h2>
              <p className="my-8">{t('finalMessageText')}</p>
             
                <p className="my-6"> {t('fromSender',{sender:senderName})}  </p>
                <button className="rounded-xl bg-[#c084fc] px-4 py-2 font-bold text-[#1b0b33]">{t('finalButton')}</button>
              
            </div>
            
          )

          }
        </div>
      </div>
    </>
  );
}
