'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const documents = [
  {
    title: 'PMBOK',
    subtitle: 'Project Management Body of Knowledge',
    version: '7th Edition',
    color: 'from-amber-100 to-amber-50',
    borderColor: 'border-amber-400',
    iconColor: 'text-amber-600',
    position: { x: -80, y: -60, rotate: -12 },
    delay: 0,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: 'PRINCE2',
    subtitle: 'Projects IN Controlled Environments',
    version: '2023 Update',
    color: 'from-yellow-100 to-yellow-50',
    borderColor: 'border-yellow-400',
    iconColor: 'text-yellow-600',
    position: { x: 0, y: 0, rotate: 0 },
    delay: 0.2,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
  {
    title: 'ISO 21500',
    subtitle: 'Guidance on Project Management',
    version: '2021 Standard',
    color: 'from-orange-100 to-orange-50',
    borderColor: 'border-orange-400',
    iconColor: 'text-orange-600',
    position: { x: 80, y: 40, rotate: 15 },
    delay: 0.4,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
];

export default function AnimatedBooks() {
  const [mounted, setMounted] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleDocClick = (index: number) => {
    if (selectedDoc === index) {
      setSelectedDoc(null); // Deselect if clicking the same document
    } else {
      setSelectedDoc(index);
    }
  };

  if (!mounted) {
    // Return static version during SSR
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative w-full h-full">
          {documents.map((doc, index) => (
            <div
              key={index}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                transform: `translate(calc(-50% + ${doc.position.x}px), calc(-50% + ${doc.position.y}px)) rotate(${doc.position.rotate}deg)`,
                zIndex: documents.length - index,
              }}
            >
              <div className={`w-72 h-96 bg-gradient-to-br ${doc.color} rounded-2xl shadow-2xl border-4 ${doc.borderColor} p-8 flex flex-col items-center justify-between`}>
                {/* Icon */}
                <div className={`${doc.iconColor} mb-4`}>
                  {doc.icon}
                </div>

                {/* Content */}
                <div className="text-center flex-1 flex flex-col justify-center">
                  <h3 className="text-3xl font-bold text-foreground mb-2">{doc.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{doc.subtitle}</p>
                  <div className="w-16 h-1 bg-primary mx-auto mb-3"></div>
                  <span className="text-xs font-semibold text-primary">{doc.version}</span>
                </div>

                {/* Page lines decoration */}
                <div className="w-full space-y-2 mt-4">
                  <div className="h-1 bg-foreground/10 rounded"></div>
                  <div className="h-1 bg-foreground/10 rounded w-4/5"></div>
                  <div className="h-1 bg-foreground/10 rounded w-3/5"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div 
      className="relative w-full h-full flex items-center justify-center perspective-1000"
      onClick={(e) => {
        // Click on container (not on documents) to deselect
        if (e.target === e.currentTarget) {
          setSelectedDoc(null);
        }
      }}
    >
      {/* Backdrop overlay when a document is selected */}
      {selectedDoc !== null && (
        <motion.div
          className="absolute inset-0 bg-black/20 backdrop-blur-[2px] pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        />
      )}

      <div className="relative w-full h-full">
        {documents.map((doc, index) => {
          const isSelected = selectedDoc === index;
          const isOtherSelected = selectedDoc !== null && selectedDoc !== index;
          
          return (
            <motion.div
              key={index}
              className="absolute top-1/2 left-1/2 cursor-pointer"
              style={{
                zIndex: isSelected ? 100 : isOtherSelected ? 1 : documents.length - index,
                transformStyle: 'preserve-3d',
              }}
              initial={{ 
                opacity: 0, 
                scale: 0.5,
                x: '-50%',
                y: '-50%',
              }}
              animate={{
                opacity: isOtherSelected ? 0.4 : 1,
                scale: isSelected ? 1.2 : 1,
                x: isSelected ? '-50%' : `calc(-50% + ${doc.position.x}px)`,
                y: isSelected ? '-50%' : [
                  `calc(-50% + ${doc.position.y}px)`,
                  `calc(-50% + ${doc.position.y - 20}px)`,
                  `calc(-50% + ${doc.position.y}px)`,
                ],
                rotate: isSelected ? 0 : [
                  doc.position.rotate,
                  doc.position.rotate + 5,
                  doc.position.rotate - 5,
                  doc.position.rotate,
                ],
                rotateY: isSelected ? 0 : [0, 10, -10, 0],
                filter: isOtherSelected ? 'blur(3px)' : 'blur(0px)',
              }}
              transition={{
                opacity: { duration: 0.5, ease: "easeInOut" },
                scale: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
                x: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
                y: {
                  duration: isSelected ? 0.6 : 4 + index * 0.5,
                  repeat: isSelected ? 0 : Infinity,
                  ease: "easeInOut",
                },
                rotate: {
                  duration: isSelected ? 0.6 : 8,
                  repeat: isSelected ? 0 : Infinity,
                  ease: "easeInOut",
                },
                rotateY: {
                  duration: isSelected ? 0.6 : 6,
                  repeat: isSelected ? 0 : Infinity,
                  ease: "easeInOut",
                },
                filter: { duration: 0.4, ease: "easeInOut" },
              }}
              whileHover={!isSelected ? {
                scale: 1.05,
                z: 50,
                transition: { duration: 0.3, ease: "easeOut" },
              } : {}}
              onClick={(e) => {
                e.stopPropagation();
                handleDocClick(index);
              }}
            >
            <motion.div 
              className={`w-72 h-96 bg-gradient-to-br ${doc.color} rounded-2xl border-4 ${doc.borderColor} p-8 flex flex-col items-center justify-between backdrop-blur-sm`}
              animate={{
                boxShadow: isSelected 
                  ? '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(251, 191, 36, 0.6)' 
                  : '0 20px 25px -5px rgba(0, 0, 0, 0.15)',
              }}
              transition={{
                boxShadow: { duration: 0.5, ease: "easeInOut" }
              }}
            >
              {/* Icon */}
              <motion.div 
                className={`${doc.iconColor}`}
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: doc.delay,
                }}
              >
                {doc.icon}
              </motion.div>

              {/* Content */}
              <div className="text-center flex-1 flex flex-col justify-center">
                <h3 className="text-3xl font-bold text-foreground mb-2">{doc.title}</h3>
                <p className="text-sm text-muted-foreground mb-3 leading-tight">{doc.subtitle}</p>
                <motion.div 
                  className="w-16 h-1 bg-primary mx-auto mb-3"
                  animate={{
                    width: ['64px', '80px', '64px'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                ></motion.div>
                <span className="text-xs font-semibold text-primary">{doc.version}</span>
              </div>

              {/* Page lines decoration */}
              <div className="w-full space-y-2 mt-4">
                {[1, 0.8, 0.6].map((width, i) => (
                  <motion.div
                    key={i}
                    className="h-1 bg-foreground/10 rounded"
                    style={{ width: `${width * 100}%` }}
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeInOut",
                    }}
                  ></motion.div>
                ))}
              </div>

              {/* Corner fold effect */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-white/40 to-transparent rounded-bl-3xl rounded-tr-2xl"></div>

              {/* Selected indicator ring */}
              {isSelected && (
                <motion.div
                  className="absolute inset-0 border-4 border-primary rounded-2xl pointer-events-none"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                />
              )}

              {/* Click hint */}
              {!isSelected && selectedDoc === null && (
                <motion.div
                  className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-foreground/60 whitespace-nowrap pointer-events-none"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  Click to focus
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        );
        })}
      </div>

      {/* Ambient particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-primary/30 rounded-full blur-sm"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + (i % 3) * 20}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.7, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 to-transparent blur-3xl -z-10"></div>
    </div>
  );
}
