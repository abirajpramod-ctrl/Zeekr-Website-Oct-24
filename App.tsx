import React, { useState, useEffect, useMemo, useRef } from 'react';
import HeroSection from './components/HeroSection';
import ConfigurationSection from './components/ConfigurationSection';
import ZeekrCareSection from './components/ZeekrCareSection';
import ChargingSection from './components/ChargingSection';
import TradeInSection from './components/TradeInSection';
import FinanceSection from './components/FinanceSection';
import ReviewSection from './components/ReviewSection';
import FloatingNav from './components/FloatingNav';
import Footer from './components/Footer';
import Toast from './components/Toast';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/DashboardPage';
import PreOwnedPage from './components/PreOwnedPage';
import { ZEEKR_MODELS } from './constants';
import type { CarModel, ColorOption, InteriorOption, WheelOption } from './types';

type View = 'purchaseFlow' | 'preOwned' | 'login' | 'dashboard';

const SectionSeparator = () => (
  <div className="h-24 flex items-center justify-center">
    <div className="h-px w-1/3 bg-gradient-to-r from-transparent via-zinc-700 to-transparent"></div>
  </div>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('purchaseFlow');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const [selectedModel, setSelectedModel] = useState<CarModel | null>(ZEEKR_MODELS[0]);
  const [selectedColor, setSelectedColor] = useState<ColorOption>(ZEEKR_MODELS[0].colors[0]);
  const [selectedInterior, setSelectedInterior] = useState<InteriorOption>(ZEEKR_MODELS[0].interiors[0]);
  const [selectedWheels, setSelectedWheels] = useState<WheelOption>(ZEEKR_MODELS[0].wheels[0]);

  const [isNavVisible, setIsNavVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  
  const [toast, setToast] = useState({ visible: false, message: '' });

  const configRef = useRef<HTMLElement>(null);
  const careRef = useRef<HTMLElement>(null);
  const chargingRef = useRef<HTMLElement>(null);
  const tradeInRef = useRef<HTMLElement>(null);
  const financeRef = useRef<HTMLElement>(null);
  const reviewRef = useRef<HTMLElement>(null);

  const handleModelSelect = (model: CarModel) => {
    setSelectedModel(model);
    setSelectedColor(model.colors[0]);
    setSelectedInterior(model.interiors[0]);
    setSelectedWheels(model.wheels[0]);
  };

  const totalPrice = useMemo(() => {
    if (!selectedModel) return 0;
    return selectedModel.basePrice + selectedColor.price + selectedInterior.price + selectedWheels.price;
  }, [selectedModel, selectedColor, selectedInterior, selectedWheels]);

  const handleScrollTo = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  
  const showToast = (message: string) => {
    setToast({ visible: true, message });
    setTimeout(() => {
        setToast({ visible: false, message: '' });
    }, 3000);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (currentView !== 'purchaseFlow') {
        setIsNavVisible(false);
        return;
      }

      const heroHeight = window.innerHeight;
      if (window.scrollY > heroHeight - 100) {
        setIsNavVisible(true);
      } else {
        setIsNavVisible(false);
      }

      const scrollPosition = window.scrollY + window.innerHeight / 2;
      const careTop = careRef.current?.offsetTop ?? Infinity;
      const chargingTop = chargingRef.current?.offsetTop ?? Infinity;
      const tradeInTop = tradeInRef.current?.offsetTop ?? Infinity;
      const financeTop = financeRef.current?.offsetTop ?? Infinity;
      const reviewTop = reviewRef.current?.offsetTop ?? Infinity;

      if (scrollPosition < careTop) setCurrentStep(1);
      else if (scrollPosition < chargingTop) setCurrentStep(2);
      else if (scrollPosition < tradeInTop) setCurrentStep(3);
      else if (scrollPosition < financeTop) setCurrentStep(4);
      else if (scrollPosition < reviewTop) setCurrentStep(5);
      else setCurrentStep(6);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const renderView = () => {
    switch(currentView) {
      case 'login':
        return <LoginPage onLoginSuccess={() => { setIsLoggedIn(true); setCurrentView('dashboard'); showToast("Login Successful!"); }} />;
      case 'dashboard':
        return <DashboardPage onLogout={() => { setIsLoggedIn(false); setCurrentView('purchaseFlow'); }} />;
      case 'preOwned':
        return <PreOwnedPage onBack={() => setCurrentView('purchaseFlow')} />;
      case 'purchaseFlow':
      default:
        return (
          <>
            <HeroSection 
              onConfigureClick={() => handleScrollTo(configRef)} 
              onPreOwnedClick={() => setCurrentView('preOwned')}
            />
            <div ref={configRef as React.RefObject<HTMLDivElement>}>
              <ConfigurationSection
                models={ZEEKR_MODELS}
                selectedModel={selectedModel}
                onModelSelect={handleModelSelect}
                selectedColor={selectedColor}
                onColorSelect={setSelectedColor}
                selectedInterior={selectedInterior}
                onInteriorSelect={setSelectedInterior}
                selectedWheels={selectedWheels}
                onWheelsSelect={setSelectedWheels}
                totalPrice={totalPrice}
                onContinue={() => handleScrollTo(careRef)}
              />
            </div>
            <SectionSeparator />
            <ZeekrCareSection ref={careRef} />
            <SectionSeparator />
            <ChargingSection ref={chargingRef} />
            <SectionSeparator />
            <TradeInSection ref={tradeInRef} onContinue={() => handleScrollTo(financeRef)} />
            <SectionSeparator />
            <FinanceSection ref={financeRef} totalPrice={totalPrice} onContinue={() => handleScrollTo(reviewRef)} />
            <SectionSeparator />
            <ReviewSection 
              ref={reviewRef}
              configuration={{
                model: selectedModel,
                color: selectedColor,
                interior: selectedInterior,
                wheels: selectedWheels,
                totalPrice,
              }}
              onSave={() => { showToast("Configuration Saved!"); setCurrentView('login'); }}
              onCheckout={() => setCurrentView('login')}
            />
          </>
        );
    }
  };

  return (
    <div className="bg-black">
      <Toast message={toast.message} isVisible={toast.visible} />
      <FloatingNav isVisible={isNavVisible && currentView === 'purchaseFlow'} currentStep={currentStep} />
      <main>
        {renderView()}
      </main>
      <Footer onNavigate={(view) => setCurrentView(view)} />
    </div>
  );
};

export default App;