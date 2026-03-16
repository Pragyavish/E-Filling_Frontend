import React from "react";

const steps = [
  {
    step: "Step 1",
    title: "Upload Documents on DigiLocker",
    description: "Securely upload your essential documents directly from DigiLocker for instant access.",
    icon: "📤",
  },
  {
    step: "Step 2",
    title: "Request for Form Filling",
    description: "Select your desired form type — college, government, or custom — and submit your request.",
    icon: "📝",
  },
  {
    step: "Step 3",
    title: "Employee Fills the Form",
    description: "Our verified team accurately fills your form using your uploaded details — fast and error-free.",
    icon: "✍️",
  },
  {
    step: "Step 4",
    title: "Download the Filled PDF",
    description: "Get your completed form in PDF format, ready to print or submit — all from your dashboard.",
    icon: "⬇️",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-gradient-to-r from-green-100 to-white p-12 p-12">
      <div className="max-w-6xl mx-auto text-center mb-8">
        <h2 className="text-4xl font-bold mb-4">
            <span className="text-purple-700">How</span>{" "}
            <span className="text-pink-500">Fill-It</span>{" "}
            <span className="text-gray-800">Works?</span>
          </h2>
        <p className="text-lg text-black">
          Experience a smarter way to fill forms — fast, simple, and completely secure.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-green-50 to-pink-100 p-6 rounded-lg shadow-lg transform transition hover:scale-105 hover:shadow-xl"
          >
            <div className="text-4xl mb-4">{step.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{step.step}</h3>
            <h4 className="text-lg font-bold mb-2">{step.title}</h4>
            <p className="text-base text-gray-800">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;