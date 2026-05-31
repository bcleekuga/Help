
// Add your banned phrases here normally (with spaces)
const BANNED_PHRASES = ["porn"];

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.url) {
    const url = changeInfo.url.toLowerCase();

    for (const phrase of BANNED_PHRASES) {
      const lowerPhrase = phrase.toLowerCase();
      
      // 1. Check for the literal phrase (with spaces)
      // 2. Check for the URL-encoded space (%20)
      // 3. Check for the search query space (+)
      if (
        url.includes(lowerPhrase) || 
        url.includes(lowerPhrase.replace(/ /g, "%20")) || 
        url.includes(lowerPhrase.replace(/ /g, "+"))
      ) {
        console.log(`Banned phrase "${phrase}" detected! Closing tab.`);
        chrome.tabs.remove(tabId);
        break; 
      }
    }
  }
});