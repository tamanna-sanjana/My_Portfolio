import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function TermsAndPolicy() {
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
          <h1 className="text-4xl font-extrabold mb-8 text-center text-green-700 drop-shadow-lg tracking-wide">
            Terms & Privacy Policy
          </h1>

          {/* Section 1 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-300 mb-3 drop-shadow-md">
              1. Introduction
            </h2>
            <p className="leading-loose text-gray-300">
              Welcome to my personal website. By using this platform, you agree to the
              terms mentioned here. These rules ensure clarity, safety, and a
              smooth experience for every visitor.
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-300 mb-3 drop-shadow-md">
              2. Use of Content
            </h2>
            <p className="leading-loose text-gray-300">
              All materials including text, graphics, code, and design are owned
              by the site owner. Reuse, distribution, or modification without
              permission is prohibited.
            </p>
          </section>

          {/* Section 3 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-300 mb-3 drop-shadow-md">
              3. Data Collection
            </h2>
            <p className="leading-loose text-gray-300">
              Information such as name, email, and browsing behavior may be
              collected to improve user experience. All data is kept private and
              never shared with unauthorized parties.
            </p>
          </section>

          {/* Section 4 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-300 mb-3 drop-shadow-md">
              4. Cookies
            </h2>
            <p className="leading-loose text-gray-300">
              Cookies may be used to enhance performance. You may disable them
              anytime from browser settings.
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-300 mb-3 drop-shadow-md">
              5. Third-Party Links
            </h2>
            <p className="leading-loose text-gray-300">
              External links may appear on this website. We are not responsible
              for their content or privacy practices.
            </p>
          </section>

          {/* Section 6 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-300 mb-3 drop-shadow-md">
              6. Policy Updates
            </h2>
            <p className="leading-loose text-gray-300">
              Terms may be updated periodically. Continued use of the website
              means you agree to the updated policies.
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-semibold text-purple-300 mb-3 drop-shadow-md">
              7. Contact Information
            </h2>
            <p className="leading-loose text-gray-300">
              For questions or concerns about these terms or privacy policies,
              please contact me through the website’s contact page.
            </p>
          </section>
        </motion.div>
      </div>
    </>
  );
}
