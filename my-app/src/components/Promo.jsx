import React from "react";

const Promo = () => {
  return (
    <section className="bg-gradient-to-r from-purple-50 to-blue-50 p-12 text-black">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-black">Fill-It</span>{" "}
            <span className="text-pink-500">on the Go</span>
          </h2>
          <p className="text-lg mb-6">
            Access all your forms, upload documents, and track your progress — anytime, anywhere. The FillIt mobile app gives you full control over your form-filling process with one tap.
          </p>
          <div className="flex space-x-4">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-full flex items-center space-x-2 transition duration-300 hover:bg-blue-700">
              <span>Get it on Play Store</span>
            </button>
            <button className="bg-black text-white px-4 py-2 rounded-full flex items-center space-x-2 transition duration-300 hover:bg-gray-800">
              <span>Download on App Store</span>
            </button>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <div className="bg-white rounded-lg p-4">
            <img src="istockphoto-1324706577-612x612.jpg" alt="QR Code" className="w-100 h-100 object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Promo;