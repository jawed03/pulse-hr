import React from 'react'

const Features = () => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20">
            <h2 className="text-3xl font-bold text-center mb-14">
                Powerful Features for Modern HR Teams
            </h2>

            <div className="grid md:grid-cols-3 gap-10">

                {/* Card 1 */}
                <div className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-lg transition">
                    <h3 className="text-xl font-semibold text-blue-600 mb-4">
                        Employee Management
                    </h3>
                    <p className="text-gray-600">
                        Manage employee records, attendance, departments, and
                        documentation efficiently from one dashboard.
                    </p>
                </div>

                {/* Card 2 */}
                <div className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-lg transition">
                    <h3 className="text-xl font-semibold text-blue-600 mb-4">
                        Performance Monitoring
                    </h3>
                    <p className="text-gray-600">
                        Track KPIs, evaluate performance, and generate insightful
                        reports to improve productivity.
                    </p>
                </div>

                {/* Card 3 */}
                <div className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-lg transition">
                    <h3 className="text-xl font-semibold text-blue-600 mb-4">
                        Recruitment & Hiring
                    </h3>
                    <p className="text-gray-600">
                        Simplify candidate tracking, interviews, and onboarding
                        processes with automation tools.
                    </p>
                </div>

            </div>
        </section>
    )
}

export default Features