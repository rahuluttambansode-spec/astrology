import React, { useState } from 'react';
import { UserData } from '../types';
import { Sparkles } from 'lucide-react';

interface Props {
  onSubmit: (data: UserData) => void;
}

const InputForm: React.FC<Props> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<UserData>({
    name: '',
    dob: '',
    birthTime: '',
    birthPlace: '',
    gender: 'Male',
    currentWork: 'Job',
    relationshipStatus: 'Single',
    question: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 md:p-8 glass-panel rounded-2xl shadow-2xl border border-purple-500/20">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-purple-500/10 rounded-full mb-4 ring-1 ring-purple-500/50">
          <Sparkles className="w-8 h-8 text-purple-400" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">तुमचे भविष्य जाणून घ्या</h1>
        <p className="text-gray-400">FutureVision AI - सकारात्मक आणि प्रेरणादायी मार्गदर्शन</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-purple-300">पूर्ण नाव (Full Name)</label>
            <input
              required
              name="name"
              type="text"
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              placeholder="श्री. / सौ."
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-purple-300">जन्म तारीख (Date of Birth)</label>
            <input
              required
              name="dob"
              type="date"
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              value={formData.dob}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-purple-300">जन्म वेळ (Birth Time - Optional)</label>
            <input
              name="birthTime"
              type="time"
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              value={formData.birthTime}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-purple-300">जन्म ठिकाण (Birth Place)</label>
            <input
              required
              name="birthPlace"
              type="text"
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              placeholder="City, District"
              value={formData.birthPlace}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-purple-300">लिंग (Gender)</label>
            <select
              name="gender"
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="Male">पुरुष (Male)</option>
              <option value="Female">स्त्री (Female)</option>
              <option value="Other">इतर (Other)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-purple-300">सध्याचे काम (Occupation)</label>
            <select
              name="currentWork"
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              value={formData.currentWork}
              onChange={handleChange}
            >
              <option value="Student">विद्यार्थी (Student)</option>
              <option value="Job">नोकरी (Job)</option>
              <option value="Business">व्यवसाय (Business)</option>
              <option value="Homemaker">गृहिणी (Homemaker)</option>
              <option value="Other">इतर (Other)</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-purple-300">नातेसंबंध (Relationship Status)</label>
          <select
            name="relationshipStatus"
            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            value={formData.relationshipStatus}
            onChange={handleChange}
          >
            <option value="Single">अविवाहित (Single)</option>
            <option value="Married">विवाहित (Married)</option>
            <option value="In a Relationship">रिलेशनशिपमध्ये (In a Relationship)</option>
            <option value="Divorced">घटस्फोटित (Divorced)</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-purple-300">तुमचा खास प्रश्न (Your Question)</label>
          <textarea
            required
            name="question"
            rows={3}
            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            placeholder="उदा. मला नोकरीत बढती कधी मिळेल? / माझा व्यवसाय कसा चालेल?"
            value={formData.question}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 rounded-xl shadow-lg transform transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          भविष्य पाहा (Reveal Future)
        </button>
      </form>
    </div>
  );
};

export default InputForm;