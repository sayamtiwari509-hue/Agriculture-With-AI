function welcomeMessage() {
    alert("Welcome to AI in Agriculture! Explore how technology is improving farming.");
}

const tips = [
    "Use AI sensors to monitor soil moisture levels.",
    "AI drones help detect crop diseases early.",
    "Use predictive analytics to estimate crop yields.",
    "Smart irrigation systems reduce water waste.",
    "AI-powered robots can automate harvesting.",
    "Computer vision helps classify crop quality."
];

function generateAITip() {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    document.getElementById("tipBox").innerHTML = randomTip;
}

function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("message").value.trim();

    if (!name || !email || !msg) {
        alert("Please complete all fields.");
        return false;
    }

    document.getElementById("formStatus").innerText = "Your message has been sent!";
    return false; // prevent page reload
}

