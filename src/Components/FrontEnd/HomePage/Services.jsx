import React, { useRef } from "react";
import { FaDesktop, FaPencilRuler } from "react-icons/fa";
import { motion, useInView } from "framer-motion";

const services = [
  {
    icon: <FaPencilRuler size={28} className="text-[#00f9cc]" />,
    title: "Front End Development",
    description:
      "Responsive and dynamic UI development using React for a smooth user experience."
  },
  {
    icon: <FaDesktop size={28} className="text-[#00f9cc]" />,
    title: "Back End Development",
    description:
      "Building robust APIs and server-side logic using Node.js and Express."
  }
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <section
      className="bg-[#111] text-white py-16 px-4"
      id="services"
      ref={ref}
    >
      {/* Headings */}
      <div className="text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 0.1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1 }}
          className="text-7xl md:text-[120px] font-extrabold text-gray-700 leading-none"
        >
          SERVICES
        </motion.h2>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-semibold md:-mt-16 -mt-14 relative z-10"
        >
          What I Do?
          <div className="w-16 h-1 bg-green-400 mx-auto mt-2"></div>
        </motion.h3>
      </div>

      {/* Services Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 pt-10">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? 80 : -80
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="flex gap-4 items-start border-2 border-b-blue-300 p-3 pt-5 bg-gray-950 
                       rounded-lg shadow-md hover:shadow-blue-300/20 transition-all"
          >
            <div className="bg-[#0f0f0f] p-4 rounded-lg shadow-md">
              {service.icon}
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-1">{service.title}</h4>
              <p className="text-gray-400 text-sm">{service.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
