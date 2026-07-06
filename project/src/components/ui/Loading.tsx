interface LoadingProps {
  message?: string;
}

export default function Loading({ message = 'Loading...' }: LoadingProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <div className="loading-spinner mb-4"></div>
      <p className="text-netflix-text-secondary text-lg">{message}</p>
    </div>
  );
}
