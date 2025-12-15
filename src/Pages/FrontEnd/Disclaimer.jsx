import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function Disclaimer () {
  // Auto scroll to top when page loads
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      {/* Back Button */}
      <div className="absolute top-20 left-10 z-10">
        <a
          href="/"
          className="text-amber-400 hover:text-amber-500 text-lg font-semibold underline tracking-wide"
        >
          ← Back to Home
        </a>
      </div>

      {/* Main Wrapper */}
      <div className="min-h-screen bg-[#0d0d0f] text-gray-200 py-24 px-6 flex justify-center items-start">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl w-full bg-[#111113] border border-gray-700 shadow-2xl rounded-2xl p-12 backdrop-blur-xl"
        >
          <h1 className="text-4xl font-extrabold mb-8 text-center text-amber-500 drop-shadow-lg tracking-wide">
            Disclaimer
          </h1>
{/* Main Content */}
      <div className="bg-[#121212] p-7 rounded-2xl shadow-xl border border-gray-800 backdrop-blur-md transition-all duration-500 hover:border-green-500/70 hover:shadow-green-500/10">

        {/* Intro */}
        <p className="text-gray-300 leading-relaxed mb-8">
          The information provided on this website is published in good faith
          and for general informational purposes only. While I try to keep
          all content updated and accurate, I make{" "}
          <span className="text-blue-300 font-semibold">no guarantees</span> about
          the completeness, reliability, or accuracy of the information.
        </p>

        {/* Section */}
        <div> 
          title="No Professional Advice"
          text="All content on this website is for educational and personal use only. It should not be considered professional, legal, financial, or technical advice. Any actions you take based on the information found here are strictly at your own risk."
        </div>

        <div> 
          title="External Links Disclaimer"
          text="This website may contain links to external websites. While I aim to link only to high-quality and safe resources, I have no control over the content and nature of those external sites. Following links to other websites is done at your own discretion."
        </div>

        <div>
          title="Consent"
          text="By using this website, you hereby consent to this Disclaimer and agree to abide by its terms and conditions."
        </div>

      </div>
        </motion.div>
      </div>
    </>
  );
}
