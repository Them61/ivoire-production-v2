import React from 'react';

/**
 * InfiniteScrollingBackground
 * 
 * A pure CSS infinite scrolling background component.
 * Uses a 50x50px grid pattern that scrolls diagonally.
 * Integrated as a subtle fixed layer behind all content.
 */
const InfiniteScrollingBackground: React.FC = () => {
  const gridBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAIAAACRXR/mAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAIGNIUk0AAHolAACAgwAA+f8AAIDpAAB1MAAA6mAAADqYAAAXb5JfxUYAAABnSURBVHja7M5RDYAwDEXRDgmvEocnlrQS2SwUFST9uEfBGWs9c97nbGtDcquqiKhOImLs/UpuzVzWEi1atGjRokWLFi1atGjRokWLFi1atGjRokWLFi1af7Ukz8xWp8z8AAAA//8DAJ4LoEAAlL1nAAAAAElFTkSuQmCC";

  return (
    <div 
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    >
      <div 
        className="absolute inset-0 w-[200%] h-[200%]"
        style={{
          backgroundImage: `url("${gridBase64}")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '50px 50px',
          animation: 'bg-scrolling-reverse 40s linear infinite',
          opacity: 0.15, // Slightly more visible but smooth
        }}
      />
      {/* Decorative Gradient Overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/20 to-black/80" />
    </div>
  );
};

export default InfiniteScrollingBackground;
