import { useState } from "react";
import { useTranslation } from "react-i18next"

export default function PhonePreview({data}){

  const[stage,setStage] = useState('envelope');
  const[clickGift,setClickGift]=useState(0);
  const [popped,setPopped] =useState([]);


  const bubbleEmojis =['🤍','✨','🎈','🎉','♥️','💞','🎊','💐'];
  const words = data.bubbleWords.split(" ");



  function handelClick(){

    const next =clickGift +1;
    setClickGift(next);

    if(next === 3 ){
      setStage('bubbles');
    }
  }
  
  const { t } = useTranslation();
  const receiverName = data.reciver || t ('دوست');


    return(
        <>
        <div className="h-[620px] text-white w-[min(340px,100%)] shrink-0 overflow-hidden rounded-[40px] border-8 border-[#c084fc] bg-gradient-to-b from-[#341571] to-[#140a28]">
            <div className="flex flex-col gap-4 h-full w-full items-center justify-center overflow-y-auto p-5 text-center">
              {stage === 'envelope' && (
                <div>
                  <h2 className="text-2xl font-bold">{t('greeting',{name:receiverName})}</h2>
                  <p>{t('envelopeHint')}</p>
                  <button onClick={()=>setStage('transition')} className="text-7xl drop-shadow-[0_8px_15px_rgba(192,132,252,0.6)]" id="float">💌</button>
                </div>
              ) }
              {stage === 'transition' && (
                <p className="text-7xl " id="animate-pop" onAnimationEnd={()=>setStage('gift')}> 📨</p>
              )}

              {/* ---step 2 */}
              {stage === 'gift' && (
               <div>
                 <h2>{t('giftText')}</h2>
              {clickGift === 0 && <p>{t('giftTextClick')}</p>}<br/>
              {clickGift > 0 && <p>{clickGift} {t('roundText')}</p>}
               
              
                <button onClick={handelClick} className="text-7xl">🎁</button>
               </div>
              )}
              {/* ----step 3 */}
              {stage === 'bubbles' && (
                <div>
                  <div>
                    <p>باز شد!</p>
                    <p>🎉</p>
                  </div>

                  <div>
                    <h2>{t('textBubbles')}</h2>
                    {bubbleEmojis.map((emojies,i)=>(
                      !popped.includes(i) && (
                        <button onClick={()=>setPopped([...popped,i])} key={i} className="text-4xl">{emojies}</button>
                      )
                      
                    ))}
                    <p>{popped.length}</p>
                  </div>
                </div>
                
              )}
            </div>
          </div>
        </>
    );
}