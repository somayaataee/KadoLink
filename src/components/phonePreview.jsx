import { useState } from "react";
import { useTranslation } from "react-i18next";
import MyIcons from "./MyIcons";


const bubbleEmojis = ["🤍", "✨", "🎈", "🎉", "♥️", "💞", "🎊", "💐"];

function normalize(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[۰-۹]/g, (c) => "۰۱۲۳۴۵۶۷۸۹".indexOf(c));
}

export default function PhonePreview({ data,photo,fullPage =false }) {

  //states
  const [stage, setStage] = useState("envelope");
  const [clickGift, setClickGift] = useState(0);
  const [popped, setPopped] = useState([]);
  const [guess, setGuess] = useState("");
  const [unlock, setUnlock] = useState(false);
  const [tries, setTries] = useState(0);


  const { t } = useTranslation();

  // default input text 
  const receiverName = data.reciver || t("defaultFriend");
  const senderName = data.sender || t("defaultSender");
  const wordsText = data.bubbleWords || t("defaultWords");
  const question = data.question || t("defaultQuestion");
  const answer = data.answer || t("defaultAnswer");
  const finalMessage = data.finalMessage || t("defaultMessage");

  const words = wordsText.split(" ");
  const allRevealed = popped.length >= words.length;

  function handelClick() {
    const next = clickGift + 1;
    setClickGift(next);

    if (next === 3) {
      setStage("oppened");
      setTimeout(() => setStage("bubbles"), 1000);
    }
  }

  function checkAnswer() {
    if (normalize(guess) === normalize(answer)) {
      setUnlock(true);
      setTimeout(() => setStage("final"), 900);
    } else {
      setTries(tries + 1);
    }
  }

  function restart() {
    setStage("envelope");
    setClickGift(0);
    setPopped([]);
    setGuess("");
    setUnlock(false);
    setTries(0);
  }


  return (
        <div
          className={
            fullPage
              ? "relative w-full min-h-[650px]  px-3 py-8  backdrop-blur-sm sm:rounded-[36px] sm:px-8 sm:py-12 lg:px-14 lg:py-14 h-155 text-white w-[min(340px,100%)] shrink-0 "
              : "relative w-[300px] min-h-[600px] overflow-hidden rounded-[40px] border-[8px] border-[#171020] bg-[#24054f] shadow-2xl h-155 text-white w-[min(340px,100%)] shrink-0 overflow-hidden rounded-[40px] border-8 shadow-[0_0_25px_rgba(192,132,252,0.6)] bg-linear-to-b from-[#341571] to-[#140a28]"
          }
        >      <div className="flex flex-col gap-4 h-full w-full items-center justify-center overflow-y-auto p-5 text-center">

        {/* ---------step 1 */}
        {stage === "envelope" && (
          <div>
            <h2 className="text-2xl font-bold p-5">
              {t("greeting", { name: receiverName })}
            </h2>
            <p className="pb-10">{t("envelopeHint")}</p>
            <button
              onClick={() => setStage("transition")}
              className="float text-8xl"
            >
              💌
            </button>
          </div>
        )}

        {/* ------step 1/1 */}
        {stage === "transition" && (
          <p
            className="text-8xl"
            id="animate-pop"
            onAnimationEnd={() => setStage("gift")}
          >
            <MyIcons name='wiredMail' size={150}/>
          </p>
        )}

        {/* ------step 2 */}
        {stage === "gift" && (
          <div>
            <h2 className="text-2xl font-bold">{t("giftText")}</h2>
            {clickGift === 0 && <p className="p-5">{t("giftTextClick")}</p>}
            <br />
            {clickGift > 0 && (
              <p className="pb-5">
                {clickGift} {t("roundText")}
              </p>
            )}
            <button onClick={handelClick} className=" text-8xl">
              <span key={clickGift} className="shake inline-block">
                <MyIcons name='gift' size={120}/>
              </span>
            </button>
          </div>
        )}

        {/* -------step 2/2 */}
        {stage === "oppened" && (
          <div>
            <p className="text-2xl pb-4 float">{t("open")}!</p>
            <p className="shake inline-block text-7xl"><MyIcons name='party' size={90}/></p>
          </div>
        )}

        {/* ----step 3 */}
        {stage === "bubbles" && (
          <div>
            {!allRevealed && <h2  className="pb-9 text-2xl">{t("textBubbles")}</h2>}
            <p dir="rtl " className="flex flex-wrap justify-center gap-x-2 gap-y-3">
              {words.map((word, i) => (
              <span
                key={i}
                className={
                  i < popped.length
                    ? "font-bold text-[#fcd34d]"
                    : "mx-2 text-transparent border-b-2 border-dashed border-white/20"
                } >
                {word}{""}
              </span>
            ))}
            </p>
            <br />

            {!allRevealed && (
              <div className="relative mt-8 h-[330px] w-[285px]  overflow-hidden rounded-2xl border border-white/20">
                {bubbleEmojis.map(
                  (emoji, i) =>
                    !popped.includes(i) && (
                      <button
                        onClick={() => setPopped([...popped, i])}
                        key={i}
                        style={{
                          left: `${3 + ((i * 37) % 75)}%`,
                          animationDelay: `${-i * 0.8}s`,
                        }}
                        className="bubble absolute h-[64px] w-[64px] rounded-full border border-white/25 bg-white/6 p-2 text-2xl"
>
                        {emoji}
                      </button>
                    )
                )}
              </div>
            )}
            

            {allRevealed && (
              <button
                className="m-5 px-5 py-2 rounded-2xl text-black font-bold shadow-[0_0_15px_rgba(192,132,252,0.6)] bg-[#c084fc]"
                onClick={() => setStage("lock")}
              >
                ادامه
              </button>
            )}
          </div>
        )}

        {/* ----step 4 */}
        {stage === "lock" && (
          <div className="-mt-20">
            <h2 className="text-2xl m-5 font-bold">قفل آخر</h2>

            <div className="float">
              <span
                key={tries}
                className={`inline-block text-8xl ${
                  tries > 0 && !unlock ? "shake" : ""
                }`}>
                {unlock ? '🔓' : '🔒'}
              </span>
            </div>

            <p className="mt-16 mb-5">{question}</p>
            <input
              className="text-white rounded-xl px-3 py-2 my-6 text-center text-black"
              type="text"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
            />
            <button
              onClick={checkAnswer}
              className="rounded-xl bg-[#c084fc] px-4 py-2 font-bold text-[#1b0b33]">
              باز کن🔑
            </button>

            {!unlock && tries === 1 && (
              <p className="text-red-600 mt-5">{t("textEror")}</p>
            )}
            {!unlock && tries >= 2 && (
              <p className="m-3">
                {t("answer")} : {answer}
              </p>
            )}
          </div>
        )}

        {/* ------step 5 */}
        {stage === "final" && (
          <div className="-mt-20">
            {photo && (
                <img
                  src={photo}
                  alt="Uploaded photo"
                  className="w-40 m-auto h-40 rounded-2xl object-cover"
                />
              )}
            <h2 className=" text-2xl font-bold m-7">
              {t("greeting", { name: receiverName })} <MyIcons name='party' size={90}/>
            </h2>
            <p className="my-8">{finalMessage}</p>
            <p className="my-6">{t("fromSender", { sender: senderName })}</p>
            <button
              onClick={restart}
              className="rounded-xl bg-[#c084fc] px-4 py-2 font-bold text-[#1b0b33]"
            >
              {t("finalButton")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}