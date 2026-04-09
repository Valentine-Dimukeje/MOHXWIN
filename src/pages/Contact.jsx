import React, { useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const Contact = () => {

  const [formData, setFormData] = useState({
    name:"",
    email:"",
    message:""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (
    <>
      <Navbar />

      <div className="bg-white text-gray-900">

        {/* HERO */}
        <section className="py-28 bg-gradient-to-r from-purple-900 to-purple-700 text-white text-center">

          <h1 className="text-5xl font-bold">
            Contact <span className="text-yellow-400">MOHXWIN</span>
          </h1>

          <p className="mt-6 text-purple-200 max-w-2xl mx-auto">
            Our support team is available 24/7 to assist you.
          </p>

        </section>

        {/* CONTACT INFO */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">

            <div>
              <h3 className="font-semibold text-purple-900">
                Email Support
              </h3>
              <p className="text-gray-600 mt-2">
                support@mohxwin.com
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-purple-900">
                Live Chat
              </h3>
              <p className="text-gray-600 mt-2">
                Available 24/7
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-purple-900">
                Headquarters
              </h3>
              <p className="text-gray-600 mt-2">
                Global Financial Hub
              </p>
            </div>

          </div>
        </section>

        {/* FORM */}
        <section className="py-24">
          <div className="max-w-3xl mx-auto px-6">

            <form
              onSubmit={handleSubmit}
              className="bg-white shadow-lg rounded-xl p-8"
            >

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                onChange={handleChange}
                className="w-full mb-4 px-4 py-3 border rounded-lg"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                onChange={handleChange}
                className="w-full mb-4 px-4 py-3 border rounded-lg"
                required
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                onChange={handleChange}
                className="w-full mb-4 px-4 py-3 border rounded-lg"
                required
              />

              <button
                className="w-full bg-yellow-400 text-purple-900 py-3 rounded-lg font-semibold"
              >
                Send Message
              </button>

            </form>

          </div>
        </section>

      </div>

      <Footer />
    </>
  );
};

export default Contact;