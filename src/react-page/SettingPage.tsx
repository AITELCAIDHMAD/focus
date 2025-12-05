import React, { useEffect, useState } from 'react';

interface BlockSettings {
    porn: boolean;
    social: boolean;
    gaming: boolean;
    video: boolean;
    news: boolean;
}

const SettingsPage: React.FC = () => {
    const [settings, setSettings] = useState<BlockSettings>({
        porn: true,
        social: true,
        gaming: true,
        video: false,
        news: false
    });
    const [exceptions, setExceptions] = useState<string[]>([]);
    const [domainInput, setDomainInput] = useState('');

    // Load settings from storage
    useEffect(() => {
        const loadSettings = async () => {
            const result = await chrome.storage.sync.get(['blockSettings', 'exceptions']);
            const loadedSettings = result.blockSettings || {
                porn: true,
                social: true,
                gaming: true,
                video: false,
                news: false
            };
            const loadedExceptions = result.exceptions || [];

            setSettings(loadedSettings as BlockSettings);
            setExceptions(loadedExceptions as string[]);
        };

        loadSettings();
    }, []);

    // Save settings to storage
    const saveSettings = async (newSettings: BlockSettings) => {
        await chrome.storage.sync.set({ blockSettings: newSettings });
    };

    // Handle toggle change
    const handleToggle = (category: keyof BlockSettings) => {
        const newSettings = {
            ...settings,
            [category]: !settings[category]
        };
        setSettings(newSettings);
        saveSettings(newSettings);
    };

    // Add domain exception
    const addDomain = async () => {
        const domain = domainInput.trim().toLowerCase();

        if (!domain) return;

        // Basic domain validation
        const domainRegex = /^[a-z0-9]+([\-\.]{1}[a-z0-9]+)*\.[a-z]{2,}$/;
        if (!domainRegex.test(domain)) {
            alert('Please enter a valid domain (e.g., example.com)');
            return;
        }

        if (exceptions.includes(domain)) {
            alert('This domain is already in the exception list');
            return;
        }

        const newExceptions = [...exceptions, domain];
        setExceptions(newExceptions);
        await chrome.storage.sync.set({ exceptions: newExceptions });
        setDomainInput('');
    };

    // Remove domain exception
    const removeDomain = async (index: number) => {
        const newExceptions = exceptions.filter((_, i) => i !== index);
        setExceptions(newExceptions);
        await chrome.storage.sync.set({ exceptions: newExceptions });
    };

    // Handle Enter key in input
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            addDomain();
        }
    };

    // Open bookmarks bar settings
    const openBookmarksSettings = () => {
        chrome.tabs.create({ url: 'chrome://settings/?search=show+bookmarks+bar' });
    };

    const goToExtension = () => {
        const extensionId = chrome.runtime.id;
        chrome.tabs.create({ url: `chrome://extensions/?id=${extensionId}` });
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto py-8 px-4">


                {/* Bookmarks Bar Setting */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Browser Settings</h2>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                        <div>
                            <h3 className="font-medium text-gray-900">Show Bookmarks Bar</h3>
                            <p className="text-sm text-gray-600">Always display the bookmarks bar at the top of your browser</p>
                        </div>
                        <button
                            onClick={openBookmarksSettings}
                            className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        >
                            Configure
                        </button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                        <div>
                            <h3 className="font-medium text-gray-900">Enable TODO List & White Board</h3>
                            <p className="text-sm text-gray-600"> You need to disable and enable the extension, and click Keep it button to enable the TODO List & White Board</p>
                        </div>
                        <button
                            onClick={goToExtension}
                            className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        >
                            Configure
                        </button>
                    </div>
                </div>

                {/* Category Toggles */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Block Categories</h2>
                    <div className="space-y-4">
                        {/* Porn Websites */}
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                            <div>
                                <h3 className="font-medium text-gray-900">Porn Websites</h3>
                                <p className="text-sm text-gray-600">Block adult content websites</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={settings.porn}
                                    onChange={() => handleToggle('porn')}
                                />
                                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                        </div>

                        {/* Social Media */}
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                            <div>
                                <h3 className="font-medium text-gray-900">Social Media</h3>
                                <p className="text-sm text-gray-600">Block Facebook, Twitter, Instagram, TikTok, etc.</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={settings.social}
                                    onChange={() => handleToggle('social')}
                                />
                                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                        </div>

                        {/* Gaming */}
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                            <div>
                                <h3 className="font-medium text-gray-900">Gaming Websites</h3>
                                <p className="text-sm text-gray-600">Block online gaming and streaming platforms</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={settings.gaming}
                                    onChange={() => handleToggle('gaming')}
                                />
                                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                        </div>

                        {/* Video Streaming */}
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                            <div>
                                <h3 className="font-medium text-gray-900">Video Streaming</h3>
                                <p className="text-sm text-gray-600">Block YouTube, Netflix, Twitch, etc.</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={settings.video}
                                    onChange={() => handleToggle('video')}
                                />
                                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                        </div>

                        {/* News & Media */}
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                            <div>
                                <h3 className="font-medium text-gray-900">News & Media</h3>
                                <p className="text-sm text-gray-600">Block news websites and media outlets</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={settings.news}
                                    onChange={() => handleToggle('news')}
                                />
                                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Domain Exceptions */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Domain Exceptions</h2>
                    <p className="text-gray-600 mb-4">
                        Add domains that should never be blocked, even if they match a category above.
                    </p>

                    {/* Add Domain Form */}
                    <div className="flex gap-2 mb-4">
                        <input
                            type="text"
                            placeholder="example.com"
                            value={domainInput}
                            onChange={(e) => setDomainInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <button
                            onClick={addDomain}
                            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        >
                            Add
                        </button>
                    </div>

                    {/* Exception List */}
                    <div className="space-y-2">
                        {exceptions.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">
                                No exceptions added yet. Add domains above to whitelist them.
                            </div>
                        ) : (
                            exceptions.map((domain, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <span className="text-gray-900 font-medium">{domain}</span>
                                    <button
                                        onClick={() => removeDomain(index)}
                                        className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded transition"
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;