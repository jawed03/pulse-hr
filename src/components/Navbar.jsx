import React from 'react'
import logo from "../assets/pulsehrt.png";
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (

        <nav className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6">

                <div>
                    <img src={logo} alt="Pulse HR Logo" className="w-20" />
                </div>

                <Link to="/login"
                className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                    Login
                </Link>

            </div>
        </nav>
    )
}

export default Navbar