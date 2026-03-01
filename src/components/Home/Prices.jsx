import React from 'react'

const Prices = () => {
    return (
        <section className="py-20 px-6">
            <div className="max-w-7xl mx-auto text-center">

                <h2 className="text-3xl font-bold mb-6">
                    Simple & Transparent Pricing
                </h2>
                <p className="text-gray-600 mb-14">
                    Choose a plan that fits your organization’s needs.
                </p>

                <div className="grid md:grid-cols-3 gap-10">

                    {/* Basic Plan */}
                    <div className="border rounded-2xl p-8 shadow-sm hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold text-blue-600 mb-4">
                            Basic
                        </h3>
                        <p className="text-4xl font-bold mb-6">
                            ₹999<span className="text-lg font-medium">/month</span>
                        </p>

                        <ul className="text-gray-600 space-y-3 mb-8">
                            <li>✔ Employee Management</li>
                            <li>✔ Attendance Tracking</li>
                            <li>✔ Basic Reports</li>
                        </ul>

                        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                            Get Started
                        </button>
                    </div>

                    {/* Pro Plan (Highlighted) */}
                    <div className="border-2 border-blue-600 rounded-2xl p-8 shadow-md relative">

                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-sm px-4 py-1 rounded-full">
                            Most Popular
                        </span>

                        <h3 className="text-xl font-semibold text-blue-600 mb-4">
                            Pro
                        </h3>
                        <p className="text-4xl font-bold mb-6">
                            ₹1999<span className="text-lg font-medium">/month</span>
                        </p>

                        <ul className="text-gray-600 space-y-3 mb-8">
                            <li>✔ Everything in Basic</li>
                            <li>✔ Payroll Automation</li>
                            <li>✔ Performance Monitoring</li>
                            <li>✔ Priority Support</li>
                        </ul>

                        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                            Choose Pro
                        </button>
                    </div>

                    {/* Enterprise Plan */}
                    <div className="border rounded-2xl p-8 shadow-sm hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold text-blue-600 mb-4">
                            Enterprise
                        </h3>
                        <p className="text-4xl font-bold mb-6">
                            Custom
                        </p>

                        <ul className="text-gray-600 space-y-3 mb-8">
                            <li>✔ All Pro Features</li>
                            <li>✔ Dedicated Manager</li>
                            <li>✔ Advanced Analytics</li>
                            <li>✔ Custom Integrations</li>
                        </ul>

                        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                            Contact Sales
                        </button>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Prices