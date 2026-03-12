import React from 'react'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
    const navigate = useNavigate()

    const handleGetStarted = () => {
        navigate('/registration')
    }

    return (
        <section className="flex flex-col items-center text-center px-6 py-24 bg-gradient-to-br from-blue-50 to-indigo-50">

            <h1 className="text-4xl md:text-5xl font-bold max-w-3xl leading-tight">
                Transform Your HR Operations with
                <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Pulse HR
                </span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-2xl">
                A smart HR management platform designed to simplify employee
                management, recruitment, payroll, and performance tracking —
                all in one place.
            </p>

            <button
                onClick={handleGetStarted}
                className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow-md"
            >
                Get Started
            </button>

        </section>
    )
}

export default Hero