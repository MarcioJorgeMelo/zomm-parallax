"use client";

import Ambient1 from "@/public/images/ambient1.jpg";
import Ambient2 from "@/public/images/ambient2.jpg";
import Ambient3 from "@/public/images/ambient3.jpg";
import Person1 from "@/public/images/person1.jpg";
import Person2 from "@/public/images/person2.jpg";
import Person3 from "@/public/images/person3.jpg";
import Flower from "@/public/images/flower.jpg";
import Image from "next/image";
import { useScroll, useTransform, motion } from "motion/react";
import { useRef } from "react";

const ZoomParallax = () => {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end end'],
    })

    const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4]);
    const scale5 = useTransform(scrollYProgress, [0, 1], [1, 6]);
    const scale6 = useTransform(scrollYProgress, [0, 1], [1, 6]);
    const scale8 = useTransform(scrollYProgress, [0, 1], [1, 8]);
    const scale9 = useTransform(scrollYProgress, [0, 1], [1, 9]);

    const pictures = [
        { src: Ambient1, scale: scale4, left: "0", width: "25vw", height: "25vh" },
        { src: Ambient2, scale: scale5, top: "-30vh", left: "5vw", width: "35vw", height: "30vh" },
        { src: Ambient3, scale: scale6, top: "-10vh", left: "-25vw", width: "20vw", height: "45vh" },
        { src: Person1, scale: scale5, left: "27.5vw", width: "25vw", height: "25vh" },
        { src: Person2, scale: scale6, top: "27.5vh", left: "5vw", width: "20vw", height: "25vh" },
        { src: Person3, scale: scale8, top: "27.5vh", left: "-22.5vw", width: "30vw", height: "25vh" },
        { src: Flower, scale: scale9, top: "22.5vh", left: "25vw", width: "15vw", height: "15vh" },
    ];

    return (
        <div className="h-[300vh] relative" ref={container}>
            <div className="sticky top-0 h-screen bg-amber-600 overflow-hidden">
                {
                    pictures.map(({ src, scale, top, left, width, height }, index) => {
                        return (
                            <motion.div
                                key={index}
                                style={{
                                    scale,
                                }}
                                className="absolute top-0 left-0 z-10 w-full h-full flex justify-center items-center">
                                <div
                                    style={{
                                        top,
                                        left,
                                        width,
                                        height,
                                        backgroundColor: 'transparent',
                                    }}
                                    className="relative"
                                >
                                    <Image
                                        src={src}
                                        fill
                                        alt="image"
                                        placeholder="blur"
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export { ZoomParallax };