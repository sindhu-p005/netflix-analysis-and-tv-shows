import { useRef } from 'react';
import { Upload, FileText } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  accept?: string;
  loading?: boolean;
}

export default function FileUpload({ onFileSelect, accept = '.csv', loading = false }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.name.endsWith('.csv')) {
      onFileSelect(file);
    }
  };

  return (
    <div
      className="border-2 border-dashed border-netflix-light-gray rounded-xl p-12 text-center hover:border-netflix-red transition-colors duration-300 cursor-pointer"
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
      <div className="flex flex-col items-center">
        {loading ? (
          <div className="loading-spinner mb-4"></div>
        ) : (
          <div className="w-16 h-16 rounded-full bg-netflix-light-gray flex items-center justify-center mb-4">
            <Upload className="w-8 h-8 text-netflix-red" />
          </div>
        )}
        <h3 className="text-xl font-semibold text-white mb-2">
          {loading ? 'Processing...' : 'Upload your dataset'}
        </h3>
        <p className="text-netflix-text-secondary mb-4">
          Drag and drop or click to browse
        </p>
        <div className="flex items-center text-netflix-text-secondary">
          <FileText className="w-4 h-4 mr-2" />
          <span className="text-sm">netflix_titles.csv</span>
        </div>
      </div>
    </div>
  );
}
