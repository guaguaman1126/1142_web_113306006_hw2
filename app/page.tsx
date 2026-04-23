"use client";
import { useState, useEffect, useRef } from "react";

export default function Home() {

  const [counter, setCounter] = useState(0);

  // 歡迎畫面
  // 答題
  // 結果

  function nextQuestion(){
    setCounter(counter + 1);
  }

  return (
    <>

      {
        counter === 0 &&
        <div className="w-[480px] h-screen flex justify-center items-center flex-col bg-red-200 m-auto">

          <div>歡迎畫面</div>

          <div onClick={nextQuestion} className="bg-black px-6 py-3 text-white hover:bg-gray-800 transition-colors duration-300">
            開始測驗
          </div>

        </div>
      }
      { counter === 1 &&
        <div className="w-[480px] h-screen flex justify-center items-center flex-col bg-red-200 m-auto">

          <div>題目一</div>

          <div onClick={nextQuestion} className="bg-black px-6 py-3 text-white hover:bg-gray-800 transition-colors duration-300">
            下一提
          </div>

        </div>
      }

      { counter === 2 &&
        <div className="w-[480px] h-screen flex justify-center items-center flex-col bg-red-200 m-auto">

          <div>題目二</div>

          <div onClick={nextQuestion} className="bg-black px-6 py-3 text-white hover:bg-gray-800 transition-colors duration-300">
            下一提
          </div>

        </div>
      }
    </>


  );
}
