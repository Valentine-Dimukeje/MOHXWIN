import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import MarketTicker from "../components/layout/home/MarketTicker";
import { useNavigate } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const markets = [
  { icon: "💱", name: "Forex", desc: "Major & exotic pairs" },
  { icon: "₿", name: "Crypto", desc: "Bitcoin, Ethereum & more" },
  { icon: "📈", name: "Stocks", desc: "Top global companies" },
  { icon: "🌍", name: "Indices", desc: "S&P 500, Nasdaq, etc" },
];


const features = [
  {
    title: "Advanced Trading Tools",
    desc: "Professional charts, indicators and trading tools designed for serious traders.",
    icon: "📊"
  },
  {
    title: "Copy Trading",
    desc: "Automatically copy the strategies of successful traders on the platform.",
    icon: "🤝"
  },
  {
    title: "Lightning Fast Execution",
    desc: "Trade with ultra-fast order execution and deep liquidity pools.",
    icon: "⚡"
  },
  {
    title: "Multi-Asset Platform",
    desc: "Trade crypto, forex, commodities and indices from one account.",
    icon: "🌍"
  },
  {
    title: "Secure Wallet System",
    desc: "Cold storage protection and multi-layer wallet infrastructure.",
    icon: "🔐"
  },
  {
    title: "AI Market Insights",
    desc: "Smart insights and signals powered by AI market analytics.",
    icon: "🤖"
  }
];


const faqs = [
  {
    q: "Is MOHXWIN regulated?",
    a: "MOHXWIN operates with strict compliance and industry-standard financial security policies."
  },
  {
    q: "What assets can I trade?",
    a: "You can trade cryptocurrencies, forex pairs, commodities and indices."
  },
  {
    q: "Is copy trading available?",
    a: "Yes. You can automatically replicate top performing traders."
  },
  {
    q: "How secure is the platform?",
    a: "We use multi-layer security including encryption, cold wallets and real-time monitoring."
  }
];

const testimonials = [
  {
    name: "Emmanuel O",
    role: "Crypto Trader",
    text: "MOHXWIN offers one of the smoothest trading experiences I've seen in years."
  },
  {
    name: "Abduganiu YA",
    role: "Forex Analyst",
    text: "The copy trading feature has helped me diversify my strategies easily."
  },
  {
    name: "Rotimi Micheal",
    role: "Institutional Trader",
    text: "Fast execution and deep liquidity make this platform ideal for professionals."
  }
];

const Home = () => {
  const navigate = useNavigate();
  const [showComingSoon, setShowComingSoon] = useState(false);

const comingSoon = () => {
  setShowComingSoon(true);
};
const [open, setOpen] = useState(null);
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Helmet>
        <title>MOHXWIN | Global Trading Platform</title>
      </Helmet>

      <Navbar />
      <MarketTicker />
      

      <main className="bg-white text-gray-900">

    {/* HERO */}
<section className="pt-32 pb-28 bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700 text-white">
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.8 }}
    >

      <p className="text-yellow-400 font-semibold mb-4">
        Next Generation Trading Platform
      </p>

      <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
        Trade Global Markets <br />
        <span className="text-yellow-400">Smarter & Faster</span>
      </h1>

      <p className="mt-6 text-lg md:text-xl text-purple-100 max-w-xl leading-relaxed">
        MOHXWIN provides a secure, professional trading experience for
        Forex, Crypto, Stocks and Indices with powerful tools for both
        beginners and advanced traders.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-4">

       <button
        onClick={() => scrollToSection("waitlist")}
        className="bg-yellow-400 text-purple-900 hover:bg-yellow-300 px-8 py-4 rounded-lg font-semibold transition"
        >
        Join Early Access
       </button>

        <button
          onClick={() => scrollToSection("markets")}
          className="border border-white px-8 py-4 rounded-lg hover:bg-white hover:text-purple-900 transition"
        >
          Explore Markets
        </button>

      </div>
    </motion.div>

    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.9 }}
      className="flex justify-center"
    >
      <img
        src="/images/trading-app.jpg"
        alt="Trading App"
        className="w-full max-w-sm md:max-w-md"
      />
    </motion.div>

  </div>
</section>

<section className="py-16 md:py-24 bg-gray-50 border-t border-gray-200">

<div className="container">

{/* HEADER */}
<div className="text-center max-w-2xl mx-auto">

<h2 className="font-heading text-4xl font-bold text-purple-900">
Real-Time Market Heatmap
</h2>

<p className="text-gray-600 mt-4 leading-relaxed">
Monitor the strongest and weakest assets across global markets.
Color intensity represents market performance in real time.
</p>

</div>

{/* MARKET CARDS */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-16">

{[
{coin:"BTC", price:"$64,210", change:"+3.2%", color:"text-green-500"},
{coin:"ETH", price:"$3,210", change:"+2.1%", color:"text-green-500"},
{coin:"SOL", price:"$152", change:"+5.4%", color:"text-green-500"},
{coin:"XRP", price:"$0.62", change:"-1.3%", color:"text-red-500"},
{coin:"BNB", price:"$580", change:"+1.9%", color:"text-green-500"},
{coin:"ADA", price:"$0.45", change:"-0.6%", color:"text-red-500"},
{coin:"DOGE", price:"$0.17", change:"+4.1%", color:"text-green-500"},
{coin:"AVAX", price:"$39", change:"+2.7%", color:"text-green-500"},
].map((item,i)=>(

<motion.div
key={i}
whileHover={{ y:-6 }}
transition={{ duration:0.2 }}
className="bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition"
>

{/* HEADER */}
<div className="flex justify-between items-center">

<h3 className="font-semibold text-lg text-gray-900">
{item.coin}
</h3>

<span className={`text-sm font-medium ${item.color}`}>
{item.change}
</span>

</div>

{/* PRICE */}
<p className="text-2xl font-bold mt-3 text-purple-900">
{item.price}
</p>

{/* MINI CHART */}
<div className="mt-6">

<svg
viewBox="0 0 100 40"
className="w-full h-10"
fill="none"
>

<polyline
points="0,30 10,28 20,26 30,22 40,24 50,20 60,18 70,16 80,14 90,10 100,8"
stroke={item.change.includes("+") ? "#22c55e" : "#ef4444"}
strokeWidth="3"
strokeLinecap="round"
strokeLinejoin="round"
/>

</svg>

</div>

</motion.div>

))}

</div>

</div>

</section>

<section className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-purple-900">
          Powerful Trading Infrastructure
        </h2>

        <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
          Everything you need to trade global markets with confidence.
        </p>

        <div className="grid md:grid-cols-3 gap-10 mt-16">

          {features.map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 bg-gray-50 rounded-xl shadow hover:shadow-xl transition"
            >

              <div className="text-4xl">{feature.icon}</div>

              <h3 className="text-xl font-semibold mt-4 text-purple-900">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {feature.desc}
              </p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>

<section className="py-16 md:py-24 bg-white">

<div className="container grid md:grid-cols-2 gap-16 items-center">

<div>

<h2 className="text-4xl font-bold text-purple-900">
Advanced Trading Dashboard
</h2>

<p className="text-gray-600 mt-6">
Access powerful analytics, live charts, and portfolio management tools
all in one intelligent platform.
</p>

<motion.button
whileHover={{ scale:1.05 }}
onClick={comingSoon}
className="group mt-8 bg-yellow-400 text-purple-900 px-8 py-3 rounded-lg font-semibold flex items-center gap-2 shadow-md"
>
Explore Dashboard →
</motion.button>

</div>

<div className="rounded-xl shadow-2xl overflow-hidden">

<img
src="/images/playstore.jpg"
alt="Trading Dashboard"
/>

</div>

</div>

</section>

<section className="py-16 md:py-24 bg-purple-900 text-white">

<div className="container grid md:grid-cols-2 gap-16 items-center">

<div>

<h2 className="text-4xl font-bold">
AI Trading Assistant
</h2>

<p className="mt-6 text-purple-200">
MOHXWIN integrates AI-driven insights to help traders analyze markets,
detect opportunities, and manage risk efficiently.
</p>

<ul className="mt-6 space-y-3">

<li>✔ Smart trade alerts</li>
<li>✔ Market trend analysis</li>
<li>✔ Risk management suggestions</li>

</ul>

</div>

<div className="bg-white/10 backdrop-blur-xl p-10 rounded-2xl border border-white/20">

<p className="text-lg">
“BTC trend bullish on 4H timeframe. Possible breakout above 65K.”
</p>

<p className="mt-4 text-yellow-400 font-semibold">
AI Signal Confidence: 87%
</p>

</div>

</div>

</section>

<section className="py-16 md:py-24 bg-gray-50">

  <div className="container text-center">

    <h2 className="text-3xl font-bold text-purple-900">
      Top Copy Traders
    </h2>

    <p className="text-gray-600 mt-4">
      Follow and copy the most successful traders.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-16">

      {[
        { name: "Alex Morgan", roi: "+210%" },
        { name: "Sophia Chen", roi: "+185%" },
        { name: "Daniel Cruz", roi: "+162%" },
      ].map((trader, i) => (

        <div
          key={i}
          className="bg-white p-8 rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all"
        >
          <h3 className="text-xl font-semibold text-purple-900">
            {trader.name}
          </h3>

          <p className="text-yellow-500 text-lg mt-2">
            ROI {trader.roi}
          </p>

         <button
onClick={comingSoon}
className="mt-4 bg-yellow-400 text-purple-900 px-5 py-2 rounded-lg font-semibold"
>
Copy Trader
</button>

        </div>

      ))}

    </div>

  </div>

</section>

<section className="py-28 bg-white">

      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-purple-900">
          Frequently Asked Questions
        </h2>

        <div className="mt-12 space-y-6">

          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border rounded-lg p-6 cursor-pointer"
              onClick={() => setOpen(open === i ? null : i)}
            >

              <h3 className="font-semibold text-purple-900">
                {faq.q}
              </h3>

              {open === i && (
                <p className="mt-3 text-gray-600">
                  {faq.a}
                </p>
              )}

            </div>
          ))}

        </div>

      </div>

    </section>

    

        {/* MARKETS */}
       <section id="markets" className="py-16 md:py-24 bg-gray-50">
  <div className="container text-center">

    <h2 className="text-3xl md:text-4xl font-bold text-purple-900">
      Trade Across Global Markets
    </h2>

    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
      Access multiple asset classes from one powerful trading platform.
    </p>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">

      {markets.map((market, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.05 }}
          className="bg-white p-8 rounded-xl shadow hover:shadow-xl border-t-4 border-yellow-400"
        >
          <div className="text-4xl mb-4">{market.icon}</div>

          <h3 className="font-semibold text-lg text-purple-900">
            {market.name}
          </h3>

          <p className="text-gray-500 text-sm mt-2">
            {market.desc}
          </p>
        </motion.div>
      ))}

    </div>

  </div>
</section>

        {/* HOW IT WORKS */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container text-center">

            <h2 className="text-3xl md:text-4xl font-bold">
              Start Trading in 3 Simple Steps
            </h2>

            <div className="grid md:grid-cols-3 gap-12 mt-16">

              {[
                {
                  step: "01",
                  title: "Create Account",
                  desc: "Sign up and verify your trading account securely."
                },
                {
                  step: "02",
                  title: "Fund Your Wallet",
                  desc: "Deposit funds quickly using secure payment systems."
                },
                {
                  step: "03",
                  title: "Start Trading",
                  desc: "Trade markets or copy professional traders."
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.04 }}
                  className="bg-gray-50 p-10 rounded-xl"
                >
                  <div className="text-green-500 font-bold text-3xl mb-4">
                    {item.step}
                  </div>

                  <h3 className="font-semibold text-xl">{item.title}</h3>

                  <p className="text-gray-600 mt-3">
                    {item.desc}
                  </p>
                </motion.div>
              ))}

            </div>

          </div>
        </section>

 
 <section className="py-28 bg-gray-50">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-purple-900">
          Trusted by Traders Worldwide
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-16">

          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-xl shadow">

              <p className="text-gray-600">
                "{t.text}"
              </p>

              <div className="mt-6">

                <h4 className="font-semibold text-purple-900">
                  {t.name}
                </h4>

                <p className="text-sm text-gray-500">
                  {t.role}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>

<section className="py-16 md:py-24 bg-purple-900 text-white text-center">

  <h2 className="text-4xl font-bold">
    Trade Anywhere with the MOHXWIN App
  </h2>

  <p className="mt-4 text-purple-200">
    Download the MOHXWIN mobile app and trade global markets on the go.
  </p>

  <div className="flex justify-center gap-6 mt-10">

 <a onClick={comingSoon}>
    <img
      src="/images/appstore.png"
      alt="Download on App Store"
     className="h-12 sm:h-14 md:h-16 hover:scale-105 transition cursor-pointer opacity-80"
    />
  </a>

 <a onClick={comingSoon}>
    <img
      src="/images/playstore.jpg"
      alt="Get it on Google Play"
      className="h-12 sm:h-14 md:h-16 hover:scale-105 transition cursor-pointer opacity-80"
    />
  </a>

</div>
 <p className="text-sm text-gray-400 mt-4">
              Coming soon on iOS & Android
            </p>

</section>

       <section id="waitlist" className="py-16 md:py-24 bg-white text-center">

  <h2 className="text-3xl font-bold text-purple-900">
    Join the MOHXWIN Early Access List
  </h2>

  <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8 max-w-md mx-auto">
    <input
      type="email"
      placeholder="Enter your email"
      className="px-5 py-3 border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none rounded-lg w-full sm:w-72"
    />

    <button className="bg-yellow-400 text-purple-900 px-6 py-3 rounded-lg font-semibold">
      Join Waitlist
    </button>

  </div>

</section>
          

          <AnimatePresence>

{showComingSoon && (

<motion.div
initial={{ opacity:0 }}
animate={{ opacity:1 }}
exit={{ opacity:0 }}
className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
onClick={() => setShowComingSoon(false)}
>

<motion.div
initial={{ scale:0.8, opacity:0 }}
animate={{ scale:1, opacity:1 }}
exit={{ scale:0.8, opacity:0 }}
transition={{ duration:0.3 }}
className="bg-white rounded-xl p-10 text-center max-w-sm mx-4 shadow-2xl"
onClick={(e)=>e.stopPropagation()}
>

<div className="text-5xl mb-4">🚀</div>

<h3 className="text-2xl font-bold text-purple-900">
Feature Coming Soon
</h3>

<p className="text-gray-600 mt-3">
This MOHXWIN feature is currently in development and will be available soon.
</p>

<button
onClick={()=>setShowComingSoon(false)}
className="mt-6 bg-yellow-400 text-purple-900 px-6 py-2 rounded-lg font-semibold"
>
Got it
</button>

</motion.div>

</motion.div>

)}

</AnimatePresence>

      </main>

      <Footer />
    </>
  );
};

export default Home;