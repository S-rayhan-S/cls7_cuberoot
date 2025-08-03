import React, { useState } from 'react';
import SquareGridSimulation from '@/components/SquareGridSimulation';
import { AppSidebar } from '@/components/AppSidebar';
import { EducationDialog } from '@/components/EducationDialog';
import { SidebarProvider } from '@/components/ui/sidebar';

const Index = () => {
  const [number, setNumber] = useState(3);
  const [inputValue, setInputValue] = useState('3');

  const handleSliderChange = (value: number[]) => {
    setNumber(value[0]);
    setInputValue(value[0].toString());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    const num = parseInt(value);
    if (!isNaN(num) && num >= 1 && num <= 10) {
      setNumber(num);
    }
  };

  const handlePresetClick = (num: number) => {
    setNumber(num);
    setInputValue(num.toString());
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-background via-muted/20 to-secondary/20">
        <AppSidebar
          number={number}
          inputValue={inputValue}
          onSliderChange={handleSliderChange}
          onInputChange={handleInputChange}
          onPresetClick={handlePresetClick}
        />

        <main className="flex-1 p-6 space-y-6">
          {/* Header */}
          <div className="text-center space-y-4">
            {/* <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> */}
            <h1 className="text-4xl font-bold text-black dark:text-black">
              বর্গ ও বর্গমূলের ৩ডি সিমুলেশন
            </h1>
            {/* <p className="text-lg text-muted-foreground"> */}
            <p className="text-lg text-black dark:text-black">
              গ্রিড প্যাটার্ন দিয়ে বর্গক্ষেত্র দেখুন এবং বুঝুন
            </p>

            {/* Education Dialog Button */}
            <div className="flex justify-center">
              <EducationDialog number={number} />
            </div>
          </div>

          {/* 3D Simulation */}
          <div className="flex-1">
            <SquareGridSimulation number={number} />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Index;
