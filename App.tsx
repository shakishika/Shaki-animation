
import React, { useState, useCallback } from 'react';
import { CharacterSlot, BackgroundSlot } from './types';
import ImageUploader from './components/ImageUploader';
import GeneratedImageCard from './components/GeneratedImageCard';
import Modal from './components/Modal';
import { Spinner } from './components/icons';
import { generateImages } from './services/geminiService';

const initialCharacters: CharacterSlot[] = [
  { id: 1, file: null, previewUrl: null, isSelected: false },
  { id: 2, file: null, previewUrl: null, isSelected: false },
  { id: 3, file: null, previewUrl: null, isSelected: false },
  { id: 4, file: null, previewUrl: null, isSelected: false },
];

const App: React.FC = () => {
  const [characters, setCharacters] = useState<CharacterSlot[]>(initialCharacters);
  const [background, setBackground] = useState<BackgroundSlot>({ file: null, previewUrl: null, use: false });
  const [prompt, setPrompt] = useState<string>('');
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleCharacterImageChange = (id: number, file: File) => {
    const newCharacters = characters.map((char) =>
      char.id === id
        ? { ...char, file, previewUrl: URL.createObjectURL(file), isSelected: true }
        : char
    );
    setCharacters(newCharacters);
  };

  const handleCharacterImageRemove = (id: number) => {
    const charToRemove = characters.find(c => c.id === id);
    if(charToRemove?.previewUrl) {
        URL.revokeObjectURL(charToRemove.previewUrl);
    }
    const newCharacters = characters.map((char) =>
      char.id === id
        ? { ...char, file: null, previewUrl: null, isSelected: false }
        : char
    );
    setCharacters(newCharacters);
  };

  const handleCharacterSelect = (id: number) => {
    const newCharacters = characters.map((char) =>
      char.id === id ? { ...char, isSelected: !char.isSelected } : char
    );
    setCharacters(newCharacters);
  };

  const handleBackgroundImageChange = (file: File) => {
    setBackground({ ...background, file, previewUrl: URL.createObjectURL(file), use: true });
  };
  
  const handleBackgroundImageRemove = () => {
    if(background.previewUrl) {
      URL.revokeObjectURL(background.previewUrl);
    }
    setBackground({ file: null, previewUrl: null, use: false });
  };

  const handleUseBackgroundToggle = () => {
    setBackground({ ...background, use: !background.use });
  };

  const handleGenerateClick = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);
    try {
      const images = await generateImages(prompt, characters, background);
      setGeneratedImages(images);
    } catch (e: any) {
      setError(e.message || "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [prompt, characters, background]);

  const handleDownload = (src: string, index: number) => {
    const link = document.createElement('a');
    link.href = src;
    link.download = `shaki-animation-${Date.now()}-${index + 1}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row font-sans">
      <header className="lg:hidden p-4 bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-center">Shaki Animation</h1>
      </header>

      {/* Left Panel */}
      <aside className="w-full lg:w-[400px] xl:w-[450px] bg-gray-800/50 p-6 space-y-6 overflow-y-auto shrink-0">
        <div className="hidden lg:block">
            <h1 className="text-3xl font-bold">Shaki Animation</h1>
            <p className="text-gray-400 mt-1">Tạo ảnh đồng nhất nhân vật hoạt hình</p>
        </div>

        {/* Character References */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Ảnh nhân vật tham chiếu</h2>
          <div className="grid grid-cols-2 gap-4">
            {characters.map((char) => (
              <ImageUploader
                key={char.id}
                id={`character-${char.id}`}
                label={`Nhân vật ${char.id}`}
                previewUrl={char.previewUrl}
                onImageChange={(file) => handleCharacterImageChange(char.id, file)}
                onImageRemove={() => handleCharacterImageRemove(char.id)}
              >
                {char.file && (
                   <div className="mt-2 flex items-center">
                     <input
                       type="checkbox"
                       id={`select-char-${char.id}`}
                       checked={char.isSelected}
                       onChange={() => handleCharacterSelect(char.id)}
                       className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                     />
                     <label htmlFor={`select-char-${char.id}`} className="ml-2 block text-sm text-gray-300">
                       Chọn nhân vật
                     </label>
                   </div>
                )}
              </ImageUploader>
            ))}
          </div>
        </section>

        {/* Background Reference */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Bối cảnh tham chiếu</h2>
          <ImageUploader
            id="background"
            label="Ảnh nền"
            previewUrl={background.previewUrl}
            onImageChange={handleBackgroundImageChange}
            onImageRemove={handleBackgroundImageRemove}
          >
             {background.file && (
               <div className="mt-2 flex items-center">
                 <input
                   type="checkbox"
                   id="use-background"
                   checked={background.use}
                   onChange={handleUseBackgroundToggle}
                   className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                 />
                 <label htmlFor="use-background" className="ml-2 block text-sm text-gray-300">
                   Sử dụng bối cảnh này
                 </label>
               </div>
            )}
          </ImageUploader>
        </section>

        {/* Prompt */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Câu lệnh</h2>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Mô tả hành động, bố cục, cảm xúc của nhân vật..."
            className="w-full h-32 p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500 transition"
          />
        </section>

        {/* Action Button */}
        <button
          onClick={handleGenerateClick}
          disabled={isLoading || characters.filter(c => c.isSelected).length === 0}
          className="w-full bg-purple-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? <Spinner /> : 'Tạo ảnh'}
        </button>
      </aside>

      {/* Right Panel */}
      <main className="flex-1 p-6 lg:p-10 bg-gray-900 flex items-center justify-center">
        {isLoading && (
          <div className="text-center">
            <Spinner />
            <p className="mt-4 text-lg">Đang tạo ảnh, vui lòng chờ...</p>
          </div>
        )}
        {error && <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>}
        {!isLoading && !error && generatedImages.length > 0 && (
          <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 gap-6">
            {generatedImages.map((src, index) => (
              <GeneratedImageCard
                key={index}
                src={src}
                onPreview={() => setPreviewImage(src)}
                onDownload={() => handleDownload(src, index)}
              />
            ))}
          </div>
        )}
        {!isLoading && !error && generatedImages.length === 0 && (
           <div className="text-center text-gray-500">
             <h2 className="text-2xl font-semibold">Kết quả sẽ hiển thị ở đây</h2>
             <p className="mt-2">Hãy bắt đầu bằng cách tải lên ảnh tham chiếu và viết câu lệnh.</p>
           </div>
        )}
      </main>

      <Modal isOpen={!!previewImage} onClose={() => setPreviewImage(null)}>
        {previewImage && <img src={previewImage} alt="Preview" className="max-w-full max-h-full rounded-md" />}
      </Modal>
    </div>
  );
};

export default App;
