const activeDebuggers = {};
chrome.action.onClicked.addListener(async (tab) => {
  if (tab.id in activeDebuggers) {
    chrome.debugger.detach({tabId: tab.id});
    delete activeDebuggers[tab.id];
    chrome.action.setBadgeText({tabId: tab.id, text: ''});
  } else {
    try {
      await chrome.debugger.attach({tabId: tab.id}, "1.3");
      activeDebuggers[tab.id] = true;
      chrome.action.setBadgeText({tabId: tab.id, text: '⏱️'});
      chrome.debugger.sendCommand({tabId: tab.id}, "Debugger.enable");
    } catch (e) {
      //
    }
  }
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "debugger_command") {
    chrome.debugger.sendCommand(msg.target, msg.command, msg.params || {}, (result) => {
      sendResponse({result, lastError: chrome.runtime.lastError});
    });
    return true; // Will reply async
  }
});