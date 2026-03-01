import Features from "./Features";
import Hero from "./Hero";
import Navbar from "./Navbar";
import Prices from "./Prices";
import Services from "./Services";

const Home = () => {
  return (
    <div className="min-h-screen min-w-full flex flex-col bg-white text-gray-800">

      <Navbar />
      <Hero />
      <Features />
      <Services />
      <Prices />

      {/* 🔷 CALL TO ACTION */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center py-16 px-6">
        <h2 className="text-3xl font-bold">
          Ready to Modernize Your HR?
        </h2>
        <p className="mt-4 text-lg">
          Join organizations that trust Pulse HR for efficient workforce management.
        </p>
        <button className="mt-6 bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
          Start Free Trial
        </button>
      </section>

      {/* ⚪ FOOTER */}
      <footer className="bg-gray-100 text-center py-6 text-gray-600">
        © {new Date().getFullYear()} Pulse HR. All rights reserved.
      </footer>

    </div>
  );
};

export default Home;
