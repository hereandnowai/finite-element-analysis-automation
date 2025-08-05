import React from 'react';
import { UploadedFile, ModelViewState } from '../types';
import { Box, Grid, Thermometer } from 'lucide-react';

interface ModelViewerProps {
  file: UploadedFile;
  viewState: ModelViewState;
}

const ViewerStateContent: React.FC<{ viewState: ModelViewState }> = ({ viewState }) => {
  switch (viewState) {
    case 'meshed':
      return (
        <div className="text-center">
          <Grid className="w-24 h-24 text-primary mx-auto" />
          <p className="mt-4 text-lg font-semibold">Meshed Model</p>
          <p className="text-sm text-gray-400">Optimized tetrahedral mesh generated.</p>
        </div>
      );
    case 'heatmap':
      return (
        <div className="text-center">
          <Thermometer className="w-24 h-24 text-red-400 mx-auto" />
          <p className="mt-4 text-lg font-semibold">Stress Results</p>
          <p className="text-sm text-gray-400">Von Mises stress distribution.</p>
        </div>
      );
    case 'default':
    default:
      return (
        <div className="text-center">
          <Box className="w-24 h-24 text-primary mx-auto" />
          <p className="mt-4 text-lg font-semibold">CAD Geometry</p>
          <p className="text-sm text-gray-400">Ready for processing.</p>
        </div>
      );
  }
};


const ModelViewer: React.FC<ModelViewerProps> = ({ file, viewState }) => {
  const isImage = file.type.startsWith('image/') && file.preview;

  return (
    <div className="h-full min-h-[400px] lg:min-h-0 flex flex-col bg-secondary-light rounded-xl p-4 shadow-lg">
      <div className="flex-grow flex items-center justify-center border-2 border-dashed border-gray-600 rounded-lg bg-secondary overflow-hidden">
        {isImage ? (
          <img src={file.preview} alt={file.name} className="max-w-full max-h-full object-contain" />
        ) : (
          <ViewerStateContent viewState={viewState} />
        )}
      </div>
      <div className="mt-4 text-sm">
        <p className="font-bold text-primary">{file.name}</p>
        <p className="text-gray-400">Size: {(file.size / 1024 / 1024).toFixed(2)} MB</p>
      </div>
    </div>
  );
};

export default ModelViewer;
