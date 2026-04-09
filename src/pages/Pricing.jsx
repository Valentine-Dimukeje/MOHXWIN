import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const plans = [
  {
    name: "Starter",
    fee: "0.10%",
    features: [
      "Spot trading",
      "Basic analytics",
      "Standard execution",
      "Email support"
    ]
  },
  {
    name: "Pro",
    fee: "0.05%",
    features: [
      "Advanced trading tools",
      "Priority order execution",
      "Copy trading access",
      "Priority support"
    ]
  },
  {
    name: "Institutional",
    fee: "Custom",
    features: [
      "Custom liquidity",
      "Dedicated account manager",
      "API access",
      "Private trading infrastructure"
    ]
  }
];

const Pricing = () => {
  return (
    <>
      <Navbar />

      <section className="py-28 bg-gradient-to-r from-purple-900 to-purple-700 text-white text-center">

        <h1 className="text-5xl font-bold">
          Transparent <span className="text-yellow-400">Pricing</span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-purple-200">
          Competitive trading fees designed for traders of all levels.
        </p>

      </section>

      <section className="py-24 bg-gray-50">

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

          {plans.map((plan, i) => (
            <div key={i} className="bg-white rounded-xl shadow p-10 text-center">

              <h3 className="text-xl font-semibold text-purple-900">
                {plan.name}
              </h3>

              <p className="text-4xl font-bold mt-4 text-yellow-500">
                {plan.fee}
              </p>

              <ul className="mt-6 space-y-3 text-gray-600">

                {plan.features.map((f, idx) => (
                  <li key={idx}>{f}</li>
                ))}

              </ul>

              <button 
              
              className="mt-8 bg-yellow-400 text-purple-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300">
                Start Trading
              </button>

            </div>
          ))}

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Pricing;