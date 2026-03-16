import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-blue-500 mb-4">Fill-<span className="text-white">It</span></h2>
          <p>Empowering students with AI-driven form filling, instant uploads, and real-time progress tracking.</p>
        </div>
        <div>
          <h3 className="text-lg font-bold text-yellow-500 mb-2">Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>How It Works</li>
            <li>Why Choose Us</li>
            <li>Demo</li>
            <li>Reviews</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold text-yellow-500 mb-2">Support</h3>
          <ul>
            <li>Help Center</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold text-yellow-500 mb-2">Stay Updated</h3>
          <p>Subscribe to stay informed about the latest exams and college form updates.</p>
          <div className="flex mt-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 w-full md:w-auto bg-gray-800 text-white rounded-l"
            />
            <button className="bg-yellow-500 text-black px-4 py-2 rounded-r hover:bg-yellow-600">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="text-center mt-8 text-sm">
        © 2025 <span className="text-blue-500">Fill-It</span>. All rights reserved. | Designed with 💡 & passion by the FillIt Team.
      </div>
    </footer>
  );
};

export default Footer;