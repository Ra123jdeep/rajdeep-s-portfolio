"use client";

import { SKILL_DATA } from "@/constants";
import React from "react";
import { motion } from "framer-motion";

const SkillDataProvider = ({ src, width, height, index }: any) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: index * 0.05 }}
            className="p-4 bg-white/5 border border-white/10 rounded-xl hover:border-purple-500/50 transition-colors"
        >
            {/* If we had images we would use Image, but using text is cleaner for now if images missing */}
            <h3 className="text-white font-bold text-lg text-center">{src}</h3>
        </motion.div>
    )
}

const Skills = () => {
    return (
        <section className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20" id="skills">
            <div className="flex flex-col gap-4 text-center mb-10">
                <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                    My Tech Stack
                </h2>
                <p className="text-gray-400 text-[20px]">
                    Technologies I use to build intelligent solutions
                </p>
            </div>

            <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center max-w-[80vw]">
                {SKILL_DATA.map((skill, index) => (
                    <SkillDataProvider
                        key={index}
                        src={skill.skill_name}
                        width={skill.width}
                        height={skill.height}
                        index={index}
                    />
                ))}
            </div>

            {/* Background Gradients */}
            <div className="w-full h-full absolute">
                <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
                    <div className="w-full h-full bg-gradient-to-t from-[#030014] via-[#2a0e61]/50 to-transparent"></div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
