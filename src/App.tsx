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
      className="fixed top-3 left-1/2 z-50 w-[calc(100%-1rem)] sm:w-[92%] max-w-4xl pointer-events-none md:top-6"
    >
      <div className="glass rounded-[28px] px-4 py-2.5 flex items-center justify-between shadow-lg border border-white/10 pointer-events-auto sm:px-5 md:rounded-full md:px-6 md:py-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-black rounded-full flex items-center justify-center md:w-8 md:h-8">
            <Home className="text-white w-3.5 h-3.5 md:w-4 md:h-4" />
          </div>
          <div className="text-[11px] font-bold leading-tight uppercase tracking-tight sm:text-xs sm:tracking-tighter">
            Mont-Tremblant <br /> Chalet de Luxe
          </div>
        </div>
        
        <div className="hidden lg:flex items-center gap-8 text-xs font-medium uppercase tracking-widest">
          <a href="#apercu" className="hover:opacity-50 transition-opacity">Aperçu</a>
          <a href="#galerie" className="hover:opacity-50 transition-opacity">Galerie</a>
          <a href="#emplacement" className="hover:opacity-50 transition-opacity">Emplacement</a>
        </div>

        <a href="#contact" className="bg-black text-white text-[10px] uppercase font-bold px-4 py-2.5 rounded-full tracking-[0.2em] hover:scale-105 transition-transform sm:px-5">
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
    <section ref={containerRef} className="relative flex min-h-[640px] h-screen flex-col justify-end overflow-hidden px-4 pb-10 pt-28 sm:min-h-[680px] sm:px-6 sm:pb-14 md:min-h-[700px] md:px-12 md:pb-20 md:pt-0">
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
          className="mb-8 sm:mb-10 md:mb-12"
        >
          <h1 className="max-w-4xl text-3xl font-medium leading-[0.92] tracking-tight text-white sm:text-5xl md:text-8xl md:tracking-tighter">
            14 CHEMIN DU RUISSEAU, MONT-TREMBLANT, QC
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="grid grid-cols-2 gap-x-4 gap-y-6 border-t border-white/20 pt-6 sm:gap-x-6 sm:pt-8 md:grid-cols-4 md:gap-8"
        >
          <div className="text-white/60 uppercase text-[10px] font-bold tracking-widest">
            Type de propriété
            <div className="mt-1 text-lg font-medium tracking-tight text-white sm:text-xl md:text-2xl">Chalet</div>
          </div>
          <div className="text-white/60 uppercase text-[10px] font-bold tracking-widest">
            Taille du terrain
            <div className="mt-1 text-lg font-medium tracking-tight text-white sm:text-xl md:text-2xl">1.5 Acres</div>
          </div>
          <div className="text-white/60 uppercase text-[10px] font-bold tracking-widest">
            Année de construction
            <div className="mt-1 text-lg font-medium tracking-tight text-white sm:text-xl md:text-2xl">Juin 2013</div>
          </div>
          <div className="text-white/60 uppercase text-[10px] font-bold tracking-widest">
            Disponibilité
            <div className="mt-1 text-lg font-medium tracking-tight text-white sm:text-xl md:text-2xl">À Vendre</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Overview = () => {
  return (
    <section id="apercu" className="scroll-mt-24 max-w-7xl mx-auto px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24">
      <div className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-4">Aperçu</div>
          <h2 className="mb-8 text-2xl font-medium leading-tight tracking-tight sm:text-3xl md:mb-12 md:text-4xl">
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
              <div key={i} className="bg-white p-5 flex flex-col items-center justify-center gap-3 text-center sm:p-6 md:p-8">
                <item.icon className="w-5 h-5 text-black/20" />
                <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl aspect-[4/5] sm:aspect-[5/6] md:aspect-[4/5]">
          <img 
            src="https://framerusercontent.com/images/38TIysPAJmQtVo0veMaBA1m7ig.jpg" 
            alt="Vue de la terrasse" 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-4 left-4 right-4 glass p-5 rounded-2xl sm:bottom-6 sm:left-6 sm:right-6 sm:p-6 md:bottom-8 md:left-8 md:right-8 md:p-8">
            <p className="text-sm italic leading-relaxed mb-4 sm:text-[15px]">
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
    <section id="galerie" className="scroll-mt-24 bg-black py-16 text-white sm:py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <div className="text-[10px] uppercase font-bold tracking-widest text-white/40 mb-4">Galerie</div>
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl md:text-6xl md:tracking-tighter">VISITE VISUELLE DE VOTRE FUTURE DEMEURE</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 md:gap-6">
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
    <section className="px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24">
      <div className="max-w-7xl mx-auto relative flex h-[460px] items-center justify-center overflow-hidden rounded-[28px] text-center sm:h-[520px] sm:rounded-[32px] md:h-[600px] md:rounded-[40px]">
        <img 
          src="https://framerusercontent.com/images/Zn335wCM99XIXHMtqOgnM0KWdw.jpeg" 
          alt="Visite virtuelle" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 mx-auto max-w-[18rem] rounded-3xl glass p-6 shadow-2xl sm:max-w-md sm:p-8 md:p-12">
          <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-4">Visite 3D</div>
          <h3 className="mb-6 text-2xl font-medium tracking-tight sm:mb-8 sm:text-3xl">PROFITEZ D'UNE VISITE VIRTUELLE COMPLÈTE</h3>
          <button className="mx-auto flex items-center gap-2 rounded-full bg-black px-6 py-3.5 text-[10px] font-bold uppercase tracking-widest text-white transition-transform hover:scale-105 sm:px-8 sm:py-4">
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
    <section className="max-w-7xl mx-auto px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24">
      <div className="text-center mb-12 sm:mb-16 md:mb-20">
        <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-4">Caractéristiques & Commodités</div>
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl md:text-6xl md:tracking-tighter">CONÇU POUR LA VIE DE TOUS LES JOURS</h2>
      </div>

      <div className="grid gap-16 sm:gap-20 md:gap-24">
        {categories.map((cat, i) => (
          <div key={i} className={`grid items-center gap-8 sm:gap-10 md:grid-cols-2 md:gap-12 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
            <div className={i % 2 === 1 ? 'md:order-2' : ''}>
              <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-6">{cat.title}</div>
              <div className="grid gap-3">
                {cat.items.map((item, j) => (
                  <div key={j} className="flex items-center gap-4 rounded-2xl border border-black/5 bg-black/5 p-4 transition-colors hover:bg-black/10 sm:p-5">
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
    <section id="emplacement" className="scroll-mt-24 bg-black px-4 py-16 text-white sm:px-6 sm:py-20 md:px-12 md:py-24">
      <div className="max-w-7xl mx-auto grid items-center gap-10 md:grid-cols-2 md:gap-16">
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
          <h2 className="mb-6 text-3xl font-medium tracking-tight sm:text-4xl md:mb-8 md:text-6xl md:tracking-tighter">ÉVADEZ-VOUS DE LA VILLE, RESTEZ CONNECTÉ</h2>
          <p className="mb-8 text-base leading-relaxed text-white/70 sm:text-lg md:mb-12">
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
              <div key={i} className="flex flex-col items-start gap-2 border-b border-white/5 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[10px] uppercase font-bold tracking-widest text-white/40">{item.label}</span>
                <span className="text-sm font-medium">{item.value}</span>
              </div>
            ))}
          </div>
          
          <button className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-black transition-transform hover:scale-105 sm:mt-10 sm:py-5 md:mt-12">
            Voir sur la carte <MapPin className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-24 max-w-7xl mx-auto px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24">
      <div className="text-center mb-12 sm:mb-16 md:mb-20">
        <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-4">En savoir plus</div>
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl md:text-6xl md:tracking-tighter">PLANIFIER UNE VISITE OU POSER UNE QUESTION</h2>
      </div>

      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="rounded-[28px] border border-black/5 bg-black/5 p-6 sm:p-8 md:rounded-[40px] md:p-12">
          <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-6">Agence</div>
          <h3 className="mb-6 text-xl font-medium sm:mb-8 sm:text-2xl">Immobilier Laurentides</h3>
          <div className="flex flex-col gap-4">
            <button className="flex items-center justify-between rounded-2xl border border-black/5 bg-white p-4 transition-all hover:shadow-md sm:p-5 md:p-6">
              <span className="text-xs font-bold uppercase tracking-widest">Courriel Agence</span>
              <Mail className="w-4 h-4" />
            </button>
            <button className="flex items-center justify-between rounded-2xl border border-black/5 bg-white p-4 transition-all hover:shadow-md sm:p-5 md:p-6">
              <span className="text-xs font-bold uppercase tracking-widest">Appeler Agence</span>
              <Phone className="w-4 h-4" />
            </button>
            <button className="flex items-center justify-between rounded-2xl border border-black/5 bg-white p-4 transition-all hover:shadow-md sm:p-5 md:p-6">
              <span className="text-xs font-bold uppercase tracking-widest">Site Web</span>
              <Globe className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-[28px] border border-black/5 bg-black/5 p-6 sm:p-8 md:rounded-[40px] md:p-12">
          <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-6">Courtier</div>
          <div className="mb-6 flex flex-col items-start gap-4 sm:mb-8 sm:flex-row sm:items-center sm:gap-6">
            <img 
              src="https://framerusercontent.com/images/lOPtlrWV17jO51zA0VMwKOfTX4.png" 
              alt="Sarah Tremblay" 
              className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-sm"
              referrerPolicy="no-referrer"
            />
            <h3 className="text-xl font-medium sm:text-2xl">Sarah Tremblay</h3>
          </div>
          <div className="flex flex-col gap-4">
            <button className="flex items-center justify-between rounded-2xl border border-black/5 bg-white p-4 transition-all hover:shadow-md sm:p-5 md:p-6">
              <span className="text-xs font-bold uppercase tracking-widest">Courriel Courtier</span>
              <Mail className="w-4 h-4" />
            </button>
            <button className="flex items-center justify-between rounded-2xl border border-black/5 bg-white p-4 transition-all hover:shadow-md sm:p-5 md:p-6">
              <span className="text-xs font-bold uppercase tracking-widest">Appeler Courtier</span>
              <Phone className="w-4 h-4" />
            </button>
            <button className="flex items-center justify-between rounded-2xl border border-black/5 bg-white p-4 transition-all hover:shadow-md sm:p-5 md:p-6">
              <span className="text-xs font-bold uppercase tracking-widest">LinkedIn</span>
              <Linkedin className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <button className="w-full rounded-full bg-black px-10 py-4 text-[10px] font-bold uppercase tracking-widest text-white transition-transform hover:scale-105 sm:w-auto sm:px-12 sm:py-6">
          Réserver une visite
        </button>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="border-t border-black/5 px-4 py-10 sm:px-6 md:px-12 md:py-12">
      <div className="max-w-7xl mx-auto flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center md:gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
            <Home className="text-white w-3 h-3" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest">© 2026 Chalet de Luxe Tremblant</span>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-bold uppercase tracking-widest text-black/40">
          <a href="#" className="hover:text-black transition-colors">Confidentialité</a>
          <a href="#" className="hover:text-black transition-colors">Conditions</a>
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
