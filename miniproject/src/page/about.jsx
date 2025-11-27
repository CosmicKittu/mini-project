import React from 'react'

const About = () => {
    return (
        <div className="min-h-screen bg-[#0A0F1F] text-white px-6 py-20 flex flex-col items-center">
            {/* Hero */}
            <div className="max-w-3xl text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                    About FinDash AI
                </h1>
                <p className="mt-4 text-gray-300 text-lg md:text-xl">
                    Empowering investors with intelligent insights and real-time analytics to make confident financial decisions.
                </p>
            </div>


            {/* Mission Cards */}
            <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-5xl w-full">
                <div className="bg-[#131B35] p-6 rounded-xl shadow-xl text-center">
                    <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
                    <p className="text-gray-400">
                        To make advanced financial intelligence accessible to everyone.
                    </p>
                </div>
                <div className="bg-[#131B35] p-6 rounded-xl shadow-xl text-center">
                    <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
                    <p className="text-gray-400">
                        Deliver seamless AI-driven tools for smarter investing.
                    </p>
                </div>
                <div className="bg-[#131B35] p-6 rounded-xl shadow-xl text-center">
                    <h3 className="text-xl font-semibold mb-2">Our Values</h3>
                    <p className="text-gray-400">
                        Transparency, innovation, and user-first design.
                    </p>
                </div>
            </div>


            {/* Why Section */}
            <div className="mt-20 max-w-3xl text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Why FinDash AI?</h2>
                <p className="text-gray-300 text-lg">
                    We combine advanced machine learning, powerful market models, and a sleek user experience to help investors track performance, spot trends, and stay ahead.
                </p>
            </div>


            {/* Team teaser */}
            <div className="mt-16 bg-[#101827] p-10 rounded-2xl shadow-xl max-w-2xl text-center">
                <h3 className="text-2xl font-bold mb-2">Built by Innovators</h3>
                <p className="text-gray-400 mb-4">
                    FinDash AI is created by passionate developers and finance enthusiasts who believe data should empower—not overwhelm.
                </p>
                <button className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg font-semibold transition">
                    Join Us
                </button>
            </div>


            {/* Footer */}
            <footer className="mt-20 text-gray-500 text-sm">
                © {new Date().getFullYear()} FinDash AI — Designed with Excellence.
            </footer>
        </div>
    )
}

export default About;