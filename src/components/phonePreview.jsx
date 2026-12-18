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

  const { t } = useTranslation();
  const receiverName = data.reciver || t("Friend");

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
                <div className="border border-white/20 mt-8 relative w-[270px] h-[330px] rounded-2xl overflow-hidden">
                  {!allRevealed &&
                  bubbleEmojis.map(
                    (emojies, i) =>
                      !popped.includes(i) && (
                          <button
                          onClick={() => setPopped([...popped, i])}
                          key={i} style={{ left: `${3 + (i * 37) % 75}%`, animationDelay: `${-i * 0.8}s`}}
                          className="bubble text-2xl absolute w-[64px] h-[64px]  p-2 bg-white/6 border border-white/25 rounded-full">
                          {emojies}
                        </button>
                        
                      ),
                  )}
                </div>
                
                {/* <p>{popped.length}</p> */}
                {allRevealed && (
                  <button onClick={() => setStage("lock")}>ادامه</button>
                )}
              </div>
          )}

          {/* ----step 4 */}
          {stage === "lock" && (
            <div>
              <h2 className="text-3xl">قفل آخر</h2>
              <span className="text-7xl">{unlock ? "🔓" : "🔒"}</span>
              <p>{data.question}</p>
              <input
                className="rounded-xl px-3 py-2 text-center text-black"
                type="text"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
              />
              <button
                onClick={() => setUnlock(true)}
                className="rounded-xl bg-[#c084fc] px-4 py-2 font-bold text-[#1b0b33]"
              >
                باز کن🔑
              </button>
              <p>{guess}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
