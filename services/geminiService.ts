import { GoogleGenAI } from "@google/genai";
import type { Thumbnail } from '../types';

const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result.split(',')[1]);
            } else {
                resolve('');
            }
        };
        reader.readAsDataURL(file);
    });

    return {
        inlineData: {
            data: await base64EncodedDataPromise,
            mimeType: file.type,
        },
    };
};

const PROMPT = `あなたはYouTubeのエキスパートです。提供されたサムネイル画像を分析し、その構図、色使い、テキストスタイル、全体の雰囲気に基づいて、視覚的に類似した**実在する**YouTube動画を12件検索してください。各動画について、動画の完全なURL (youtubeUrl)、動画タイトル (title)、チャンネル名 (channelName) を特定してください。URLは必ず \`https://www.youtube.com/watch?v=\` または \`https://youtu.be/\` から始まる形式にしてください（プレイリストやチャンネルURLは不可）。ショート動画の場合は通常のwatch形式またはyoutu.be形式に変換して返してください。レスポンスは、マークダウンや説明文を含まず、以下の形式のJSON配列のみを返してください:\n[{"youtubeUrl": "https://www.youtube.com/watch?v=ABCDE12345F", "title": "string", "channelName": "string"}]`;

const extractVideoId = (url: string): string | null => {
    if (!url) return null;
    try {
        const urlObj = new URL(url);
        const host = urlObj.hostname.replace(/^www\./, '');

        const isValidId = (id: string | null | undefined): id is string => !!id && /^[A-Za-z0-9_-]{11}$/.test(id);

        if (host === 'youtube.com' || host === 'm.youtube.com') {
            // 標準watch形式
            const v = urlObj.searchParams.get('v');
            if (isValidId(v)) return v;
            // shorts形式 /shorts/{id}
            if (urlObj.pathname.startsWith('/shorts/')) {
                const seg = urlObj.pathname.split('/')[2];
                if (isValidId(seg)) return seg;
            }
            // embed形式 /embed/{id}
            if (urlObj.pathname.startsWith('/embed/')) {
                const seg = urlObj.pathname.split('/')[2];
                if (isValidId(seg)) return seg;
            }
            return null;
        }
        if (host === 'youtu.be') {
            const seg = urlObj.pathname.slice(1);
            return isValidId(seg) ? seg : null;
        }
        return null;
    } catch (e) {
        console.error("Invalid URL:", url, e);
        return null;
    }
};


export const findSimilarThumbnails = async (imageFile: File): Promise<Thumbnail[]> => {
    if (!import.meta.env.VITE_API_KEY || import.meta.env.VITE_API_KEY === 'your_api_key_here') {
        throw new Error("Google Gemini APIキーが設定されていません。プロジェクトルートに.env.localファイルを作成し、VITE_API_KEY=your_actual_api_keyを設定してください。APIキーは https://aistudio.google.com/app/apikey で取得できます。");
    }
    const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });

    const imagePart = await fileToGenerativePart(imageFile);

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: {
                parts: [
                    imagePart,
                    { text: PROMPT }
                ]
            },
            config: {
                tools: [{ googleSearch: {} }],
            },
        });
        
        let jsonText = response.text.trim();
        // モデルがJSONをマークダウンでラップする場合に備えてクリーンアップ
        if (jsonText.startsWith("```json")) {
            jsonText = jsonText.substring(7, jsonText.length - 3).trim();
        } else if (jsonText.startsWith("```")) {
            jsonText = jsonText.substring(3, jsonText.length - 3).trim();
        }

        const parsedData = JSON.parse(jsonText);
        
        if (parsedData && Array.isArray(parsedData)) {
             const validThumbnails = parsedData
                .map((item: any) => {
                    if (!item.youtubeUrl || !item.title || !item.channelName) {
                        return null;
                    }
                    const videoId = extractVideoId(item.youtubeUrl);
                    if (!videoId) {
                        console.warn('有効なVideo IDを抽出できませんでした:', item.youtubeUrl);
                        return null;
                    }
                    return {
                        videoId: videoId,
                        title: item.title,
                        channelName: item.channelName,
                        imageUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
                    };
                })
                .filter((item): item is Thumbnail => item !== null);

            if (validThumbnails.length === 0) {
                throw new Error("AIは類似の動画を見つけられましたが、有効なYouTubeリンクを特定できませんでした。別の画像を試してください。");
            }

            return validThumbnails;
        } else {
             throw new Error("APIから無効なデータ構造を受信しました。");
        }

    } catch (error) {
        console.error("Gemini APIの呼び出し中にエラー発生:", error);
        if (error instanceof SyntaxError) {
             throw new Error("AIからの応答の解析に失敗しました。予期しない形式の可能性があります。");
        }
        if (error instanceof Error) {
            throw error;
        }
        throw new Error("AIからのサムネイルアイデアの取得に失敗しました。もう一度お試しください。");
    }
};
