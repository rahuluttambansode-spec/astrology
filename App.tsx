import React, { useState } from 'react';
import InputForm from './components/InputForm';
import LoadingOverlay from './components/LoadingOverlay';
import PredictionResult from './components/PredictionResult';
import PaymentOptions from './components/PaymentOptions';
import { UserData, PredictionData, AppState, PlanType } from './types';
import { getPrediction } from './services/geminiService';
import { Sparkles, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INPUT);
  const [formData, setFormData] = useState<UserData | null>(null);
  const [prediction, setPrediction] = useState<PredictionData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleFormSubmit = (data: UserData) => {
    setFormData(data);
    setAppState(AppState.PAYMENT);
  };

  const handlePaymentSelect = async (plan: PlanType) => {
    if (!formData) return;
    
    setAppState(AppState.LOADING);
    setErrorMsg("");
    
    try {
      // In a real app, you might pass the 'plan' to getPrediction to customize the output
      const result = await getPrediction(formData);
      setPrediction(result);
      setAppState(AppState.RESULT);
    } catch (error) {
      console.error(error);
      setAppState(AppState.ERROR);
      setErrorMsg("भविष्य सांगताना काही तांत्रिक अडचण आली आहे. कृपया पुन्हा प्रयत्न करा. (Error fetching prediction)");
    }
  };

  const handleReset = () => {
    setPrediction(null);
    setFormData(null);
    setAppState(AppState.INPUT);
    setErrorMsg("");
  };

  return (
    <div className="min-h-screen bg-[#0f172a] bg-[url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5980?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center bg-fixed bg-no-repeat">
      <div className="min-h-screen bg-black/60 backdrop-blur-sm overflow-y-auto">
        <div className="container mx-auto px-4 py-8">
          
          {/* Header */}
          <header className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="text-purple-400 w-6 h-6" />
              <h1 className="text-xl md:text-2xl font-bold text-white tracking-wider">
                FUTURE<span className="text-purple-400">VISION</span> AI
              </h1>
            </div>
          </header>

          <main>
            {appState === AppState.INPUT && (
              <div className="animate-fade-in-up">
                <InputForm onSubmit={handleFormSubmit} />
              </div>
            )}

            {appState === AppState.PAYMENT && (
              <PaymentOptions 
                userName={formData?.name}
                onSelectPlan={handlePaymentSelect} 
                onBack={() => setAppState(AppState.INPUT)} 
              />
            )}

            {appState === AppState.LOADING && <LoadingOverlay />}

            {appState === AppState.RESULT && prediction && (
              <PredictionResult data={prediction} onReset={handleReset} />
            )}

            {appState === AppState.ERROR && (
              <div className="max-w-md mx-auto mt-20 p-6 bg-red-900/50 border border-red-500 rounded-xl text-center">
                <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Error</h3>
                <p className="text-gray-300 mb-6">{errorMsg}</p>
                <button 
                  onClick={() => setAppState(AppState.INPUT)}
                  className="bg-white text-red-900 px-6 py-2 rounded-lg font-bold hover:bg-gray-200"
                >
                  पुन्हा प्रयत्न करा (Try Again)
                </button>
              </div>
            )}
          </main>
          
          <footer className="mt-12 text-center text-gray-500 text-xs pb-4">
            <p>&copy; {new Date().getFullYear()} FutureVision AI. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default App;