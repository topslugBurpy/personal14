'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const celebrationGifs = [
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaWkzZjNydzcxend4MWw5NjQxczVvcDQ0em45b240OGNiY3EweGx2eiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/q9SvlhH3D6sQOKRxx7/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3bXhmMnBmcG82bmdjaGlleDVtNGJrdzE3dzZ6bXdzNDZwZ2F1OWpuYSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/1qFwN4Su3tuCit6QUT/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaWhvbGljeTRiaGZwN3dpZ2hnaWtrNGRlcTh3anJpYTZydG14cms1NyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Rgx5zJxzPCB1AZOTNU/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaWkzZjNydzcxend4MWw5NjQxczVvcDQ0em45b240OGNiY3EweGx2eiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/t3sZxY5zS5B0z5zMIz/giphy.gif'
];

const heartEmojis = ['💕', '💖', '💗', '💝', '💘', '❤️', '🌹', '✨', '🎉', '🎊'];

interface FloatingElement {
  id: number;
  emoji: string;
  left: number;
  delay: number;
  duration: number;
}

export default function CelebrationPage() {
  const [floatingElements, setFloatingElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    // Generate random floating elements
    const elements: FloatingElement[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 2,
    }));
    setFloatingElements(elements);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary via-pink-300 to-rose-200 overflow-hidden relative flex flex-col items-center justify-center p-4">
      {/* Floating elements background */}
      {floatingElements.map((element) => (
        <div
          key={element.id}
          className="fixed text-4xl animate-bounce pointer-events-none"
          style={{
            left: `${element.left}%`,
            top: '-50px',
            animation: `float ${element.duration}s ease-in infinite`,
            animationDelay: `${element.delay}s`,
            opacity: 0.8,
          }}
        >
          {element.emoji}
        </div>
      ))}

      <style>{`
        @keyframes float {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>

      {/* Content */}
      <div className="relative z-10 text-center">
        {/* Animated title */}
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 animate-bounce" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>
          Yaay! 🎉
        </h1>

        <p className="text-2xl md:text-4xl text-white font-bold mb-12 animate-pulse" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
          You just made me the happiest! 💕
        </p>

        {/* GIFs in grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12 max-w-4xl mx-auto">
          {celebrationGifs.map((gif, index) => (
            <div
              key={index}
              className="rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300"
            >
              <img
                src={gif || "/placeholder.svg"}
                alt={`Celebration ${index + 1}`}
                className="w-full h-48 object-cover"
              />
            </div>
          ))}
        </div>

        {/* Hearts decoration */}
        <div className="mb-8 flex justify-center gap-4 text-5xl animate-pulse">
          <span>💕</span>
          <span>💖</span>
          <span>💗</span>
          <span>💝</span>
          <span>💘</span>
        </div>

        {/* Message */}
        <p className="text-xl text-white mb-8 font-semibold max-w-md mx-auto" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
          I can't wait to celebrate with you! Let's make this Valentine's Day special 💖
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button className="bg-white text-primary hover:bg-gray-100 font-bold px-8 py-3 rounded-full text-lg">
              Back to Start
            </Button>
          </Link>
          <Button className="bg-white text-primary hover:bg-gray-100 font-bold px-8 py-3 rounded-full text-lg">
            Plan Our Date 💕
          </Button>
        </div>
      </div>

      {/* Additional decorative elements */}
      <div className="absolute top-5 left-5 text-6xl animate-bounce">🌹</div>
      <div className="absolute top-10 right-10 text-5xl animate-pulse">✨</div>
      <div className="absolute bottom-20 left-10 text-6xl animate-bounce" style={{ animationDelay: '0.5s' }}>💐</div>
      <div className="absolute bottom-10 right-5 text-5xl animate-pulse" style={{ animationDelay: '0.3s' }}>🌺</div>
    </main>
  );
}
