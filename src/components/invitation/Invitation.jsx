"use client";

import { motion } from "framer-motion";

export default function Invitation() {
  return (
    <section className="max-w-5xl mx-auto py-24 px-6">

      <motion.div
        initial={{ opacity:0,y:100 }}
        whileInView={{ opacity:1,y:0 }}
        transition={{ duration:1 }}
        className="rounded-3xl border border-yellow-500 p-10 bg-[#2a1414]/70 backdrop-blur-lg"
      >

        <h2 className="gold-text text-5xl text-center mb-10">
          सप्रेम निमंत्रण
        </h2>

        <p className="leading-10 text-center text-2xl text-yellow-100">

          श्री गणरायांच्या पावन आगमनाच्या शुभप्रसंगी
          <br />
          वरणकर परिवार यांच्या वतीने आयोजित
          <br />
          <span className="font-bold">
            ५ दिवसीय श्री गणेशोत्सव
          </span>
          <br />
          निमित्त आपण व आपल्या संपूर्ण परिवारास
          <br />
          सहर्ष उपस्थित राहण्याचे
          <br />
          मनःपूर्वक निमंत्रण.

        </p>

      </motion.div>
    </section>
  );
}