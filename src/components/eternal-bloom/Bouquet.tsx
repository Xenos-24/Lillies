"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { motion } from "framer-motion";
import Image from "next/image";

const flowers = [
  { id: "lily1", rotation: -60, x: -120, y: 0 },
  { id: "rose1", rotation: -30, x: -60, y: 0 },
  { id: "lily2", rotation: 0, x: 0, y: 0 },
  { id: "lily3", rotation: 60, x: 120, y: 0 },
  // { id: "rose3", rotation: -15, x: -100, y: 0 },
  { id: "rose3", rotation: 15, x: 150, y: 0 },
];


const Bouquet = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 2, delay: 0.8, ease: "easeOut" }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <div className="relative w-[1000px] h-[1000px]">
        {flowers.map((flower, index) => {
          const flowerImage = PlaceHolderImages.find((img) => img.id === flower.id);
          if (!flowerImage) return null;

          return (
            <motion.div
              key={index}
              className="absolute w-full h-full"
              style={{
                transform: `rotate(${flower.rotation}deg)`,
                transformOrigin: "center center",
              }}
            >
              <div
                className="absolute"
                style={{
                  bottom: "50%",
                  left: "50%",
                  transform: `translate(-50%, 0) translate(${flower.x}px, ${flower.y}px)`,
                }}
              >
                <Image
                  src={flowerImage.imageUrl}
                  alt={flowerImage.description}
                  width={350}
                  height={350}
                  className="opacity-40"
                  data-ai-hint={flowerImage.imageHint}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Bouquet;
