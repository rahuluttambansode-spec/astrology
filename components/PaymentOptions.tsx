import React, { useState } from 'react';
import { Check, Star, Crown, ShieldCheck, ArrowLeft, Zap, Loader2 } from 'lucide-react';
import { PlanType } from '../types';

interface Props {
  userName?: string;
  onSelectPlan: (plan: PlanType) => void;
  onBack: () => void;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const PaymentOptions: React.FC<Props> = ({ userName, onSelectPlan, onBack }) => {
  const [loadingPlan, setLoadingPlan] = useState<PlanType | null>(null);

  const handleSelect = async (plan: PlanType) => {
    setLoadingPlan(plan);

    if (plan === 'free') {
      onSelectPlan(plan);
      return;
    }

    // 1. Load Razorpay SDK
    const isLoaded = await loadRazorpayScript();
    if (!isLoaded) {
      alert('Payment gateway failed to load. Please check your internet connection.');
      setLoadingPlan(null);
      return;
    }

    // 2. Configuration
    // REPLACE "rzp_test_YOUR_KEY_HERE" with your actual Razorpay Key ID from the dashboard
    const RAZORPAY_KEY_ID = "rzp_test_YOUR_KEY_HERE"; 
    
    const amount = plan === 'premium' ? 5100 : 10100; // Amount in paise (51.00 or 101.00)
    
    // 3. Demo Mode / Fallback Check
    // If the key is still the placeholder, we simulate success for demonstration purposes.
    if (RAZORPAY_KEY_ID === "rzp_test_YOUR_KEY_HERE") {
      console.warn("Razorpay Key is missing. Simulating payment success for demo.");
      setTimeout(() => {
        onSelectPlan(plan);
      }, 2000);
      return;
    }

    const options = {
      key: RAZORPAY_KEY_ID,
      amount: amount,
      currency: "INR",
      name: "FutureVision AI",
      description: plan === 'premium' ? "Gold Plan Access" : "Diamond Plan Access",
      image: "https://cdn-icons-png.flaticon.com/512/4712/4712109.png", // Astrology Icon
      handler: function (response: any) {
        // Payment Success
        console.log("Payment ID: ", response.razorpay_payment_id);
        onSelectPlan(plan);
      },
      prefill: {
        name: userName || "",
        email: "",
        contact: ""
      },
      theme: {
        color: "#9333ea"
      },
      modal: {
        ondismiss: () => {
          setLoadingPlan(null);
        }
      }
    };

    // 4. Open Razorpay
    try {
      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error("Razorpay Error:", error);
      alert("Something went wrong with the payment gateway.");
      setLoadingPlan(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 animate-fade-in">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-purple-300 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        मागे जा (Back)
      </button>

      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-3">तुमचा प्लॅन निवडा (Select Plan)</h2>
        <p className="text-gray-400">अधिक स्पष्ट आणि सखोल भविष्यासाठी योग्य पर्याय निवडा</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Free Plan */}
        <div className={`glass-panel rounded-2xl p-6 relative flex flex-col border-t-4 border-t-gray-500 transition-all duration-300 ${loadingPlan ? 'opacity-50 pointer-events-none' : 'hover:transform hover:scale-105'}`}>
          <div className="mb-4">
            <h3 className="text-xl font-bold text-gray-300">Basic (मोफत)</h3>
            <div className="mt-2 text-3xl font-bold text-white">₹0</div>
            <p className="text-sm text-gray-500">For beginners</p>
          </div>
          <ul className="space-y-3 mb-8 flex-grow">
            <li className="flex items-start gap-2 text-sm text-gray-300">
              <Check className="w-4 h-4 text-gray-400 mt-0.5" />
              <span>व्यक्तिमत्व विश्लेषण</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-300">
              <Check className="w-4 h-4 text-gray-400 mt-0.5" />
              <span>थोडक्यात करिअर अंदाज</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-300">
              <Check className="w-4 h-4 text-gray-400 mt-0.5" />
              <span>3 महिन्यांचे भविष्य</span>
            </li>
          </ul>
          <button 
            onClick={() => handleSelect('free')}
            disabled={loadingPlan !== null}
            className="w-full py-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold transition-all disabled:opacity-50"
          >
            {loadingPlan === 'free' ? <Loader2 className="w-5 h-5 mx-auto animate-spin" /> : 'मोफत निवडा'}
          </button>
        </div>

        {/* Gold Plan */}
        <div className={`glass-panel rounded-2xl p-6 relative flex flex-col border-t-4 border-t-yellow-500 shadow-2xl shadow-yellow-900/20 z-10 transition-all duration-300 ${loadingPlan ? 'opacity-50 pointer-events-none scale-100' : 'transform scale-105'}`}>
          <div className="absolute top-0 right-0 bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
            POPULAR
          </div>
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-1">
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              <h3 className="text-xl font-bold text-yellow-100">Gold (सुवर्ण)</h3>
            </div>
            <div className="mt-2 text-3xl font-bold text-white">₹51</div>
            <p className="text-sm text-gray-400">One-time payment</p>
          </div>
          <ul className="space-y-3 mb-8 flex-grow">
            <li className="flex items-start gap-2 text-sm text-gray-200">
              <Check className="w-4 h-4 text-yellow-500 mt-0.5" />
              <span>सर्व Basic फीचर्स</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-200">
              <Check className="w-4 h-4 text-yellow-500 mt-0.5" />
              <span>सविस्तर आर्थिक भविष्य</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-200">
              <Check className="w-4 h-4 text-yellow-500 mt-0.5" />
              <span>प्रेम व विवाह मार्गदर्शन</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-200">
              <Check className="w-4 h-4 text-yellow-500 mt-0.5" />
              <span>1 वर्षाचा रोडमॅप</span>
            </li>
          </ul>
          <button 
            onClick={() => handleSelect('premium')}
            disabled={loadingPlan !== null}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-600 to-yellow-400 hover:from-yellow-500 hover:to-yellow-300 text-black font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
             {loadingPlan === 'premium' ? (
               <>
                 <Loader2 className="w-4 h-4 animate-spin" /> Processing...
               </>
             ) : 'Pay ₹51'}
          </button>
        </div>

        {/* Diamond Plan */}
        <div className={`glass-panel rounded-2xl p-6 relative flex flex-col border-t-4 border-t-cyan-500 transition-all duration-300 ${loadingPlan ? 'opacity-50 pointer-events-none' : 'hover:transform hover:scale-105'}`}>
          <div className="mb-4">
             <div className="flex items-center gap-2 mb-1">
              <Crown className="w-5 h-5 text-cyan-400" />
              <h3 className="text-xl font-bold text-cyan-100">Diamond (डायमंड)</h3>
            </div>
            <div className="mt-2 text-3xl font-bold text-white">₹101</div>
            <p className="text-sm text-gray-400">Complete analysis</p>
          </div>
          <ul className="space-y-3 mb-8 flex-grow">
            <li className="flex items-start gap-2 text-sm text-gray-300">
              <Check className="w-4 h-4 text-cyan-400 mt-0.5" />
              <span>Gold प्लॅनचे सर्व फायदे</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-300">
              <Check className="w-4 h-4 text-cyan-400 mt-0.5" />
              <span>संपूर्ण 5 वर्षांचे नियोजन</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-300">
              <Check className="w-4 h-4 text-cyan-400 mt-0.5" />
              <span>Special Future Advice (5 points)</span>
            </li>
             <li className="flex items-start gap-2 text-sm text-gray-300">
              <Check className="w-4 h-4 text-cyan-400 mt-0.5" />
              <span>वैयक्तिक प्रश्नाचे सखोल उत्तर</span>
            </li>
          </ul>
          <button 
            onClick={() => handleSelect('ultimate')}
            disabled={loadingPlan !== null}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-cyan-400 hover:from-cyan-500 hover:to-cyan-300 text-white font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
             {loadingPlan === 'ultimate' ? (
                <>
                 <Loader2 className="w-4 h-4 animate-spin" /> Processing...
               </>
             ) : 'Pay ₹101'}
          </button>
        </div>

      </div>

      <div className="mt-8 flex justify-center gap-4 text-gray-500 text-sm">
        <div className="flex items-center gap-1">
          <ShieldCheck className="w-4 h-4" />
          <span>Secure Payment by Razorpay</span>
        </div>
        <div className="flex items-center gap-1">
          <Zap className="w-4 h-4" />
          <span>Instant Access</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentOptions;