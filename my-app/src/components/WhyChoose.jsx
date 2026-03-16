import React from "react";

const features = [
  {
    title: "AI Assistant",
    description: "Smart guidance at every step, helping you fill forms correctly and efficiently.",
    icon: "🔍",
  },
  {
    title: "Mobile Friendly",
    description: "Access and fill your forms anytime, anywhere with a seamless mobile experience.",
    icon: "📱",
  },
  {
    title: "Fill College & Govt Forms",
    description: "From college admissions to government documents — all handled in one place.",
    icon: "📝",
  },
  {
    title: "Easy Document Upload",
    description: "Upload your required files instantly with a secure and smooth upload system.",
    icon: "📤",
  },
  {
    title: "Secure Payment",
    description: "Your transactions are encrypted and protected with top-tier security standards.",
    icon: "💳",
  },
  {
    title: "Track Status & Get Receipt",
    description: "Stay updated — track your form status and download receipts instantly.",
    icon: "🧾",
  },
];

const WhyChoosePage = () => {
  return (
    <section className="bg-gradient-to-r from-green-100 to-white p-12 min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="p-8 text-center mb-8">
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-purple-700">Why</span>{" "}
            <span className="text-pink-500">Choose</span>{" "}
            <span className="text-gray-800">Fill-It?</span>
          </h2>
          <p className="text-lg text-gray-600">
            We make the process of form filling faster, smarter, and stress-free — powered by technology, 
            designed for everyone.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-100 p-6 rounded-lg flex flex-col items-center text-center">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoosePage;