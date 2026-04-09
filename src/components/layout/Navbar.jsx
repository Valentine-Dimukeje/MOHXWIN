import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

const toggleDarkMode = () => {
  setDarkMode(!darkMode);
  document.documentElement.classList.toggle("dark");
};

  return (
    <nav className="fixed w-full z-50 backdrop-blur-md bg-purple-900/95 text-white shadow-md">
      <div className="container flex items-center justify-between py-4">

     <Link to="/" className="flex items-center gap-2 group">

  {/* ICON BOX */}
  <div className="bg-yellow-500 text-purple-900 font-extrabold text-lg w-9 h-9 flex items-center justify-center rounded-md shadow-md">
    M
  </div>

  {/* TEXT */}
  <span className="text-xl font-brand font-bold tracking-wide text-white group-hover:text-yellow-400 transition">
    OHXWIN
  </span>

</Link>


        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 items-center font-medium">
      {[
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
      { name: "Services", path: "/services" },
      { name: "Contact", path: "/contact" },
      { name: "Markets", path: "/markets" },
      { name: "Pricing", path: "/pricing" },
      { name: "Security", path: "/security" }
      ].map((item) => (
   <Link
    key={item.name}
    to={item.path}
    className="relative hover:text-yellow-400 transition group"
  >
    {item.name}
    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 transition-all group-hover:w-full"></span>
  </Link>
))}

         <button
onClick={() => {
  navigate("/");
  setTimeout(() => {
    const section = document.getElementById("waitlist");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }, 100);
}}
className="bg-yellow-500 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-600 hover:scale-105 transition transform"
>
Get Started
</button>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden flex flex-col gap-1.5 items-center justify-center p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-purple-950/95 backdrop-blur-md"
          >
            <div className="px-6 py-6 flex flex-col gap-4 font-medium">
              {[
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
  { name: "Markets", path: "/markets" },
  { name: "Pricing", path: "/pricing" },
  { name: "Security", path: "/security" }
  ].map((item) => (
  <Link
    key={item.name}
    onClick={() => setOpen(false)}
    to={item.path}
    className="py-2 px-3 rounded hover:bg-purple-800 transition"
  >
    {item.name}
  </Link>
))}

              <button
onClick={() => {
  navigate("/");
  setTimeout(() => {
    const section = document.getElementById("waitlist");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }, 100);
}}
className="bg-yellow-500 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-600 hover:scale-105 transition transform"
>
Get Started
</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
