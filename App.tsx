import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ThumbnailGrid } from './components/ThumbnailGrid';
import { ThumbnailModal } from './components/ThumbnailModal';
import { Spinner } from './components/Spinner';
import { findSimilarThumbnails } from './services/geminiService';
import type { Thumbnail } from './types';

const App: React.FC = () => {
    const [thumbnails, setThumbnails] = useState<Thumbnail[]>([]);
    const [selectedThumbnail, setSelectedThumbnail] = useState<Thumbnail | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [showUploader, setShowUploader] = useState<boolean>(true);
    const [lastUploadedFile, setLastUploadedFile] = useState<File | null>(null);

    const handleSearch = useCallback(async (file: File) => {
        setIsLoading(true);
        setError(null);
        setShowUploader(false);
        setLastUploadedFile(file);

        try {
            const results = await findSimilarThumbnails(file);
            // 検証用に表示数を3件に制限
            setThumbnails(results.slice(0, 3));
        } catch (err) {
            setError(err instanceof Error ? err.message : '不明なエラーが発生しました。');
            setShowUploader(true); // エラー時にアップローダーを再表示
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleLoadMore = useCallback(async () => {
        if (!lastUploadedFile) return;

        setIsLoading(true);
        setError(null);
        try {
            const newResults = await findSimilarThumbnails(lastUploadedFile);
            setThumbnails(prev => [...prev, ...newResults]);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'サムネイルの追加読み込みに失敗しました。');
        } finally {
            setIsLoading(false);
        }
    }, [lastUploadedFile]);
    
    const handleNewSearch = () => {
        setShowUploader(true);
        setThumbnails([]);
        setError(null);
        setLastUploadedFile(null);
    }

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
            <Header onNewSearch={handleNewSearch} showNewSearchButton={!showUploader}/>
            <main className="container mx-auto px-4 py-8">
                {showUploader ? (
                    <ImageUploader onImageUpload={handleSearch} isLoading={isLoading} />
                ) : (
                    <>
                        {isLoading && thumbnails.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-64">
                                <Spinner />
                                <p className="mt-4 text-lg text-gray-600">画像を分析し、インスピレーションを探しています...</p>
                            </div>
                        )}
                        {error && (
                            <div className="text-center p-8 bg-red-100 border border-red-400 rounded-lg">
                                <h3 className="text-xl font-bold text-red-800">エラーが発生しました</h3>
                                <p className="text-red-700 mt-2">{error}</p>
                            </div>
                        )}
                        {thumbnails.length > 0 && (
                            <>
                                <ThumbnailGrid thumbnails={thumbnails} onThumbnailClick={setSelectedThumbnail} />
                                <div className="text-center mt-12">
                                    <button 
                                        onClick={handleLoadMore}
                                        disabled={isLoading}
                                        className="bg-red-600 hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-full transition-colors duration-300 flex items-center justify-center mx-auto"
                                    >
                                        {isLoading ? <Spinner small /> : 'もっとアイデアを見る'}
                                    </button>
                                </div>
                            </>
                        )}
                    </>
                )}
            </main>
            {selectedThumbnail && (
                <ThumbnailModal 
                    thumbnail={selectedThumbnail} 
                    onClose={() => setSelectedThumbnail(null)} 
                />
            )}
        </div>
    );
};

export default App;