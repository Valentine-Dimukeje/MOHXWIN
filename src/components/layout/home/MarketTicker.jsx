import React from "react";

const MarketTicker = () => {
  return (
    <div className="bg-black text-white py-2 overflow-hidden">
      <div className="animate-marquee whitespace-nowrap">

        BTC/USDT $67,200 ▲2.1% &nbsp;&nbsp;&nbsp;
        ETH/USDT $3,450 ▲1.4% &nbsp;&nbsp;&nbsp;
        EUR/USD 1.082 ▼0.3% &nbsp;&nbsp;&nbsp;
        GOLD $2,345 ▲0.5%

      </div>
    </div>
  );
};

export default MarketTicker;