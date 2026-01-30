"use client";

import React from "react";
import { EXPERIENCE_DATA, EDUCATION_DATA } from "@/constants";
import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";

const Experience = () => {
    return (
        <section className="flex flex-col items-center justify-center py-20 z-[20]" id="experience">
            <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10">
                Experience & Education
            </h2>

            <div className="w-full max-w-[1000px] flex flex-col gap-10 px-6">

                {/* Education */}
                {EDUCATION_DATA.map((edu, index) => (
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        key={index}
                        className="flex flex-row gap-5 w-full border border-[#7042f88b] bg-[#0f0b29] p-6 rounded-2xl hover:shadow-[0_0_20px_rgba(112,66,248,0.3)] transition-shadow"
                    >
                        <div className="min-w-[50px]">
                            <div className="w-12 h-12 rounded-full bg-purple-900/50 flex items-center justify-center text-purple-300">
                                <GraduationCap size={24} />
                            </div>
                        </div>
                        <div className="flex flex-col w-full">
                            <div className="flex justify-between items-start flex-wrap gap-2">
                                <h3 className="text-xl font-bold text-white">{edu.school}</h3>
                                <span className="text-sm text-gray-400 bg-white/5 px-3 py-1 rounded-full">{edu.year}</span>
                            </div>
                            <p className="text-purple-300 font-medium mt-1">{edu.degree}</p>
                            <p className="text-gray-400 text-sm mt-1">CGPA: {edu.cgpa}</p>
                        </div>
                    </motion.div>
                ))}

                {/* Experience */}
                {EXPERIENCE_DATA.map((exp, index) => (
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        key={index}
                        className="flex flex-row gap-5 w-full border border-[#00E5FF8b] bg-[#0f0b29] p-6 rounded-2xl hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-shadow"
                    >
                        <div className="min-w-[50px]">
                            <div className="w-12 h-12 rounded-full bg-cyan-900/50 flex items-center justify-center text-cyan-300">
                                <Briefcase size={24} />
                            </div>
                        </div>
                        <div className="flex flex-col w-full">
                            <div className="flex justify-between items-start flex-wrap gap-2">
                                <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                                <span className="text-sm text-gray-400 bg-white/5 px-3 py-1 rounded-full">{exp.date}</span>
                            </div>
                            <p className="text-cyan-300 font-medium mt-1">{exp.company}</p>
                            <ul className="mt-4 list-disc list-outside ml-4 flex flex-col gap-2">
                                {exp.description.map((desc, i) => (
                                    <li key={i} className="text-gray-300 text-sm leading-relaxed">{desc}</li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
