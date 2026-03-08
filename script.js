let currentMode = 'N';

function toggleMode(val) {
    currentMode = val;
    const display = document.getElementById('status-display');
    if (val === 'Y') {
        display.innerText = "SYSTEM: BROADCAST ACTIVE";
        display.style.color = "#28a745";
    } else {
        display.innerText = "SYSTEM: STEALTH ACTIVE";
        display.style.color = "#dc3545";
    }
}

function launch(platform) {
    if (currentMode === 'Y') {
        const urls = {
            fb: 'https://business.facebook.com',
            tt: 'https://www.tiktok.com'
        };
        window.open(urls[platform], '_blank');
    } else {
        alert("🔒 ACCESS DENIED: Switch to Broadcast Mode first.");
    }
}
