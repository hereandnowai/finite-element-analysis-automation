
import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadedFile } from '../types';
import { SUPPORTED_FILES } from '../constants';
import { UploadCloud, FileCheck2, AlertTriangle } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: UploadedFile) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError(null);
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
      
      if (!SUPPORTED_FILES.includes(fileExtension)) {
        setError(`Invalid file type. Supported types: ${SUPPORTED_FILES.join(', ')}`);
        return;
      }
      
      const fileData: Omit<UploadedFile, 'preview' | 'base64Data'> = {
        name: file.name,
        size: file.size,
        type: file.type,
      };

      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          onFileSelect({
            ...fileData,
            preview: URL.createObjectURL(file), // This needs to be cleaned up later in App.tsx
            base64Data: reader.result as string,
          });
        };
        reader.readAsDataURL(file);
      } else {
        onFileSelect(fileData);
      }
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive, isDragAccept, isDragReject } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      'application/octet-stream': ['.step', '.stl', '.iges', '.obj'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
    }
  });

  return (
    <div className="w-full max-w-2xl text-center">
      <h2 className="text-3xl font-bold text-primary mb-2">FEA Simulation Pipeline</h2>
      <p className="text-gray-300 mb-8">Upload your CAD model or a reference image to begin.</p>
      
      <div
        {...getRootProps()}
        className={`p-10 border-4 border-dashed rounded-xl cursor-pointer transition-all duration-300
          ${isDragAccept ? 'border-primary bg-primary/10' : ''}
          ${isDragReject ? 'border-red-500 bg-red-500/10' : ''}
          ${!isDragActive ? 'border-secondary-light hover:border-primary/50' : ''}
        `}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center">
          {isDragReject ? (
            <AlertTriangle className="w-20 h-20 text-red-500 mb-4" />
          ) : isDragAccept ? (
            <FileCheck2 className="w-20 h-20 text-primary mb-4" />
          ) : (
            <UploadCloud className="w-20 h-20 text-gray-400 mb-4" />
          )}

          {isDragActive ? (
            <p className="text-xl font-semibold">Drop the file here ...</p>
          ) : (
            <>
              <p className="text-xl font-semibold">Drag & drop a file here, or click to select</p>
              <p className="text-gray-400 mt-2">Supported formats: {SUPPORTED_FILES.join(', ').toUpperCase()}</p>
            </>
          )}
        </div>
      </div>
      {error && (
        <div className="mt-4 p-3 bg-red-500/20 border border-red-500 text-red-300 rounded-lg flex items-center justify-center">
          <AlertTriangle className="w-5 h-5 mr-2" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
