const defaultBlockedSites = [
  "facebook.com",
  "twitter.com",
  "instagram.com",
  "youtube.com",
  "reddit.com"
];

let blockedSites = [];

function createRulesFromSites(sites) {
  return sites.map((site, index) => ({
    id: index + 1,
    priority: 1,
    action: { type: "redirect", redirect: { url: chrome.runtime.getURL("blocked.html") } },
    condition: {
      urlFilter: `||${site}^`,
      resourceTypes: ["main_frame"]
    }
  }));
}

function updateRules(sites) {
  const ruleIdsToRemove = Array.from({ length: 1000 }, (_, i) => i + 1);
  const newRules = createRulesFromSites(sites);
  chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: ruleIdsToRemove,
    addRules: newRules
  }, () => {
    if (chrome.runtime.lastError) {
      console.error("Error updating rules:", chrome.runtime.lastError);
    }
  });
}

function initialize() {
  chrome.storage.local.get(["blockedSites"], (result) => {
    blockedSites = result.blockedSites || defaultBlockedSites;
    chrome.storage.local.set({ blockedSites });
    updateRules(blockedSites);
  });
}

chrome.runtime.onInstalled.addListener(initialize);
chrome.runtime.onStartup.addListener(initialize);

chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg.action === "closeMe" && sender.tab && sender.tab.id) {
    chrome.tabs.remove(sender.tab.id);
  }
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.blockedSites) {
    blockedSites = changes.blockedSites.newValue || [];
    updateRules(blockedSites);
  }
});
