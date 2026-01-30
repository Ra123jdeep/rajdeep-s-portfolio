"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

const StarBackground = () => {
    return (
        <div className="w-full h-auto fixed inset-0 z-[1] pointer-events-none">
            <Canvas camera={{ position: [0, 0, 1] }}>
                <Suspense fallback={null}>
                    <Stars
                        radius={300}
                        depth={60}
                        count={5000}
                        factor={7}
                        saturation={0}
                        fade
                        speed={2}
                    />
                </Suspense>
            </Canvas>
            <div className="absolute inset-0 bg-black/30 z-[5]"></div>
        </div>
    );
};

export default StarBackground;
