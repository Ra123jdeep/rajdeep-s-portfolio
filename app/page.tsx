import Hero from "@/components/Hero";
import StarBackground from "@/components/StarBackground";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";

export default function Home() {
    return (
        <main className="h-full w-full">
            <div className="flex flex-col gap-20">
                <StarBackground />
                <Hero />
                <Skills />
                <Experience />
                <Projects />
            </div>
        </main>
    );
}
