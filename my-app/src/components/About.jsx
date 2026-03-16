import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 px-6 py-16">
      <div className="max-w-6xl mx-auto">

        {/* HERO SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-800">
            About <span className="text-indigo-600">FillIt</span>
          </h1>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            A Digital Form-Filling & Slot-Booking Platform with Multi-Role Workflow Management
          </p>
        </motion.div>

        {/* OVERVIEW */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-12"
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Project Overview
          </h2>
          <p className="text-gray-700 leading-relaxed">
            <strong>FillIt</strong> simplifies the process of applying for competitive exams and
            government forms such as <strong>UPSC, SSC, NEET, JEE, State Exams,
            Diploma Admissions, and Job Applications</strong>.
            Users upload their documents once and track their entire application
            journey through a transparent and secure workflow.
          </p>
        </motion.div>

        {/* FEATURES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
            >
              <div className="text-indigo-600 text-3xl mb-3">{item.icon}</div>
              <h3 className="font-semibold text-gray-800">{item.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* WORKFLOW SECTION */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-10 mb-16"
        >
          <h2 className="text-2xl font-semibold mb-4">
            Multi-Role Workflow System
          </h2>
          <p className="mb-6 text-white/90">
            FillIt operates on a structured hierarchy to ensure accuracy and accountability.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {roles.map((role) => (
              <div
                key={role}
                className="bg-white/10 rounded-xl py-4 text-sm font-medium"
              >
                {role}
              </div>
            ))}
          </div>
        </motion.div>

        {/* SECURITY + VISION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-md p-8"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Security & Trust
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li>✔ OTP-based DigiLocker access</li>
              <li>✔ Role-Based Access Control (RBAC)</li>
              <li>✔ Secure document handling</li>
              <li>✔ Zero unauthorized data sharing</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-md p-8"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Vision & Mission
            </h3>
            <p className="text-gray-600">
              To become India’s most trusted digital assistance platform by
              combining technology, automation, and human expertise—ensuring
              every application is accurate, timely, and stress-free.
            </p>
          </motion.div>
        </div>

      </div>
    </div>
  );
}

/* DATA */
const features = [
  {
    title: "One-Time Document Upload",
    desc: "Upload documents once using DigiLocker OTP and reuse them anytime.",
    icon: "📂",
  },
  {
    title: "Slot Booking System",
    desc: "Book service slots before or after exam application windows.",
    icon: "📅",
  },
  {
    title: "Live Status Tracking",
    desc: "Track application progress in real-time.",
    icon: "📊",
  },
  {
    title: "Automated Notifications",
    desc: "Email & SMS alerts for every important update.",
    icon: "🔔",
  },
  {
    title: "Dashboard Analytics",
    desc: "Admins get insights on workload and performance.",
    icon: "📈",
  },
  {
    title: "Error-Free Submissions",
    desc: "Managed workflows reduce mistakes and rejections.",
    icon: "✅",
  },
];

const roles = ["Admin", "Sub-Admin", "Team", "Employees"];
