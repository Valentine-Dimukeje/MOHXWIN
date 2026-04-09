import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const securityFeatures = [
  {
    title: "Cold Storage",
    desc: "Majority of user funds are stored in offline cold wallets."
  },
  {
    title: "Advanced Encryption",
    desc: "All sensitive data is protected with industry-grade encryption."
  },
  {
    title: "Two-Factor Authentication",
    desc: "Account protection with 2FA authentication layers."
  },
  {
    title: "Risk Monitoring",
    desc: "Real-time monitoring systems detect suspicious activities."
  }
];

const Security = () => {
  return (
    <>
      <Navbar />

      <section className="py-28 bg-gradient-to-r from-purple-900 to-purple-700 text-white text-center">

        <h1 className="text-5xl font-bold">
          Platform <span className="text-yellow-400">Security</span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-purple-200">
          Security and transparency are the foundation of the MOHXWIN trading platform.
        </p>

      </section>

      <section className="py-24 bg-gray-50">

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">

          {securityFeatures.map((item, i) => (
            <div key={i} className="bg-white p-10 rounded-xl shadow">

              <h3 className="text-xl font-semibold text-purple-900">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {item.desc}
              </p>

            </div>
          ))}

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Security;