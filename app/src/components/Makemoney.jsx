import React from "react";
import { motion } from "framer-motion";

function Makemoney() {
  return (
    <div id="renting-square" className="px-[20px] ">
      <div className="md:hidden">
        <p
          className="font-[400] pb-[40px] pt-[24px] text-[32px] text-center"
          style={{ color: "rgba(2, 7, 26, 0.80)" }}
        >
          {" "}
          Make money <span className="font-[600]"> without selling</span> by
          <span className="font-[600]"> renting your squares.</span>
        </p>
        <div className="bg-[#F6F7FB] space-y-[32px] flex flex-col justify-center items-center rounded-[24px] p-[24px]">
          <img src="/rect.png" alt="" srcset="" />
          <button
            style={{ boxShadow: "4px 4px 24px 0px rgba(98, 126, 234, 0.40)" }}
            className="bg-[#627EEA] text-[16px] font-[700] text-[#FFF] rounded-[12px] px-[16px] py-[24px]"
          >
            RENT YOUR SQUARE
          </button>
        </div>
        <p className="text-[#232529] text-[24px] py-[24px] text-center font-[600]">
          How would this <br /> renting process work?
        </p>
        <div className="border mb-[24px] border-[#CED5F2] rounded-[16px] p-[16px]">
          <p className="text-[#02071A] text-[18px] font-[500]">
            The floor price increases the value proposition.{" "}
          </p>
          <p className="text-[#02071A] text-[16px] font-[400] opacity-70 pt-[12px] py-[16px]">
            The higher the price, the more $ you're saving someone looking to
            rent.
          </p>
          <div className="flex justify-between items-center">
            <div className="border-[#627EEA] border-[3px] rounded-[24px] w-fit py-[16px] px-[24px]">
              <p className="text-[#02071A] text-[18px] font-[500]">0.06 ETH</p>
              <p className="text-[#02071A] text-[16px] font-[400] opacity-70 pt-[2px]">
                floor price
              </p>
            </div>
            <img src="/equalto.png" alt="" srcset="" />
            <p className="text-[#02071A] text-[24px] font-[700]">$115 USD</p>
          </div>
        </div>
      </div>

      {/* here */}
      <div className="hidden md:mt-[160px] md:mb-[80px] md:flex  justify-between h-full gap-x-12 mx-16 items-center md:bg-white">
        <motion.div
          initial={{ opacity: 0, y: 200, rotate: 0 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{ duration: 1 }}
          className="w-[70%]"
        >
          <p
            className="font-[400] pb-[47px] text-[32px] "
            style={{ color: "rgba(2, 7, 26, 0.80)" }}
          >
            {" "}
            Make money <span className="font-[600]">
              {" "}
              without selling
            </span> by <br />
            <span className="font-[600]"> renting your squares.</span>
          </p>

          <div className="border flex border-[#CED5F2] rounded-[16px] p-[16px]">
            <div className="w-[50%]">
              <p className="text-[#02071A] text-[18px] font-[500]">
                The floor price increases the value proposition.{" "}
              </p>
              <p className="text-[#02071A] text-[16px] font-[400] opacity-70 pt-[12px] py-[16px]">
                The higher the price, the more $ you're saving someone looking
                to rent.
              </p>
            </div>
            <div className="flex w-[50%] gap-x-3 justify-end items-center">
              <div className="border-[#627EEA] border-[3px] rounded-[24px] w-fit py-[16px] px-[24px]">
                <p className="text-[#02071A] text-[18px] font-[500]">
                  0.06 ETH
                </p>
                <p className="text-[#02071A] text-[16px] font-[400] opacity-70 pt-[2px]">
                  floor price
                </p>
              </div>
              <img src="/equalto.png" alt="" srcset="" />
              <p className="text-[#02071A] text-[24px] font-[700]">$115 USD</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 200, rotate: 0 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{ duration: 1 }}
          className="bg-[#F6F7FB] space-y-[16px] flex flex-col justify-center items-center rounded-[24px] p-[24px]"
        >
          <img src="/rect.png" alt="" srcset="" />
          <button
            style={{ boxShadow: "4px 4px 24px 0px rgba(98, 126, 234, 0.40)" }}
            className="bg-[#627EEA] text-[16px] font-[700] text-[#FFF] rounded-[12px] px-[16px] py-[24px]"
          >
            RENT YOUR SQUARE
          </button>
        </motion.div>
      </div>
      {/* <p className="hidden md:px-[59px] md:flex text-[#232529] text-[24px] py-[24px] font-[600]">
        How would this <br /> renting process work?
      </p> */}

      {/* <div className="space-y-[19px] pb-[24px]">
        <div className="p-[16px] md:mx-[59px]  rounded-[24px] bg-[#F6F7FB]">
          <p className="text-[#02071A] text-[18px] font-[400] pt-[16px]">
            What if you could{" "}
            <span className="font-[600]">
              cover the cost of your affiliate fee
            </span>{" "}
            by renting to others?
          </p>
          <p className="text-[#02071A] text-[16px] font-[400] opacity-70 pt-[16px] py-[16px]">
            Whether you’re an official affiliate or not,you still have access
            to renting your squares to other users looking to join the network
            without owning the NFT. Since you’re saving them the major discount
            of not having to own the NFT you could tack on a service fee that is
            mutually beneficial for both parties
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-[24px] md:mx-[59px]">
          <div className="p-[16px] border border-[#CED5F2] rounded-[16px]">
            <p
              style={{ color: "rgba(2, 7, 26, 0.80)" }}
              className=" text-[18px] font-[400] pt-[16px]"
            >
              <span className="font-[600]">
                {" "}
                Let's say you owned 5 squares.
              </span>{" "}
              You could rent out the other 4 squares to users looking to join
              the network without paying for the NFT.{" "}
            </p>
          </div>

          <div className="p-[16px] border border-[#CED5F2] rounded-[16px]">
            <p
              style={{ color: "rgba(2, 7, 26, 0.80)" }}
              className=" text-[18px] font-[400] pt-[16px]"
            >
              {" "}
              With our current floor price{" "}
              <span className="font-[600]">
                {" "}
                ($115) + $55 for the affiliate fee
              </span>{" "}
              it would <span className="font-[600]">cost $170</span> for someone
              to join the network today.
            </p>
          </div>

          <div className="p-[16px] border border-[#CED5F2] rounded-[16px]">
            <p
              style={{ color: "rgba(2, 7, 26, 0.80)" }}
              className=" text-[18px] font-[400] pt-[16px]"
            >
              {" "}
              At <span className="font-[600]">$75 a square,</span> the buyer is{" "}
              <span className="font-[600]">
                saving $95 and you're making $20 per affiliate{" "}
              </span>{" "}
              you rent to.
            </p>
          </div>

          <div className="p-[16px] border border-[#CED5F2] rounded-[16px]">
            <p
              style={{ color: "rgba(2, 7, 26, 0.80)" }}
              className=" text-[18px] font-[400] pt-[16px]"
            >
              {" "}
              If you <span className="font-[600]">rent all 4 </span> of your
              extra squares <span className="font-[600]">you'd make </span>0.045
              ETH profit.
            </p>
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default Makemoney;
