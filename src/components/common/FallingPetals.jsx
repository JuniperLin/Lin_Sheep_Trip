import React, { useEffect, useState } from 'react';

const FallingPetals = () => {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const createPetal = () => {
      const id = Date.now();
      const style = {
        left: Math.random() * 100 + 'vw',
        animationDuration: Math.random() * 3 + 6 + 's', // 6-9s
        opacity: Math.random() * 0.5 + 0.3,
        fontSize: Math.random() * 10 + 10 + 'px',
      };

      setPetals(prev => [...prev, { id, style }]);

      // Remove petal after animation
      setTimeout(() => {
        setPetals(prev => prev.filter(p => p.id !== id));
      }, 9000);
    };

    const interval = setInterval(createPetal, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map(petal => (
        <div
          key={petal.id}
          className="absolute top-[-20px] animate-fall text-pink-300"
          style={petal.style}
        >
          🌸
        </div>
      ))}
      <style>{`
        @keyframes fall {
          0% { transform: translateY(-20px) rotate(0deg) translateX(0px); }
          100% { transform: translateY(100vh) rotate(360deg) translateX(50px); }
        }
        .animate-fall {
          animation-name: fall;
          animation-timing-function: linear;
        }
      `}</style>
    </div>
  );
};

export default FallingPetals;
