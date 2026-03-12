import React from 'react'

const Services = () => {
    return (
        <section className="bg-blue-50 py-20 px-6">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-14">
                    Our HR Services
                </h2>

                <div className="grid md:grid-cols-3 gap-10">

                    {/* Service 1 */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold text-blue-600 mb-4">
                            Payroll Management
                        </h3>
                        <p className="text-gray-600">
                            Automate salary processing, tax calculations, and payslip generation
                            with complete accuracy.
                        </p>
                    </div>

                    {/* Service 2 */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold text-blue-600 mb-4">
                            Attendance & Leave Tracking
                        </h3>
                        <p className="text-gray-600">
                            Monitor attendance, manage leave requests, and generate reports
                            with ease.
                        </p>
                    </div>

                    {/* Service 3 */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold text-blue-600 mb-4">
                            Analytics & Reporting
                        </h3>
                        <p className="text-gray-600">
                            Gain valuable workforce insights with real-time analytics
                            dashboards and smart reports.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Services