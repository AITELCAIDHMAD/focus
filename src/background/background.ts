// Load blocked sites
interface BlockedSitesData {
    adult: string[];
    social_media: string[];
    entertainment: string[];
    news: string[];
}

let blockedSites: any = [];

// Load from storage first, then fetch and save
chrome.storage.local.get(['blockedSites'], (result) => {
    if (result.blockedSites) {
        blockedSites = result.blockedSites;
    }
});

fetch(chrome.runtime.getURL("blocked_sites.json"))
    .then((response) => response.json())
    .then((data: BlockedSitesData) => {
        // Flatten all categories into a single array
        blockedSites = [
            ...data.adult,
            ...data.social_media,
            ...data.entertainment,
            ...data.news
        ];

        // Save to local storage
        chrome.storage.local.set({ blockedSites: blockedSites });
    });

// Listen to all requests
chrome.webRequest.onBeforeRequest.addListener(
    function (details) {
        const url = new URL(details.url);

        for (const site of blockedSites) {
            if (url.hostname.includes(site)) {
                // Redirect to a local "blocked" page or just cancel
                return { cancel: true };
            }
        }
        return {};
    },
    { urls: ["<all_urls>"] },
    ["blocking"]
);
