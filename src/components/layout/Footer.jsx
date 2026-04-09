import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-purple-900 text-white py-20">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400">MOHXWIN</h2>
          <p className="mt-4 text-purple-200">
            MOHXWIN is a next-generation trading platform providing
            secure access to Forex, Crypto, Stocks and global markets.
            Built for modern traders worldwide.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Platform</h3>
          <ul className="space-y-2 text-purple-200">

            <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
            <li><Link to="/about" className="hover:text-yellow-400">About</Link></li>
            <li><Link to="/services" className="hover:text-yellow-400">Services</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400">Contact</Link></li>

          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>

          <p className="text-purple-200">support@mohxwin.com</p>
          <p className="text-purple-200">Global Support 24/7</p>

          <button
            onClick={() => window.location.href="/signup"}
            className="mt-4 bg-yellow-400 text-purple-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300"
          >
            Join Waitlist
          </button>
        </div>

      </div>

      <div className="text-center mt-16 text-purple-300 text-sm">
        © {new Date().getFullYear()} MOHXWIN. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;