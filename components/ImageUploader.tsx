
import React, { useRef } from 'react';
import { UploadIcon, CloseIcon } from './icons';

interface ImageUploaderProps {
  id: string;
  label: string;
  previewUrl: string | null;
  onImageChange: (file: File) => void;
  onImageRemove: () => void;
  children?: React.ReactNode;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ id, label, previewUrl, onImageChange, onImageRemove, children }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onImageChange(event.target.files[0]);
    }
  };

  const handleRemoveClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
      onImageRemove();
      if(inputRef.current) {
          inputRef.current.value = "";
      }
  }

  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
      <div
        onClick={() => inputRef.current?.click()}
        className="relative aspect-square w-full bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center cursor-pointer hover:border-purple-500 transition-colors group"
      >
        <input
          ref={inputRef}
          id={id}
          name={id}
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />
        {previewUrl ? (
          <>
            <img src={previewUrl} alt="Preview" className="object-cover w-full h-full rounded-lg" />
            <button
              onClick={handleRemoveClick}
              className="absolute top-2 right-2 p-1 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-75 transition-opacity opacity-0 group-hover:opacity-100"
              aria-label="Remove image"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </>
        ) : (
          <div className="text-center">
            <UploadIcon />
            <p className="mt-2 text-sm text-gray-400">+ Tải ảnh lên</p>
          </div>
        )}
      </div>
      {children}
    </div>
  );
};

export default ImageUploader;
