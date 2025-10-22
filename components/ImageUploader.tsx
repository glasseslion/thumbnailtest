import React, { useState, useCallback } from 'react';
import { Spinner } from './Spinner';

interface ImageUploaderProps {
    onImageUpload: (file: File) => void;
    isLoading: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, isLoading }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);

    const handleFile = useCallback((file: File | null) => {
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
            onImageUpload(file);
        }
    }, [onImageUpload]);

    const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };
    
    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-10rem)]">
                 <Spinner />
                 <p className="mt-4 text-lg text-gray-600">画像をアップロードして準備しています...</p>
                 {preview && <img src={preview} alt="upload preview" className="mt-4 rounded-lg shadow-lg max-h-40 opacity-50" />}
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center text-center mt-10 md:mt-20">
            <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">次のヒットのヒントを見つけよう</h2>
                <p className="mt-4 text-lg md:text-xl text-gray-600">
                    YouTubeのサムネイルをアップロードして、その構図、色、スタイルに基づいたAIによるインスピレーションを得ましょう。
                </p>
            </div>
            <label 
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className={`mt-10 w-full max-w-lg p-8 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ease-in-out ${isDragging ? 'border-red-500 bg-red-100 scale-105' : 'border-gray-300 hover:border-red-400 hover:bg-red-50'}`}
            >
                <div className="flex flex-col items-center justify-center space-y-4">
                    <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-4-4V7a4 4 0 014-4h10a4 4 0 014 4v5a4 4 0 01-4 4H7z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 16v-4a4 4 0 00-4-4H8a4 4 0 00-4 4v4m16 0h.01M4 16h.01" /></svg>
                    <p className="text-xl font-semibold text-gray-700">ここにサムネイルをドラッグ＆ドロップ</p>
                    <p className="text-gray-500">または</p>
                    <span className="bg-red-600 text-white font-bold py-2 px-6 rounded-full">
                        ファイルを選択
                    </span>
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </div>
            </label>
        </div>
    );
};