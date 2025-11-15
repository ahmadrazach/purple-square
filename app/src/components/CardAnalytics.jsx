import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  defs,
  linearGradient,
  stop,
} from "recharts";

const data = [
  { name: "Jan", value: 120 },
  { name: "Feb", value: 200 },
  { name: "Mar", value: 150 },
  { name: "Apr", value: 300 },
  { name: "May", value: 400 },
  { name: "Jun", value: 280 },
];
function CardAnalytics({
  visiters,
  numberss,
  greaterorless,
  greaterorlessNumbers,
  datee,
  views,
}) {
  return (
    <div>
      <div className="rounded-lg bg-white p-3 w-fit">
        <p className="text-[#02071A] text-[12px] font-[600] opacity-60">
          {visiters}
        </p>
        <p className="text-[#02071A] text-[32px] font-[600]">{numberss}</p>
        <div className="flex items-center gap-x-2">
          <p>
            {greaterorless === "less" ? (
              <img src="/less.svg" alt="" srcset="" />
            ) : (
              <img src="/greater.svg" alt="" srcset="" />
            )}
          </p>
          <p
            className={`${
              greaterorless === "less" ? "text-[#FF154D]" : "text-[#11D885]"
            } text-[12px] font-[600] opacity-60}`}
          >
            {greaterorlessNumbers} %
          </p>
          <p className={``}>
            {greaterorless === "less" ? "-" : "+"}
            {views}k
          </p>
          <p>{datee}</p>
        </div>

      <div className="ml-[-58px] ">
          <ResponsiveContainer width={280} height={80}>
            <AreaChart
              data={data}
            //   margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="gradientFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF154D" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#FF154D00" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis display="none" />
              <YAxis display="none" />
              {/* <CartesianGrid strokeDasharray="3 3" /> */}
              <Tooltip />
              <Area
                type="monotone"
                dataKey="value"
                fill="url(#gradientFill)"
                stroke="#8884d8"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        
      </div>
    </div>
  );
}

export default CardAnalytics;
