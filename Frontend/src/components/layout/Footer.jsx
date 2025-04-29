import React from "react";
function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        {/* About */}
        <div>
          <h4 className="text-xl font-semibold mb-3">About PGFinder</h4>
          <p className="text-sm">
            PGFinder helps students and working professionals find comfortable,
            budget-friendly PG accommodations with ease.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/home" className="hover:underline">
                Home
              </a>
            </li>
            <li>
              <a href="/newListing" className="hover:underline">
                Add PG
              </a>
            </li>
            <li>
              <a href="/login" className="hover:underline">
                Login
              </a>
            </li>
            <li>
              <a href="/signup" className="hover:underline">
                Sign Up
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xl font-semibold mb-3">Contact Us</h4>
          <p className="text-sm">Email: support@pgfinder.com</p>
          <p className="text-sm">Phone: +91 98765 43210</p>
        </div>
      </div>

      <div className="text-center py-4 text-sm border-t border-gray-700">
        © {new Date().getFullYear()} PGFinder. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
