import React, { useEffect, useState } from "react";

function Adminleft({ tabchangename }) {
  const [active, setActive] = useState("Transactions");

  useEffect(() => {
    tabchangename(active);
  }, [active]);

  return (
    <div className="flex h-full flex-col justify-between p-[24px]">
      <div className="flex bg-opacity-40 gap-y-[24px] flex-col">
        {/* <button style={{borderColor: "rgba(2, 7, 26, 0.08)"}} className={ `flex gap-x-2 p-3 border rounded-md items-center ${active==='Users'? "bg-[#627EEA] rounded-[15px]": ""}`} onClick={()=>setActive("Users")}> <img className='p-1' src="/users.svg" alt="" srcset="" /> Users</button> */}
        <button
          style={{ borderColor: "rgba(2, 7, 26, 0.08)" }}
          className={`flex gap-x-2 p-3 border rounded-md items-center text-white ${
            active === "Transactions" ? "bg-[#627EEA] rounded-[15px]" : ""
          }`}
          onClick={() => setActive("Transactions")}
        >
          {" "}
          <img
            className="bg-black rounded-full p-1"
            src="/chart-1.svg"
            alt=""
            srcset=""
          />
          Transactions
        </button>
      </div>
      <div>
        <button
          style={{ borderColor: "rgba(2, 7, 26, 0.08)" }}
          className="border rounded-md items-center p-3 w-full text-[#FF154D] font-[600]"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Adminleft;
