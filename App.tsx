
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FileUpload from './components/FileUpload';
import ModelViewer from './components/ModelViewer';
import SimulationControlPanel from './components/SimulationControlPanel';
import ProgressTracker from './components/ProgressTracker';
import { UploadedFile, SimulationStep, ModelViewState } from './types';
import { STEPS } from './constants';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<SimulationStep>(STEPS[0]);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [modelViewState, setModelViewState] = useState<ModelViewState>('default');

  useEffect(() => {
    // Clean up the object URL to avoid memory leaks
    return () => {
      if (uploadedFile?.preview) {
        URL.revokeObjectURL(uploadedFile.preview);
      }
    };
  }, [uploadedFile]);

  const handleFileSelect = (file: UploadedFile) => {
    setUploadedFile(file);
    if (!file.type.startsWith('image/')) {
       setCurrentStep(STEPS[1]); // Move to Mesh step for CAD files
    }
    setModelViewState('default');
  };
  
  const handleReset = () => {
    setUploadedFile(null);
    setCurrentStep(STEPS[0]);
    setModelViewState('default');
  };

  const isImageFile = uploadedFile?.type.startsWith('image/');

  return (
    <div className="min-h-screen bg-secondary flex flex-col font-sans text-white">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col">
        {uploadedFile ? (
          <>
            {!isImageFile && <ProgressTracker currentStep={currentStep} />}
            <div className={`flex-grow mt-8 grid grid-cols-1 lg:grid-cols-5 gap-8 ${isImageFile ? 'items-start' : ''}`}>
              <div className="lg:col-span-3">
                <ModelViewer file={uploadedFile} viewState={modelViewState} />
              </div>
              <div className="lg:col-span-2">
                <SimulationControlPanel
                  uploadedFile={uploadedFile}
                  currentStep={currentStep}
                  setCurrentStep={setCurrentStep}
                  setIsLoading={setIsLoading}
                  isLoading={isLoading}
                  setModelViewState={setModelViewState}
                  onReset={handleReset}
                />
              </div>
            </div>
          </>
        ) : (
          <div className="flex-grow flex items-center justify-center">
            <FileUpload onFileSelect={handleFileSelect} />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
