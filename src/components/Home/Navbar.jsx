import React from 'react'
import logo from "../../assets/pulsehrt.png";


const Navbar = () => {
    return (

        <nav className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

                <div className="flex items-center gap-3">
                    <img src={logo} alt="Pulse HR Logo" className="h-10" />
                    <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        Pulse HR
                    </span>
                </div>

                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                    Login
                </button>

            </div>
        </nav>
    )
}

export default Navbar