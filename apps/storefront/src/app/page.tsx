"use client";

import React, { Suspense } from "react";
import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Environment,
  ContactShadows,
} from "@react-three/drei";
import { ShoppingCart, Star, Zap } from "lucide-react";
import Image from "next/image";

export type ProductType = {
  id: string;
  title: string;
  description: string;
  is3D: boolean;
  mediaUrl: string;
  // Propiedades exclusivas para los modelos 3D:
  modelScale?: number;
  modelYOffset?: number;
  cameraPosition?: [number, number, number];
  cameraFov?: number;
  autoRotateSpeed?: number;
  contactShadowScale?: number;
  contactShadowY?: number;
};

export const PRODUCTS: ProductType[] = [
  {
    id: "p1",
    title: `Edición "Mastery" – Wood Duck`,
    description:
      "Adaptabilidad Polimática. El pato como maestro de tierra, mar y aire. Minimalismo técnico creado para el Generalista Especializado.",
    is3D: false,
    mediaUrl:
      "https://meneprjtfpcppidpgava.supabase.co/storage/v1/object/public/shop/Gemini_Generated_Image_nr7oocnr7oocnr7o.png",
  },
  {
    id: "p2",
    title: `Edición "Rhizome Mind"`,
    description:
      "Estructura el caos. Esta prenda representa una mente que no se limita a un solo camino, sino que explora múltiples nodos de conocimiento.",
    is3D: false,
    mediaUrl:
      "https://meneprjtfpcppidpgava.supabase.co/storage/v1/object/public/shop/Gemini_Generated_Image_xnspn0xnspn0xnsp.png",
  },
  {
    id: "p3",
    title: "Magnesio YourFocus",
    description:
      "Claridad mental y recuperación física. Suplemento para soportar la intensidad del Grit Mindset y mejorar tu descanso.",
    is3D: true,
    mediaUrl:
      "https://meneprjtfpcppidpgava.supabase.co/storage/v1/object/public/shop/8f08b9ab-ca65-4e76-a2c3-ba4711d2e679.glb",
    // --- Modifica estos valores para cambiar el tamaño en el recuadro ---
    modelScale: 2, // <-- Escala directa del objeto
    modelYOffset: 0.2, // <-- Altura (Y) para que no quede flotando o cortado
    cameraPosition: [0, 0, 4], // <-- Qué tan lejos o cerca está la cámara (Z)
    cameraFov: 45, // <-- Campo de visión
    autoRotateSpeed: 2,
    contactShadowScale: 10,
    contactShadowY: -1.5,
  },
  {
    id: "p4",
    title: "Cerebro 3D de YourFocus",
    description:
      "La representación palpable del pensamiento estructurado. Materializa la red neuronal del aprendizaje en tu escritorio.",
    is3D: true,
    mediaUrl:
      "https://meneprjtfpcppidpgava.supabase.co/storage/v1/object/public/shop/cerebro_sticker_3d.glb",
    // --- Modifica estos valores para cambiar el tamaño en el recuadro ---
    modelScale: 0.25, // <-- Escala directa del objeto
    modelYOffset: 0, // <-- Altura (Y)
    cameraPosition: [0, 0, 15], // <-- Qué tan lejos o cerca está la cámara (Z)
    cameraFov: 45, // <-- Campo de visión
    autoRotateSpeed: -3,
    contactShadowScale: 20,
    contactShadowY: -4,
  },
];

const Model = ({
  url,
  scale = 1,
  y = 0,
}: {
  url: string;
  scale?: number;
  y?: number;
}) => {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={scale} position={[0, y, 0]} />;
};

const ProductCard = ({ children, title, description }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-brand-charcoal overflow-hidden flex flex-col items-center p-6 text-center shadow-lg border-2 border-transparent transition-all hover:border-peach-500 rounded-3xl"
    >
      <div className="w-full h-80 relative mb-6 bg-brand-dark rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
        {children}
      </div>
      <h3 className="text-2xl text-cream-500 font-bold mb-3">{title}</h3>
      <p className="text-sage-200 text-sm mb-6 max-w-sm flex-grow leading-relaxed">
        {description}
      </p>
      <button className="bg-peach-500 hover:bg-peach-400 text-cream-50 font-bold w-full py-4 rounded-xl flex items-center justify-center gap-2 transition-colors active:scale-95 shadow-md">
        <ShoppingCart size={20} />
        Añadir al Carrito
      </button>
    </motion.div>
  );
};

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-dark text-cream-500 selection:bg-peach-500 selection:text-white pb-20 overflow-x-hidden pt-24 font-sans border-t-4 border-peach-500">
      {/* Navbar Minimalista */}
      <nav className="fixed top-0 left-0 w-full p-6 z-50 mix-blend-difference flex justify-between items-center px-4 sm:px-10">
        <div className="sm:text-2xl font-bold tracking-tighter  flex items-center gap-2">
          <i className="mr-1 w-6 flex self-center">
            <img src="/favicon.ico" alt="focus" />
          </i>
          <p className="font-bold self-baseline">Yourfocus</p>
        </div>
        <div className="flex gap-6 text-sm font-semibold text-sage-200">
          <a href="#" className="hover:text-peach-400 transition-colors">
            Catálogo
          </a>
          <a href="#" className="hover:text-peach-400 transition-colors">
            Nosotros
          </a>
          <div className="relative cursor-pointer text-peach-500">
            <ShoppingCart size={24} />
            <span className="absolute -top-2 -right-2 bg-sage-500 text-xs w-5 h-5 flex items-center justify-center rounded-full text-white">
              0
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 mb-32 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center pt-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brown-950 border border-brown-500 text-peach-400 text-sm font-bold mb-8 uppercase tracking-widest shadow-lg">
            <Star size={16} /> Especiales de Lanzamiento
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-cream-500 to-peach-400">
            Enfoque <br /> Absoluto.
          </h1>
          <p className="text-xl md:text-2xl text-sage-200 max-w-3xl mx-auto leading-relaxed mb-10">
            Eleva tu agencia, tu claridad y tu complejidad estructural. Descubre
            la colección diseñada para mentes polimáticas y pensadores
            rizomáticos.
          </p>
        </motion.div>
      </section>

      {/* Products Display */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
        {PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            description={product.description}
          >
            {!product.is3D ? (
              <img
                src={product.mediaUrl}
                alt={product.title}
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <div className="w-full h-full cursor-grab active:cursor-grabbing relative">
                <div className="absolute top-2 left-2 z-10 bg-sage-500/80 text-white text-[10px] px-2 py-1 rounded-md uppercase font-bold tracking-wider pointer-events-none">
                  3D Interactivo
                </div>
                <Canvas
                  camera={{
                    position: product.cameraPosition || [0, 0, 5],
                    fov: product.cameraFov || 45,
                  }}
                >
                  <ambientLight intensity={0.7} />
                  <spotLight
                    position={[10, 10, 10]}
                    angle={0.15}
                    penumbra={1}
                    intensity={1}
                  />
                  <Suspense fallback={null}>
                    <Environment preset="city" />
                    <Model
                      url={product.mediaUrl}
                      scale={product.modelScale}
                      y={product.modelYOffset}
                    />
                    <ContactShadows
                      position={[0, product.contactShadowY || -1.5, 0]}
                      opacity={0.4}
                      scale={product.contactShadowScale || 10}
                      blur={2}
                      far={4}
                    />
                  </Suspense>
                  <OrbitControls
                    enableZoom={false}
                    autoRotate
                    autoRotateSpeed={product.autoRotateSpeed || 2}
                  />
                </Canvas>
              </div>
            )}
          </ProductCard>
        ))}
      </section>

      {/* Decorative BG element */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-peach-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
    </main>
  );
}
