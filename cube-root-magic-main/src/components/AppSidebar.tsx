import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';

interface AppSidebarProps {
  number: number;
  inputValue: string;
  onSliderChange: (value: number[]) => void;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPresetClick: (num: number) => void;
}

export function AppSidebar({
  number,
  inputValue,
  onSliderChange,
  onInputChange,
  onPresetClick
}: AppSidebarProps) {
  const presetNumbers = [2, 3, 4, 5, 6];

  return (
    <Sidebar className="w-80 border-r bg-card/50 backdrop-blur-sm">
      <SidebarContent className="p-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-lg font-semibold mb-4 text-black dark:text-black">
            নিয়ন্ত্রণ প্যানেল
          </SidebarGroupLabel>

          <SidebarGroupContent className="space-y-6">
            {/* Current Number Display */}
            <div className="text-center p-4 bg-primary/10 rounded-lg">
              <div className="text-2xl font-bold text-primary mb-2">
                {number}² = {number * number}
              </div>
              <p className="text-sm text-muted-foreground">
                বর্তমান সংখ্যা: {number}
              </p>
            </div>

            {/* Slider */}
            <div className="space-y-3">
              <label className="text-sm font-medium">স্লাইডার দিয়ে সংখ্যা পরিবর্তন করুন</label>
              <Slider
                value={[number]}
                onValueChange={onSliderChange}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>১</span>
                <span>১০</span>
              </div>
            </div>

            {/* Input */}
            <div className="space-y-3">
              <label className="text-sm font-medium">সরাসরি সংখ্যা লিখুন</label>
              <Input
                type="number"
                value={inputValue}
                onChange={onInputChange}
                min={1}
                max={10}
                className="text-center"
                placeholder="১-১০"
              />
            </div>

            {/* Preset Buttons */}
            <div className="space-y-3">
              <label className="text-sm font-medium">দ্রুত নির্বাচন</label>
              <div className="grid grid-cols-3 gap-2">
                {presetNumbers.map((num) => (
                  <Button
                    key={num}
                    variant={number === num ? "default" : "outline"}
                    onClick={() => onPresetClick(num)}
                    className="h-10"
                    size="sm"
                  >
                    {num}
                  </Button>
                ))}
              </div>
            </div>

            {/* Grid Info */}
            <div className="mt-6 p-3 bg-muted/50 rounded-lg">
              <h4 className="font-medium mb-2">গ্রিড তথ্য</h4>
              <div className="text-sm space-y-1">
                <p>• মোট কিউব: {number * number}</p>
                <p>• গ্রিড আকার: {number} × {number}</p>
                <p>• বর্গমূল: √{number * number} = {number}</p>
              </div>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}