import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BackgroundPaths } from '../components/ui/background-paths';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import BackButton from '../components/BackButton';

const videos = [
  {
    id: 1,
    title: "INDÉPENDANCE 2025",
    thumbnail: "/assets/images/past_img5_indep.jpg",
    videoUrl: "/assets/videos/vid_independance.mp4"
  },
  {
    id: 2,
    title: "FIN D’ANNÉE À BABI",
    thumbnail: "/assets/images/past_img1_baby.jpg",
    videoUrl: "/assets/videos/vid_baby.mp4"
  },
  {
    id: 3,
    title: "SPRING BREAK🌴",
    thumbnail: "/assets/images/past_img3_spring.jpg",
    videoUrl: "/assets/videos/vid_spring.mp4"
  }
];

const photos = [
  "/assets/images/gal1.jpg",
  "/assets/images/gal2.jpg",
  "/assets/images/gal3.jpg",
  "/assets/images/gal4.jpg",
  "/assets/images/gal5.jpg",
  "/assets/images/gal6.jpg",
  "/assets/images/gal7.jpg",
  "/assets/images/gal8.jpg",
  "/assets/images/gal9.jpg",
  "/assets/images/gal10.jpg",
  "/assets/images/gal11.jpg",
  "/assets/images/gal12.jpg",
  "/assets/images/gal13.jpg",
  "/assets/images/gal14.jpg",
  "/assets/images/gal15.jpg",
  "/assets/images/gal16.jpg",
];

export default function GalleryPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isVideoPlaying && videos.length > 0) {
        setCurrentIndex((prev) => (prev + 1) % videos.length);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [isVideoPlaying]);

  const nextVideo = () => {
    setCurrentIndex((prev) => (prev + 1) % videos.length);
  };

  const prevVideo = () => {
    setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  return (
    <main className="pb-24 pt-28">
      <div className="px-6 max-w-7xl mx-auto mb-16">
        <BackButton to="/" />
        <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">Immersive</span>
        <h1 className="text-5xl md:text-8xl font-display font-black uppercase leading-none mb-8 tracking-tighter">Galerie <br /> <span className="text-primary">Immersive</span></h1>
      </div>

      <section id="video-carousel" className="px-6 max-w-7xl mx-auto mb-32 relative z-20">
        <div className="relative aspect-video rounded-[3rem] overflow-hidden bg-white/5 border border-white/5 shadow-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 bg-black"
            >
              <video
                src={videos[currentIndex].videoUrl}
                controls
                poster={videos[currentIndex].thumbnail}
                className="w-full h-full object-contain"
                onPlay={() => setIsVideoPlaying(true)}
                onPause={() => setIsVideoPlaying(false)}
                onEnded={() => setIsVideoPlaying(false)}
              ></video>
              <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent pointer-events-none opacity-60"></div>
              <div className="absolute bottom-12 left-12 pointer-events-none">
                <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-2 block">Célébration</span>
                <h2 className="text-4xl md:text-6xl font-display font-black uppercase text-white tracking-[0.05em]">
                  {videos[currentIndex].title}
                </h2>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute top-1/2 -translate-y-1/2 left-8 right-8 flex justify-between pointer-events-none">
            <button 
              onClick={prevVideo}
              className="w-16 h-16 bg-white/5 hover:bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center pointer-events-auto transition-all text-white border border-white/5"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button 
              onClick={nextVideo}
              className="w-16 h-16 bg-white/5 hover:bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center pointer-events-auto transition-all text-white border border-white/5"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>
        </div>
      </section>

      <section id="gallery-grid" className="px-6 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">Souvenirs</span>
          <h2 className="text-4xl md:text-6xl font-display font-black uppercase mb-8">Revivre l'Excellence</h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto font-medium">
            L'énergie et l'exclusivité de nos éditions passées capturées en images.
          </p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {photos.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden glass group cursor-pointer break-inside-avoid shadow-xl"
              onClick={() => setSelectedImage(src)}
            >
              <img
                src={src}
                alt={`Gallery ${i}`}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-bg/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-display font-black uppercase tracking-widest text-sm">Voir</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-12 backdrop-blur-xl cursor-zoom-out"
          >
            <motion.img
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              src={selectedImage}
              alt="Vue agrandie"
              className="w-full max-w-5xl max-h-[90vh] rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 p-3 rounded-full backdrop-blur-md transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
