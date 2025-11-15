import React from "react";
import { motion } from "framer-motion";

function TableBenefits() {
  const benefits = [
    "Become verified INSTANTLY.",
    "Change your profile picture without losing check.",
    "Change your username without losing check.",
    "Increased hash rate limits on your account.",
    "Can verify accounts that are under 30 days old.",
    "Avoid region restrictions, global verification.",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -100, rotate: 0 }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      transition={{ duration: 1 }}
      className="lg:mx-[285px]"
    >
      <div
        style={{
          border: "1px solid rgba(35, 37, 41, 0.08)",
          borderRadius: "24px",
        }}
        class="relative box "
      >
        <table class="w-full  px-12 text-sm text-left text-gray-500 dark:text-gray-400">
          <thead
            style={{ borderBottom: "1px solid rgba(35, 37, 41, 0.08)" }}
            class="border-b  text-xs mt-[40px] text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400"
          >
            <tr className="">
              <th
                scope="col"
                class="pl-[20px] capitalize text-[#02071A] text-[16px] md:text-[16px] font-[600] opacity-40"
              >
                <p className="capitalize text-[14px] md:text-[18px]">
                  Standard Twitter Blue VS Affiliate Badge Verification
                </p>
              </th>
              <th scope="col" className="borderofcolor1 ">
                <div class="flex py-3 flex-col items-center space-y-1">
                  <div className="n2 space-x-1">
                    <img
                      className="object-contain "
                      src="/twittersvg.svg"
                      alt=""
                      srcset=""
                    />
                    <img
                      className="object-contain"
                      src="/boxsvg.svg"
                      alt=""
                      srcset=""
                    />
                  </div>
                  <p className="text-[#02071A]  opacity-80 capitalize px-2 md:px-6 text-[14px] whitespace-nowrap font-[500]">
                    Affiliate Badge
                  </p>
                </div>
              </th>
              <th scope="col" class="">
                <div class="flex flex-col items-center space-y-1">
                  <div className="n2 space-x-1">
                    <img
                      className="object-contain "
                      src="/twittersvg.svg"
                      alt=""
                      srcset=""
                    />
                  </div>
                  <p className="text-[#02071A] opacity-80 capitalize px-2 md:px-8 text-[14px] whitespace-nowrap font-[500]">
                    Twitter Blue
                  </p>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {benefits &&
              benefits.map((item, index) => (
                <tr
                  style={{
                    borderBottom: "1px solid rgba(35, 37, 41, 0.08)",
                    // borderRadius: "24px 24px 0px 0px",
                  }}
                  class="border-b dark:bg-gray-800 dark:border-gray-700"
                >
                  <td class="px-5  text-[#02071A] text-[12px]  md:text-[14px] font-[500]">
                    {item}
                  </td>
                  <td
                    // style={{ borderRadius: "24px", overflow: "hidden" }}
                    className={`  justify-center items-center px-8 pl-8 ${
                      index === 5 ? "borderofcolor12" : "borderofcolor"
                    }`}
                  >
                    <div className="w-full py-[21px] flex justify-center">
                      <img
                        className="w-[28px] h-[28px] object-contain"
                        src="/ticksvg.svg"
                        alt=""
                        srcset=""
                      />
                    </div>
                  </td>
                  <td class="px-8 pl-8">
                    <div className="w-full flex justify-center">
                      <img
                        className="w-[28px] h-[28px] object-contain"
                        src="/crosssvg.svg"
                        alt=""
                        srcset=""
                      />
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export default TableBenefits;
