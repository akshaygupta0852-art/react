import React from "react";

const RightContent = (props) => {
  return (
    <div className="h-110 relative w-60 bg-amber-400 rounded-4xl overflow-hidden shrink-0">
      <img
        className="h-full w-full rounded-4xl"
        src={props.img}
      />
      <div className="absolute text-white flex flex-col justify-between py-7 px-5 top-0 left-0 h-full w-full z-3">
        <div className="h-8 w-8 rounded-full flex items-center justify-center text-xl bg-white text-black">
            {props.no}
        </div>
        <div>
          <p>
            {props.des}
          </p>
          <div className="flex w-full justify-between items-center mt-3">
            <button className="bg-blue-700 py-2 px-3 rounded-full cursor-pointer uppercase">{props.tag}</button>
            <button className="bg-blue-700 p-2 rounded-full cursor-pointer uppercase">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-arrow-right-icon lucide-arrow-right"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className="absolute top-0 left-0 h-full w-full bg-black opacity-30 z-2"/>
    </div>
  );
};

export default RightContent;
