/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { 
  Maximize, 
  Bed, 
  Bath, 
  Layers, 
  MapPin, 
  Phone, 
  Mail, 
  Linkedin, 
  Globe, 
  CheckCircle2, 
  ArrowUpRight,
  Flame,
  Wind,
  Droplets,
  ShieldCheck,
  Zap,
  Home,
  Compass,
  ParkingCircle,
  Sun,
  Waves
} from "lucide-react";

const ANIMATION_DURATION = 0.8;
const ANIMATION_EASE = [0.16, 1, 0.3, 1];

const FadeInWhenVisible = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: ANIMATION_DURATION, ease: ANIMATION_EASE, delay }}
  >
    {children}
  </motion.div>
);

const Navbar = () => {
  const { scrollY } = useScroll();
  
  // Progressive transformations based on scroll position
  const y = useTransform(scrollY, [0, 500], [0, -15]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.96]);
  const opacity = useTransform(scrollY, [0, 200], [1, 0.98]);
  const blur = useTransform(scrollY, [0, 200], [0, 4]);

  return (
    <motion.nav 
      style={{ y, scale, opacity, x: "-50%" }}
      className="fixed top-6 left-1/2 z-50 w-[90%] max-w-4xl pointer-events-none"
    >
      <div className="glass rounded-full px-6 py-3 flex items-center justify-between shadow-lg border border-white/10 pointer-events-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
            <Home className="text-white w-4 h-4" />
          </div>
          <div className="text-xs font-bold leading-tight uppercase tracking-tighter">
            Mont-Tremblant <br /> Chalet de Luxe
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-xs font-medium uppercase tracking-widest">
          <a href="#apercu" className="hover:opacity-50 transition-opacity">Aperçu</a>
          <a href="#galerie" className="hover:opacity-50 transition-opacity">Galerie</a>
          <a href="#emplacement" className="hover:opacity-50 transition-opacity">Emplacement</a>
        </div>

        <a href="#contact" className="bg-black text-white text-[10px] uppercase font-bold px-5 py-2.5 rounded-full tracking-widest hover:scale-105 transition-transform">
          Contact
        </a>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen min-h-[700px] overflow-hidden flex flex-col justify-end pb-20 px-6 md:px-12">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img 
          src="https://framerusercontent.com/images/g2EVwocRIbS7ZhPCbe7O1TUDS8.jpg" 
          alt="Chalet de luxe" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: ANIMATION_EASE }}
          className="mb-12"
        >
          <h1 className="text-white text-5xl md:text-8xl font-medium tracking-tighter leading-[0.9] max-w-4xl">
            14 CHEMIN DU RUISSEAU, MONT-TREMBLANT, QC
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/20 pt-8"
        >
          <div className="text-white/60 uppercase text-[10px] font-bold tracking-widest">
            Type de propriété
            <div className="text-white text-xl md:text-2xl font-medium tracking-tight mt-1">Chalet</div>
          </div>
          <div className="text-white/60 uppercase text-[10px] font-bold tracking-widest">
            Taille du terrain
            <div className="text-white text-xl md:text-2xl font-medium tracking-tight mt-1">1.5 Acres</div>
          </div>
          <div className="text-white/60 uppercase text-[10px] font-bold tracking-widest">
            Année de construction
            <div className="text-white text-xl md:text-2xl font-medium tracking-tight mt-1">Juin 2013</div>
          </div>
          <div className="text-white/60 uppercase text-[10px] font-bold tracking-widest">
            Disponibilité
            <div className="text-white text-xl md:text-2xl font-medium tracking-tight mt-1">À Vendre</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Overview = () => {
  return (
    <section id="apercu" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        <div>
          <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-4">Aperçu</div>
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight leading-tight mb-12">
            CHALET CHALEUREUX À MONT-TREMBLANT, QC, DOTÉ D'UNE CUISINE MODERNE, D'UN FOYER AU BOIS ET D'UNE TERRASSE PRIVÉE. À VENDRE.
          </h2>
          
          <div className="grid grid-cols-2 gap-px bg-black/5 border border-black/5 rounded-2xl overflow-hidden">
            {[
              { icon: Layers, label: "2 Étages" },
              { icon: Home, label: "Sous-sol complet" },
              { icon: Waves, label: "Accès au ruisseau" },
              { icon: Compass, label: "Orientation Sud" },
              { icon: ParkingCircle, label: "Stationnement" },
              { icon: Sun, label: "Pièces ensoleillées" },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 flex flex-col items-center justify-center gap-3 text-center">
                <item.icon className="w-5 h-5 text-black/20" />
                <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
          <img 
            src="https://framerusercontent.com/images/38TIysPAJmQtVo0veMaBA1m7ig.jpg" 
            alt="Vue de la terrasse" 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-8 left-8 right-8 glass p-8 rounded-2xl">
            <p className="text-sm italic leading-relaxed mb-4">
              "Ce chalet a été un havre de paix et un endroit spécial pour nous. Nous espérons qu'il apportera autant de confort et de joie à vous qu'il en a apporté à notre famille."
            </p>
            <div className="text-[10px] font-bold uppercase tracking-widest">Jack Simons, Propriétaire</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    "https://framerusercontent.com/images/YQPcfbEv0L2uQRyqzexU4aJAZiQ.jpg",
    "https://framerusercontent.com/images/JLDK6N4kGSSPquGK9B6VaCaMT0Q.jpg",
    "https://framerusercontent.com/images/KwwOPdc3As95vrl5ifTtxcgDSio.jpg",
    "https://framerusercontent.com/images/Xxg3oDkQVaFD1dnxNvEwyvM1ZJY.jpg",
    "https://framerusercontent.com/images/YWUqEXinqhOe9iHs27tEjISbqus.jpg",
    "https://framerusercontent.com/images/Xg1EYSrQ9bNeTCgofOlNEyALz0.jpg",
    "https://framerusercontent.com/images/IRRIopcOf7NAqt6S3XffJ8VMEt4.jpg",
    "https://framerusercontent.com/images/O8d3l5TPcP4N3C5tFzMJpU3eJ60.jpg"
  ];

  return (
    <section id="galerie" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <div className="text-[10px] uppercase font-bold tracking-widest text-white/40 mb-4">Galerie</div>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tighter">VISITE VISUELLE DE VOTRE FUTURE DEMEURE</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((src, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: ANIMATION_EASE, delay: i * 0.1 }}
              className="rounded-3xl overflow-hidden aspect-video group"
            >
              <img 
                src={src} 
                alt={`Galerie ${i + 1}`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const VirtualTour = () => {
  return (
    <section className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto relative rounded-[40px] overflow-hidden h-[600px] flex items-center justify-center text-center">
        <img 
          src="https://framerusercontent.com/images/Zn335wCM99XIXHMtqOgnM0KWdw.jpeg" 
          alt="Visite virtuelle" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 glass p-12 rounded-3xl max-w-md mx-auto shadow-2xl">
          <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-4">Visite 3D</div>
          <h3 className="text-3xl font-medium tracking-tight mb-8">PROFITEZ D'UNE VISITE VIRTUELLE COMPLÈTE</h3>
          <button className="bg-black text-white text-[10px] uppercase font-bold px-8 py-4 rounded-full tracking-widest hover:scale-105 transition-transform flex items-center gap-2 mx-auto">
            Faire la visite <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const categories = [
    {
      title: "Caractéristiques intérieures",
      items: [
        { icon: Home, label: "Cuisine moderne" },
        { icon: Layers, label: "Comptoirs en quartz" },
        { icon: Flame, label: "Foyer au bois" },
        { icon: Layers, label: "Planchers de bois franc" },
        { icon: Bath, label: "Salles de bain rénovées" },
      ],
      image: "https://framerusercontent.com/images/lNbaYgC0p7OnlPEARTcSdiOc3Y.jpg"
    },
    {
      title: "Caractéristiques extérieures",
      items: [
        { icon: Layers, label: "Terrasse privée" },
        { icon: ParkingCircle, label: "Allée en gravier" },
        { icon: Sun, label: "Aménagement paysager" },
        { icon: Sun, label: "Éclairage extérieur" },
        { icon: Sun, label: "Espace jardin" },
      ],
      image: "https://framerusercontent.com/images/gMAEzXWKDaOqzW4gBXFWCQBNI.jpg"
    },
    {
      title: "Services et commodités",
      items: [
        { icon: Wind, label: "Chauffage au mazout" },
        { icon: Droplets, label: "Eau de puits" },
        { icon: Zap, label: "Appareils en inox" },
        { icon: ShieldCheck, label: "Détecteurs de fumée" },
        { icon: CheckCircle2, label: "Prêt à emménager" },
      ],
      image: "https://framerusercontent.com/images/41IsgXupglRNsFyeGlR2vep8uH8.jpg"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-4">Caractéristiques & Commodités</div>
        <h2 className="text-4xl md:text-6xl font-medium tracking-tighter">CONÇU POUR LA VIE DE TOUS LES JOURS</h2>
      </div>

      <div className="grid gap-24">
        {categories.map((cat, i) => (
          <div key={i} className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
            <div className={i % 2 === 1 ? 'md:order-2' : ''}>
              <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-6">{cat.title}</div>
              <div className="grid gap-3">
                {cat.items.map((item, j) => (
                  <div key={j} className="flex items-center gap-4 bg-black/5 p-5 rounded-2xl border border-black/5 hover:bg-black/10 transition-colors">
                    <item.icon className="w-5 h-5 text-black/40" />
                    <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={`rounded-3xl overflow-hidden aspect-square ${i % 2 === 1 ? 'md:order-1' : ''}`}>
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="emplacement" className="py-24 px-6 md:px-12 bg-black text-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="rounded-3xl overflow-hidden aspect-video md:aspect-square">
          <img 
            src="https://framerusercontent.com/images/hbfDWZeh08oXxnFTaJL97mejC8.jpg" 
            alt="Emplacement" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <div className="text-[10px] uppercase font-bold tracking-widest text-white/40 mb-4">Emplacement</div>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tighter mb-8">ÉVADEZ-VOUS DE LA VILLE, RESTEZ CONNECTÉ</h2>
          <p className="text-white/60 text-lg leading-relaxed mb-12">
            Charmant chalet à Mont-Tremblant, entouré par la nature et à proximité des sentiers, des boutiques du village et des services. Situé dans un secteur prisé, il est parfait pour une résidence permanente ou des escapades de week-end.
          </p>

          <div className="grid gap-6 border-t border-white/10 pt-8">
            {[
              { label: "Adresse", value: "14 Chemin du Ruisseau" },
              { label: "Quartier", value: "Hautes-Laurentides" },
              { label: "Ville", value: "Mont-Tremblant" },
              { label: "Région", value: "Laurentides" },
              { label: "Code Postal", value: "J8E 1A1" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center border-b border-white/5 pb-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-white/40">{item.label}</span>
                <span className="text-sm font-medium">{item.value}</span>
              </div>
            ))}
          </div>
          
          <button className="mt-12 w-full bg-white text-black text-[10px] uppercase font-bold px-8 py-5 rounded-full tracking-widest hover:scale-105 transition-transform flex items-center justify-center gap-2">
            Voir sur la carte <MapPin className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-4">En savoir plus</div>
        <h2 className="text-4xl md:text-6xl font-medium tracking-tighter">PLANIFIER UNE VISITE OU POSER UNE QUESTION</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-black/5 p-12 rounded-[40px] border border-black/5">
          <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-6">Agence</div>
          <h3 className="text-2xl font-medium mb-8">Immobilier Laurentides</h3>
          <div className="flex flex-col gap-4">
            <button className="flex items-center justify-between bg-white p-6 rounded-2xl border border-black/5 hover:shadow-md transition-all">
              <span className="text-xs font-bold uppercase tracking-widest">Courriel Agence</span>
              <Mail className="w-4 h-4" />
            </button>
            <button className="flex items-center justify-between bg-white p-6 rounded-2xl border border-black/5 hover:shadow-md transition-all">
              <span className="text-xs font-bold uppercase tracking-widest">Appeler Agence</span>
              <Phone className="w-4 h-4" />
            </button>
            <button className="flex items-center justify-between bg-white p-6 rounded-2xl border border-black/5 hover:shadow-md transition-all">
              <span className="text-xs font-bold uppercase tracking-widest">Site Web</span>
              <Globe className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-black/5 p-12 rounded-[40px] border border-black/5">
          <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-6">Courtier</div>
          <div className="flex items-center gap-6 mb-8">
            <img 
              src="https://framerusercontent.com/images/lOPtlrWV17jO51zA0VMwKOfTX4.png" 
              alt="Sarah Tremblay" 
              className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-sm"
              referrerPolicy="no-referrer"
            />
            <h3 className="text-2xl font-medium">Sarah Tremblay</h3>
          </div>
          <div className="flex flex-col gap-4">
            <button className="flex items-center justify-between bg-white p-6 rounded-2xl border border-black/5 hover:shadow-md transition-all">
              <span className="text-xs font-bold uppercase tracking-widest">Courriel Courtier</span>
              <Mail className="w-4 h-4" />
            </button>
            <button className="flex items-center justify-between bg-white p-6 rounded-2xl border border-black/5 hover:shadow-md transition-all">
              <span className="text-xs font-bold uppercase tracking-widest">Appeler Courtier</span>
              <Phone className="w-4 h-4" />
            </button>
            <button className="flex items-center justify-between bg-white p-6 rounded-2xl border border-black/5 hover:shadow-md transition-all">
              <span className="text-xs font-bold uppercase tracking-widest">LinkedIn</span>
              <Linkedin className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <button className="bg-black text-white text-[10px] uppercase font-bold px-12 py-6 rounded-full tracking-widest hover:scale-105 transition-transform">
          Réserver une visite
        </button>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 md:px-12 border-t border-black/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
            <Home className="text-white w-3 h-3" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest">© 2026 Chalet de Luxe Tremblant</span>
        </div>
        <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-black/40">
          <a href="#" className="hover:text-black transition-colors">Confidentialité</a>
          <a href="#" className="hover:text-black transition-colors">Conditions</a>
          <a href="#" className="hover:text-black transition-colors">Framer</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="selection:bg-black selection:text-white">
      <Navbar />
      <Hero />
      <Overview />
      <Gallery />
      <VirtualTour />
      <Features />
      <Location />
      <Contact />
      <Footer />
    </div>
  );
}
