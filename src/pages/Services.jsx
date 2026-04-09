import React from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const services = [
  {
    title: "Copy Trading",
    desc: "Automatically copy professional traders and replicate their strategies."
  },
  {
    title: "Advanced Trading Tools",
    desc: "Professional charting, indicators, and analytics tools."
  },
  {
    title: "Multi-Asset Trading",
    desc: "Trade Forex, Crypto, Indices, and Stocks on one platform."
  },
  {
    title: "Risk Management",
    desc: "Stop loss, take profit, and portfolio risk control."
  },
  {
    title: "Fast Execution",
    desc: "Institutional-grade infrastructure with ultra-low latency."
  },
  {
    title: "Secure Wallets",
    desc: "Cold storage and multi-layer encryption for funds safety."
  }
];

const Services = () => {
  return (
    <>
      <Navbar />

      <div className="bg-white text-gray-900">

        {/* HERO */}
        <section className="py-28 bg-gradient-to-r from-purple-900 to-purple-700 text-white text-center">
          <h1 className="text-5xl font-bold">
            Trading <span className="text-yellow-400">Services</span>
          </h1>

          <p className="mt-6 text-purple-200 max-w-2xl mx-auto">
            Powerful trading tools designed for beginners,
            professional traders, and institutions.
          </p>
        </section>

        {/* SERVICES */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

            {services.map((service, i) => (
              <div
                key={i}
                className="p-8 bg-white shadow rounded-xl hover:shadow-xl transition"
              >
                <h3 className="text-xl font-semibold text-purple-900">
                  {service.title}
                </h3>

                <p className="mt-3 text-gray-600">
                  {service.desc}
                </p>
              </div>
            ))}

          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-purple-900 text-white text-center">

          <h2 className="text-3xl font-bold">
            Start Trading with MOHXWIN
          </h2>

          <p className="mt-4 text-purple-200">
            Join traders around the world and access global markets today.
          </p>

          <button className="mt-8 bg-yellow-400 text-purple-900 px-8 py-3 rounded-lg font-semibold">
            Create Account
          </button>

        </section>

      </div>

      <Footer />
    </>
  );
};

export default Services;