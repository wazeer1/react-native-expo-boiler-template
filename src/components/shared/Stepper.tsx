import React from 'react';
import { View } from 'react-native';
import { Typography } from '../ui/Typography';
import { Icon } from '../ui/Icon';

export interface StepperProps {
  steps: string[];
  currentStep: number;
  className?: string; // Container style
}

export function Stepper({ steps, currentStep, className = '' }: StepperProps) {
  return (
    <View className={`w-full flex-row items-center justify-between px-4 my-6 ${className}`}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;

        return (
          <React.Fragment key={`step-${index}`}>
            <View className="items-center z-10">
              <View 
                className={`w-8 h-8 rounded-full items-center justify-center border-2 bg-white dark:bg-slate-950
                ${isCompleted || isActive 
                  ? 'border-primary' 
                  : 'border-slate-300 dark:border-slate-700'}`}
              >
                {isCompleted ? (
                  <Icon name="Check" size={16} color="#007AFF" />
                ) : (
                  <Typography 
                    variant="caption" 
                    weight="bold" 
                    color={isActive ? 'primary' : 'muted'}
                  >
                    {index + 1}
                  </Typography>
                )}
              </View>
              
              <Typography 
                variant="caption" 
                weight={isActive ? 'bold' : 'normal'}
                className={`absolute top-10 w-20 text-center text-[10px] 
                  ${isActive ? 'text-primary' : 'text-slate-500'}`}
                numberOfLines={1}
              >
                {step}
              </Typography>
            </View>

            {/* Connecting Line */}
            {index < steps.length - 1 && (
              <View 
                className={`flex-1 h-0.5 -mx-2 
                ${index < currentStep ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-800'}`}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
}
