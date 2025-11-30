import React from 'react';
import { PredictionData } from '../types';
import { 
  ResponsiveContainer, RadialBarChart, RadialBar, Legend, Tooltip
} from 'recharts';
import { 
  User, Briefcase, IndianRupee, Heart, Users, Activity, 
  Calendar, Star, ArrowLeft
} from 'lucide-react';

interface Props {
  data: PredictionData;
  onReset: () => void;
}

const PredictionResult: React.FC<Props> = ({ data, onReset }) => {
  const chartData = [
    { name: 'करिअर (Career)', uv: data.scores.career, fill: '#8884d8' },
    { name: 'संपत्ती (Wealth)', uv: data.scores.wealth, fill: '#83a6ed' },
    { name: 'प्रेम (Love)', uv: data.scores.love, fill: '#8dd1e1' },
    { name: 'आरोग्य (Health)', uv: data.scores.health, fill: '#82ca9d' },
    { name: 'आध्यात्म (Spiritual)', uv: data.scores.spiritual, fill: '#a4de6c' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-12">
      
      {/* Header Actions */}
      <div className="flex justify-between items-center">
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-purple-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          परत जा (Back)
        </button>
        <div className="text-right">
          <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            FutureVision AI Report
          </h2>
        </div>
      </div>

      {/* Energy Chart */}
      <div className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row items-center gap-8">
        <div className="w-full md:w-1/2 h-64">
           <h3 className="text-lg font-semibold text-center mb-2 text-purple-200">तुमची ऊर्जा आणि क्षमता (Energy Score)</h3>
           <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" barSize={15} data={chartData}>
              <RadialBar
                label={{ position: 'insideStart', fill: '#fff' }}
                background
                dataKey="uv"
              />
              <Legend iconSize={10} layout="vertical" verticalAlign="middle" wrapperStyle={{ right: 0 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        <div className="w-full md:w-1/2">
           <div className="bg-purple-900/30 p-4 rounded-xl border border-purple-500/20">
             <div className="flex items-center gap-2 mb-3">
                <User className="w-6 h-6 text-purple-400" />
                <h3 className="text-xl font-bold text-white">✨ व्यक्तिमत्व विश्लेषण</h3>
             </div>
             <p className="text-gray-300 leading-relaxed text-sm md:text-base">
               {data.personality}
             </p>
           </div>
        </div>
      </div>

      {/* Main Predictions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Career */}
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-blue-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Briefcase className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-white">करिअर आणि नोकरी</h3>
          </div>
          <p className="text-gray-300 leading-relaxed">{data.career}</p>
        </div>

        {/* Finance */}
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-green-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <IndianRupee className="w-6 h-6 text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-white">पैसा व आर्थिक स्थिती</h3>
          </div>
          <p className="text-gray-300 leading-relaxed">{data.finance}</p>
        </div>

        {/* Love */}
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-pink-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-pink-500/20 rounded-lg">
              <Heart className="w-6 h-6 text-pink-400" />
            </div>
            <h3 className="text-xl font-bold text-white">प्रेम व विवाह</h3>
          </div>
          <p className="text-gray-300 leading-relaxed">{data.love}</p>
        </div>

        {/* Family */}
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-yellow-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-yellow-500/20 rounded-lg">
              <Users className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-xl font-bold text-white">कुटुंब व सामाजिक जीवन</h3>
          </div>
          <p className="text-gray-300 leading-relaxed">{data.family}</p>
        </div>

        {/* Health */}
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-teal-500 md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-teal-500/20 rounded-lg">
              <Activity className="w-6 h-6 text-teal-400" />
            </div>
            <h3 className="text-xl font-bold text-white">आरोग्य व मानसिक शांती</h3>
          </div>
          <p className="text-gray-300 leading-relaxed">{data.health}</p>
        </div>
      </div>

      {/* Timeline */}
      <div className="glass-panel p-6 rounded-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-500/20 rounded-lg">
            <Calendar className="w-6 h-6 text-indigo-400" />
          </div>
          <h3 className="text-xl font-bold text-white">भविष्यातील महत्त्वाचे टप्पे</h3>
        </div>
        <div className="space-y-6 relative">
          <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gray-700"></div>
          
          <div className="relative pl-10">
            <div className="absolute left-0 top-1 w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center border-4 border-[#0f172a]">
              <span className="text-[10px] font-bold">3M</span>
            </div>
            <h4 className="font-bold text-indigo-300 mb-1">पुढील 3 महिने</h4>
            <p className="text-gray-300 text-sm">{data.timeline.months3}</p>
          </div>

          <div className="relative pl-10">
            <div className="absolute left-0 top-1 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center border-4 border-[#0f172a]">
              <span className="text-[10px] font-bold">1Y</span>
            </div>
            <h4 className="font-bold text-purple-300 mb-1">पुढील 1 वर्ष</h4>
            <p className="text-gray-300 text-sm">{data.timeline.year1}</p>
          </div>

          <div className="relative pl-10">
            <div className="absolute left-0 top-1 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center border-4 border-[#0f172a]">
              <span className="text-[10px] font-bold">5Y</span>
            </div>
            <h4 className="font-bold text-pink-300 mb-1">पुढील 5 वर्षे</h4>
            <p className="text-gray-300 text-sm">{data.timeline.years5}</p>
          </div>
        </div>
      </div>

      {/* Special Advice */}
      <div className="glass-panel p-8 rounded-2xl bg-gradient-to-br from-purple-900/50 to-pink-900/20 border-t border-purple-400/50">
        <div className="flex items-center gap-3 mb-6">
          <Star className="w-8 h-8 text-yellow-400 fill-yellow-400 animate-pulse" />
          <h3 className="text-2xl font-bold text-white">Special Future Advice</h3>
        </div>
        <ul className="space-y-4">
          {data.advice.map((tip, idx) => (
            <li key={idx} className="flex items-start gap-3 bg-black/20 p-3 rounded-lg">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-yellow-500/20 text-yellow-400 flex items-center justify-center font-bold text-sm">
                {idx + 1}
              </span>
              <span className="text-gray-200">{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-center text-gray-500 text-sm">
        <p>FutureVision AI - मार्गदर्शन केवळ सकारात्मक उद्देशासाठी आहे.</p>
      </div>
    </div>
  );
};

export default PredictionResult;