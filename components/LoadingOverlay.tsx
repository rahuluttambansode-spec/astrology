import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

const messages = [
  "ग्रहांची स्थिती तपासत आहे... (Analyzing planetary positions...)",
  "तुमच्या ऊर्जेचे विश्लेषण करत आहे... (Analyzing your energy...)",
  "भविष्यातील संधी शोधत आहे... (Scanning future opportunities...)",
  "सकारात्मक मार्ग तयार करत आहे... (Creating a positive path...)",
  "तुमची कुंडली तयार होत आहे... (Preparing your chart...)"
];

const LoadingOverlay: React.FC = () => {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0f172a] bg-opacity-95 backdrop-blur-sm p-4">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-purple-500 blur-xl opacity-20 animate-pulse"></div>
        <Loader2 className="w-16 h-16 text-purple-400 animate-spin relative z-10" />
      </div>
      <h2 className="mt-8 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 animate-float">
        FutureVision AI
      </h2>
      <p className="mt-4 text-gray-300 text-lg text-center max-w-md h-8 transition-opacity duration-500">
        {messages[msgIndex]}
      </p>
    </div>
  );
};

export default LoadingOverlay;