let syncEnabled = {}; // Map of windowId -> boolean

// Sync is ON by default for any window
function isSyncOn(windowId) {
  return syncEnabled[windowId] !== false;
}

// Toggle sync when the extension icon is clicked
chrome.action.onClicked.addListener(async (tab) => {
  const windowId = tab.windowId;
  const newState = !isSyncOn(windowId);
  syncEnabled[windowId] = newState;

  // Update badge for all tabs in THIS window
  const tabs = await chrome.tabs.query({ windowId });
  for (const t of tabs) {
    chrome.action.setBadgeText({
      text: newState ? "" : "OFF",
      tabId: t.id
    });

    if (!newState) {
      chrome.action.setBadgeBackgroundColor({ 
        color: "#5f6368", 
        tabId: t.id 
      });
    }
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'SCROLL_UPDATE') {
    handleScrollUpdate(message, sender);
  }
});

async function handleScrollUpdate(message, sender) {
  const { scrollPercent } = message;
  let sourceTab = sender.tab;

  if (!sourceTab?.id || !isSyncOn(sourceTab.windowId)) return;

  try {
    sourceTab = await chrome.tabs.get(sourceTab.id);
  } catch (e) {
    return;
  }

  const windowId = sourceTab.windowId;
  const splitId = sourceTab.splitViewId;

  try {
    const allTabsInWindow = await chrome.tabs.query({ windowId: windowId });
    const targetTabs = (splitId && splitId !== chrome.tabs.SPLIT_VIEW_ID_NONE)
      ? allTabsInWindow.filter(t => t.splitViewId === splitId && t.id !== sourceTab.id)
      : allTabsInWindow.filter(t => t.id !== sourceTab.id);

    for (const targetTab of targetTabs) {
      chrome.tabs.sendMessage(targetTab.id, {
        type: 'SYNC_SCROLL',
        scrollPercent: scrollPercent
      }).catch(() => {});
    }
  } catch (e) {}
}

// Ensure new tabs show the "OFF" badge if sync is disabled for the window
chrome.tabs.onCreated.addListener((tab) => {
  if (!isSyncOn(tab.windowId)) {
    chrome.action.setBadgeText({ text: "OFF", tabId: tab.id });
    chrome.action.setBadgeBackgroundColor({ color: "#5f6368", tabId: tab.id });
  }
});
