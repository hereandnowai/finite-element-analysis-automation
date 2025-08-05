
import React from 'react';
import { SimulationStep } from '../types';
import { STEPS } from '../constants';
import { UploadCloud, Zap, ToyBrick, BarChart4, FileText } from 'lucide-react';

interface ProgressTrackerProps {
  currentStep: SimulationStep;
}

const ICONS: Record<SimulationStep, React.ReactNode> = {
  'Upload': <UploadCloud className="w-6 h-6" />,
  'Mesh': <ToyBrick className="w-6 h-6" />,
  'Solve': <Zap className="w-6 h-6" />,
  'Post-Process': <BarChart4 className="w-6 h-6" />,
  'Report': <FileText className="w-6 h-6" />,
};

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ currentStep }) => {
  const currentIndex = STEPS.indexOf(currentStep);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {STEPS.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isActive = index === currentIndex;
          
          return (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center text-center">
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300
                    ${isCompleted ? 'bg-primary text-secondary' : ''}
                    ${isActive ? 'bg-primary text-secondary ring-4 ring-primary/50' : ''}
                    ${!isCompleted && !isActive ? 'bg-secondary-light border-2 border-gray-500 text-gray-400' : ''}
                  `}
                >
                  {ICONS[step]}
                </div>
                <p className={`mt-2 text-xs md:text-sm font-semibold ${isActive || isCompleted ? 'text-primary' : 'text-gray-400'}`}>
                  {step}
                </p>
              </div>
              {index < STEPS.length - 1 && (
                <div className={`flex-1 h-1 mx-2 rounded
                  ${isCompleted ? 'bg-primary' : 'bg-secondary-light'}`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressTracker;
