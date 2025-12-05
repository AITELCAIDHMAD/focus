import { CloseOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import SettingPage from '../react-page/SettingPage';
import TodoList from './tabs/TodoList';
import WhiteBoard from './tabs/WhiteBoard';

const BANNER_DISMISSED_KEY = 'focus-bookmark-banner-dismissed';
const ACTIVE_TAB_KEY = 'focus-active-tab';

type TabType = 'todo' | 'whiteboard' | 'settings';

export default function ThemePage() {
    const [activeTab, setActiveTab] = useState<TabType>('todo');
    const [showBanner, setShowBanner] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        // Check if banner was dismissed
        const bannerDismissed = localStorage.getItem(BANNER_DISMISSED_KEY);
        if (!bannerDismissed) {
            setShowBanner(true);
        }

        // Load active tab
        const storedTab = localStorage.getItem(ACTIVE_TAB_KEY);
        if (storedTab === 'todo' || storedTab === 'whiteboard' || storedTab === 'settings') {
            setActiveTab(storedTab);
        }
    }, []);

    // Save active tab to localStorage
    useEffect(() => {
        localStorage.setItem(ACTIVE_TAB_KEY, activeTab);
    }, [activeTab]);

    const dismissBanner = () => {
        setShowBanner(false);
        localStorage.setItem(BANNER_DISMISSED_KEY, 'true');
    };

    const openBookmarksSettings = () => {
        chrome.tabs.create({ url: 'chrome://settings/?search=show+bookmarks+bar' });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
            {showBanner && (
                <div className="fixed top-0 left-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-4 shadow-lg z-50">
                    <div className="max-w-full mx-auto flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 flex-1">
                            <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <p className="text-sm md:text-base">
                                <strong>Tip:</strong> Enable the bookmarks bar for quick access to your favorite sites while staying focused.
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={openBookmarksSettings}
                                className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-all whitespace-nowrap"
                            >
                                Enable Now
                            </button>
                            <button
                                onClick={dismissBanner}
                                className="p-2 hover:bg-white/20 rounded-lg transition-all"
                                aria-label="Dismiss"
                            >
                                <CloseOutlined className="text-lg" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className={`w-full ${showBanner ? 'mt-20' : ''}`}>
                <div className="mb-8 text-center">
                    <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">
                        Focus
                    </h1>
                    <p className="text-purple-200 text-lg">Focus on your goals</p>
                </div>

                {/* Tab Navigation */}
                <div className="mb-8 flex justify-center">
                    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-1 border border-white/20 inline-flex gap-1">
                        <button
                            onClick={() => setActiveTab('todo')}
                            className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeTab === 'todo'
                                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                                : 'text-purple-200 hover:text-white hover:bg-white/10'
                                }`}
                        >
                            TODO List
                        </button>
                        <button
                            onClick={() => setActiveTab('whiteboard')}
                            className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeTab === 'whiteboard'
                                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                                : 'text-purple-200 hover:text-white hover:bg-white/10'
                                }`}
                        >
                            White Board
                        </button>
                        <button
                            onClick={() => setActiveTab('settings')}
                            className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeTab === 'settings'
                                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                                : 'text-purple-200 hover:text-white hover:bg-white/10'
                                }`}
                        >
                            Settings
                        </button>
                    </div>
                </div>

                {/* TODO List Tab */}
                {activeTab === 'todo' && (
                    <TodoList />
                )}

                {/* White Board Tab */}
                {activeTab === 'whiteboard' && (
                    <WhiteBoard />
                )}

                {/* Settings Tab */}
                {activeTab === 'settings' && (
                    <SettingPage />
                )}
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(168, 85, 247, 0.5);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(168, 85, 247, 0.7);
                }
            `}</style>
        </div>
    );
}