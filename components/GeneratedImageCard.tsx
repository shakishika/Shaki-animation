
import React from 'react';
import { ViewIcon, DownloadIcon } from './icons';

interface GeneratedImageCardProps {
  src: string;
  onPreview: () => void;
  onDownload: () => void;
}

const GeneratedImageCard: React.FC<GeneratedImageCardProps> = ({ src, onPreview, onDownload }) => {
  return (
    <div className="relative aspect-square group overflow-hidden rounded-lg shadow-lg">
      <img src={src} alt="Generated character" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center gap-4">
        <button
          onClick={onPreview}
          className="p-3 bg-white/20 rounded-full text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/30"
          aria-label="Preview image"
        >
          <ViewIcon className="w-6 h-6" />
        </button>
        <button
          onClick={onDownload}
          className="p-3 bg-white/20 rounded-full text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/30"
          aria-label="Download image"
        >
          <DownloadIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default GeneratedImageCard;
