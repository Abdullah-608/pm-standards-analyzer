'use client';

import { memo, useRef, useState, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Book } from '@/lib/books';

interface BookCardProps {
  book: Book;
  delay?: number;
}

const BookCard = memo(function BookCard({ book, delay = 0 }: BookCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  // Motion values for smooth magnetic effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring configuration for smooth, natural movement
  const springConfig = { damping: 20, stiffness: 150 };
  const rotateX = useSpring(useMotionValue(0), springConfig);
  const rotateY = useSpring(useMotionValue(0), springConfig);

  // Get the appropriate book image based on category
  const getBookImage = () => {
    switch(book.category) {
      case 'PMBOK':
        return '/Book1.svg';
      case 'PRINCE2':
        return '/Book2.svg';
      case 'ISO':
        return '/Book3.svg';
      default:
        return '/Book1.svg';
    }
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate distance from cursor to card center
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    // Magnetic pull strength (adjust these values for stronger/weaker effect)
    const pullStrength = 0.15;
    const tiltStrength = 8;

    // Apply magnetic pull
    x.set(distanceX * pullStrength);
    y.set(distanceY * pullStrength);

    // Add subtle 3D tilt for extra depth
    rotateX.set((distanceY / rect.height) * tiltStrength);
    rotateY.set(-(distanceX / rect.width) * tiltStrength);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    // Reset position smoothly
    x.set(0);
    y.set(0);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        x,
        y,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="bg-gradient-to-br from-card to-secondary rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 border-2 border-border hover:border-primary/50 cursor-pointer"
    >
      {/* Card content wrapper for 3D effect */}
      <div style={{ transform: 'translateZ(20px)' }}>
        {/* Book Icon/Thumbnail - Fixed Size */}
        <div className="flex items-start gap-4 mb-4">
          <motion.div 
            className="w-20 h-28 rounded-lg shadow-md flex items-center justify-center flex-shrink-0 overflow-hidden relative"
            animate={isHovering ? { scale: 1.05 } : { scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Image 
              src={getBookImage()} 
              alt={book.category}
              width={80}
              height={112}
              className="object-contain w-full h-full"
            />
          </motion.div>
          
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Title */}
            <h3 className="text-xl font-bold text-foreground leading-tight line-clamp-2 min-h-[3.5rem] mb-3">
              {book.title}
            </h3>
            
            {/* Category Badge - Fixed Position */}
            <motion.span 
              className="inline-block px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full self-start border border-primary/30"
              animate={isHovering ? { scale: 1.05 } : { scale: 1 }}
              transition={{ duration: 0.3, delay: 0.05 }}
            >
              {book.category}
            </motion.span>
          </div>
        </div>

        {/* Description - Fixed Height with Line Clamp */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3 h-[4.5rem] overflow-hidden">
          {book.description}
        </p>

        <Link
          href={`/viewer/${book.id}`}
          className="block w-full px-4 py-2 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg hover:shadow-lg transition-all text-center font-semibold relative overflow-hidden group"
        >
          <span className="relative z-10">View Book</span>
          {/* Shine effect on button */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: '-100%' }}
            animate={isHovering ? { x: '100%' } : { x: '-100%' }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
        </Link>
      </div>

      {/* Magnetic field indicator (subtle glow when hovering) */}
      {isHovering && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            background: 'radial-gradient(circle at center, rgba(251, 191, 36, 0.1), transparent 70%)',
          }}
        />
      )}
    </motion.div>
  );
});

export default BookCard;
