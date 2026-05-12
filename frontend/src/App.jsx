import { useState } from "react";
import { Shield } from "lucide-react";
import StepIndicator from "./components/StepIndicator";
import MainLogin from "./components/steps/MainLogin";
import FetchFollowers from "./components/steps/FetchFollowers";
import NewAccountLogin from "./components/steps/NewAccountLogin";
import Automation from "./components/steps/Automation";

function App() {
  const [step, setStep] = useState(1);
  const [mainAccount, setMainAccount] = useState(null);
  const [followerData, setFollowerData] = useState(null);
  const [newAccount, setNewAccount] = useState(null);

  const handleMainLogin = (data) => {
    setMainAccount(data);
    setStep(2);
  };

  const handleFetchFollowers = (data) => {
    setFollowerData(data);
    setStep(3);
  };

  const handleNewAccountLogin = (data) => {
    setNewAccount(data);
    setStep(4);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)] flex flex-col items-center">
      {/* Header */}
      <header
        className="bg-[var(--bg-surface)] sticky top-0 z-10 w-full"
        style={{ boxShadow: "rgba(0,0,0,0.4) 0px 4px 16px" }}
      >
        <div className="w-full max-w-[560px] mx-auto px-4 sm:px-6 py-3.5 flex items-center gap-3">
          <Shield size={22} className="text-[var(--spotify-green)] shrink-0" />
          <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Instagram Blocker
          </h1>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 w-full max-w-[560px] flex flex-col justify-center gap-8 px-4 sm:px-6 py-8 sm:py-12">
        {/* Stepper */}
        <StepIndicator currentStep={step} />

        {/* Card area */}
        <div className="w-full min-w-0">
          {step === 1 && <MainLogin onNext={handleMainLogin} />}
          {step === 2 && (
            <FetchFollowers
              mainAccount={mainAccount}
              onNext={handleFetchFollowers}
            />
          )}
          {step === 3 && <NewAccountLogin onNext={handleNewAccountLogin} />}
          {step === 4 && (
            <Automation followerData={followerData} newAccount={newAccount} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer
        className="border-t w-full"
        style={{ background: "var(--bg-surface)", borderColor: "var(--border-default)" }}
      >
        <div className="w-full max-w-[560px] mx-auto px-4 sm:px-6 py-3.5 text-center text-xs text-[var(--text-secondary)] uppercase tracking-widest">
          Instagram Blocker — Use responsibly
        </div>
      </footer>
    </div>
  );
}

export default App;
