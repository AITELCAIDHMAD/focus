import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';

interface Sticker {
    id: number;
    text: string;
    x: number;
    y: number;
    color: string;
}

const STICKER_COLORS = [
    'bg-yellow-200',
    'bg-pink-200',
    'bg-blue-200',
    'bg-green-200',
    'bg-purple-200',
    'bg-orange-200',
];

const STORAGE_KEY = 'focus-whiteboard-stickers';

export default function WhiteBoard() {
    const [stickers, setStickers] = useState<Sticker[]>([]);
    const [draggedSticker, setDraggedSticker] = useState<number | null>(null);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

    // Load stickers from localStorage
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                setStickers(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to load stickers:', e);
            }
        }
    }, []);

    // Save stickers to localStorage
    useEffect(() => {
        if (stickers.length > 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(stickers));
        }
    }, [stickers]);

    const addSticker = () => {
        const newSticker: Sticker = {
            id: Date.now(),
            text: 'Double click to edit...',
            x: Math.random() * 60 + 10, // Random position between 10-70%
            y: Math.random() * 60 + 10,
            color: STICKER_COLORS[Math.floor(Math.random() * STICKER_COLORS.length)],
        };
        setStickers([...stickers, newSticker]);
    };

    const deleteSticker = (id: number) => {
        setStickers(stickers.filter(s => s.id !== id));
    };

    const updateStickerText = (id: number, text: string) => {
        setStickers(stickers.map(s => s.id === id ? { ...s, text } : s));
    };

    const handleMouseDown = (e: React.MouseEvent, sticker: Sticker) => {
        if ((e.target as HTMLElement).tagName === 'TEXTAREA') return;

        const rect = e.currentTarget.getBoundingClientRect();
        setDragOffset({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
        setDraggedSticker(sticker.id);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (draggedSticker === null) return;

        const container = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - container.left - dragOffset.x) / container.width) * 100;
        const y = ((e.clientY - container.top - dragOffset.y) / container.height) * 100;

        setStickers(stickers.map(s =>
            s.id === draggedSticker
                ? { ...s, x: Math.max(0, Math.min(95, x)), y: Math.max(0, Math.min(95, y)) }
                : s
        ));
    };

    const handleMouseUp = () => {
        setDraggedSticker(null);
    };

    return (
        <div className="px-4">
            <div className="relative mb-6 flex justify-center">
                <button
                    onClick={addSticker}
                    className="absolute top-10 z-10 right-4 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-none rounded-xl cursor-pointer font-semibold hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
                >
                    <PlusOutlined className="text-lg" />
                    Add Sticker
                </button>
            </div>

            <div
                className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl relative overflow-hidden"
                style={{ height: '80vh', minHeight: '700px' }}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            >
                {stickers.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                            <h3 className="text-2xl font-bold text-white mb-2">Your Whiteboard</h3>
                            <p className="text-purple-200">Click "Add Sticker" to get started</p>
                        </div>
                    </div>
                )}

                {stickers.map(sticker => (
                    <div
                        key={sticker.id}
                        className={`absolute ${sticker.color} p-4 rounded-lg shadow-lg cursor-move group`}
                        style={{
                            left: `${sticker.x}%`,
                            top: `${sticker.y}%`,
                            width: '200px',
                            minHeight: '150px',
                        }}
                        onMouseDown={(e) => handleMouseDown(e, sticker)}
                    >
                        <button
                            onClick={() => deleteSticker(sticker.id)}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-red-600"
                        >
                            <DeleteOutlined className="text-xs" />
                        </button>
                        <textarea
                            value={sticker.text}
                            onChange={(e) => updateStickerText(sticker.id, e.target.value)}
                            className="w-full h-full bg-transparent border-none outline-none resize-none text-slate-800 font-handwriting text-base"
                            style={{ minHeight: '120px' }}
                            placeholder="Write something..."
                        />
                    </div>
                ))}
            </div>

            <style>{`
                .font-handwriting {
                    font-family: 'Comic Sans MS', 'Marker Felt', cursive;
                }
            `}</style>
        </div>
    );
}