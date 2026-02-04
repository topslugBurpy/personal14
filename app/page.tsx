'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

const cuteQuestions = [
  "Are you sure about that?",
  "Are you gonna break my heart?",
  "I'm gonna cry now...",
  "Pretty please? 🥺",
  "Think again! 💕",
  "Come on... 💖",
];

export default function ProposalPage() {
  const [noButtonText, setNoButtonText] = useState('No');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();

  const moveNoButton = () => {
    if (noButtonRef.current) {
      const randomX = Math.random() * 200 - 100;
      const randomY = Math.random() * 200 - 100;
      noButtonRef.current.style.transform = `translate(${randomX}px, ${randomY}px)`;
      
      // Update the text
      setQuestionIndex((prev) => (prev + 1) % cuteQuestions.length);
      setNoButtonText(cuteQuestions[questionIndex]);
      
      // Make yes button slightly bigger
      setYesScale((prev) => Math.min(prev + 0.1, 1.8));
    }
  };

  const handleYes = () => {
    router.push('/celebration');
  };

  useEffect(() => {
    // Reset button position on component mount
    if (noButtonRef.current) {
      noButtonRef.current.style.transform = 'translate(0, 0)';
    }
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-pink-50 to-rose-100 flex items-center justify-center p-4">
      <div className="text-center max-w-2xl">
        {/* Decorative hearts */}
        <div className="absolute top-10 left-10 text-4xl animate-bounce">💕</div>
        <div className="absolute top-20 right-10 text-3xl animate-pulse">💖</div>
        <div className="absolute bottom-20 left-20 text-3xl animate-bounce" style={{ animationDelay: '0.5s' }}>💗</div>
        <div className="absolute bottom-10 right-20 text-4xl animate-pulse" style={{ animationDelay: '0.3s' }}>💝</div>

        {/* Main content */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 backdrop-blur-sm">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4 animate-pulse">
            Will you be my Forever Valentine?
          </h1>
          
          <p className="text-lg md:text-xl text-foreground mb-8 font-medium">
            I really love you and would love to spend this special day with you 💕 even from a distance 💕
          </p>

          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center relative">
            <Button
              onClick={handleYes}
              className="bg-primary hover:bg-pink-700 text-white font-bold px-8 py-3 rounded-full transition-transform hover:scale-110"
              style={{ transform: `scale(${yesScale})` }}
            >
              Yes! 💖
            </Button>

            <button
              ref={noButtonRef}
              onMouseEnter={moveNoButton}
              className="bg-secondary hover:bg-pink-300 text-foreground font-bold px-6 py-3 rounded-full transition-all cursor-pointer"
              style={{ 
                position: 'relative',
                transition: 'transform 0.3s ease-out' 
              }}
            >
              {noButtonText}
            </button>
          </div>

          {/* Fun message */}
          <p className="text-sm text-muted-foreground mt-8 italic">
            (The no button doesn't really work 😉)
          </p>
        </div>
      </div>
    </main>
  );
}
