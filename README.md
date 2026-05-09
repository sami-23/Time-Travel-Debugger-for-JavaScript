```markdown
# ⏱️ Time-Travel Debugger for JavaScript

A Chrome browser extension that lets developers **step backward and forward through their JavaScript code execution timeline**, visualizing variable states and call stacks as they debug. **Travel through errors and state changes** with an intuitive UI, powered by the [Chrome Debugger API](https://developer.chrome.com/docs/extensions/reference/api/debugger/) and a modern popup interface.

---

## 🚀 Features

- **Step Forward & Backward:** Navigate through each execution step in your JavaScript code.
- **Visualize Variable States:** See all variables and their values at every step.
- **Call Stack View:** Inspect the current call stack as you move through your code.
- **Timeline Navigation:** Interactive timeline to jump to any captured execution step.
- **Pause, Resume & Stop:** Full control over the debugging session.
- **Chrome DevTools Integration:** Future support and current stub for custom DevTools panel.
- **Intuitive UI:** Clean, accessible popup with clear controls.

---

## 🛠️ How to Run

1. **Dependencies:**  
   - [Google Chrome](https://www.google.com/chrome/) (supports Manifest V3)
   - No build tools or package managers required. All code is pure HTML, JS, and CSS.

2. **Setup:**
   - Download or clone this repository.
   - Open Chrome and visit `chrome://extensions/`.
   - Enable **Developer mode** (top right).
   - Click **Load unpacked** and select the project folder.
   - The extension icon will appear in your toolbar.

3. **Usage:**
   - Navigate to any page you want to debug.
   - Click the ⏱️ **Time-Travel Debugger** extension icon.
   - Use the popup controls to **Start Debugging**.
   - Step forward/backward, pause, resume, or stop as needed.
   - View call stack and variable states in real time!

---

## 🧰 Tech Stack

- **Languages:**  
  - JavaScript (ES6+)  
  - HTML5  
  - CSS3  
  - JSON (Manifest)

- **APIs & Browser Features:**  
  - Chrome Extensions (Manifest V3)  
  - Chrome Debugger API  
  - Chrome DevTools integration stub

- **AI/LLM:**  
  - Crafted with the help of **OpenAI GPT** for design and documentation.

---

## 🎯 Benefits

- **Catch Bugs Fast:** Instantly see how variables and the call stack evolve, making it easier to track down elusive bugs.
- **Intuitive Debugging:** No need for console logs or guesswork—step through code execution visually.
- **Time-travel:** Unlike standard debuggers, move **backward** as well as forward in your app's timeline.
- **Better Learning:** Great for education—see JavaScript execution flow in action.
- **No Setup Overhead:** Just load the extension and start debugging any page!

---

## 🌱 Future Improvements

- **Breakpoints & Watch Expressions:** Set custom breakpoints and inspect specific variables.
- **Source Maps Support:** Display original source locations for minified/bundled code.
- **Enhanced DevTools Panel:** Full-featured DevTools integration for advanced workflows.
- **Performance Profiling:** Track performance metrics alongside state changes.
- **Export Timelines:** Save and share debugging sessions for team troubleshooting.

---

## 🙏 Credits

Built with ❤️ by **Sami Malik**  
Thanks for checking out and using Time-Travel Debugger for JavaScript!

---

> _Feel free to submit issues and feature requests! Let's make JavaScript debugging magical together!_
```