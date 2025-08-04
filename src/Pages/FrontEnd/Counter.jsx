import React, { useRef, useState, useEffect } from 'react';
import CountUp from 'react-countup';
import { motion, useInView } from 'framer-motion';

const stats = [
  { number: 6, suffix: "+", label: "Month Experience" },
  { number: 1, suffix: "", label: "Happy Clients" },
  { number: 10, suffix: "+", label: "Projects Done" },
  { number: 8, suffix: "", label: "Achievement" },
];

const Counter = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [startCount, setStartCount] = useState(false);

  // Trigger CountUp when in view
  useEffect(() => {
    if (isInView) {
      setStartCount(true);
    }
  }, [isInView]);

  return (
    <div className="bg-[#111] text-gray-300 py-12" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
        className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center gap-y-10"
      >
        {stats.map((stat, index) => (
          <div key={index} className="relative">
            <h2 className="text-4xl font-bold text-gray-100">
              {startCount ? <CountUp end={stat.number} duration={2} /> : 0}
              {stat.suffix}
            </h2>
            <p className="mt-2 text-sm">{stat.label}</p>

            {index < stats.length - 1 && (
              <div className="hidden md:block absolute top-1/2 right-0 transform -translate-y-1/2 h-12 border-r border-gray-600" />
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Counter;
