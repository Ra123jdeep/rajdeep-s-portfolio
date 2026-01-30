"use client";

import React from "react";
import { PROJECTS_DATA } from "@/constants";
import { motion } from "framer-motion";

const ProjectCard = ({ project, index }: { project: any; index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative overflow-hidden rounded-2xl shadow-lg border border-[#2A0E61] group cursor-pointer"
        >
            {/* Image Placeholder if actual image fails */}
            <div className="w-full h-60 bg-gray-900 relative overflow-hidden">
                {/* We will try to map the images properly if they exist */}
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/800x400?text=Project+Preview" }}
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-bold text-lg border border-white px-4 py-2 rounded-full hover:bg-white hover:text-black transition-colors">View Project</span>
                </div>
            </div>

            <div className="p-6 bg-[#0f0b29] relative z-20 h-full">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">{project.title}</h3>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((tag: string, i: number) => (
                        <span key={i} className="px-3 py-1 text-[12px] rounded-full bg-purple-900/40 border border-purple-700/50 text-purple-300">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    return (
        <section className="flex flex-col items-center justify-center py-20 z-[20]" id="projects">
            <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10">
                My Projects
            </h2>
            <div className="h-full w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-10 max-w-[1400px]">
                {PROJECTS_DATA.map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} />
                ))}
            </div>
        </section>
    );
};

export default Projects;
