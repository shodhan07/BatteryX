// Theme toggle logic
const themeToggle = document.getElementById('themeToggle');
const chipLabel = document.getElementById('chipLabel');
function updateThemeButton() {
  if (document.body.classList.contains('light')) {
    chipLabel.textContent = '🌙 Dark Mode';
    themeToggle.setAttribute('aria-pressed','true');
  } else {
    chipLabel.textContent = '☀ Light Mode';
    themeToggle.setAttribute('aria-pressed','false');
  }
}
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  updateThemeButton();
});
updateThemeButton();

// Battery API wiring
const pctText = document.getElementById('pctText');
const batteryFill = document.getElementById('batteryFill');
const statusText = document.getElementById('statusText');
const subText = document.getElementById('subText');
const bolt = document.getElementById('bolt');

function applyFillColor(el, percent) {
  if (percent <= 20) {
    el.style.background = 'linear-gradient(90deg, var(--accent-red), #ff3b3b)';
  } else if (percent <= 50) {
    el.style.background = 'linear-gradient(90deg, var(--accent-amber), #ff8e3b)';
  } else {
    el.style.background = 'linear-gradient(90deg, var(--accent-green), #18c37b)';
  }

  el.style.boxShadow = `0 18px 30px rgba(2,6,23,0.18) inset, 0 6px 28px rgba(0,0,0,0.12)`;
}

if ('getBattery' in navigator) {
  navigator.getBattery().then(battery => {
    function render() {
      const pct = Math.round(battery.level * 100);
      pctText.textContent = pct + '%';
      batteryFill.style.width = pct + '%';
      applyFillColor(batteryFill, pct);

      if (battery.charging) {
        statusText.textContent = 'Charging';
        subText.textContent = 'Connected to power';
        bolt.style.display = 'inline-flex';
        batteryFill.classList.add('charging-pulse');
      } else {
        statusText.textContent = (pct <= 20) ? 'Low Battery' : 'Discharging';
        subText.textContent = battery.charging ? 'Connected' : 'Running on battery';
        bolt.style.display = 'none';
        batteryFill.classList.remove('charging-pulse');
      }
    }

    render();
    battery.addEventListener('levelchange', render);
    battery.addEventListener('chargingchange', render);
  }).catch(err => {
    statusText.textContent = 'Unavailable';
    subText.textContent = 'Battery API not supported';
    pctText.textContent = '--%';
    console.warn('Battery API error', err);
  });
} else {
  statusText.textContent = 'Unsupported';
  subText.textContent = 'Open this in a Chromium-based browser';
  pctText.textContent = '--%';
}
