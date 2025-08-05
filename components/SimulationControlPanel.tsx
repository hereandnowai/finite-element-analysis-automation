
import React, { useState, useCallback, useEffect } from 'react';
import { UploadedFile, SimulationStep, ModelViewState, Material, SimulationType, AiSuggestion } from '../types';
import { MATERIALS, SIMULATION_TYPES, STEPS, BRAND_INFO } from '../constants';
import { geminiService } from '../services/geminiService';
import { ArrowRight, Download, BrainCircuit, Loader2, RefreshCw, Sparkles, ToyBrick, Zap } from 'lucide-react';

interface SimulationControlPanelProps {
  uploadedFile: UploadedFile;
  currentStep: SimulationStep;
  setCurrentStep: (step: SimulationStep) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  setModelViewState: (state: ModelViewState) => void;
  onReset: () => void;
}

const AiSuggestionCard: React.FC<{ suggestion: AiSuggestion }> = ({ suggestion }) => (
  <div className="mt-4 p-4 bg-secondary rounded-lg border border-primary/30">
    <h4 className="font-semibold text-primary flex items-center">
      <Sparkles className="w-5 h-5 mr-2" />
      {suggestion.title}
    </h4>
    {suggestion.isLoading ? (
      <div className="flex items-center mt-2 text-gray-400">
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
        <span>Generating AI recommendations...</span>
      </div>
    ) : (
      <p className="text-gray-300 mt-2 text-sm whitespace-pre-wrap">{suggestion.content}</p>
    )}
  </div>
);

const SimulationControlPanel: React.FC<SimulationControlPanelProps> = ({
  uploadedFile, currentStep, setCurrentStep, isLoading, setIsLoading, setModelViewState, onReset
}) => {
  const [selectedMaterial, setSelectedMaterial] = useState<Material>(MATERIALS[0]);
  const [simulationType, setSimulationType] = useState<SimulationType>('Static Structural');
  const [meshSuggestion, setMeshSuggestion] = useState<AiSuggestion>({ title: "AI Mesh Suggestion", content: "", isLoading: false });
  const [solverSuggestion, setSolverSuggestion] = useState<AiSuggestion>({ title: "AI Solver Setup Suggestion", content: "", isLoading: false });
  const [resultsAnalysis, setResultsAnalysis] = useState<AiSuggestion>({ title: "AI Results Analysis", content: "", isLoading: false });
  const [imageAnalysis, setImageAnalysis] = useState<AiSuggestion>({ title: "AI Conceptual Analysis", content: "", isLoading: false });
  
  const fetchMeshSuggestion = useCallback(async () => {
    if (!uploadedFile) return;
    setMeshSuggestion(prev => ({ ...prev, isLoading: true }));
    try {
      const suggestion = await geminiService.getMeshSuggestions(uploadedFile.name, simulationType);
      setMeshSuggestion(prev => ({ ...prev, content: suggestion }));
    } catch (error) {
      console.error("Error fetching mesh suggestion:", error);
      setMeshSuggestion(prev => ({ ...prev, content: "Could not fetch AI suggestion." }));
    } finally {
      setMeshSuggestion(prev => ({ ...prev, isLoading: false }));
    }
  }, [uploadedFile, simulationType]);
  
  useEffect(() => {
    if (currentStep === 'Mesh') {
      fetchMeshSuggestion();
    }
  }, [currentStep, fetchMeshSuggestion]);

  const handleImageAnalysis = useCallback(async () => {
    if (!uploadedFile?.base64Data || !uploadedFile.type) return;

    setImageAnalysis(prev => ({ ...prev, isLoading: true, content: "" }));
    try {
        const analysis = await geminiService.analyzeImageForFEA(uploadedFile.base64Data, uploadedFile.type);
        setImageAnalysis(prev => ({ ...prev, content: analysis }));
    } catch (error) {
        console.error("Error analyzing image:", error);
        setImageAnalysis(prev => ({ ...prev, content: "Could not fetch AI analysis." }));
    } finally {
        setImageAnalysis(prev => ({ ...prev, isLoading: false }));
    }
  }, [uploadedFile]);

  const handleAction = async () => {
    setIsLoading(true);
    const currentIndex = STEPS.indexOf(currentStep);
    
    if (currentIndex < STEPS.length -1) {
      const nextStep = STEPS[currentIndex + 1];
      
      // Simulate async process
      await new Promise(res => setTimeout(res, 2000));
      
      if (currentStep === 'Mesh') {
        setModelViewState('meshed');
        setSolverSuggestion(prev => ({...prev, isLoading: true}));
        try {
            const suggestion = await geminiService.getBoundaryConditionSuggestions(uploadedFile.name, simulationType);
            setSolverSuggestion(prev => ({ ...prev, content: suggestion }));
        } catch(e) {
            setSolverSuggestion(prev => ({...prev, content: 'Could not fetch AI suggestion.'}))
        } finally {
            setSolverSuggestion(prev => ({...prev, isLoading: false}));
        }
      }
      if (currentStep === 'Solve') {
        setModelViewState('heatmap');
        setResultsAnalysis(prev => ({...prev, isLoading: true}));
        try {
            const analysis = await geminiService.getResultsAnalysis(uploadedFile.name, simulationType);
            setResultsAnalysis(prev => ({ ...prev, content: analysis }));
        } catch(e) {
            setResultsAnalysis(prev => ({...prev, content: 'Could not fetch AI analysis.'}))
        } finally {
            setResultsAnalysis(prev => ({...prev, isLoading: false}));
        }
      }
      
      setCurrentStep(nextStep);
    }
    
    setIsLoading(false);
  };

  const renderContent = () => {
    switch (currentStep) {
      case 'Mesh':
        return (
          <>
            <h3 className="text-xl font-bold text-primary mb-4">1. Geometry & Material</h3>
            <div>
              <label htmlFor="material" className="block text-sm font-medium text-gray-300 mb-1">Material</label>
              <select id="material" className="w-full bg-secondary border border-gray-600 rounded-md p-2 text-white focus:ring-primary focus:border-primary"
                value={selectedMaterial.name}
                onChange={(e) => setSelectedMaterial(MATERIALS.find(m => m.name === e.target.value) || MATERIALS[0])}
              >
                {MATERIALS.map(m => <option key={m.name}>{m.name}</option>)}
              </select>
            </div>
            <AiSuggestionCard suggestion={meshSuggestion} />
          </>
        );
      case 'Solve':
        return (
          <>
            <h3 className="text-xl font-bold text-primary mb-4">2. Solver Setup</h3>
             <div>
              <label htmlFor="sim-type" className="block text-sm font-medium text-gray-300 mb-1">Simulation Type</label>
              <select id="sim-type" className="w-full bg-secondary border border-gray-600 rounded-md p-2 text-white focus:ring-primary focus:border-primary"
                value={simulationType}
                onChange={(e) => setSimulationType(e.target.value as SimulationType)}
              >
                {SIMULATION_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <AiSuggestionCard suggestion={solverSuggestion} />
          </>
        );
      case 'Post-Process':
        return (
          <>
            <h3 className="text-xl font-bold text-primary mb-4">3. Post-Processing</h3>
            <p className="text-sm text-gray-300 mb-4">Simulation complete. Review the AI-powered analysis of the results below for design improvement insights.</p>
            <AiSuggestionCard suggestion={resultsAnalysis} />
          </>
        );
      case 'Report':
         return (
          <>
            <h3 className="text-xl font-bold text-primary mb-4">4. Final Report</h3>
            <p className="text-sm text-gray-300 mb-4">The simulation and analysis are complete. You can now download the comprehensive report.</p>
            <div className="mt-6 p-4 bg-secondary rounded-lg border border-primary/30 text-center">
              <h4 className="font-semibold text-primary">Report Ready</h4>
              <p className="text-gray-300 mt-2 text-sm">Your detailed FEA report is available for download.</p>
            </div>
          </>
        );
      default: return null;
    }
  };

  const getButtonConfig = () => {
    switch (currentStep) {
      case 'Mesh': return { text: 'Generate Mesh', icon: <ToyBrick className="w-5 h-5 mr-2" /> };
      case 'Solve': return { text: 'Run Simulation', icon: <Zap className="w-5 h-5 mr-2" /> };
      case 'Post-Process': return { text: 'Generate Report', icon: <ArrowRight className="w-5 h-5 mr-2" /> };
      case 'Report': return { text: 'Download Report', icon: <Download className="w-5 h-5 mr-2" /> };
      default: return { text: '', icon: null };
    }
  };

  const { text: buttonText, icon: buttonIcon } = getButtonConfig();
  const isImageFile = uploadedFile.type.startsWith('image/');
  const analysisComplete = isImageFile && imageAnalysis.content && !imageAnalysis.isLoading;

  return (
    <div className="bg-secondary-light rounded-xl p-6 shadow-lg h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold flex items-center">
            <img src={BRAND_INFO.chatbot.avatar} alt="Caramel AI" className="w-8 h-8 rounded-full mr-3 border-2 border-primary" />
            Control Panel
          </h2>
          <button onClick={onReset} className="text-gray-400 hover:text-primary transition-colors p-1" title="Start Over">
              <RefreshCw size={20}/>
          </button>
      </div>

      <div className="flex-grow">
        {isImageFile ? (
             <div className="text-center p-4 bg-secondary rounded-lg h-full flex flex-col justify-center">
                <BrainCircuit className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-primary mb-2">Conceptual Analysis</h3>
                <p className="text-gray-300 mb-4">
                    While FEA requires a 3D model, our AI can analyze this image to suggest a potential simulation scenario.
                </p>
                
                {(imageAnalysis.content || imageAnalysis.isLoading) && (
                    <div className="text-left">
                        <AiSuggestionCard suggestion={imageAnalysis} />
                    </div>
                )}
            </div>
        ) : (
          renderContent()
        )}
      </div>

      <div className="mt-6">
         {isImageFile ? (
            analysisComplete ? (
                <button onClick={onReset} className="w-full bg-primary text-secondary font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-all duration-300 hover:bg-yellow-300">
                    <RefreshCw size={20} className="mr-2" />
                    Start Over with a New File
                </button>
            ) : (
                <button onClick={handleImageAnalysis} disabled={imageAnalysis.isLoading} className="w-full bg-primary text-secondary font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-all duration-300 hover:bg-yellow-300 disabled:bg-gray-500 disabled:cursor-not-allowed">
                     {imageAnalysis.isLoading ? (
                        <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            <span>Analyzing...</span>
                        </>
                     ) : (
                        <>
                            <Sparkles size={20} className="mr-2" />
                            <span>Analyze Image with AI</span>
                        </>
                     )}
                </button>
            )
         ) : currentStep !== 'Upload' && (
           <button 
            onClick={currentStep === 'Report' ? () => alert('Downloading report...') : handleAction}
            disabled={isLoading}
            className="w-full bg-primary text-secondary font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-all duration-300 hover:bg-yellow-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : buttonIcon}
            <span>{isLoading ? `Processing ${currentStep}...` : buttonText}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default SimulationControlPanel;
