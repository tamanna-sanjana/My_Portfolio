// Contact.jsx
import React from 'react';
import { BiLogoFacebook } from 'react-icons/bi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { NavLink } from 'react-router';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Contact = () => {
  return (
    <section className="bg-[#111] text-white px-4 py-16 sm:py-20 flex flex-col items-center justify-center">
      {/* Header Section */}
      <div className="relative w-full text-center mb-12 sm:mb-16">
        <h1 className="text-7xl sm:text-[100px] md:text-[100px] lg:text-[120px] font-extrabold md:font-bold text-gray-700 opacity-10 leading-none select-none">
          CONTACT
        </h1>
        <motion.div
          className="relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl md:text-4xl font-semibold -mt-14 md:-mt-16">Get in Touch</h2>
          <div className="w-20 sm:w-24 h-[3px] bg-green-400 mx-auto mt-2" />
        </motion.div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 mt-20 gap-8 sm:gap-10 w-full max-w-6xl px-2 sm:px-6">
        {/* Left Side - Profile */}
        <motion.div
          className="bg-[#1a1a1a] rounded-xl p-5 sm:p-6 shadow-lg"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          variants={fadeInUp}
        >
          <img
            src="https://i.ibb.co.com/v6JRPnbG/istockphoto-1450058572-612x612.jpg"
            alt="Handshake"
            className="rounded-md mb-4 w-full h-auto object-cover"
          />
          <h3 className="text-lg sm:text-xl font-bold mb-1">Tamanna Sanjana Toma</h3>
          <p className="text-sm text-gray-400 mb-3">MERN Stack Developer</p>
          <p className="text-sm text-gray-300 mb-4">
            I am available for freelance work. Connect with me via call or message.
          </p>
          <p className="mb-1">
            <span className="font-semibold">Phone:</span> +880 1616-447397
          </p>
          <p className="mb-4">
            <span className="font-semibold">Email:</span> tamannasanjana01@gmail.com
          </p>
          <p className="text-sm text-gray-400 mb-2">Find with me</p>
          <div className="flex gap-4">
            <NavLink to="https://github.com/tamanna-sanjana" target="_blank" rel="noopener noreferrer">
              <FaGithub className="w-6 h-6 sm:w-8 sm:h-8 hover:text-white transition-colors duration-200" />
            </NavLink>
            <NavLink to="https://www.facebook.com/stamanna2131" target="_blank" rel="noopener noreferrer">
              <BiLogoFacebook className="w-6 h-6 sm:w-8 sm:h-8 hover:text-blue-800 transition-colors duration-200" />
            </NavLink>
            <NavLink to="https://www.linkedin.com/in/tamanna-sanjana/" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn className="w-6 h-6 sm:w-8 sm:h-8 hover:text-blue-700 transition-colors duration-200" />
            </NavLink>
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div
          className="bg-[#1a1a1a] rounded-xl p-5 sm:p-6 shadow-lg"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          variants={fadeInUp}
        >
          <form className="grid gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm">Your Name</label>
                <input type="text" name="name" placeholder="Your Name" className="input input-bordered w-full bg-[#222] text-sm" />
              </div>
              <div>
                <label className="text-sm">Your Phone</label>
                <input type="text" name="phone" placeholder="Phone Number" className="input input-bordered w-full bg-[#222] text-sm" />
              </div>
            </div>
            <div>
              <label className="text-sm">Your Email</label>
              <input type="email" name="email" placeholder="Email" className="input input-bordered w-full bg-[#222] text-sm" />
            </div>
            <div>
              <label className="text-sm">Subject</label>
              <input type="text" name="subject" placeholder="Subject" className="input input-bordered w-full bg-[#222] text-sm" />
            </div>
            <div>
              <label className="text-sm">Your Message</label>
              <textarea className="textarea textarea-bordered w-full h-32 bg-[#222] text-sm" name="message" placeholder="Your Message"></textarea>
            </div>
            <button type="submit" className="btn w-full bg-gray-700 hover:bg-gray-800 text-white transition-colors duration-300">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
