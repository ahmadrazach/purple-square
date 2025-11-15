import React from "react";
import { RotatingSquare } from "react-loader-spinner";

function Loading() {
  return (
    <div className="flex justify-center mt-[143px] w-full h-screen">
      <RotatingSquare
        height="250"
        width="250"
        color="#4fa94d"
        ariaLabel="rotating-square-loading"
        strokeWidth="4"
        wrapperStyle={{}}
        wrapperClass=""
        visible={true}
      />
    </div>
  );
}

export default Loading;
