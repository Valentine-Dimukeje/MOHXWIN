import React from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { motion } from "framer-motion";

const stats = [
  { number: "120K+", label: "Global Traders" },
  { number: "180+", label: "Countries Supported" },
  { number: "$2.4B+", label: "Trading Volume" },
  { number: "99.99%", label: "Platform Uptime" },
];

const About = () => {
  return (
    <>
      <Navbar />

      <div className="bg-white text-gray-900">

        {/* HERO */}
        <section className="py-28 bg-gradient-to-r from-purple-900 to-purple-700 text-white text-center">
          <h1 className="text-5xl font-bold">
            About <span className="text-yellow-400">MOHXWIN</span>
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-purple-200 text-lg">
            MOHXWIN is a next-generation global trading platform designed
            to simplify access to financial markets and empower traders
            with advanced technology and transparency.
          </p>
        </section>

        {/* COMPANY STORY */}
        <section className="py-24">
          <div className="max-w-6xl mx-auto px-6 text-center">

            <h2 className="text-3xl font-bold text-purple-900">
              Built for the Future of Trading
            </h2>

            <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
              MOHXWIN was created with one goal — to make global financial
              markets accessible to everyone. Our platform combines
              institutional-grade infrastructure, modern analytics,
              and intelligent trading tools to deliver a powerful
              experience for both beginners and professional traders.
            </p>

          </div>
        </section>

        {/* STATS */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10 text-center">

            {stats.map((stat, i) => (
              <div key={i}>
                <h3 className="text-4xl font-bold text-purple-900">
                  {stat.number}
                </h3>
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}

          </div>
        </section>

        {/* MISSION VISION */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">

            <div className="bg-white p-10 rounded-xl shadow">
              <h2 className="text-2xl font-bold text-purple-900">
                Our Mission
              </h2>

              <p className="mt-4 text-gray-600">
                Our mission is to empower individuals around the world
                with technology that simplifies trading and unlocks
                financial opportunities across global markets.
              </p>
            </div>

            <div className="bg-white p-10 rounded-xl shadow">
              <h2 className="text-2xl font-bold text-purple-900">
                Our Vision
              </h2>

              <p className="mt-4 text-gray-600">
                We envision a world where anyone can trade global
                assets seamlessly through a single intelligent platform.
              </p>
            </div>

          </div>
        </section>

        {/* WHY CHOOSE */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 text-center">

            <h2 className="text-3xl font-bold text-purple-900">
              Why Choose MOHXWIN
            </h2>

            <div className="grid md:grid-cols-3 gap-10 mt-16">

              <div className="p-8 bg-white rounded-xl shadow">
                <div className="text-3xl mb-4">🔒</div>
                <h3 className="font-semibold text-purple-900">
                  Bank-Grade Security
                </h3>
                <p className="text-gray-600 mt-3">
                  Advanced encryption and multi-layer protection.
                </p>
              </div>

              <div className="p-8 bg-white rounded-xl shadow">
                <div className="text-3xl mb-4">⚡</div>
                <h3 className="font-semibold text-purple-900">
                  Lightning Execution
                </h3>
                <p className="text-gray-600 mt-3">
                  Institutional trading infrastructure built for speed.
                </p>
              </div>

              <div className="p-8 bg-white rounded-xl shadow">
                <div className="text-3xl mb-4">🌍</div>
                <h3 className="font-semibold text-purple-900">
                  Global Markets
                </h3>
                <p className="text-gray-600 mt-3">
                  Trade Forex, Crypto, Stocks and Indices globally.
                </p>
              </div>

            </div>

          </div>
        </section>

      </div>
{/* MOBILE APP COMING SOON */}
<section className="py-28 bg-gradient-to-r from-purple-900 to-purple-700 text-white">

  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

    {/* TEXT SIDE */}
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
    >

      <h2 className="text-4xl font-bold">
        MOHXWIN Mobile App <span className="text-yellow-400">Coming Soon</span>
      </h2>

      <p className="mt-6 text-purple-200 text-lg">
        The MOHXWIN mobile application is currently in development
        and will soon be available on both Android and iOS.
        Trade global markets, monitor positions, and copy top traders
        directly from your mobile device.
      </p>

      <p className="mt-4 text-purple-200">
        Join the waitlist and be among the first traders to experience
        the next generation of mobile trading technology.
      </p>

      <button
        onClick={() => window.location.href="/#waitlist"}
        className="mt-8 bg-yellow-400 text-purple-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
      >
        Join App Waitlist
      </button>

    </motion.div>

    {/* PHONE MOCKUP SIDE */}
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="flex justify-center"
    >

      <img
        src="/images/mobile-p.jpg"
        alt="MOHXWIN mobile trading app"
        className="w-72 md:w-80 drop-shadow-2xl"
      />

    </motion.div>

  </div>

</section>
      <Footer />
    </>
  );
};

export default About;