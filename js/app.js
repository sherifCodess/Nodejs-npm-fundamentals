//  Node.js & npm Fundamentals — app.js//

// Tab switching //
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    tabs.forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    panels.forEach(p => p.classList.remove('active'));

    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    document.getElementById('tab-' + target).classList.add('active');
  });
});

// Demo terminal data //
const DEMOS = {
  version: {
    cmd: 'node --version',
    output: [
      { cls: 't-success', text: 'v20.11.0' },
      { cls: 't-out', text: '# Installed and ready to go!' }
    ]
  },
  hello: {
    cmd: "node -e \"console.log('Hello from Node.js!')\"",
    output: [
      { cls: 't-success', text: 'Hello from Node.js!' },
      { cls: 't-out', text: '# JS runs outside the browser ✓' }
    ]
  },
  math: {
    cmd: "node -e \"console.log(2 ** 10, Math.PI.toFixed(4))\"",
    output: [
      { cls: 't-success', text: '1024  3.1416' },
      { cls: 't-out', text: '# Full JS standard library available' }
    ]
  },
  require: {
    cmd: "node -e \"const p = require('./package.json'); console.log(p.name)\"",
    output: [
      { cls: 't-success', text: 'my-app' },
      { cls: 't-out', text: '# require() loads JSON, local modules, or built-ins (fs, path, http…)' }
    ]
  }
};

//  Animated typewriter terminal //
const cmdEl = document.getElementById('demo-cmd');
const outputEl = document.getElementById('demo-output');
const cursor = document.getElementById('cursor');
const runBtns = document.querySelectorAll('.run-btn');

let typeTimer = null;

function runDemo(key) {
  const demo = DEMOS[key];
  if (!demo) return;

  // Reset//
  if (typeTimer) clearInterval(typeTimer);
  cmdEl.textContent = '';
  outputEl.innerHTML = '';
  cursor.style.display = 'inline-block';

  // Highlight active button//
  runBtns.forEach(b => b.classList.toggle('active', b.dataset.demo === key));

  // Type the command//
  let i = 0;
  typeTimer = setInterval(() => {
    if (i < demo.cmd.length) {
      cmdEl.textContent += demo.cmd[i++];
    } else {
      clearInterval(typeTimer);
      typeTimer = null;

      // Short pause then show output//
      setTimeout(() => {
        cursor.style.display = 'none';
        demo.output.forEach((line, idx) => {
          setTimeout(() => {
            const div = document.createElement('div');
            div.className = 't-line';
            const span = document.createElement('span');
            span.className = line.cls;
            span.textContent = line.text;
            div.appendChild(span);
            outputEl.appendChild(div);
          }, idx * 120);
        });
      }, 300);
    }
  }, 38);
}

// Wire up buttons//
runBtns.forEach(btn => {
  btn.addEventListener('click', () => runDemo(btn.dataset.demo));
});

// Auto-run first demo on load//
runDemo('version');
