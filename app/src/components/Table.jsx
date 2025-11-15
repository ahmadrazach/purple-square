import React, { useState } from "react";
import TableData from "./TableData";
function Table() {
  const [active, setActive] = useState("Subscription");

  return (
    <div className="rounded-[16px] bg-white">
      <div className="flex justify-between p-[24px]">
        <div>
          <p
            className=" p-3 w-full text-[#02071A] text-[23px] font-[600]"
          >
            Users
          </p>
        </div>
        <div className="flex bg-opacity-40 space-x-4 gap-y-[24px]">
          <button
            style={{ borderColor: "rgba(2, 7, 26, 0.08)" }}
            className={`flex  gap-x-2 px-6 py-1 border font-[400] text-[15px] rounded-md items-center ${
              active === "Non-subscription" ? "bg-[#627EEA] rounded-[15px] text-white" : ""
            }`}
            onClick={() => setActive("Non-subscription")}
          >
           Non-subscription
          </button>
          <button
            style={{ borderColor: "rgba(2, 7, 26, 0.08)" }}
            className={`flex font-[400] text-[15px]  gap-x-2 px-6 py-1 border rounded-md items-center ${
              active === "Subscription" ? "bg-[#627EEA] rounded-[15px] text-white" : ""
            }`}
            onClick={() => setActive("Subscription")}
          >
          
          Subscription
          </button>
         
        </div>
      </div>
      <TableData/>

    </div>
  );
}

export default Table;
