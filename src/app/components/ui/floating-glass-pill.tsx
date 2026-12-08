"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { LiquidGlass } from "./liquid-glass";

type FloatingGlassPillProps = {
  children?: React.ReactNode;
  width?: number;
  height?: number;
  scale?: number;
  aberration?: number;
  bevelDepth?: number;
  frost?: number;
  tint?: number;
  className?: string;
};

export function FloatingGlassPill({
  children,
  width = 240,
  height = 64,
  scale = 44,
  aberration = 10,
  bevelDepth = 24,
  frost = 0.35,
  tint = 0.14,
  className = "",
}: FloatingGlassPillProps) {
  const reduceMotion = useReducedMotion();
  const [bounds, setBounds] = useState({
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  });

  // Calcula los límites de la ventana para que la píldora no salga de pantalla
  useEffect(() => {
    const margin = 16;
    const updateBounds = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Posición inicial: abajo al centro (bottom-8 -> 32px)
      const initialLeft = (vw - width) / 2;
      const initialTop = vh - height - 32;

      setBounds({
        left: -initialLeft + margin,
        right: vw - initialLeft - width - margin,
        top: -initialTop + margin,
        bottom: vh - initialTop - height - margin,
      });
    };

    updateBounds();
    window.addEventListener("resize", updateBounds);
    return () => window.removeEventListener("resize", updateBounds);
  }, [width, height]);

  return (
    <motion.div
      drag
      dragConstraints={bounds}
      dragElastic={0.08}
      dragMomentum={false}
      whileDrag={reduceMotion ? undefined : { scale: 1.04 }}
      style={{
        width,
        height,
        marginLeft: -width / 2,
      }}
      className={`fixed bottom-8 left-1/2 z-50 cursor-grab touch-none select-none active:cursor-grabbing ${className}`}
    >
      <LiquidGlass
        radius={height / 2}
        scale={scale}
        aberration={aberration}
        bevelDepth={bevelDepth}
        frost={frost}
        tint={tint}
        contentClassName="flex size-full items-center justify-center gap-2.5 px-5 text-sm font-medium text-white"
        className="size-full shadow-[0_12px_40px_rgb(0_0_0/0.28),inset_0_1px_0_rgb(255_255_255/0.5)]"
      >
        {children}
      </LiquidGlass>
    </motion.div>
  );
}