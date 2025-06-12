import { FaSearchLocation, FaUsers, FaShieldAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex flex-col items-center justify-start px-4 py-10 space-y-24">
      {/* Hero Section */}
      <section className="w-full max-w-5xl text-center space-y-6">
        <h1 className="text-5xl font-extrabold text-gray-800 leading-tight">
          Find Verified PG Accommodations Near You
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Explore budget-friendly, secure, and comfortable paying guest options
          tailored to your needs.
        </p>
      </section>

      {/* Features Section */}
      <section className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        <div className="bg-white rounded-2xl shadow-lg p-8 transition hover:scale-105">
          <FaSearchLocation className="text-5xl text-blue-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold">Smart Location Search</h3>
          <p className="text-gray-600 mt-2">
            Find PGs easily by filtering based on your preferred location and
            amenities.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-8 transition hover:scale-105">
          <FaUsers className="text-5xl text-blue-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold">User & Owner Friendly</h3>
          <p className="text-gray-600 mt-2">
            Seamlessly navigate whether you're listing or finding a PG.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-8 transition hover:scale-105">
          <FaShieldAlt className="text-5xl text-blue-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold">Verified Listings</h3>
          <p className="text-gray-600 mt-2">
            We ensure all properties are verified and trustworthy.
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="w-full max-w-4xl text-center space-y-12">
        <h2 className="text-3xl font-bold text-gray-800">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition">
            <h4 className="text-xl font-semibold">1. Search PGs</h4>
            <p className="text-gray-600 mt-2">
              Use our filters to narrow down PG options based on your
              preferences.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition">
            <h4 className="text-xl font-semibold">2. View Details</h4>
            <p className="text-gray-600 mt-2">
              Check out photos, amenities, pricing, and owner contact info.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition">
            <h4 className="text-xl font-semibold">3. Connect & Finalize</h4>
            <p className="text-gray-600 mt-2">
              Contact the owner directly and move in with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* User Section */}
      <section className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-10 text-center space-y-6">
        <h2 className="text-3xl font-bold text-gray-800">For Users</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Looking for a comfortable and secure place to stay? PG Finder helps
          you discover the best PG options tailored to your needs and
          preferences.
        </p>
        <div className="flex justify-center gap-4">
          <button
            className="bg-black text-white px-5 py-2 rounded-md hover:bg-gray-900 transition shadow"
            onClick={() => navigate("/login")}
          >
            User Login
          </button>
          <button
            className="bg-black text-white px-5 py-2 rounded-md hover:bg-gray-900 transition shadow"
            onClick={() => navigate("/userSignup")}
          >
            User Signup
          </button>
        </div>
      </section>

      {/* Owner Section */}
      <section className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-10 text-center space-y-6">
        <h2 className="text-3xl font-bold text-gray-800">For PG Owners</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Want to list your property and connect with reliable tenants? PG
          Finder provides a seamless platform to showcase your PG and manage
          tenant queries easily.
        </p>
        <div className="flex justify-center gap-4">
          <button
            className="bg-black text-white px-5 py-2 rounded-md hover:bg-gray-900 transition shadow"
            onClick={() => navigate("/login")}
          >
            Owner Login
          </button>
          <button
            className="bg-black text-white px-5 py-2 rounded-md hover:bg-gray-900 transition shadow"
            onClick={() => navigate("/ownerSignup")}
          >
            Owner Signup
          </button>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center max-w-2xl space-y-6">
        <h2 className="text-3xl font-bold text-gray-800">
          Start your PG journey today
        </h2>
        <p className="text-gray-600">
          PG Finder makes it easy and safe to find the right living space. Don’t
          wait—register now!
        </p>
        <div className="space-x-4">
          <button
            className="bg-black text-white px-5 py-2 rounded-md hover:bg-gray-900 transition shadow"
            onClick={() => navigate("/userSignup")}
          >
            User Signup
          </button>
          <button
            className="bg-black text-white px-5 py-2 rounded-md hover:bg-gray-900 transition shadow"
            onClick={() => navigate("/ownerSignup")}
          >
            Owner Signup
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
