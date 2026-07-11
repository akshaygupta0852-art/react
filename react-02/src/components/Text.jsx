import React from "react";

const Text = () => {
  return (
    <div className="w-1/3 flex flex-col gap-8">
      <span className="text-6xl font-semibold">
        Prospective customer segmentation
      </span>
      <p className="text-xl">
        Dependin on customer satisfaction and access to banking products,
        potential target audience can be divided into three groups
      </p>
      <div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100"
          height="100"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-trending-up-icon lucide-trending-up"
        >
          <path d="M16 7h6v6" />
          <path d="m22 7-8.5 8.5-5-5L2 17" />
        </svg>
      </div>
    </div>
  );
};

export default Text;
