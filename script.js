// 1. Initial State (Starts in Stealth for Privacy)
let currentMode = 'N';

// 2. Your Professional Brand Links
const socialUrls = {
    fb: 'https://business.facebook.com',
    tt: 'https://www.tiktok.com',
    fanvue: 'https://www.fanvue.com/marshmallowkitty',
    fansly: 'https://fansly.com/meankitti'
};

// 3. The (y/n) Privacy Gate Logic
function toggleMode(val) {
    currentMode = val;
    const display = document.getElementById('status-display');
    
    if (val === 'Y') {
        display.innerText = "SYSTEM: BROADCAST ACTIVE";
        display.style.color = "#28a745"; // Green for Active
    } else {
        display.innerText = "SYSTEM: STEALTH ACTIVE";
        display.style.color = "#dc3545"; // Red for Locked
    }
}

// 4. The Quick Launch Protector
function launch(platform) {
    if (currentMode === 'Y') {
        // Only opens if Mode is 'Y'
        window.open(socialUrls[platform], '_blank');
    } else {
        // Block access if in Stealth Mode
        alert("🔒 ACCESS DENIED: Enable Broadcast Mode first to protect privacy.");
    }
}
