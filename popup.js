let timeline = [];
let currentStep = -1;
let isPaused = false;
let tabId = null;

// Utility – get active tab
const getActiveTab = async () => {
  let tabs = await chrome.tabs.query({active: true, currentWindow: true});
  return tabs[0];
};

const setButtonStates = () => {
  document.getElementById('step-back').disabled = currentStep <= 0;
  document.getElementById('step-forward').disabled = currentStep >= timeline.length - 1;
  document.getElementById('pause').disabled = isPaused || timeline.length === 0;
  document.getElementById('resume').disabled = !isPaused || timeline.length === 0;
  document.getElementById('stop').disabled = timeline.length === 0;
};

const fetchDebugger = async (command, params) => {
  const target = {tabId};
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({type: "debugger_command", target, command, params}, (resp) => {
      resolve(resp);
    });
  });
};

const renderTimeline = () => {
  const elem = document.getElementById('timeline');
  elem.innerHTML = '';
  timeline.forEach((frame, idx) => {
    const dot = document.createElement('div');
    dot.style.display = "inline-block";
    dot.style.width = "12px";
    dot.style.height = "12px";
    dot.style.margin = "0 2px";
    dot.style.borderRadius = "8px";
    dot.style.background = idx === currentStep ? "#0066cc" : "#aaa";
    dot.style.cursor = "pointer";
    dot.title = `Step ${idx}`;
    dot.onclick = () => {
      goToStep(idx);
    };
    elem.appendChild(dot);
  });
};

const renderCurrentState = () => {
  if (currentStep < 0 || currentStep >= timeline.length) {
    document.getElementById('callstack').innerHTML = '';
    document.getElementById('variables').textContent = '';
    return;
  }
  const frame = timeline[currentStep];
  // Callstack
  const callstackElem = document.getElementById('callstack');
  callstackElem.innerHTML = '';
  frame.callFrames.forEach((cf) => {
    const li = document.createElement('li');
    li.textContent = `${cf.functionName || '(anonymous)'} (${cf.url}:${cf.location.lineNumber+1})`;
    callstackElem.appendChild(li);
  });
  // Variables
  document.getElementById('variables').textContent = JSON.stringify(frame.scopes, null, 2);
};

const goToStep = (stepIdx) => {
  if (stepIdx >= 0 && stepIdx < timeline.length) {
    currentStep = stepIdx;
    renderTimeline();
    renderCurrentState();
    setButtonStates();
  }
};

const startDebugging = async () => {
  const tab = await getActiveTab();
  tabId = tab.id;
  await fetchDebugger("Debugger.enable");
  await fetchDebugger("Debugger.setPauseOnExceptions", {state: "all"});
  timeline = [];
  currentStep = -1;
  isPaused = false;
  setButtonStates();
  renderTimeline();
  renderCurrentState();

  chrome.debugger.onEvent.addListener(onDebuggerEvent);

  await fetchDebugger("Debugger.pause");
};

const stopDebugging = async () => {
  chrome.debugger.onEvent.removeListener(onDebuggerEvent);
  if (tabId !== null) {
    await chrome.debugger.detach({tabId});
    tabId = null;
  }
  timeline = [];
  currentStep = -1;
  isPaused = false;
  setButtonStates();
  renderTimeline();
  renderCurrentState();
};

const step = async (direction) => {
  if (!isPaused) return;
  if (direction === 'back') {
    if (currentStep > 0) goToStep(currentStep - 1);
  }
  if (direction === 'forward') {
    if (currentStep < timeline.length - 1) {
      goToStep(currentStep + 1);
    } else {
      await fetchDebugger("Debugger.stepOver");
      // Will capture on paused
    }
  }
};

const pause = async () => {
  await fetchDebugger("Debugger.pause");
};

const resume = async () => {
  await fetchDebugger("Debugger.resume");
};

const captureScope = async (callFrames) => {
  // For each top frame (usually just one), get variables.
  let scopes = {};
  for (let frame of callFrames) {
    for (let s of frame.scopeChain) {
      // Only 'local' and 'closure'
      if (s.type === "local" || s.type === "closure") {
        if (s.object.objectId) {
          let {result} = await fetchDebugger("Runtime.getProperties", {
            objectId: s.object.objectId,
            ownProperties: true
          });
          scopes[s.type] = scopes[s.type] || {};
          result.forEach(({name, value}) => {
            scopes[s.type][name] = value ? value.value : undefined;
          });
        }
      }
    }
  }
  return scopes;
};

// Listen for Debugger 'paused' events, capture state.
async function onDebuggerEvent(source, method, params) {
  if (method === "Debugger.paused") {
    isPaused = true;
    const callFrames = params.callFrames;
    const scopes = await captureScope(callFrames);
    timeline.push({
      callFrames: callFrames.map(cf => ({
        functionName: cf.functionName,
        url: cf.url,
        location: cf.location
      })),
      scopes
    });
    currentStep = timeline.length - 1;
    renderTimeline();
    renderCurrentState();
    setButtonStates();
  }
  if (method === "Debugger.resumed") {
    isPaused = false;
    setButtonStates();
  }
}

document.getElementById('start').onclick = startDebugging;
document.getElementById('stop').onclick = stopDebugging;
document.getElementById('step-back').onclick = () => step('back');
document.getElementById('step-forward').onclick = () => step('forward');
document.getElementById('pause').onclick = pause;
document.getElementById('resume').onclick = resume;

setButtonStates();