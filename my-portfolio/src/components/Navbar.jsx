import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="bg-[#E3E3E3] text-gray-500">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-xl font-bold text-[#EA0000]">
          Blae|Portfolio
        </h1>

        {/* Links */}
        <div className="space-x-6 text-sm md:text-base">
          <Link to="/" className="hover:hover:text-[#EA0000] transition">
            Home
          </Link>

          <Link to="/projects" className="hover:text-[#EA0000] transition">
            Work Samples
          </Link>

          <Link to="/about" className="hover:text-[#EA0000] transition">
            About
          </Link>

          <Link to="/contact" className="hover:text-[#EA0000] transition">
            Contact
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar