import React from "react";
import BoxNumber from "./BoxNumber";

function Plus() {
  return (
    <div className="bg-[#F6F7FB] rounded-[32px] p-[24px]">
      <div className="flex md:gap-x-[32px] md:justify-center md:items-center md:flex-row flex-col mt-[24px] items-center gap-y-[24px]">
      <div className="flex space-x-1 justify-between items-center">
        <BoxNumber t1="$75" />
        <img src="/plus.png" alt="" srcset="" />
        <BoxNumber t1="$75" />
        <img src="/plus.png" alt="" srcset="" />
        <BoxNumber t1="$75" />
        <img src="/plus.png" alt="" srcset="" />
        <BoxNumber t1="$75" />
      </div>
      <img src="/equalto.png" alt="" srcset="" />
      <div className="space-y-[8px]">
        <p className="text-[#02071A] text-[16px] pb-[8px] font-[600]">
          $300 rent $ generated <br /> $200 (affiliate fees)
        </p>
        <p className="text-[#627EEA]  text-[16px] font-[600]">
          $80 profit / 0.045 ETH
        </p>
      </div>
      </div>
    </div>
  );
}

export default Plus;
