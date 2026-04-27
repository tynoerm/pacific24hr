"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Home() {
  const [openModal, setOpenModal] = useState(false);
  const  [openModal1, setOpenModal1] =  useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    department: "",
    doctor: "",
    date: "",
    time: "",
    notes: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log("Appointment:", form);
    alert("Appointment booked successfully!");
    setOpenModal(false);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">

      {/* NAVBAR */}
      <header className="flex items-center justify-between px-10 py-5 shadow-sm bg-white sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Image src="/pacificlogo.jpg" alt="Logo" width={45} height={45} />
          <h1 className="text-xl font-bold text-blue-800">
            Pacific 24hr Hospital
          </h1>
        </div>

        <nav className="hidden md:flex gap-8 font-medium text-gray-600">
          <a href="#home" className="hover:text-blue-700">Home</a>
          <a href="#services" className="hover:text-blue-700">Services</a>
          <a href="#about" className="hover:text-blue-700">About</a>
          <a href="#contact" className="hover:text-blue-700">Contact</a>
        </nav>

        <button 
        onClick={() => setOpenModal1(true)}
        
        className="bg-red-600 text-white px-5 py-2 rounded-full hover:bg-red-700 transition">
          Emergency
        </button>

      </header>




      {/* MODAL EMERGENCY */}
{openModal1 && (
 <div className="fixed inset-0 backdrop-blur-sm bg-black/20 flex items-center justify-center z-50">
    <div className="bg-white rounded-2xl p-8 w-full max-w-2xl shadow-2xl relative overflow-y-auto max-h-[90vh]">

      {/* CLOSE BUTTON */}
      <button
        onClick={() => setOpenModal1(false)}
        className="absolute top-4 right-4 text-gray-500 hover:text-red-600 text-xl"
      >
        ✕
      </button>

      {/* HEADER */}
      <h2 className="text-2xl font-bold text-red-700 mb-4">
        🚨 Emergency Request / Appointment
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* BASIC INFO */}
        <div className="grid grid-cols-2 gap-3">
          <input name="name" placeholder="Full Name" onChange={handleChange} required className="border p-3 rounded-lg" />
          <input name="phone" placeholder="Phone Number" onChange={handleChange} required className="border p-3 rounded-lg" />
        </div>

        <input name="email" placeholder="Email Address" onChange={handleChange} className="w-full border p-3 rounded-lg" />

        {/* EMERGENCY TYPE */}
        <select name="emergencyType" onChange={handleChange} required className="w-full border p-3 rounded-lg">
          <option value="">Select Emergency Type</option>
          <option>Cardiac Arrest</option>
          <option>Accident / Trauma</option>
          <option>Pregnancy Emergency</option>
          <option>Breathing Difficulty</option>
          <option>Severe Pain</option>
          <option>Other Critical Condition</option>
        </select>

        {/* PRIORITY */}
        <select name="priority" onChange={handleChange} className="w-full border p-3 rounded-lg">
          <option value="CRITICAL">🔴 Critical</option>
          <option value="HIGH">🟠 High</option>
          <option value="MEDIUM">🟡 Medium</option>
          <option value="LOW">🟢 Low</option>
        </select>

        {/* LOCATION */}
        <div className="flex gap-2">
          <input name="location" placeholder="Patient Location" onChange={handleChange} className="w-full border p-3 rounded-lg" />
          
          <button
            type="button"
            onClick={() => {
              navigator.geolocation.getCurrentPosition((pos) => {
                const coords = `${pos.coords.latitude}, ${pos.coords.longitude}`;
                setForm((prev) => ({ ...prev, location: coords }));
              });
            }}
            className="bg-gray-200 px-3 rounded-lg"
          >
            📍 Auto
          </button>
        </div>

        {/* AMBULANCE REQUEST */}
        <div className="flex items-center gap-2">
          <input type="checkbox" name="ambulance" onChange={handleChange} />
          <label>Request Ambulance Dispatch</label>
        </div>

        {/* DOCTOR ASSIGNMENT */}
        <input name="doctor" placeholder="Assign Doctor / Team" onChange={handleChange} className="w-full border p-3 rounded-lg" />

        {/* DATE & TIME */}
        <div className="grid grid-cols-2 gap-3">
          <input type="date" name="date" onChange={handleChange} required className="border p-3 rounded-lg" />
          <input type="time" name="time" onChange={handleChange} required className="border p-3 rounded-lg" />
        </div>

        {/* DESCRIPTION */}
        <textarea
          name="notes"
          placeholder="Describe Symptoms / Emergency Details"
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        {/* FILE UPLOAD */}
        <input type="file" name="attachments" onChange={handleChange} className="w-full border p-3 rounded-lg" />

        {/* AUTO TIMESTAMP */}
        <input
          type="text"
          value={new Date().toLocaleString()}
          readOnly
          className="w-full border p-3 rounded-lg bg-gray-100"
        />

        {/* STATUS */}
        <select name="status" onChange={handleChange} className="w-full border p-3 rounded-lg">
          <option>Pending</option>
          <option>Responding</option>
          <option>Completed</option>
        </select>

        {/* SUBMIT */}
        <button
          type="submit"
          className="w-full bg-red-700 text-white py-3 rounded-lg hover:bg-red-800 font-semibold"
        >
          🚨 Submit Emergency Request
        </button>
      </form>
    </div>
  </div>
)}

      {/* HERO */}
      <section
        id="home"
        className="relative flex flex-col md:flex-row items-center justify-between px-10 py-24 bg-gradient-to-r from-blue-50 via-white to-blue-100"
      >
        <div className="max-w-xl">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold leading-tight text-blue-900"
          >
            Modern Healthcare<br />You Can Trust 24/7
          </motion.h2>

          <p className="mt-5 text-lg text-gray-600">
            Delivering world-class emergency care, maternity, diagnostics,
            and outpatient services in Mabvuku, Harare — anytime you need us.
          </p>

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => setOpenModal(true)}
              className="bg-blue-700 text-white px-6 py-3 rounded-full hover:bg-blue-800 transition"
            >
              Book Appointment
            </button>

            <button className="border border-blue-700 text-blue-700 px-6 py-3 rounded-full hover:bg-blue-50 transition">
              Explore Services
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <Image
            src="/main.jpg"
            alt="Hospital"
            width={520}
            height={420}
            className="rounded-3xl shadow-xl mt-10 md:mt-0"
          />
        </motion.div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-10 py-24 bg-white">
        <h3 className="text-4xl font-bold text-center text-blue-900 mb-14">
          Our Medical Services
        </h3>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            "ICU / HDU",
            "RADIOLOGY ",
            "MATERNITY",
            "THEATRE",
            "PHARMACY",
          "DENTAL",
            "WARDS & ADMISSIONS",
            "PARCIFIC 24HR MEDICAL AID SOCIETY",
            "AMBULANCE 24HR",
            "VIAC & CIRCUMCISION",
          ].map((service, i) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="p-8 rounded-2xl border bg-white shadow-sm hover:shadow-xl transition"
            >
              <h4 className="text-xl font-semibold text-blue-700">
                {service}
              </h4>
              <p className="text-gray-600 mt-3">
                High-quality {service.toLowerCase()} delivered by experienced
                medical professionals 24/7.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-blue-50 px-10 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold text-blue-900 mb-6">
            Who We Are
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Pacific 24hr Hospital is a modern healthcare institution committed
            to saving lives through accessible, reliable, and affordable
            medical services. We combine technology, expertise, and compassion
            to serve the Mabvuku community and beyond.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-10 py-24 bg-white">
        <h3 className="text-4xl font-bold text-center text-blue-900 mb-12">
          Get In Touch
        </h3>

        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6 text-gray-700">
          <div className="p-6 border rounded-xl shadow-sm">
            <p className="font-semibold">Location</p>
            <p>Mabvuku, Harare, Zimbabwe</p>
          </div>

          <div className="p-6 border rounded-xl shadow-sm">
            <p className="font-semibold">Phone</p>
            <p>+263 713 775 884 / +263 779 130 523</p>
          </div>

          <div className="p-6 border rounded-xl shadow-sm">
            <p className="font-semibold">Email</p>
            <p>pacific24hrhospital@gmail.com</p>
          </div>

          <div className="p-6 border rounded-xl shadow-sm bg-red-50">
            <p className="font-semibold text-red-600">Emergency</p>
            <p>Available 24/7</p>
          </div>
        </div>
      </section>

      {/* MODAL */}
      {openModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-xl relative">

            <button
              onClick={() => setOpenModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold text-blue-800 mb-6">
              Book Appointment
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input name="name" placeholder="Full Name" onChange={handleChange} required className="w-full border p-3 rounded-lg" />
              <input name="phone" placeholder="Phone Number" onChange={handleChange} required className="w-full border p-3 rounded-lg" />
              <input name="email" placeholder="Email Address" onChange={handleChange} className="w-full border p-3 rounded-lg" />

              <select name="department" onChange={handleChange} required className="w-full border p-3 rounded-lg">
                <option value="">Select Department</option>
                <option>General Consultation</option>
                <option>Maternity</option>
                <option>Emergency</option>
                <option>Laboratory</option>
                <option>Surgery</option>
              </select>

              <input name="doctor" placeholder="Preferred Doctor" onChange={handleChange} className="w-full border p-3 rounded-lg" />
              <input type="date" name="date" onChange={handleChange} required className="w-full border p-3 rounded-lg" />
              <input type="time" name="time" onChange={handleChange} required className="w-full border p-3 rounded-lg" />

              <textarea name="notes" placeholder="Symptoms / Notes" onChange={handleChange} className="w-full border p-3 rounded-lg" />

              <button type="submit" className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800">
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-blue-900 text-white text-center py-6">
        <p>
          © {new Date().getFullYear()} Pacific 24hr Hospital. All rights reserved.
        </p>
      </footer>
    </div>
  );
}