
'use client';

import { cn } from '@/lib/utils';
import {
  User,
  Briefcase,
  File,
  FileText,
  CheckCircle,
  Icon,
  MapPin,
  Wallet,
} from 'lucide-react';

const iconMap: { [key: string]: React.ElementType } = {
  user: User,
  briefcase: Briefcase,
  file: File,
  'file-text': FileText,
  'check-circle': CheckCircle,
  'map-pin': MapPin,
  wallet: Wallet,
};

interface StepperProps {
  steps: { title: string; icon: string }[];
  currentStep: number;
}

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="flex items-center justify-center p-4 rounded-lg bg-gray-50">
      {steps.map((step, index) => {
        const Icon = iconMap[step.icon];
        const isActive = index === currentStep;
        const isCompleted = index < currentStep;

        return (
          <div key={step.title} className="flex items-center">
            <div className="flex flex-col items-center text-center w-24">
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center transition-colors',
                  isActive
                    ? 'bg-green-500 text-white'
                    : isCompleted
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-500'
                )}
              >
                {Icon && <Icon className="h-5 w-5" />}
              </div>
              <p
                className={cn(
                  'text-xs mt-2',
                  isActive ? 'font-semibold text-primary' : 'text-muted-foreground'
                )}
              >
                {step.title}
              </p>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  'w-12 h-0.5 mx-4',
                  isCompleted ? 'bg-green-500' : 'bg-gray-200'
                )}
              ></div>
            )}
          </div>
        );
      })}
    </div>
  );
}
