"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
    return (
        <div className="relative flex flex-col h-screen w-full items-center justify-center z-[20]">
            <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start px-6 md:px-20 max-w-[1400px]">

                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full flex flex-col gap-4 justify-center m-auto"
                >
                    <div className="py-[8px] px-[10px] border border-[#7042f88b] opacity-[0.9] w-fit rounded-full bg-[#0f0b29] flex items-center gap-2">
                        <span className="text-[#b49bff] text-[13px] font-medium tracking-wider">
                            ✨ AI-ML ENGINEER PORTFOLIO
                        </span>
                    </div>

                    <h1 className="flex flex-col gap-6 text-6xl font-bold text-white max-w-[600px] w-auto h-auto mt-6 leading-tight">
                        <span>Hi, I'm</span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                            Rajdeep Saxena
                        </span>
                    </h1>

                    <p className="text-lg text-gray-400 my-5 max-w-[600px]">
                        I transform complex data into intelligent solutions.
                        Specializing in <span className="text-cyan-400">Computer Vision</span>, <span className="text-purple-400">NLP</span>, and <span className="text-pink-400">Deep Learning</span>.
                    </p>

                    <div className="flex gap-4 flex-wrap">
                        <a href="#projects" className="py-3 px-6 button-primary text-center text-white cursor-pointer rounded-lg hover:scale-105 transition-all bg-gradient-to-r from-purple-600 to-cyan-600 font-semibold shadow-lg shadow-purple-500/30 flex items-center gap-2">
                            View My Work <ArrowRight className="w-4 h-4" />
                        </a>
                        <a href="/resume.pdf" className="py-3 px-6 button-primary text-center text-white cursor-pointer rounded-lg hover:scale-105 transition-all border border-[#7042f88b] bg-[#03001450] font-semibold flex items-center gap-2">
                            Resume <Download className="w-4 h-4" />
                        </a>
                    </div>

                    <div className="flex gap-6 mt-10">
                        <a href="https://linkedin.com/in/rajdeep-saxena-65b3b0244" target="_blank" className="text-gray-300 hover:text-white transition-colors">
                            <Linkedin className="w-8 h-8" />
                        </a>
                        <a href="mailto:rajdeepsaxena2002@gmail.com" className="text-gray-300 hover:text-white transition-colors">
                            <Mail className="w-8 h-8" />
                        </a>
                        {/* Add Github link if known, otherwise omitted or general */}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
