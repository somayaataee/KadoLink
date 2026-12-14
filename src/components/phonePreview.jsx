export default function PhonePreview({data}){
    return(
        <>
        <div className="h-[620px] text-white w-[min(340px,100%)] shrink-0 overflow-hidden rounded-[40px] border-8 border-[#c084fc] bg-gradient-to-b from-[#341571] to-[#140a28]">
            <div className="flex flex-col gap-4 h-full w-full items-center justify-center overflow-y-auto p-5 text-center">
              <h2 className="text-2xl font-bold">{data.reciver}</h2>
              <p>یک نامه برایت رسیده. رویش بزن.</p>
              <button className="text-5xl transition-all translate-y-2">💌</button>
            </div>
          </div>
        
        
        </>
    );
}