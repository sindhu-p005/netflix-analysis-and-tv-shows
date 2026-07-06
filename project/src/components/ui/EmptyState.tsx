import { Upload } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  title: string;
  description: string;
  showUpload?: boolean;
}

export default function EmptyState({ title, description, showUpload = false }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center px-4">
      <div className="w-20 h-20 rounded-full bg-netflix-light-gray flex items-center justify-center mb-6">
        {showUpload && <Upload className="w-10 h-10 text-netflix-text-secondary" />}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-netflix-text-secondary max-w-md mb-6">{description}</p>
      {showUpload && (
        <Link to="/dashboard" className="btn-primary">
          Upload Dataset
        </Link>
      )}
    </div>
  );
}
